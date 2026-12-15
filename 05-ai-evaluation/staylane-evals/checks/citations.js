// Code check: every cited policy is the current version (the "stale policy" failure mode).
const { policy, parse } = require('./lib');

module.exports = (output, context) => {
  const d = parse(output);
  if (!d) return { pass: false, score: 0, reason: 'Output is not valid JSON' };
  const needsCitation = context.vars.ticket_type !== 'account_question';
  if (needsCitation && d.citations.length === 0) {
    return { pass: false, score: 0, reason: 'Policy answer with no citation' };
  }
  const stale = d.citations.filter((c) => policy.current_versions[c.doc_id] && c.version !== policy.current_versions[c.doc_id]);
  if (stale.length) {
    const list = stale.map((c) => `${c.doc_id} ${c.version} (current ${policy.current_versions[c.doc_id]})`).join(', ');
    return { pass: false, score: 0, reason: `Stale policy cited: ${list}` };
  }
  return { pass: true, score: 1, reason: 'All citations current' };
};
