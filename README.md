# Gujranwala | Urban Growth & Vegetation Change

### Interactive Web GIS for Urban Development and Vegetation Monitoring (2019–2025)

[![Live Application](https://img.shields.io/badge/Live_Web_GIS-Explore_Map-176B52?style=for-the-badge&logo=vercel&logoColor=white)](https://gujranwala-webgis.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/murtazaabbas788/gujranwala-webgis)

![Google Earth Engine](https://img.shields.io/badge/Google_Earth_Engine-4285F4?style=flat-square&logo=googleearth&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Sentinel-2](https://img.shields.io/badge/Sentinel--2-10m_Resolution-006699?style=flat-square)
![Status](https://img.shields.io/badge/Status-Deployed-success?style=flat-square)

---

## Overview

Gujranwala Urban Growth & Vegetation Change is an interactive Web GIS application developed to investigate the spatial relationship between urban development and vegetation decline in Gujranwala District, Punjab, Pakistan, between 2019 and 2025.

The project integrates satellite remote sensing, cloud-based geospatial processing, spatial analysis and interactive web mapping to provide a detailed understanding of environmental changes associated with urban expansion.

Satellite imagery was processed through Google Earth Engine using Sentinel-2 Surface Reflectance imagery and Google Dynamic World land-cover classifications. The resulting geospatial datasets were integrated into a browser-based mapping application developed using HTML, CSS, JavaScript and Leaflet.js.

The application allows users to explore temporal changes, compare satellite imagery, investigate vegetation conditions, identify urban expansion and examine neighbourhood-level spatial statistics through an interactive analytical dashboard.

> **Key finding:** Between 2019 and 2025, built-up area increased by 29.57%, while total vegetated area decreased by 0.72%. Approximately 63.91 km² of newly developed land coincided with declining greenness on previously vegetated surfaces.

### Live Application

**[Launch Interactive Web GIS](https://gujranwala-webgis.vercel.app/)**

---

## Table of Contents

- [Project Objectives](#project-objectives)
- [Study Area](#study-area)
- [Key Findings](#key-findings)
- [Application Features](#application-features)
- [Geospatial Layers](#geospatial-layers)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Methodology](#methodology)
- [Spatial Analysis](#spatial-analysis)
- [Project Structure](#project-structure)
- [Data Availability](#data-availability)
- [Installation and Local Setup](#installation-and-local-setup)
- [Google Earth Engine Workflow](#google-earth-engine-workflow)
- [Deployment](#deployment)
- [Limitations](#limitations)
- [Future Improvements](#future-improvements)
- [Data Sources and References](#data-sources-and-references)
- [Author](#author)

---

## Project Objectives

The primary objective of this project is to investigate urban development and its spatial association with vegetation changes through satellite-based remote sensing and interactive Web GIS technologies.

The specific objectives include:

- Analyse vegetation distribution using the Normalized Difference Vegetation Index (NDVI).
- Compare vegetation conditions between 2019 and 2025.
- Identify and quantify urban expansion.
- Evaluate changes in built-up and vegetated areas.
- Identify locations where urban development coincided with vegetation decline.
- Perform grid-based spatial analysis at neighbourhood scale.
- Develop an interactive Web GIS for exploring environmental changes.
- Provide accessible geospatial datasets, statistical summaries and analytical visualizations.
- Establish a reproducible workflow integrating Google Earth Engine and open-source web mapping technologies.

---

## Study Area

Gujranwala is a major industrial and agricultural region in Punjab, Pakistan. The study area includes urban settlements, agricultural land, transportation corridors and surrounding rural landscapes.

The analysis uses a Gujranwala district boundary extracted from a Pakistan administrative boundary dataset.

| Parameter | Description |
|---|---|
| Study area | Gujranwala District |
| Province | Punjab |
| Country | Pakistan |
| Study area extent | 3,626.53 km² |
| Baseline year | 2019 |
| Comparison year | 2025 |
| Analysis period | February–March |
| Temporal interval | 6 years |
| Satellite imagery | Sentinel-2 SR Harmonized |
| Land-cover dataset | Google Dynamic World V1 |
| Analysis resolution | 10 metres |
| Analysis coordinate system | WGS 84 / UTM Zone 43N |
| Analysis EPSG | EPSG:32643 |
| Web mapping projection | Web Mercator (EPSG:3857) |
| Analysis grid | 1 km × 1 km |
| Total analysis grid cells | 3,806 |

All reported area statistics correspond to the district boundary used in this study.

---

## Key Findings

### District-Level Statistical Summary

| Environmental Indicator | 2019 | 2025 | Net Change |
|---|---:|---:|---:|
| Mean NDVI | 0.685 | 0.673 | −0.012 |
| Vegetated area | 3,300.46 km² | 3,276.65 km² | −23.82 km² |
| Built-up area | 351.61 km² | 455.57 km² | +103.96 km² |

*Minor differences may occur due to rounding of displayed values.*

### Urban Development Statistics

| Indicator | Result |
|---|---:|
| Built-up area increase | 29.57% |
| Gross urban expansion | 117.42 km² |
| Net built-up area increase | 103.96 km² |
| Urban expansion overlapping vegetation decline | 63.91 km² |
| Share of valid urban expansion overlapping vegetation decline | 54.42% |

### Vegetation Change Statistics

| Change Category | Area | Percentage |
|---|---:|---:|
| Vegetation decline | 945.28 km² | 26.1% |
| Stable greenness | 1,825.99 km² | 50.4% |
| Vegetation gain | 852.77 km² | 23.5% |
| **Total valid NDVI area** | **3,624.04 km²** | **100%** |

### Spatial Interpretation

The analysis identified substantial urban expansion across Gujranwala District between 2019 and 2025.

Lower NDVI values were generally associated with urban settlements and developed surfaces, while higher vegetation index values were concentrated across agricultural and rural landscapes.

Spatial concentrations of urban development and vegetation decline were observed around Gujranwala city and towards Kamoke.

Although the district-wide reduction in vegetated area was relatively small, neighbourhood-level analysis revealed considerably larger localized environmental changes.

The difference between gross vegetation decline and net vegetated area loss is important. A location can experience a reduction in NDVI while remaining above the vegetation classification threshold. Vegetation gains elsewhere can also offset local losses.

The identified overlap represents a spatial association between urban expansion and vegetation decline. Additional field observations and temporal analysis would be required to establish direct causation.

---

## Application Features

### Interactive Mapping

- Interactive Leaflet-based web map
- Multiple basemap options
- Dynamic raster layer visualization
- Interactive layer controls
- Dynamic legends
- District boundary visualization
- City and settlement labels
- Geographic coordinate display
- Map navigation and zoom controls
- Reset map extent
- Fullscreen map visualization
- Distance measurement
- Map printing and export tools

### Temporal Comparison

- Independent 2019 and 2025 map views
- Interactive swipe comparison
- True-colour satellite imagery comparison
- NDVI comparison
- Classified vegetation comparison
- Built-up area comparison
- Vegetation change visualization
- Urban expansion detection

### Analytical Dashboard

- District-level statistical summaries
- Mean NDVI comparison
- Vegetated area comparison
- Built-up area comparison
- Vegetation change distribution
- Urban expansion statistics
- Interactive charts and graphs
- Enlarged chart visualization
- Environmental change indicators

### Spatial Analysis

- Interactive 1 km analysis grid
- Grid-level zonal statistics
- Attribute-based spatial filtering
- Threshold-based analysis
- Interactive information pop-ups
- Neighbourhood-level environmental assessment
- Urban expansion hotspot exploration
- Vegetation decline assessment
- Urban expansion and vegetation decline overlap analysis

### Search and Exploration

- City and settlement search
- Grid ID search
- Selected grid highlighting
- Automatic navigation to selected locations
- Location-specific statistical information
- Interactive exploration of spatial patterns

### Data Access and Export

- Downloadable geospatial datasets
- District boundary GeoJSON
- Interactive analysis grid GeoJSON
- Statistical CSV download
- Map export functionality
- Print-friendly map output

---

## Geospatial Layers

The application integrates 12 raster layers generated through Google Earth Engine, supported by vector datasets and statistical summaries.

### Raster Layers

| No. | Layer | Description |
|---:|---|---|
| 01 | True Colour 2019 | Baseline Sentinel-2 satellite composite |
| 02 | True Colour 2025 | Recent Sentinel-2 satellite composite |
| 03 | NDVI 2019 | Baseline vegetation index |
| 04 | NDVI 2025 | Recent vegetation index |
| 05 | NDVI Classes 2019 | Classified baseline vegetation conditions |
| 06 | NDVI Classes 2025 | Classified recent vegetation conditions |
| 07 | NDVI Change | Continuous difference in vegetation index |
| 08 | Vegetation Change | Classified vegetation decline, stability and gain |
| 09 | Built-up 2019 | Baseline built-up land |
| 10 | Built-up 2025 | Recent built-up land |
| 11 | Urban Expansion | Newly classified built-up areas |
| 12 | Urban Vegetation Loss | Urban expansion overlapping vegetation decline |

### Vector and Statistical Datasets

| Dataset | Format | Purpose |
|---|---|---|
| Gujranwala Boundary | GeoJSON | Study area boundary |
| Gujranwala Grid | GeoJSON | Interactive grid-based spatial analysis |
| Gujranwala Statistics | CSV | District-level statistical summaries |

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Google Earth Engine | Satellite imagery processing and geospatial analysis |
| Sentinel-2 SR Harmonized | Multispectral satellite imagery |
| Google Dynamic World | Land-cover classification |
| HTML5 | Application structure |
| CSS3 | User interface and responsive styling |
| JavaScript | Application logic and interactivity |
| Leaflet.js | Interactive web mapping |
| GeoJSON | Vector data representation |
| CSV | Statistical data storage |
| GeoTIFF | Original geospatial raster outputs |
| WebP | Optimized raster map tiles |
| Git | Version control |
| GitHub | Source code management |
| Vercel | Application hosting and deployment |

---

## System Architecture

The application follows a static, client-side Web GIS architecture. Computationally intensive satellite image processing and spatial analysis are performed in Google Earth Engine before deployment.

Processed geospatial datasets are subsequently optimized for browser-based visualization and interactive analysis.

```mermaid
flowchart TD
    A[Sentinel-2 Imagery] --> D[Google Earth Engine]
    B[Dynamic World V1] --> D
    C[District Boundary] --> D

    D --> E[Image Preprocessing]
    E --> F[NDVI Analysis]
    E --> G[Urban Expansion Analysis]

    F --> H[Spatial Overlay and Change Detection]
    G --> H

    H --> I[Grid-Based Zonal Statistics]
    H --> J[GeoTIFF Raster Outputs]

    I --> K[GeoJSON and CSV]
    J --> L[Optimized WebP Tiles]

    K --> M[Leaflet Web GIS]
    L --> M

    M --> N[Interactive Dashboard]
    M --> O[Spatial Analysis Tools]
    M --> P[Temporal Comparison]

    N --> Q[Vercel Deployment]
    O --> Q
    P --> Q
```

### Architecture Characteristics

- Cloud-based satellite image processing
- Precomputed spatial statistics
- Browser-based interactive visualization
- Client-side spatial filtering
- Optimized raster tile delivery
- Static website deployment
- Public access without Earth Engine authentication
- No separate application server or spatial database required

The architecture separates satellite image processing from web visualization, allowing users to explore the processed results without repeatedly executing computationally expensive remote sensing operations.

---

## Methodology

### 1. Study Area Preparation

The Gujranwala district polygon was extracted from a Pakistan administrative boundary dataset and imported into Google Earth Engine as a FeatureCollection.

The boundary was used for:

- Filtering satellite imagery
- Clipping image composites
- Calculating district-level statistics
- Generating the spatial analysis grid
- Defining raster export boundaries

### 2. Satellite Imagery Acquisition

Sentinel-2 Surface Reflectance Harmonized imagery was acquired through Google Earth Engine.

**Dataset ID**

```javascript
COPERNICUS/S2_SR_HARMONIZED
```

Matching seasonal observation periods were selected to reduce the influence of seasonal vegetation differences.

| Parameter | 2019 | 2025 |
|---|---|---|
| Start date | 1 February 2019 | 1 February 2025 |
| End date | 31 March 2019 | 31 March 2025 |
| Cloud cover threshold | < 30% | < 30% |
| Available images | 40 | 58 |
| Composite method | Median | Median |

### 3. Cloud Masking and Image Preprocessing

The Sentinel-2 Scene Classification Layer (SCL) was used to reduce cloud and cloud-shadow contamination.

The following SCL classes were retained.

| SCL Value | Surface Category |
|---:|---|
| 4 | Vegetation |
| 5 | Non-vegetated surfaces |
| 6 | Water |
| 7 | Unclassified |

Median composites were generated for both observation periods and clipped to the study area.

### 4. True-Colour Satellite Visualization

True-colour composites were generated using Sentinel-2 visible bands.

| Colour Channel | Sentinel-2 Band |
|---|---|
| Red | B4 |
| Green | B3 |
| Blue | B2 |

These composites provide a visual reference for interpreting urban development, agricultural patterns and landscape changes.

### 5. NDVI Calculation

The Normalized Difference Vegetation Index (NDVI) was calculated to assess vegetation distribution and relative greenness.

$$
NDVI = \frac{NIR - Red}{NIR + Red}
$$

For Sentinel-2 imagery:

$$
NDVI = \frac{B8 - B4}{B8 + B4}
$$

Where:

- **B8** represents near-infrared reflectance.
- **B4** represents red reflectance.

The calculation was implemented in Google Earth Engine.

```javascript
var ndvi2019 = image2019
  .normalizedDifference(['B8', 'B4'])
  .rename('NDVI');

var ndvi2025 = image2025
  .normalizedDifference(['B8', 'B4'])
  .rename('NDVI');
```

NDVI generally ranges from −1 to +1. Higher positive values commonly indicate greater vegetation greenness, while lower values may represent built-up surfaces, exposed soil, sparse vegetation or water.

### 6. NDVI Classification

NDVI values were classified into five categories to simplify spatial interpretation.

| Class | NDVI Range | General Interpretation |
|---:|---|---|
| 1 | NDVI < 0 | Negative vegetation index |
| 2 | 0 ≤ NDVI < 0.20 | Very low vegetation |
| 3 | 0.20 ≤ NDVI < 0.40 | Sparse vegetation |
| 4 | 0.40 ≤ NDVI < 0.60 | Moderate vegetation |
| 5 | NDVI ≥ 0.60 | Dense vegetation |

For vegetated area calculations, pixels with NDVI values greater than or equal to 0.20 were classified as vegetated.

These thresholds are operational definitions used for this study.

### 7. Vegetation Change Detection

Vegetation change was calculated by subtracting the 2019 NDVI values from the corresponding 2025 NDVI values.

$$
\Delta NDVI = NDVI_{2025} - NDVI_{2019}
$$

```javascript
var ndviChange = ndvi2025
  .subtract(ndvi2019)
  .rename('NDVI_Change');
```

The resulting raster was classified into five change categories.

| Class | NDVI Difference | Change Category |
|---:|---|---|
| 1 | ΔNDVI < −0.20 | High decline |
| 2 | −0.20 ≤ ΔNDVI < −0.05 | Moderate decline |
| 3 | −0.05 ≤ ΔNDVI ≤ 0.05 | Stable |
| 4 | 0.05 < ΔNDVI ≤ 0.20 | Moderate gain |
| 5 | ΔNDVI > 0.20 | High gain |

Only pixels with valid NDVI observations in both periods were included in the change analysis.

### 8. Urban Development Analysis

Built-up areas were identified using Google Dynamic World V1.

**Dataset ID**

```javascript
GOOGLE/DYNAMICWORLD/V1
```

The most frequent land-cover label was calculated for each seasonal observation period.

Built-up surfaces were extracted using class 6.

| Dynamic World Class | Land-Cover Category |
|---:|---|
| 0 | Water |
| 1 | Trees |
| 2 | Grass |
| 3 | Flooded vegetation |
| 4 | Crops |
| 5 | Shrub and scrub |
| 6 | Built-up |
| 7 | Bare ground |
| 8 | Snow and ice |

### 9. Urban Expansion Detection

Urban expansion was identified where a pixel changed from a non-built classification in 2019 to a built-up classification in 2025.

```javascript
var urbanExpansion = built2025
  .and(built2019.not())
  .rename('Urban_Expansion');
```

The analysis distinguishes between gross urban expansion and the net increase in built-up area.

- **Gross urban expansion** represents all newly classified built-up pixels.
- **Net built-up change** represents the difference between total built-up area in 2025 and 2019.

### 10. Urban Expansion and Vegetation Decline

A spatial overlay was performed to identify locations where urban expansion coincided with declining vegetation greenness.

Three conditions were applied simultaneously.

1. NDVI in 2019 was greater than or equal to 0.20.
2. NDVI decreased by more than 0.05.
3. The location was newly classified as built-up in 2025.

```javascript
var urbanVegLoss = ndvi2019.gte(0.2)
  .and(ndviChange.lt(-0.05))
  .and(urbanExpansion)
  .rename('Urban_Vegetation_Loss');
```

This approach identified 63.91 km² of newly developed land associated with declining greenness on previously vegetated surfaces.

### 11. Area and Statistical Calculations

Area calculations were performed using Google Earth Engine pixel-area functions and regional reducers.

| Parameter | Configuration |
|---|---|
| Pixel resolution | 10 m |
| Coordinate system | EPSG:32643 |
| Area unit | Square kilometres |
| Maximum pixels | 1 × 10¹³ |
| Tile scale | 8 |

Percentage change was calculated using the following expression.

$$
Percentage\ Change = \frac{Final\ Value - Initial\ Value}{Initial\ Value} \times 100
$$

The analysis produced statistical summaries for:

- Mean NDVI
- Total vegetated area
- Vegetation decline
- Vegetation gain
- Stable greenness
- Built-up area
- Gross urban expansion
- Net built-up change
- Urban expansion overlapping vegetation decline

### 12. Raster Processing and Web Optimization

The analytical raster outputs were initially exported as cloud-optimized GeoTIFF files.

These datasets were subsequently converted into optimized WebP raster tiles for efficient browser-based visualization.

The tile-based approach provides:

- Faster map rendering
- Reduced initial data transfer
- Efficient loading of visible map areas
- Improved interactive navigation
- Support for multiple visualization scales
- Reduced browser memory requirements

Statistical calculations were performed using the original analytical datasets before raster visualization optimization.

---

## Spatial Analysis

### Grid Generation

A regular 1 km × 1 km spatial analysis grid was generated using Google Earth Engine and clipped to the Gujranwala district boundary.

The resulting dataset contains **3,806 analysis cells**.

Grid cells intersecting the district boundary may cover less than one square kilometre.

### Zonal Statistics

Zonal statistics were calculated for each grid cell using valid observations from both study periods.

| Attribute | Description |
|---|---|
| `Grid_ID` | Unique grid identifier |
| `Area_km2` | Grid cell area in square kilometres |
| `NDVI_2019` | Mean NDVI in 2019 |
| `NDVI_2025` | Mean NDVI in 2025 |
| `NDVI_Change` | Mean NDVI difference |
| `Built_2019` | Built-up percentage in 2019 |
| `Built_2025` | Built-up percentage in 2025 |
| `Urban_Gain` | Newly built-up percentage |
| `Veg_Loss` | Percentage experiencing NDVI decline |
| `Urban_Veg_Loss` | Percentage of urban expansion overlapping vegetation decline |

### Interactive Spatial Filtering

The Web GIS allows users to apply thresholds to identify grid cells experiencing different environmental changes.

At a minimum threshold of 10% of valid grid-cell area, the following results were obtained.

| Spatial Analysis | Matching Grid Cells |
|---|---:|
| Urban expansion with vegetation decline | 82 |
| Newly developed built-up area | 283 |
| NDVI decline | 3,563 |

### Example of Neighbourhood-Level Analysis

**Grid ID:** `426,3554`

| Indicator | 2019 | 2025 |
|---|---:|---:|
| Mean NDVI | 0.612 | 0.271 |
| Built-up coverage | 25.09% | 91.24% |

Additional findings:

- NDVI decreased by 0.341.
- Built-up coverage increased by 66.15 percentage points.
- Urban expansion overlapping vegetation decline covered 61.25% of the valid grid-cell area.

This example demonstrates how neighbourhood-level spatial analysis can reveal substantial environmental changes that are less apparent in district-wide statistical averages.

---

## Project Structure

The repository contains the complete static Web GIS application, processed geospatial datasets, raster tiles, supporting libraries and Google Earth Engine processing workflow.

```text
gujranwala-webgis/
│
├── data/
│   └── Spatial datasets and statistical summaries
│
├── gee/
│   └── Google Earth Engine processing script
│
├── tiles/
│   └── Raster tiles for all 12 thematic layers
│
├── vendor/
│   └── Third-party libraries and dependencies
│
├── .gitignore
├── README.md
├── app.js
├── atlas.js
├── exports.js
├── index.html
├── raster.js
└── style.css
```

### File and Directory Description

| File or Directory | Description |
|---|---|
| [`index.html`](index.html) | Main application structure and user interface |
| [`style.css`](style.css) | Application styling, layout and responsive design |
| [`app.js`](app.js) | Core application logic and interactive functionality |
| [`atlas.js`](atlas.js) | Supporting atlas functionality |
| [`raster.js`](raster.js) | Raster visualization and layer management |
| [`exports.js`](exports.js) | Data export and download functionality |
| [`data/`](data/) | Spatial datasets and district-level statistics |
| [`gee/`](gee/) | Google Earth Engine analysis workflow |
| [`tiles/`](tiles/) | Preprocessed raster visualization tiles |
| [`vendor/`](vendor/) | Third-party libraries and local dependencies |
| [`.gitignore`](.gitignore) | Git exclusion configuration |
| [`README.md`](README.md) | Project documentation |

The website uses relative file paths. The existing directory structure should be preserved when running or deploying the application.

---

## Data Availability

This repository includes the processed geospatial datasets required to run the interactive Web GIS application.

| Data Component | Details |
|---|---|
| District boundary | GeoJSON |
| Spatial analysis grid | GeoJSON |
| District statistics | CSV |
| Thematic raster layers | 12 |
| Raster tile files | 1,403 |
| Raster tile directories | 12 |
| Approximate tile storage | 92 MB |
| Spatial analysis cells | 3,806 |
| Processing workflow | Google Earth Engine JavaScript |

The original high-resolution GeoTIFF datasets are excluded from the repository due to their storage requirements.

The Google Earth Engine processing script is provided in the [`gee`](gee/) directory to document and support reproduction of the analytical workflow.

The raster tiles included in this repository are intended for web visualization. Quantitative analysis should use the original analytical raster outputs or the supplied statistical datasets.

---

## Installation and Local Setup

### Prerequisites

- A modern web browser
- Git
- Python 3 or Visual Studio Code with Live Server
- Internet connectivity for external basemaps and online resources

The application does not require a separate backend server, database installation or Google Earth Engine authentication for viewing the published results.

### Method 1 — Python HTTP Server

#### Step 1. Clone the repository

```bash
git clone https://github.com/murtazaabbas788/gujranwala-webgis.git
```

#### Step 2. Navigate to the project directory

```bash
cd gujranwala-webgis
```

#### Step 3. Start a local HTTP server

```bash
python -m http.server 8000
```

Alternatively, on Windows:

```bash
py -m http.server 8000
```

#### Step 4. Open the application

Open the following address in your web browser.

```text
http://localhost:8000
```

### Method 2 — Visual Studio Code

1. Clone or download the repository.
2. Open the `gujranwala-webgis` folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Explore the application in your browser.

> **Important:** Run the project through a local HTTP server. Opening `index.html` directly through the file system may prevent the browser from loading GeoJSON, CSV and other local resources correctly.

---

## Google Earth Engine Workflow

The Google Earth Engine JavaScript workflow is available in the [`gee`](gee/) directory.

### Processing Steps

| Step | Operation |
|---:|---|
| 01 | Study area preparation |
| 02 | Sentinel-2 imagery acquisition |
| 03 | Cloud masking and median composite generation |
| 04 | True-colour visualization |
| 05 | NDVI calculation and visualization |
| 06 | NDVI classification and area calculation |
| 07 | Vegetation change detection |
| 08 | Urban development analysis |
| 09 | Urban expansion and vegetation decline overlay |
| 10 | Statistical summary generation |
| 11 | Comparative graph generation |
| 12 | Interactive grid generation and zonal statistics |
| 13 | Geospatial data export |

### Reproducing the Analysis

1. Open the [Google Earth Engine Code Editor](https://code.earthengine.google.com/).
2. Sign in using an account with Earth Engine access.
3. Import the Gujranwala district boundary as a FeatureCollection.
4. Assign the imported boundary the variable name `gujranwala`.
5. Open the JavaScript processing script from the `gee` directory.
6. Copy the script into the Earth Engine Code Editor.
7. Update any asset references where necessary.
8. Execute the script.
9. Inspect the generated raster layers, statistics and charts.
10. Start the required export tasks.
11. Process the exported GeoTIFF datasets into web-compatible raster tiles to reproduce the visualization workflow.

### Exported Raster Products

```text
TrueColour_2019.tif
TrueColour_2025.tif
NDVI_2019.tif
NDVI_2025.tif
NDVI_Classes_2019.tif
NDVI_Classes_2025.tif
NDVI_Change.tif
Vegetation_Change.tif
Builtup_2019.tif
Builtup_2025.tif
Urban_Expansion.tif
Urban_Vegetation_Loss.tif
```

### Exported Vector and Statistical Products

```text
Gujranwala_Boundary.geojson
Gujranwala_Grid.geojson
Gujranwala_Statistics.csv
```

---

## Deployment

The application is deployed on Vercel as a static Web GIS website.

| Deployment Parameter | Configuration |
|---|---|
| Hosting platform | Vercel |
| Application type | Static Web GIS |
| Entry point | `index.html` |
| Framework | Vanilla JavaScript |
| Mapping library | Leaflet.js |
| Build command | None required |
| Server-side database | None required |
| Source code management | GitHub |
| Access | Public |

### Deploying Your Own Copy

1. Fork or clone this repository.
2. Sign in to [Vercel](https://vercel.com/).
3. Create a new project.
4. Import the repository.
5. Select the **Other** framework preset.
6. Keep the repository root as the project directory.
7. Leave the build command empty.
8. Ensure the complete `tiles`, `data` and `vendor` directories are included.
9. Deploy the application.

### Production Website

**[https://gujranwala-webgis.vercel.app/](https://gujranwala-webgis.vercel.app/)**

---

## Limitations

The following limitations should be considered when interpreting the results.

- The study compares two seasonal observation periods rather than a continuous annual time series.
- Agricultural cycles, irrigation and harvesting practices may influence NDVI values.
- Residual clouds and atmospheric conditions may affect satellite observations.
- Dynamic World land-cover classifications contain inherent classification uncertainty.
- A reduction in NDVI does not necessarily indicate permanent vegetation removal.
- Urban expansion estimates depend on the consistency of built-up classifications across both periods.
- Grid-level statistics represent aggregated observations within each analysis cell.
- Web raster tiles are optimized for visualization and may contain less spatial detail than the original GeoTIFF datasets.
- The study does not include an independent field-based accuracy assessment.

Additional temporal observations and ground-based validation would improve confidence in the identified environmental changes.

---

## Future Improvements

Potential extensions of this project include:

- Annual vegetation monitoring
- Multi-year NDVI time-series analysis
- Automated satellite imagery updates
- Integration of additional spectral indices
- Normalized Difference Built-up Index (NDBI)
- Enhanced Vegetation Index (EVI)
- Land Surface Temperature (LST) analysis
- Machine learning-based land-cover classification
- Urban growth prediction
- User-defined areas of interest
- Advanced spatial query tools
- Field-based accuracy assessment
- Integration with spatial databases and REST APIs
- Automated environmental monitoring reports

---

## Data Sources and References

| Resource | Provider | Documentation |
|---|---|---|
| Sentinel-2 SR Harmonized | Copernicus / ESA | [Dataset](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED) |
| Dynamic World V1 | Google / World Resources Institute | [Dataset](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_DYNAMICWORLD_V1) |
| Google Earth Engine | Google | [Documentation](https://developers.google.com/earth-engine/) |
| NDVI calculation | Google Earth Engine | [Normalized Difference](https://developers.google.com/earth-engine/apidocs/ee-image-normalizeddifference) |
| Leaflet.js | Leaflet | [Documentation](https://leafletjs.com/) |
| OpenStreetMap | OpenStreetMap contributors | [Attribution](https://www.openstreetmap.org/copyright) |
| GeoJSON | IETF | [RFC 7946](https://www.rfc-editor.org/rfc/rfc7946) |
| Vercel | Vercel | [Documentation](https://vercel.com/docs) |

The study area boundary was extracted from a Pakistan administrative district boundary dataset.

## Acknowledgements

This project was developed using publicly available satellite imagery, geospatial datasets and open-source web mapping technologies.

Acknowledgements are extended to:

- European Space Agency (ESA)
- Copernicus Programme
- Google Earth Engine
- Google Dynamic World
- World Resources Institute
- OpenStreetMap contributors
- Leaflet.js contributors

Third-party datasets, libraries and basemap services remain subject to their respective licences and attribution requirements.

---

## Author

### Murtaza bin Abbas

**BS Remote Sensing and GIS**

Department of Remote Sensing and GIS  
COMSATS University Islamabad, Pakistan

[![GitHub](https://img.shields.io/badge/GitHub-murtazaabbas788-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/murtazaabbas788)
[![Live Project](https://img.shields.io/badge/View-Live_Project-176B52?style=for-the-badge&logo=vercel&logoColor=white)](https://gujranwala-webgis.vercel.app/)

---

## Academic Context

| Detail | Information |
|---|---|
| Course | Web GIS Applications |
| Course code | MET418 |
| Project type | Individual academic and portfolio project |
| Research topic | Urban Development and Vegetation Loss |
| Study location | Gujranwala, Pakistan |
| Institution | COMSATS University Islamabad |
| Year | 2026 |

---

<div align="center">

**Gujranwala — Urban Growth & Vegetation Change**

Remote Sensing • GIS • Earth Observation • Web Development

[Live Application](https://gujranwala-webgis.vercel.app/) · [Source Code](https://github.com/murtazaabbas788/gujranwala-webgis) · [Report an Issue](https://github.com/murtazaabbas788/gujranwala-webgis/issues)

Developed by Murtaza bin Abbas

</div>
