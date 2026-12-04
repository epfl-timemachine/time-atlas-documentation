# Concepts

[Time Atlas documentation](../README.md)

This page explains the terms used in the Time Atlas and in the [user guides](guides/README.md).

## Records and their place in time and space

A **historical record** is the basic unit of the Time Atlas. It can be a census entry, a parcel in a land register, a historical photograph or information from a scholarly reconstruction. A record keeps the fields of its collection, such as names, functions or archival references.

Each record has a **time span** with a start and an end date. The span can be a documented period or the range in which an uncertain date falls.

An **observation** places a record at a position on the map. A record can have several observations. A postcard showing several landmarks, for example, can have one observation for each landmark. An observation can also be associated with one or more geometries, such as a line tracing a street or a polygon delineating a parcel.

A **point of interest** gathers the observations at the same position. It can bring together records about different people, buildings or events, from different collections.

## Datasets, maps and sources

A **dataset** is a set of records with the same fields, contributed by an institution or a research project. Its configuration sets the labels of the fields, which fields can be searched or filtered, and how the records and their images are shown.

A **map** groups historical map layers. Each layer has its own time span, so the Atlas shows the layers that match the selected period.

A **source** is the document a record comes from, such as a register page or a photograph. Sources are published as IIIF documents. Where a record comes from a particular line or region of a page, a link points to that region.

## Teams, roles and visibility

Every dataset, map, IIIF document and uploaded file belongs to a **team**. A team member has one of three roles:

| Role | Allows |
| --- | --- |
| Administrator | Every action, including deleting data and managing the team and its members. |
| Editor | Reading, uploading, importing, publishing and editing the team's data. |
| Viewer | Reading the team's files and imports, and previewing its drafts. |

The **Workspace** is where teams upload, import and publish their data. See [Open the Workspace](guides/open-the-workspace/README.md).

A dataset or map is either a **draft**, which only its team can see, or published with one of three visibilities:

| Visibility | Who can see the resource |
| --- | --- |
| Team only | Members of the owning team. |
| Logged-in users | Any signed-in user. |
| Public | Everyone. |

Records follow the visibility of their dataset. IIIF documents have their own visibility.
