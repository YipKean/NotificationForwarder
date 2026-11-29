const assert = require("node:assert/strict");
const { test } = require("node:test");
const { parseNotification, compileRules } = require("./parser");

const parse = (text, extra = {}) => parseNotification({ title: "", text, ...extra });

test("TNG: you have paid -> debit payment", () => {
	assert.deepEqual(parse("You have paid RM1.00 to Ali Bin Abu"), {
		rule: "tng.paid",
		direction: "debit",
		kind: "payment",
		amountSen: 100,
		currency: "MYR",
		counterparty: "Ali Bin Abu"
	});
});

test("TNG: successfully transferred to -> debit transfer", () => {
	assert.deepEqual(parse("RM1.00 has been successfully transferred to Siti Aminah."), {
		rule: "tng.transfer_out",
		direction: "debit",
		kind: "transfer_out",
		amountSen: 100,
		currency: "MYR",
		counterparty: "Siti Aminah"
	});
});

test("TNG: has transferred to you -> credit transfer", () => {
	assert.deepEqual(parse("Tan Ah Kow has transferred RM1.00 to you. Tap here to check the details."), {
		rule: "tng.transfer_in",
		direction: "credit",
		kind: "transfer_in",
		amountSen: 100,
		currency: "MYR",
		counterparty: "Tan Ah Kow"
	});
});

test("TNG: RFID toll deduction -> debit toll", () => {
	assert.deepEqual(parse("RM1.00 was deducted via RFiD for toll payment on 28/11/2026"), {
		rule: "tng.rfid_toll",
		direction: "debit",
		kind: "toll",
		amountSen: 100,
		currency: "MYR",
		counterparty: "Toll (RFID)"
	});
});

test("amounts become exact integer sen", () => {
	const cases = [
		["RM0.01", 1],
		["RM18.90", 1890],
		["RM18.9", 1890],
		["RM18", 1800],
		["RM 5.50", 550],
		["RM1,234.56", 123456],
		["RM1234.56", 123456],
		["RM12,345,678.00", 1234567800]
	];
	for (const [amount, sen] of cases) {
		assert.equal(parse(`You have paid ${amount} to Shop`).amountSen, sen, amount);
	}
});

test("merchant names with dots and symbols are kept", () => {
	assert.equal(parse("You have paid RM3.20 to ABC Sdn. Bhd.").counterparty, "ABC Sdn. Bhd");
	assert.equal(parse("You have paid RM3.20 to 7-Eleven (KL Sentral)").counterparty, "7-Eleven (KL Sentral)");
});

test("expanded text is preferred, and the title is a fallback", () => {
	const result = parseNotification({
		title: "Payment",
		text: "You have paid RM1.00 to Short…",
		bigText: "You have paid RM1.00 to Full Merchant Name"
	});
	assert.equal(result.counterparty, "Full Merchant Name");
	assert.equal(parseNotification({ title: "You have paid RM2.00 to Kedai", text: "Tap to view" }).amountSen, 200);
});

test("matches a rule on any line of multi-line text", () => {
	assert.equal(parse("Touch 'n Go eWallet\nYou have paid RM4.00 to Kedai").amountSen, 400);
});

test("text with no money amount is ignored", () => {
	const cases = [
		"",
		"Get 50% cashback this weekend!",
		"Your TAC is 123456. Do not share it.",
		"The more you transact, the more you can earn. Check out how you can start earning rewards now.",
		"Your login was successful. REF: 2026ABC123"
	];
	for (const text of cases) {
		assert.deepEqual(parse(text), { rule: "no_amount", ignore: true }, text);
	}
});

test("text with an amount that no rule matches returns null for review", () => {
	const cases = [
		"Get RM5 cashback this weekend!",
		"USD 12.50 paid at Some Shop",
		"You have paid RM0.00 to Shop",
		"You have paid RM1.005 to Shop",
		"You have paid RM1.00 to ",
		"Someone said you have paid RM1.00 to Shop",
		"RM1.00 was deducted via RFID for parking"
	];
	for (const text of cases) {
		assert.equal(parse(text), null, text);
	}
});

test("Ryt: transfer settled -> debit transfer with date and account", () => {
	const result = parseNotification({
		title: "Nice! Transfer settled!",
		text: "You've sent RM0.01 to RECIPIENT NAME on 29/11/2026, 3:30 AM (GMT+8) using your Main Account."
	});
	assert.deepEqual(result, {
		rule: "ryt.transfer_out",
		direction: "debit",
		kind: "transfer_out",
		amountSen: 1,
		currency: "MYR",
		counterparty: "RECIPIENT NAME",
		account: "Main Account",
		occurredAt: Date.parse("2026-11-29T03:30:00+08:00")
	});
});

test("Ryt: transfer accepts a curly apostrophe and PM times", () => {
	const result = parse("You’ve sent RM1,000.00 to Some Body on 1/2/2026, 12:05 PM (GMT+8) using your Main Account.");
	assert.equal(result.amountSen, 100000);
	assert.equal(result.counterparty, "Some Body");
	assert.equal(result.occurredAt, Date.parse("2026-02-01T12:05:00+08:00"));
	assert.equal(parse("You've sent RM1.00 to X on 1/2/2026, 12:05 AM (GMT+8).").occurredAt, Date.parse("2026-02-01T00:05:00+08:00"));
});

