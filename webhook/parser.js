// Rule-based parser that turns a notification into a credit/debit.
// The wording lives in notification-rules.js; this file only applies it.
// Anything that does not match a rule returns null and must go to review,
// never be guessed. Notification text is untrusted data: it is only matched.

const rules = require("./notification-rules");

const TOKENS = {
	amount: String.raw`RM\s?(?<whole>\d{1,3}(?:,\d{3})*|\d+)(?:\.(?<frac>\d{1,2}))?`,
	party: "(?<party>.+?)",
	account: "(?<account>.+?)",
	toAccount: "(?<toAccount>.+?)",
	date: String.raw`(?<date>\d{1,2}/\d{1,2}/\d{4},\s*\d{1,2}:\d{2}\s*[AP]M\s*\(GMT[+-]\d{1,2}\))`,
	ref: "(?<ref>[A-Za-z0-9-]+)",
	"'": "['’]"
};
// Any money amount: with a currency ("RM5", "RM 1.00", "USD 12.50") or a bare
// two-decimal number ("Payment of 12.50"), so the latter still reaches review.
const MONEY = /\b(?:RM|[A-Z]{3})\s?\d|\d\.\d{2}\b/;

/** Turns notification-rules.js banks into compiled rules. Throws on a mistake in the rules. */
function compileRules(banks) {
	const compiled = [];
	const seen = new Set();
	for (const [bank, rules] of Object.entries(banks)) {
		for (const rule of rules) {
			const id = `${bank}.${rule.id}`;
			const fail = (message) => new Error(`notification-rules.js rule ${id}: ${message}`);
			if (typeof rule.id !== "string" || !rule.id) throw fail("id is required");
			if (seen.has(id)) throw fail("duplicate id");
			seen.add(id);
			if (typeof rule.pattern !== "string") throw fail("pattern is required");
			if (!rule.ignore) {
				if (rule.direction !== "credit" && rule.direction !== "debit") throw fail("direction must be credit or debit");
				if (typeof rule.kind !== "string" || !rule.kind) throw fail("kind is required");
				if (!rule.pattern.includes("{amount}")) throw fail("pattern needs {amount}");
			}

			// Tokens start with a letter so regex quantifiers like \d{3} are left alone.
			const source = rule.pattern.replace(/\{([A-Za-z]\w*|')\}/g, (_, name) => {
				if (!Object.hasOwn(TOKENS, name)) throw fail(`unknown token {${name}}`);
				return TOKENS[name];
			});
			let re;
			try {
				re = new RegExp(source, "i");
			} catch (err) {
				throw fail(err.message);
			}
			compiled.push({ ...rule, id, re });
		}
	}
	return compiled;
}

const RULES = compileRules(rules.banks);

/** "1,234" + "5" -> 123450 sen. Integer maths only, no floats. */
function toSen(whole, frac = "") {
	return Number(whole.replace(/,/g, "")) * 100 + Number(frac.padEnd(2, "0"));
}

function clean(value) {
	return value.replace(/\s+/g, " ").trim().replace(/\.$/, "").trim();
}

/** "29/11/2026, 3:30 AM (GMT+8)" -> epoch ms, or null when it is not a real date. */
function parseDate(value) {
	const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4}),\s*(\d{1,2}):(\d{2})\s*([AP])M\s*\(GMT([+-]\d{1,2})\)$/i.exec(value);
	if (!m) return null;
	const [day, month, year, hour12, minute, offset] = [m[1], m[2], m[3], m[4], m[5], m[7]].map(Number);
	if (month < 1 || month > 12 || day < 1 || hour12 < 1 || hour12 > 12 || minute > 59) return null;
	const hour = (hour12 % 12) + (m[6].toUpperCase() === "P" ? 12 : 0);
	const ms = Date.UTC(year, month - 1, day, hour - offset, minute);
	// Reject rollovers such as 31/02.
	return new Date(ms + offset * 3600000).getUTCDate() === day ? ms : null;
}

function parseLine(line, rules) {
	for (const rule of rules) {
		const m = rule.re.exec(line);
		if (!m) continue;
		if (rule.ignore) return { rule: rule.id, ignore: true };

		const g = m.groups;
		const amountSen = toSen(g.whole, g.frac);
		if (amountSen <= 0 || !Number.isSafeInteger(amountSen)) return null;

		// null when the notification does not name the other party.
		let counterparty = rule.party || null;
		if (g.party !== undefined) {
			counterparty = clean(g.party);
			if (!counterparty) return null;
		}

		const result = { rule: rule.id, direction: rule.direction, kind: rule.kind, amountSen, currency: "MYR", counterparty };
		if (g.account) result.account = clean(g.account);
		if (g.toAccount) result.toAccount = clean(g.toAccount);
		if (g.ref) result.reference = g.ref;
		if (g.date) result.occurredAt = parseDate(g.date.replace(/\s+/g, " "));
		return result;
	}
	return null;
}

/**
 * Parses a stored event ({ title, text, bigText }). Tries the expanded text
 * first, then the normal text, then the title, one line at a time.
 *
 * Returns one of:
 *   { rule, direction, kind, amountSen, currency, counterparty (may be null),
 *     account?, toAccount?, reference?, occurredAt? }
 *   { rule, ignore: true }  nothing to record (known no-amount notice, or no amount at all)
 *   null                    has an amount but no rule matched; send to review
 */
function parseNotification({ title = "", text = "", bigText = null }, rules = RULES) {
	for (const candidate of [bigText, text, title]) {
		if (!candidate) continue;
		for (const line of candidate.split(/\r?\n/)) {
			const result = parseLine(line.trim(), rules);
			if (result) return result;
		}
	}
	// Promotions, OTP/TAC codes and similar carry no money amount, so there is
	// nothing to record. Anything with an amount that no rule matched goes to review.
	if (!MONEY.test([title, text, bigText].filter(Boolean).join("\n"))) {
		return { rule: "no_amount", ignore: true };
	}
	return null;
}

module.exports = { parseNotification, compileRules, RULES };
