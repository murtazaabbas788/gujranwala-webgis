// Import Gujranwala District Boundary
var gujranwala = ee.FeatureCollection(
  'projects/gbd-labfinal/assets/gujranwala'
);

// STEP 1: Study Area

Map.centerObject(gujranwala, 10);

Map.addLayer(gujranwala.style({
  color: 'red',
  fillColor: '00000000',
  width: 2
}), {}, 'Gujranwala District');

print('Area (km²):',
  gujranwala.geometry().area(1).divide(1e6));
// STEP 2: Import Sentinel-2 Imagery

var S2 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(gujranwala)
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 30));

var S2019 = S2.filterDate('2019-02-01', '2019-04-01');

var S2025 = S2.filterDate('2025-02-01', '2025-04-01');

print('Images 2019:', S2019.size());
print('Images 2025:', S2025.size());
// STEP 3: Cloud Masking and Median Composite

function maskClouds(image) {
  var scl = image.select('SCL');

  var mask = scl.eq(4)
    .or(scl.eq(5))
    .or(scl.eq(6))
    .or(scl.eq(7));

  return image.updateMask(mask);
}

var image2019 = S2019.map(maskClouds)
  .median()
  .clipToCollection(gujranwala);

var image2025 = S2025.map(maskClouds)
  .median()
  .clipToCollection(gujranwala);
// STEP 4: True Colour Visualization

var rgb = {
  bands: ['B4', 'B3', 'B2'],
  min: 0,
  max: 3000
};

Map.addLayer(image2019, rgb, 'True Colour 2019', false);
Map.addLayer(image2025, rgb, 'True Colour 2025', true);
// STEP 5: NDVI Calculation and Visualization

var ndvi2019 = image2019.normalizedDifference(['B8', 'B4'])
  .rename('NDVI');

var ndvi2025 = image2025.normalizedDifference(['B8', 'B4'])
  .rename('NDVI');

var ndviVis = {
  min: -0.2,
  max: 0.8,
  palette: [
    '2166ac',
    'd73027',
    'fdae61',
    'ffffbf',
    'a6d96a',
    '006837'
  ]
};

Map.addLayer(ndvi2019, ndviVis, 'NDVI 2019', false);
Map.addLayer(ndvi2025, ndviVis, 'NDVI 2025', true);
// STEP 6: NDVI Classification

function classifyNDVI(ndvi) {
  return ndvi.multiply(0).add(1)
    .where(ndvi.gte(0), 2)
    .where(ndvi.gte(0.2), 3)
    .where(ndvi.gte(0.4), 4)
    .where(ndvi.gte(0.6), 5)
    .rename('Class')
    .toByte();
}

var class2019 = classifyNDVI(ndvi2019);
var class2025 = classifyNDVI(ndvi2025);

var classVis = {
  min: 1,
  max: 5,
  palette: [
    '2166ac',
    'd73027',
    'fdae61',
    'a6d96a',
    '006837'
  ]
};

Map.addLayer(class2019, classVis, 'NDVI Classes 2019', false);
Map.addLayer(class2025, classVis, 'NDVI Classes 2025', true);
// STEP 6.2: Area Calculation in km²

function calculateArea(image) {

  return ee.Image.pixelArea().divide(1e6)
    .addBands(image)
    .reduceRegion({
      reducer: ee.Reducer.sum().group({
        groupField: 1,
        groupName: 'Class'
      }),
      geometry: gujranwala.geometry(),
      scale: 10,
      crs: 'EPSG:32643',
      maxPixels: 1e13,
      tileScale: 8
    }).get('groups');
}

print('NDVI Class Area 2019 (km²):', calculateArea(class2019));
print('NDVI Class Area 2025 (km²):', calculateArea(class2025));
// STEP 7: NDVI Change Detection

var ndviChange = ndvi2025.subtract(ndvi2019)
  .rename('NDVI_Change');

Map.addLayer(ndviChange, {
  min: -0.5,
  max: 0.5,
  palette: ['b2182b', 'ef8a62', 'ffffbf', 'a6d96a', '006837']
}, 'NDVI Change 2019-2025', false);
// STEP 7.2: Vegetation Change Classification

var changeClass = ndviChange.multiply(0).add(1)
  .where(ndviChange.gte(-0.20), 2)
  .where(ndviChange.gte(-0.05), 3)
  .where(ndviChange.gt(0.05), 4)
  .where(ndviChange.gt(0.20), 5)
  .rename('Class')
  .toByte();

