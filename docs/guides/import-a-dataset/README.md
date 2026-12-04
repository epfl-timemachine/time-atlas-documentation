# Import a dataset

[User guides](../README.md)

This guide uploads a data package and imports it. The package is a copy of the Cini photographs of Venice, imported into an example team.

You need Workspace access and the Administrator or Editor role in the team. See [Open the Workspace](../open-the-workspace/README.md) for access, [Teams, roles and visibility](../../concepts.md#teams-roles-and-visibility) for roles, and the [technical overview](../../technical.md#from-a-package-to-published-data) for how to prepare a package. After the import, continue with [Review and publish a dataset](../review-and-publish-a-dataset/README.md).

## Upload the package

![Upload dialog: 1 virtual folder, 2 ZIP archive to extract, 3 Extract and upload](1-upload.png)

Open **Files** under **Ingestions** and select **Upload**.

1. The **virtual folder** is added in front of the path of every uploaded file. Leave it empty when the package already has its own folders.
2. A **ZIP archive** is extracted on the server. You can also select files or a whole folder.
3. **Extract and upload** starts the upload.

![Uploaded package: 1 dataset folder, 2 RDE files, 3 IIIF documents, 4 Upload](1-files.png)

1. Each dataset has its own folder under `datasets`, named after the dataset's slug.
2. The **RDE files** describe the dataset, its historical records and their observations.
3. The `iiif` folder holds the IIIF manifests and collection of the photographs.
4. **Upload** adds more files later.

## Create the import

![New import: 1 selected dataset folder, 2 detected configuration, 3 Edit configuration, 4 Create import](2-new-import.png)

Open **Imports** and select **New import**.

1. Select the **dataset folder**. Everything inside it is included.
2. The **type** and the **dataset slug** are detected from the folder.
3. **Edit configuration** changes them when the detection is wrong.
4. **Create import** opens a confirmation.

![Create this import: 1 Validate and launch automatically, 2 Review, 3 Create import](2-confirm.png)

1. With **Validate and launch automatically**, the import runs to the end unless validation fails. Without it, the import waits on its page until you validate and launch it.
2. **Review** closes the dialog so you can check the selection again.
3. **Create import** creates the import and opens its page.

## Follow the import

![Running import: 1 status, 2 stages, 3 Cancel, 4 a warning in the logs](3-running.png)

1. The **status** changes from Importing to Completed, or to Failed.
2. The **stages** show where the import is: packaging, validation, preparation, import and indexing.
3. **Cancel** stops the import.
4. The **logs** list the events of each stage. A warning does not stop the import but needs to be checked. Here the records refer to building outlines that are not in the package, so those links were skipped.

When validation fails, no entities are imported and the page shows the validation report. Correct the files, upload them again and create a new import.

*Last updated on 2 December 2026.*
