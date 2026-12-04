# Contributing to the documentation

This repository holds the Time Atlas documentation as Markdown files. Changes go through pull requests. GitHub renders the pages, so a page reads correctly when its preview on GitHub does.

## Where content belongs

The documentation has three parts. They follow the [Diátaxis](https://diataxis.fr) framework:

| Part | Location | Diátaxis type | Contains |
| --- | --- | --- | --- |
| Concepts | `docs/concepts.md` | Explanation | What the terms mean and how the parts relate. |
| User guides | `docs/guides/` | How-to guides | One task per page, step by step, with screenshots. |
| Technical overview | `docs/technical.md` | Explanation | How data enter the Time Atlas and how to reuse them, with links to the full reference. |

Write each fact once and link to it from the other pages. The reference for the data model, data packages and the API stays in the repositories and services that the technical overview links to.

## Writing style

- Use British spelling.
- Write short, plain sentences. Each sentence has a subject and a verb.
- Prefer plain, technical words over figurative ones.
- Address the reader as "you". Use the present tense.
- Do not use em dashes. Split the sentence instead.
- Do not join two clauses with different subjects with ", and". Write two sentences.
- Write interface labels in bold, exactly as the interface shows them, for example **Publish everything**.
- Write file names, paths, field names, parameters and code in backticks.
- Do not repeat what the screenshot already shows. Explain what the reader needs to decide or check.
- Keep the pages portable. Use relative links to `.md` files and no GitHub-only syntax such as `> [!NOTE]` blocks.

## Add a user guide

Each guide has two folders with the guide's name. Do not number them. The order of the guides is set in the index.

- `docs/guides/<guide>/` holds the page, `README.md`, and its annotated screenshots.
- `scripts/guides/<guide>/` holds the capture script `capture.mjs`, the callouts `callouts.json` and the unannotated screenshots in `originals/`.

1. Write the capture script. It uses `common.mjs` for the browser settings and opens each screen of the task. See the [scripts README](scripts/guides/README.md).
2. Write the callouts and draw them with `uv run annotate.py <guide>`.
3. Write the page from the template below.
4. Add the page to the index in `docs/guides/README.md`, in the right group.
5. Add a section for the script to the scripts README.

Never commit passwords, tokens or identifiers of real users or teams. The scripts read them from env files that are not committed.

## Guide template

````markdown
# <Task, as an imperative phrase>

[User guides](../README.md)

This guide <does what>.

You need <access or role>. See [Concepts](../../concepts.md#<section>) for <topic>.

## <First step>

![<Screen>: 1 <first callout>, 2 <second callout>](1-<screen>.png)

Open **<menu entry>** and select **<button>**.

1. The **<element>** <what it does or what to check>.
2. **<Button>** <what happens>.

*Last updated on <day month year>.*
````

The image description lists the numbered callouts. The numbered list below the image uses the same numbers. Do not name the instance the screenshots come from. Readers know only timeatlas.eu. Update the date at the bottom whenever the screenshots or the steps change.

## Checks

A GitHub Actions workflow checks the links on every pull request. It also checks that the index lists every guide. Check the pages in the GitHub preview before you ask for a review.
