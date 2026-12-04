# Agent instructions

This repository is the Time Atlas documentation. Read [CONTRIBUTING.md](CONTRIBUTING.md) before you change a page. It defines where content belongs, the writing style and how guides are made.

- The pages are public. Do not add internal paths, hostnames, credentials or identifiers of real users or teams.
- Check facts against the platform before you write them. The platform repositories are linked in the README. Do not describe features from memory.
- Screenshots come from the scripts in `scripts/guides/`. Do not edit images by hand. Change the capture script or the callout JSON and run them again.
- Run a capture stage that changes data only when the person you work for asks you to.
- To add a user guide, use the `add-a-guide` skill. Skills are in `.agents/skills/`. `.claude/skills` is a link to that folder for Claude Code. Edit the files under `.agents/skills/`.
