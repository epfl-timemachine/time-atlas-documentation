# Technical overview

[Time Atlas documentation](../README.md)

This page explains how data enter the Time Atlas and how other applications can reuse them. It is written for data providers and developers. The full reference is in these repositories and services:

| Topic | Reference |
| --- | --- |
| Data model | [time-atlas-json-schema](https://github.com/epfl-timemachine/time-atlas-json-schema) |
| Data packages | [time-atlas-python](https://github.com/epfl-timemachine/time-atlas-python) |
| Data production workflows | [time-atlas-data-production](https://github.com/epfl-timemachine/time-atlas-data-production) |
| API | [API documentation](https://api.timeatlas.eu/v1/documentation), OpenAPI description in [YAML](https://api.timeatlas.eu/v1/openapi.yaml) and [JSON](https://api.timeatlas.eu/v1/openapi.json) |

## Data model and identifiers

[Concepts](concepts.md) explains records, observations, points of interest, datasets and maps. The RDE JSON schemas define how they are exchanged.

Every entity has a UUID and a stable URL, such as `https://api.timeatlas.eu/v1/historical-records/<uuid>`. Contributors derive the UUIDs from their data as version 5 UUIDs. The Python client does this for them. A corrected dataset imported again therefore keeps the identifiers and URLs of its records. The platform assigns the identifiers of points of interest.

Sources are described by [IIIF Presentation API 3.0](https://iiif.io/api/presentation/3.0/) manifests. A [W3C Web Annotation](https://www.w3.org/TR/annotation-model/) links a record to the region of the page it comes from.

## From a package to published data

Data enter the Time Atlas as data packages of RDE files, IIIF documents and source files. Contributors prepare a package with the Python client, or from their own files with **Modeling** in the Workspace.

An import goes through these stages:

1. **Validation** checks the whole package against the schemas, including the references between entities. When validation fails, nothing is imported and a report lists the errors.
2. **Import** stores the entities in a spatial database and groups the observations into points of interest. New datasets and maps are drafts that only the importing team can see.
3. **Indexing** adds the records to the search index.
4. **Publication** is done by the team after review. It sets the visibility of each dataset and map.

The [user guides](guides/README.md#contribute-data) show these steps in the Workspace. Scripts run the same stages through the API.

## Search, map and images

The map and the record list use the same search index and filters. They show the same records for any combination of place, period, text and dataset. Points of interest and the geometries of vector map layers are served as vector tiles. Raster map layers come from the XYZ, WMS or WMTS service named in the layer.

Images are served through the IIIF Image API, either by the provider or by the Time Atlas image server. The platform applies the visibility rules to every API response, search, vector tile and hosted image. Resources hosted by providers follow the access rules of their service.

## Reuse through the API

The web interface uses the same versioned REST API as external applications. Public data can be read without authentication:

```bash
curl "https://api.timeatlas.eu/v1/historical-records?query=Pistori&bbox=12.30,45.42,12.36,45.45&not_before=1740-01-01&not_after=1749-12-31&per_page=5&page=1"
```

Scripts that import or publish data, or read data that are not public, authenticate with a personal access token. A user creates the token in the web interface and limits it to the abilities it needs. The [Python client](https://github.com/epfl-timemachine/time-atlas-python) wraps the API.

Each record keeps its coordinates, dates, metadata and source references in the response. Its stable URL and its dataset's archival references let readers cite it and credit the people who produced it.