Map.addLayer(changeClass, {
  min: 1,
  max: 5,
  palette: [
    'd7191c',
    'fdae61',
    'ffffbf',
    'a6d96a',
    '006837'
  ]
}, 'Vegetation Change 2019-2025', true);
// STEP 7.3: Vegetation Change Area in km²

print('Vegetation Change Area (km²):',
  calculateArea(changeClass));
// STEP 8: Urban Development Analysis

var DW = ee.ImageCollection('GOOGLE/DYNAMICWORLD/V1')
  .filterBounds(gujranwala)
  .select('label');

var built2019 = DW.filterDate('2019-02-01', '2019-04-01')
  .mode()
  .eq(6)
  .clipToCollection(gujranwala);

var built2025 = DW.filterDate('2025-02-01', '2025-04-01')
  .mode()
  .eq(6)
  .clipToCollection(gujranwala);
// STEP 8.2: Built-up Visualization

Map.addLayer(built2019.selfMask(),
  {palette: ['6a51a3']}, 'Built-up 2019', false);

Map.addLayer(built2025.selfMask(),
  {palette: ['6a51a3']}, 'Built-up 2025', false);
// STEP 8.3: Urban Expansion

var urbanExpansion = built2025.and(built2019.not())
  .rename('Urban_Expansion');

Map.addLayer(urbanExpansion.selfMask(),
  {palette: ['ff00ff']}, 'Urban Expansion 2019-2025', true);
// STEP 8.4: Built-up Area Calculation

var valid = built2019.mask().and(built2025.mask());

function builtArea(image) {
  return ee.Image.pixelArea().divide(1e6)
    .updateMask(image)
    .updateMask(valid)
    .reduceRegion({
      reducer: ee.Reducer.sum(),
      geometry: gujranwala.geometry(),
      scale: 10,
      crs: 'EPSG:32643',
      maxPixels: 1e13,
      tileScale: 8
    }).get('area');
}

print('Built-up Area 2019 (km²):', builtArea(built2019));
print('Built-up Area 2025 (km²):', builtArea(built2025));
print('Urban Expansion (km²):', builtArea(urbanExpansion));
// STEP 9: Vegetation Loss and Urban Expansion

var urbanVegLoss = ndvi2019.gte(0.2)
  .and(ndviChange.lt(-0.05))
  .and(urbanExpansion)
  .rename('Urban_Vegetation_Loss');

Map.addLayer(urbanVegLoss.selfMask(),
  {palette: ['ff0000']},
  'Vegetation Loss with Urban Expansion', true);
// STEP 9.2: Affected Area Calculation

var lossArea = builtArea(urbanVegLoss);

print('Vegetation Loss with Urban Expansion (km²):',
  lossArea);
// STEP 9.3: Percentage Calculation

var expansionArea = builtArea(
  urbanExpansion.updateMask(ndviChange.mask())
);

var lossPercentage = ee.Algorithms.If(
  ee.Number(expansionArea).gt(0),
  ee.Number(lossArea)
    .divide(expansionArea)
    .multiply(100),
  0
);

print('Urban Expansion Associated with Vegetation Loss (%):',
  lossPercentage);
// STEP 10: Final Statistical Summary

function meanNDVI(image) {
  return image.updateMask(ndviChange.mask())
    .reduceRegion({
      reducer: ee.Reducer.mean(),
      geometry: gujranwala.geometry(),
      scale: 10,
      crs: 'EPSG:32643',
      maxPixels: 1e13,
      tileScale: 8
    }).get('NDVI');
}

var mean2019 = meanNDVI(ndvi2019);
var mean2025 = meanNDVI(ndvi2025);

print('Mean NDVI 2019:', mean2019);
print('Mean NDVI 2025:', mean2025);

print('Mean NDVI Change:',
  ee.Number(mean2025).subtract(mean2019));
// STEP 10.2: Total Vegetated Area

function vegetationArea(image) {
  return ee.Image.pixelArea().divide(1e6)
    .updateMask(image)
    .updateMask(ndviChange.mask())
    .reduceRegion({
      reducer: ee.Reducer.sum(),
      geometry: gujranwala.geometry(),
      scale: 10,
      crs: 'EPSG:32643',
      maxPixels: 1e13,
      tileScale: 8
    }).get('area');
}

var veg2019 = vegetationArea(ndvi2019.gte(0.2));
var veg2025 = vegetationArea(ndvi2025.gte(0.2));

print('Vegetated Area 2019 (km²):', veg2019);
print('Vegetated Area 2025 (km²):', veg2025);

print('Net Vegetation Change (km²):',
  ee.Number(veg2025).subtract(veg2019));