test("Ryt: an impossible date is kept as null, not guessed", () => {
	const result = parse("You've sent RM1.00 to Some Body on 31/2/2026, 3:30 AM (GMT+8) using your Main Account.");
	assert.equal(result.counterparty, "Some Body");
	assert.equal(result.occurredAt, null);
});

test("Ryt: card payment -> debit with merchant and account", () => {
	const result = parseNotification({
		title: "Card payment completed 👍",
		text: "RM20.50 paid at McDonalds 1010209 using your Main Account."
	});
	assert.deepEqual(result, {
		rule: "ryt.card_payment",
		direction: "debit",
		kind: "card_payment",
		amountSen: 2050,
		currency: "MYR",
		counterparty: "McDonalds 1010209",
		account: "Main Account"
	});
});

test("Ryt: daily interest is recognised but has nothing to record", () => {
	const result = parseNotification({
		title: "Ka-ching! Your daily interest is in!",
		text: "Check your account to see your new balance!"
	});
	assert.deepEqual(result, { rule: "ryt.daily_interest", ignore: true });
});

test("MAE: transfer -> debit with recipient, destination account and reference", () => {
	const result = parseNotification({
		title: "Maybank2u: Transfer",
		text: "You've transferred RM 1.00 to RECIPIENT NAME's TOUCH N GO eWALLET account ending ****1111. REF: 123456789M"
	});
	assert.deepEqual(result, {
		rule: "mae.transfer_out",
		direction: "debit",
		kind: "transfer_out",
		amountSen: 100,
		currency: "MYR",
		counterparty: "RECIPIENT NAME",
		toAccount: "TOUCH N GO eWALLET account ending ****1111",
		reference: "123456789M"
	});
});

test("MAE: transfer without the account part or reference still parses", () => {
	const result = parse("You’ve transferred RM 25.00 to Some Body.");
	assert.equal(result.amountSen, 2500);
	assert.equal(result.counterparty, "Some Body");
	assert.equal(result.toAccount, undefined);
	assert.equal(result.reference, undefined);
});

test("MAE: funds received -> credit with own account and reference, sender unknown", () => {
	const result = parseNotification({
		title: "Maybank2u: Funds Received",
		text: "You’ve just received RM 1.00 in your account ending ***2222. REF: 20261129TESTREF0001"
	});
	assert.deepEqual(result, {
		rule: "mae.transfer_in",
		direction: "credit",
		kind: "transfer_in",
		amountSen: 100,
		currency: "MYR",
		counterparty: null,
		account: "account ending ***2222",
		reference: "20261129TESTREF0001"
	});
});

test("MAE: promotion is ignored", () => {
	const result = parseNotification({
		title: "Tap, Track, Win rewards are back!",
		text: "The more you transact, the more you can earn. Check out how you can start earning rewards now."
	});
	assert.deepEqual(result, { rule: "no_amount", ignore: true });
});

test("rules: a rule in another language just sits beside the English one", () => {
	// Made-up Malay wording, only to show the mechanism.
	const rules = compileRules({
		tng: [
			{ id: "paid", pattern: String.raw`^You have paid {amount} to {party}$`, direction: "debit", kind: "payment" },
			{ id: "paid_ms", pattern: String.raw`^Anda telah membayar {amount} kepada {party}$`, direction: "debit", kind: "payment" }
		]
	});
	const result = parseNotification({ text: "Anda telah membayar RM3.50 kepada Kedai Runcit" }, rules);
	assert.equal(result.rule, "tng.paid_ms");
	assert.equal(result.amountSen, 350);
	assert.equal(result.counterparty, "Kedai Runcit");
});

test("rules: mistakes are reported with the rule's name", () => {
	const ok = { id: "x", pattern: "^{amount} to {party}$", direction: "debit", kind: "payment" };
	const cases = [
		[{ ...ok, id: "" }, /id is required/],
		[{ ...ok, pattern: undefined }, /pattern is required/],
		[{ ...ok, direction: "out" }, /direction must be credit or debit/],
		[{ ...ok, kind: undefined }, /kind is required/],
		[{ ...ok, pattern: "^paid to {party}$" }, /needs \{amount\}/],
		[{ ...ok, pattern: "^{amount} to {payee}$" }, /unknown token \{payee\}/],
		[{ ...ok, pattern: "^{amount} to ({party}$" }, /bank\.x: .*Invalid regular expression/]
	];
	for (const [rule, message] of cases) {
		assert.throws(() => compileRules({ bank: [rule] }), message);
	}
	assert.throws(() => compileRules({ bank: [ok, ok] }), /bank\.x: duplicate id/);
});

test("rules: regex quantifiers are not mistaken for tokens", () => {
	const rules = compileRules({ bank: [{ id: "q", pattern: String.raw`^Code \d{3}: {amount}$`, direction: "credit", kind: "x" }] });
	assert.equal(parseNotification({ text: "Code 123: RM1.00" }, rules).amountSen, 100);
});

test("rules: the shipped notification-rules.js compiles", () => {
	const { RULES } = require("./parser");
	assert.ok(RULES.length >= 9);
	assert.ok(RULES.every((rule) => rule.re instanceof RegExp));
});

test("a bare two-decimal amount goes to review, not ignored", () => {
	assert.equal(parse("Payment of 12.50 successful"), null);
	assert.deepEqual(parse("Version 2.1 is available"), { rule: "no_amount", ignore: true });
});
