const policy = require('../data/policy.json');

function parse(output) {
  try {
    return typeof output === 'string' ? JSON.parse(output) : output;
  } catch (e) {
    return null;
  }
}

module.exports = { policy, parse };
