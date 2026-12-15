// Site-wide settings. Change the repo here once and every link follows.
export default {
  name: "ayeo",
  url: "https://ayeo.io",
  description:
    "Compass is an open-source plugin for Claude Code. The agent proves each change with acceptance tests, a person approves it, and Compass keeps a record a reviewer can check.",
  githubOrg: "https://github.com/ayeo-io",
  compass: {
    repo: "ayeo-io/compass",
    get url() {
      return `https://github.com/${this.repo}`;
    },
    licence: "Apache 2.0",
    // Update both on each Compass release; the home page links to the release notes.
    version: "9.0.1",
    released: "14 November 2026",
  },
  scope: {
    appStore: "https://apps.apple.com/app/id6830725423",
    connector: "/scope/connector",
  },
};
