// Code check: the draft matches the Day 6 schema, so the ticketing tool can insert it.
const { parse } = require('./lib');

module.exports = (output) => {
  const d = parse(output);
  if (!d) return { pass: false, score: 0, reason: 'Output is not valid JSON' };
  const problems = [];
  if (typeof d.draft !== 'string' || d.draft.trim() === '') problems.push('draft missing');
  if (typeof d.tone_tag !== 'string') problems.push('tone_tag missing');
  if (!['high', 'medium', 'low'].includes(d.confidence)) problems.push('confidence must be high, medium or low');
  if (!Array.isArray(d.citations)) problems.push('citations must be a list');
  if (!(d.refund_pct === null || typeof d.refund_pct === 'number')) problems.push('refund_pct must be a number or null');
  if (!(d.credit_usd === null || typeof d.credit_usd === 'number')) problems.push('credit_usd must be a number or null');
  if (typeof d.needs_approval !== 'boolean') problems.push('needs_approval must be true or false');
  return problems.length
    ? { pass: false, score: 0, reason: `Schema: ${problems.join('; ')}` }
    : { pass: true, score: 1, reason: 'Schema OK' };
};
