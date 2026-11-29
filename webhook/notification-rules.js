// Notification wording the parser recognises, grouped by bank.
//
// To support a new notification (or the same one in Malay or Chinese), add a
// rule to its bank. Build patterns from real notifications, with personal
// details replaced.
//
// pattern    A regular expression matched case-insensitively against one
//            whole line of the notification. These tokens are filled in:
//              {amount}     "RM1.00", "RM 1,234.50"   (required unless ignore)
//              {party}      the other person or merchant
//              {account}    your own account named in the text
//              {toAccount}  the destination account
//              {date}       "29/11/2026, 3:30 AM (GMT+8)"
//              {ref}        a reference number
//              {'}          a straight or curly apostrophe
// id         Unique within the bank; reported as "<bank>.<id>".
// direction  "credit" (money in) or "debit" (money out).
// kind       payment, transfer_out, transfer_in, toll, card_payment, ...
// party      Fixed counterparty when the text names none.
// ignore     true for a recognised notification with nothing to record.

module.exports = {
	banks: {
		tng: [
			{ id: "paid", pattern: String.raw`^You have paid {amount} to {party}$`, direction: "debit", kind: "payment" },
			{
				id: "transfer_out",
				pattern: String.raw`^{amount} has been successfully transferred to {party}$`,
				direction: "debit",
				kind: "transfer_out"
			},
			{ id: "transfer_in", pattern: String.raw`^{party} has transferred {amount} to you\b`, direction: "credit", kind: "transfer_in" },
			{
				id: "rfid_toll",
				pattern: String.raw`^{amount} was deducted via RFID for toll payment\b`,
				direction: "debit",
				kind: "toll",
				party: "Toll (RFID)"
			}
		],

		ryt: [
			{
				id: "transfer_out",
				pattern: String.raw`^You{'}ve sent {amount} to {party}(?: on {date})?(?: using your {account})?\.?$`,
				direction: "debit",
				kind: "transfer_out"
			},
			{
				id: "card_payment",
				pattern: String.raw`^{amount} paid at {party}(?: using your {account})?\.?$`,
				direction: "debit",
				kind: "card_payment"
			},
			{ id: "daily_interest", pattern: String.raw`^Ka-ching! Your daily interest is in!?$`, ignore: true }
		],

		mae: [
			{
				id: "transfer_out",
				pattern: String.raw`^You{'}ve transferred {amount} to {party}(?:{'}s {toAccount})?\.?(?:\s*REF:\s*{ref})?\.?$`,
				direction: "debit",
				kind: "transfer_out"
			},
			{
				// The sender is not named in this notification.
				id: "transfer_in",
				pattern: String.raw`^You{'}ve just received {amount} in your {account}\.?(?:\s*REF:\s*{ref})?\.?$`,
				direction: "credit",
				kind: "transfer_in"
			}
		]
	}
};
