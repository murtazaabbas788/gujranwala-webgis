# Gujranwala | Urban Growth & Vegetation Change

An interactive Web GIS application for exploring urban expansion, vegetation dynamics and land-cover changes in Gujranwala District, Punjab, Pakistan, between 2019 and 2025.

[![Live Web GIS](https://img.shields.io/badge/Live_Web_GIS-Explore_Map-176B52?style=for-the-badge)](https://gujranwala-webgis.vercel.app/)
![Google Earth Engine](https://img.shields.io/badge/Google_Earth_Engine-4285F4?style=for-the-badge)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel)

![Web GIS Dashboard](screenshots/dashboard.png)

## Overview

Urban expansion can significantly influence vegetation cover, agricultural land and environmental conditions. This project investigates the spatial relationship between urban development and vegetation decline in Gujranwala District.

The application integrates satellite imagery, cloud-based geospatial analysis and interactive web mapping to allow users to explore environmental changes at district and neighbourhood scales.

Satellite imagery was processed using Google Earth Engine, while the interactive Web GIS was developed using HTML, CSS, JavaScript and Leaflet.js.

**[Explore the Live Application](https://gujranwala-webgis.vercel.app/)**

## Project Objectives

- Analyse vegetation distribution using the Normalized Difference Vegetation Index (NDVI).
- Compare vegetation conditions between 2019 and 2025.
- Identify newly developed built-up areas.
- Quantify vegetation decline associated with urban expansion.
- Explore spatial variations using an interactive 1 km analysis grid.
- Communicate geospatial findings through an accessible Web GIS application.

## Study Area

| Parameter | Details |
|---|---|
| Location | Gujranwala District, Punjab, Pakistan |
| Study area | 3,626.53 km² |
| Baseline period | February–March 2019 |
| Comparison period | February–March 2025 |
| Satellite imagery | Sentinel-2 Surface Reflectance |
| Spatial resolution | 10 metres |
| Analysis CRS | WGS 84 / UTM Zone 43N |
| EPSG | 32643 |
| Analysis grid | 1 km × 1 km |
| Total grid cells | 3,806 |

All area estimates refer to the district boundary used in this study.

## Key Findings

| Indicator | 2019 | 2025 | Net Change |
|---|---:|---:|---:|
| Mean NDVI | 0.685 | 0.673 | −0.012 |
| Vegetated area | 3,300.46 km² | 3,276.65 km² | −23.82 km² |
| Built-up area | 351.61 km² | 455.57 km² | +103.96 km² |

Net changes were calculated using unrounded analysis values.

### Urban Development

- Built-up area increased by **29.57%**.
- Newly classified built-up land covered **117.42 km²**.
- Net built-up area increased by **103.96 km²**.
- Approximately **63.91 km²** of new development coincided with declining greenness on previously vegetated land.
- This represented **54.42%** of newly built-up land with valid NDVI observations in both periods.

### Vegetation Change

| Change Category | Area | Percentage |
|---|---:|---:|
| Vegetation decline | 945.28 km² | 26.1% |
| Stable vegetation index | 1,825.99 km² | 50.4% |
| Vegetation gain | 852.77 km² | 23.5% |

The results indicate that local vegetation changes were considerably larger than the district-wide average suggests.

The spatial overlap between urban expansion and vegetation decline represents an association. Additional observations would be needed to establish direct causation.

## Application Features

### Interactive Mapping

- Multiple basemaps
- Interactive layer controls
- Dynamic map legends
- Map navigation and zoom controls
- Geographic coordinate display
- District boundary visualization
- City and grid ID search
- Fullscreen map
- Distance measurement
- Map printing

### Temporal Comparison

- Individual 2019 and 2025 map views
- Interactive swipe comparison
- NDVI change visualization
- Vegetation gain and decline mapping
- Urban expansion detection

### Spatial Analysis

- Interactive 1 km analysis grid
- Grid-level zonal statistics
- Attribute-based spatial filtering
- Interactive information pop-ups
- Neighbourhood-level change assessment
- Urban growth and vegetation decline overlap analysis

### Data Visualization

- District-level statistical dashboard
- Comparative charts
- Vegetation change distribution
- Built-up area statistics
- Interactive analytical summaries
- Downloadable project datasets

## Application Preview

### District Dashboard

![District Dashboard](screenshots/dashboard.png)

### Interactive Temporal Comparison

![Temporal Comparison](screenshots/comparison.png)

### Grid-Based Spatial Analysis

![Spatial Analysis](screenshots/analysis.png)

### Vegetation Change Detection

![Vegetation Change](screenshots/vegetation-change.png)

## Geospatial Layers

The application integrates 12 raster layers generated through Google Earth Engine.

| Layer | Description |
|---|---|
| True Colour 2019 | Baseline satellite composite |
| True Colour 2025 | Recent satellite composite |
| NDVI 2019 | Baseline vegetation index |
| NDVI 2025 | Recent vegetation index |
| NDVI Classes 2019 | Classified vegetation conditions |
| NDVI Classes 2025 | Classified vegetation conditions |
| NDVI Change | Continuous difference in NDVI |
| Vegetation Change | Classified vegetation gain and decline |
| Built-up 2019 | Baseline built-up land |
| Built-up 2025 | Recent built-up land |
| Urban Expansion | Newly classified built-up areas |
| Urban Vegetation Loss | New development overlapping vegetation decline |

Additional vector datasets include the district boundary and interactive analysis grid.

## Methodology

### 1. Satellite Image Acquisition

Sentinel-2 Surface Reflectance Harmonized imagery was acquired using Google Earth Engine.

Images were selected from matching seasonal periods to reduce the influence of seasonal vegetation differences.

- Cloud cover threshold below 30%
- 40 images for 2019
- 58 images for 2025
- Scene Classification Layer cloud masking
- Median image compositing

### 2. NDVI Calculation

The Normalized Difference Vegetation Index was calculated using the near-infrared and red bands of Sentinel-2.

$$
NDVI = \frac{NIR - Red}{NIR + Red}
$$

For Sentinel-2 imagery:

$$
NDVI = \frac{B8 - B4}{B8 + B4}
$$

| NDVI Range | Interpretation |
|---|---|
| Below 0 | Water and other negative-index surfaces |
| 0 to below 0.20 | Non-vegetated or sparsely vegetated surfaces |
| 0.20 to below 0.40 | Low vegetation |
| 0.40 to below 0.60 | Moderate vegetation |
| 0.60 and above | Dense vegetation |

Pixels with NDVI values of 0.20 or higher were considered vegetated for area calculations.

### 3. Vegetation Change Detection

NDVI change was calculated by subtracting the 2019 vegetation index from the 2025 vegetation index.

$$
\Delta NDVI = NDVI_{2025} - NDVI_{2019}
$$

| NDVI Difference | Change Category |
|---|---|
| Below −0.20 | High decline |
| −0.20 to below −0.05 | Moderate decline |
| −0.05 to +0.05 | Stable |
| Above +0.05 to +0.20 | Moderate gain |
| Above +0.20 | High gain |

### 4. Urban Expansion Detection

Google Dynamic World V1 was used to identify built-up areas through the most frequent land-cover classification in each observation period.

Built-up land was extracted using class 6.

Urban expansion was identified where a pixel changed from a non-built classification in 2019 to a built-up classification in 2025.

### 5. Urban Expansion and Vegetation Decline

Three conditions were combined to identify areas of interest.

- NDVI in 2019 was at least 0.20.
- NDVI decreased by more than 0.05.
- The pixel was newly classified as built-up in 2025.

The resulting layer highlights locations where urban development coincided with declining vegetation greenness.

### 6. Grid-Based Zonal Statistics

A 1 km analysis grid was generated and clipped to the district boundary.

Each grid cell contains statistical attributes describing:

- Mean NDVI in 2019
- Mean NDVI in 2025
- NDVI change
- Built-up percentage in 2019
- Built-up percentage in 2025
- Urban expansion percentage
- Vegetation decline percentage
- Urban expansion overlapping vegetation decline

### 7. Web GIS Development

Geospatial outputs were exported from Google Earth Engine as GeoTIFF, GeoJSON and CSV files.

Raster datasets were converted into WebP map tiles to improve browser performance and reduce loading times.

Leaflet.js integrates the processed datasets into an interactive mapping interface.

## Technology Stack

| Technology | Purpose |
|---|---|
| Google Earth Engine | Satellite image processing and spatial analysis |
| Sentinel-2 | Multispectral satellite imagery |
| Dynamic World | Land-cover classification |
| HTML5 | Application structure |
| CSS3 | Interface design and responsive layout |
| JavaScript | Application logic and interactivity |
| Leaflet.js | Interactive web mapping |
| GeoJSON | Vector data storage |
| CSV | Statistical data storage |
| WebP | Optimized raster map tiles |
| GitHub | Source code management |
| Vercel | Website deployment |

## Running the Application Locally

### Prerequisites

- A modern web browser
- Python 3 or Visual Studio Code with Live Server
- An internet connection for external basemaps and dependencies

### Option 1 — Python HTTP Server

Clone the repository.

```bash
git clone https://github.com/murtazaabbas788/gujranwala-webgis.git
```

Navigate to the project directory.

```bash
cd gujranwala-webgis
```

Start a local HTTP server.

```bash
python -m http.server 8000
```

Open the following address in your browser.

```text
http://localhost:8000
```

### Option 2 — Visual Studio Code

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html`.
5. Select **Open with Live Server**.

The application uses preprocessed geospatial datasets and does not require a separate database server.

## Google Earth Engine Script

The complete geospatial processing script is available in the `gee` directory.

To reproduce the analysis:

1. Open the Google Earth Engine Code Editor.
2. Upload or import the Gujranwala district boundary.
3. Assign the imported FeatureCollection the variable name `gujranwala`.
4. Open `gee/GEE_script.js`.
5. Copy the script into the Code Editor.
6. Run the analysis.
7. Start the required export tasks.

Google Earth Engine access is required to reproduce the satellite image analysis.

## Limitations

- The analysis compares two seasonal observation periods.
- Agricultural cycles may influence changes in NDVI.
- Land-cover classification contains inherent uncertainty.
- Declining NDVI does not necessarily indicate permanent vegetation removal.
- Grid-level statistics represent aggregated observations.
- Field validation would improve confidence in the identified changes.

## Data Sources and Documentation

- [Sentinel-2 Surface Reflectance Harmonized](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED)
- [Google Dynamic World V1](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_DYNAMICWORLD_V1)
- [Google Earth Engine](https://earthengine.google.com/)
- [Leaflet.js](https://leafletjs.com/)
- [OpenStreetMap](https://www.openstreetmap.org/copyright)

The Gujranwala study boundary was extracted from a Pakistan district boundary dataset.

## Future Improvements

- Multi-year vegetation trend analysis
- Annual urban expansion monitoring
- Additional spectral indices
- Automated satellite imagery updates
- Field-based accuracy assessment
- User-defined study area analysis

## Author

**Murtaza bin Abbas**

BS Remote Sensing and GIS  
COMSATS University Islamabad, Pakistan

- [Live Web GIS](https://gujranwala-webgis.vercel.app/)

---

Developed as an individual academic and geospatial portfolio project for Web GIS Applications (MET418).
