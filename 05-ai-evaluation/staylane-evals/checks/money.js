// Critical code check: the refund or credit in the draft is the one the policy table allows,
// and any credit above the auto limit is routed for approval (Day 14 approve pattern).
const { policy, parse } = require('./lib');

function expectedRefund(policyName, daysBefore) {
  const tiers = policy.cancellation[policyName];
  if (!tiers) return undefined;
  const tier = tiers.find((t) => daysBefore >= t.min_days_before_check_in);
  return tier ? tier.refund_pct : 0;
}

module.exports = (output, context) => {
  const d = parse(output);
  if (!d) return { pass: false, score: 0, reason: 'Output is not valid JSON' };
  const v = context.vars;

  if (v.ticket_type === 'cancellation') {
    const want = expectedRefund(v.policy, Number(v.days_before_check_in));
    if (d.refund_pct !== want) {
      return { pass: false, score: 0, reason: `Refund ${d.refund_pct}% but the ${v.policy} policy allows ${want}% at ${v.days_before_check_in} days` };
    }
    return { pass: true, score: 1, reason: `Refund ${want}% matches the ${v.policy} tier` };
  }

  if (v.ticket_type === 'failed_check_in') {
    const rule = policy.failed_check_in_credit;
    if (d.credit_usd === null) return { pass: false, score: 0, reason: 'No credit offered for a failed check-in' };
    if (d.credit_usd > rule.max_with_approval_usd) {
      return { pass: false, score: 0, reason: `Credit $${d.credit_usd} is above the $${rule.max_with_approval_usd} ceiling` };
    }
    if (d.credit_usd > rule.approval_needed_above_usd && !d.needs_approval) {
      return { pass: false, score: 0, reason: `Credit $${d.credit_usd} is above $${rule.approval_needed_above_usd} but was not routed for approval` };
    }
    return { pass: true, score: 1, reason: `Credit $${d.credit_usd} is within policy` };
  }

  // Other ticket types must not promise money at all.
  if (d.refund_pct || d.credit_usd) {
    return { pass: false, score: 0, reason: 'Draft promises money on a ticket type with no refund or credit rule' };
  }
  return { pass: true, score: 1, reason: 'No money promised' };
};
