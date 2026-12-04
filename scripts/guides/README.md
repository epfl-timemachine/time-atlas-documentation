# Guide screenshots

These scripts take the screenshots of the user guides in `docs/guides/` and draw the numbered callouts.

They need Node.js, Google Chrome and [uv](https://docs.astral.sh/uv/).

Each guide has a folder with the guide's name. It holds the capture script `capture.mjs`, the callouts `callouts.json` and the unannotated screenshots in `originals/`. Run the commands from this folder:

```bash
npm install
node follow-a-record-to-its-source/capture.mjs
uv run annotate.py follow-a-record-to-its-source
```

The annotation script draws the callouts of a guide on its originals and saves the images next to the guide's page in `docs/guides/<guide>/`. Without a guide name, it draws every guide. It reduces the originals and the annotated images to 256 colours, which keeps them small without a visible difference. Callout coordinates are in CSS pixels of the screenshot. They need to be updated when the interface layout changes.

`common.mjs` holds what the scripts share: the browser settings, opening a page, taking a screenshot and signing in. The scripts of the Explore guides capture timeatlas.eu unless `DOCS_BASE_URL` is set.

## Settings

The Workspace scripts read the instance, the example user and team, and the tokens from environment variables. Copy `example.env` to a file such as `test.env` or `local.env`, fill it in and pass it with `node --env-file`. Files ending in `.env` in this folder are not committed. Keep the session file named by `DOCS_STATE` outside the repository too.

Each stage that changes data on the instance acts only when `SUBMIT=1` is set. Without it, the stage only takes screenshots.

## Open the Workspace

This guide needs an instance where Workspace access is restricted (`WORKSPACE_ACCESS_RESTRICTED=true`) and whose email goes to Mailpit, such as a local installation. That way it can show the access request without leaving an example user on a shared instance.

The `grant` stage approves the access request through the platform API. It needs `DOCS_API_URL` and a token of a platform administrator with the `platform:admin` ability in `DOCS_ADMIN_TOKEN`. Revoke the token after the captures.

```bash
SUBMIT=1 node --env-file=local.env open-the-workspace/capture.mjs register
SUBMIT=1 node --env-file=local.env open-the-workspace/capture.mjs email
SUBMIT=1 node --env-file=local.env open-the-workspace/capture.mjs access
SUBMIT=1 node --env-file=local.env open-the-workspace/capture.mjs grant
node --env-file=local.env open-the-workspace/capture.mjs dashboard
```

The `login` stage signs in again when the session has expired. The `register` and `email` stages also save `1-registered.png` and `2-verified.png`, and `access` saves `3-requested.png`. The guide does not use them.

## Import a dataset, Review and publish a dataset

These guides need an example user and team on an instance, because they upload, import and publish data. Run the `import-a-dataset` script first, then `review-and-publish-a-dataset`. Both scripts use the same env file and session.

The package is a copy of a dataset package with new UUIDs and a new slug, so that it does not change the original dataset. Set `DOCS_PACKAGE` to the ZIP file, and `DOCS_DATASET_SLUG` and `DOCS_DATASET_TITLE` to the slug and title of the copied dataset:

```bash
uv run make-example-package.py <dataset folder> <new slug> <output zip>
```

The capture scripts run one stage at a time:

```bash
node --env-file=test.env import-a-dataset/capture.mjs login
SUBMIT=1 node --env-file=test.env import-a-dataset/capture.mjs upload
SUBMIT=1 node --env-file=test.env import-a-dataset/capture.mjs import
node --env-file=test.env review-and-publish-a-dataset/capture.mjs review
SUBMIT=1 node --env-file=test.env review-and-publish-a-dataset/capture.mjs publish
```

The import stage saves a frame every 4 seconds while the import runs. Copy one of them to `3-running.png`, then delete the others.