// STEP 10.3: Vegetation Change Statistics

var vegLoss = vegetationArea(changeClass.lte(2));
var vegStable = vegetationArea(changeClass.eq(3));
var vegGain = vegetationArea(changeClass.gte(4));

print('Vegetation Decline (km²):', vegLoss);
print('Stable Area (km²):', vegStable);
print('Vegetation Gain (km²):', vegGain);
// STEP 10.4: Percentage Change

var vegChangePercent = ee.Number(veg2025)
  .subtract(veg2019)
  .divide(veg2019)
  .multiply(100);

var builtArea2019 = builtArea(built2019);
var builtArea2025 = builtArea(built2025);

var urbanChangePercent = ee.Number(builtArea2025)
  .subtract(builtArea2019)
  .divide(builtArea2019)
  .multiply(100);

print('Vegetated Area Change (%):', vegChangePercent);
print('Built-up Area Change (%):', urbanChangePercent);
// STEP 10.5: Combined Statistical Summary

var summary = ee.FeatureCollection([
  ee.Feature(null, {
    District: 'Gujranwala',
    Total_Area_km2: gujranwala.geometry().area(1).divide(1e6),
    Mean_NDVI_2019: mean2019,
    Mean_NDVI_2025: mean2025,
    Mean_NDVI_Change: ee.Number(mean2025).subtract(mean2019),
    Vegetation_2019_km2: veg2019,
    Vegetation_2025_km2: veg2025,
    Vegetation_Change_Percent: vegChangePercent,
    NDVI_Decline_km2: vegLoss,
    Stable_Area_km2: vegStable,
    NDVI_Gain_km2: vegGain,
    Builtup_2019_km2: builtArea2019,
    Builtup_2025_km2: builtArea2025,
    Builtup_Change_Percent: urbanChangePercent,
    Urban_Expansion_km2: builtArea(urbanExpansion),
    Urban_Vegetation_Loss_km2: lossArea,
    Urban_Vegetation_Loss_Percent: lossPercentage
  })
]);

print('Final Statistical Summary:', summary);
// STEP 11: Comparative Graphs

summary.first().toDictionary().evaluate(function(data, error) {

  if (error) {
    print('Chart Error:', error);
    return;
  }

  // Graph 1: Mean NDVI Comparison

  print(ui.Chart([
    ['Year', 'Mean NDVI'],
    ['2019', data.Mean_NDVI_2019],
    ['2025', data.Mean_NDVI_2025]
  ]).setChartType('ColumnChart')
    .setOptions({
      title: 'Mean NDVI Comparison (2019–2025)',
      hAxis: {title: 'Year'},
      vAxis: {title: 'Mean NDVI', minValue: 0},
      colors: ['#2E7D32'],
      legend: {position: 'none'}
    }));

  // Graph 2: Vegetated Area Comparison

  print(ui.Chart([
    ['Year', 'Vegetated Area'],
    ['2019', data.Vegetation_2019_km2],
    ['2025', data.Vegetation_2025_km2]
  ]).setChartType('ColumnChart')
    .setOptions({
      title: 'Vegetated Area Comparison (2019–2025)',
      hAxis: {title: 'Year'},
      vAxis: {title: 'Area (km²)', minValue: 0},
      colors: ['#43A047'],
      legend: {position: 'none'}
    }));

  // Graph 3: Built-up Area Comparison

  print(ui.Chart([
    ['Year', 'Built-up Area'],
    ['2019', data.Builtup_2019_km2],
    ['2025', data.Builtup_2025_km2]
  ]).setChartType('ColumnChart')
    .setOptions({
      title: 'Built-up Area Comparison (2019–2025)',
      hAxis: {title: 'Year'},
      vAxis: {title: 'Area (km²)', minValue: 0},
      colors: ['#6A51A3'],
      legend: {position: 'none'}
    }));

  // Graph 4: Vegetation Change Distribution

  print(ui.Chart([
    ['Change Type', 'Area (km²)'],
    ['NDVI Decline', data.NDVI_Decline_km2],
    ['Stable', data.Stable_Area_km2],
    ['NDVI Gain', data.NDVI_Gain_km2]
  ]).setChartType('PieChart')
    .setOptions({
      title: 'Vegetation Change Distribution',
      colors: ['#D7191C', '#FDD835', '#2E7D32'],
      pieSliceText: 'percentage',
      legend: {position: 'bottom'}
    }));

  // Graph 5: Urban Expansion and Vegetation Decline

  print(ui.Chart([
    ['Category', 'Percentage'],
    ['With Vegetation Decline',
      data.Urban_Vegetation_Loss_Percent],
    ['Other Urban Expansion',
      100 - data.Urban_Vegetation_Loss_Percent]
  ]).setChartType('PieChart')
    .setOptions({
      title: 'Urban Expansion and Vegetation Decline',
      colors: ['#D7191C', '#6A51A3'],
      pieHole: 0.45,
      pieSliceText: 'percentage',
      legend: {position: 'bottom'}
    }));

});
// STEP 12: Interactive Grid Generation

