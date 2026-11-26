// Sanitized, representative excerpt. The production repository is private.
// Context: "3. Model a transaction as explicit states" in README.md

type TransactionState =
  | "ready"
  | "quoting"
  | "review"
  | "awaiting_approval"
  | "awaiting_signature"
  | "submitted"
  | "confirmed"
  | "failed";

function transactionLabel(state: TransactionState): string {
  const labels: Record<TransactionState, string> = {
    ready: "Review trade",
    quoting: "Getting quote...",
    review: "Confirm in wallet",
    awaiting_approval: "Approve token",
    awaiting_signature: "Waiting for signature",
    submitted: "Transaction submitted",
    confirmed: "Trade confirmed",
    failed: "Try again",
  };

  return labels[state];
}
