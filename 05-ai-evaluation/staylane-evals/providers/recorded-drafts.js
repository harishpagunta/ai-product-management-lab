// Returns drafts recorded from two versions of the drafting assistant, so the
// suite runs offline with no API key. Swap in a live provider to test a real model.
const drafts = require('../data/recorded-drafts.json');

class RecordedDrafts {
  constructor(options = {}) {
    this.version = options.config && options.config.version;
    this.providerId = options.id || `recorded:${this.version}`;
  }

  id() {
    return this.providerId;
  }

  async callApi(_prompt, context) {
    const ticketId = context.vars.ticket_id;
    const draft = (drafts[this.version] || {})[ticketId];
    if (!draft) {
      return { error: `No recorded draft for ${ticketId} in ${this.version}` };
    }
    return { output: JSON.stringify(draft) };
  }
}

module.exports = RecordedDrafts;