var grid = gujranwala.geometry()
  .coveringGrid('EPSG:32643', 1000)
  .map(function(feature) {

    var cell = feature.geometry()
      .intersection(gujranwala.geometry(), 1);

    return ee.Feature(cell, {
      Grid_ID: feature.id(),
      Area_km2: cell.area(1).divide(1e6)
    });

  }).filter(ee.Filter.gt('Area_km2', 0));

Map.addLayer(grid.style({
  color: 'FFFFFF',
  fillColor: '00000000',
  width: 1
}), {}, 'Analysis Grid (1 km)', false);

print('Total Grid Cells:', grid.size());
// STEP 12.3: Prepare Grid Attributes

var gridImage = ee.Image.cat([

  ndvi2019.rename('NDVI_2019'),

  ndvi2025.rename('NDVI_2025'),

  ndviChange.rename('NDVI_Change'),

  built2019.multiply(100).rename('Built_2019'),

  built2025.multiply(100).rename('Built_2025'),

  urbanExpansion.multiply(100).rename('Urban_Gain'),

  changeClass.lte(2).multiply(100)
    .rename('Veg_Loss'),

  urbanVegLoss.multiply(100)
    .rename('Urban_Veg_Loss')

]).updateMask(ndviChange.mask().and(valid));
// STEP 12.4: Grid-wise Zonal Statistics

var gridStats = gridImage.reduceRegions({
  collection: grid,
  reducer: ee.Reducer.mean(),
  scale: 10,
  crs: 'EPSG:32643',
  tileScale: 8
});

print('Grid Statistics:', gridStats.limit(5));
// STEP 13: Export Results for Web GIS

// Export District Boundary

Export.table.toDrive({
  collection: gujranwala,
  description: 'Gujranwala_Boundary',
  folder: 'Gujranwala_WebGIS',
  fileFormat: 'GeoJSON'
});
// Export Interactive Grid

Export.table.toDrive({
  collection: gridStats,
  description: 'Gujranwala_Grid',
  folder: 'Gujranwala_WebGIS',
  fileFormat: 'GeoJSON'
});
// Export Statistical Summary

Export.table.toDrive({
  collection: summary,
  description: 'Gujranwala_Statistics',
  folder: 'Gujranwala_WebGIS',
  fileFormat: 'CSV'
});
// Raster Export Function

function exportRaster(image, name, noData) {

  Export.image.toDrive({
    image: image.unmask(noData, false),
    description: name,
    folder: 'Gujranwala_WebGIS',
    region: gujranwala.geometry().bounds(),
    scale: 10,
    crs: 'EPSG:32643',
    maxPixels: 1e13,
    fileFormat: 'GeoTIFF',
    formatOptions: {
      cloudOptimized: true,
      noData: noData
    }
  });

}
// Export True Colour Images

exportRaster(
  image2019.select(['B4', 'B3', 'B2']).toUint16(),
  'TrueColour_2019', 65535
);

exportRaster(
  image2025.select(['B4', 'B3', 'B2']).toUint16(),
  'TrueColour_2025', 65535
);
// Export NDVI Images

exportRaster(ndvi2019.toFloat(),
  'NDVI_2019', -9999);

exportRaster(ndvi2025.toFloat(),
  'NDVI_2025', -9999);
// Export NDVI Classification

exportRaster(class2019.toByte(),
  'NDVI_Classes_2019', 255);

exportRaster(class2025.toByte(),
  'NDVI_Classes_2025', 255);
// Export Vegetation Change

exportRaster(ndviChange.toFloat(),
  'NDVI_Change', -9999);

exportRaster(changeClass.toByte(),
  'Vegetation_Change', 255);
// Export Built-up Areas

exportRaster(built2019.toByte(),
  'Builtup_2019', 255);

exportRaster(built2025.toByte(),
  'Builtup_2025', 255);

// Export Urban Expansion

exportRaster(urbanExpansion.toByte(),
  'Urban_Expansion', 255);
// Export Vegetation Loss with Urban Expansion

exportRaster(urbanVegLoss.toByte(),
  'Urban_Vegetation_Loss', 255);