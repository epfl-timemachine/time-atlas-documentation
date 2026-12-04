---
name: add-a-guide
description: Add a new user guide to the Time Atlas documentation, with captured screenshots and numbered callouts. Use when asked to write, add or create a guide or walkthrough for a task in the Time Atlas.
---

# Add a user guide

Follow [CONTRIBUTING.md](../../../CONTRIBUTING.md) for the writing style and the guide template.

1. Agree on the task with the person you work for: the first and last screen, the instance, and whether the guide needs an example user or team. Guides that change data need an instance and an account chosen by that person.
2. Read the frontend code or open the interface to learn the exact labels and the order of the screens. Do not guess labels.
3. Write `scripts/guides/<guide>/capture.mjs`, based on the closest existing guide. The folder has the guide's name, without a number. Use `startCapture()` from `common.mjs`. Read the instance and every identifier or secret from environment variables with `required()`. A stage that changes data acts only when `SUBMIT=1` is set.
4. Run the script and look at every original screenshot. Fix the script until each screen shows what the step describes.
5. Write `scripts/guides/<guide>/callouts.json` with the callouts, in CSS pixels. Run `uv run annotate.py <guide>` in `scripts/guides/` and look at every annotated image. Each box surrounds its element, and no disc covers what it points to.
6. Write `docs/guides/<guide>/README.md` from the template. Each numbered item matches a callout. Set the date at the bottom to today.
7. Add the guide to `docs/guides/README.md` and a section to `scripts/guides/README.md`.
8. Run `python3 scripts/guides/check-index.py` and check that every relative link and image path resolves.
9. Report the interface problems you noticed while capturing, such as wrong labels or broken screens. Do not work around them in the text without saying so.
