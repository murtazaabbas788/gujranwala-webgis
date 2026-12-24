// Display tiles preserve the source grid for analysis in the original GeoTIFFs.
const thematic = {
  TrueColour: ["True colour", [], ["Sentinel-2 · RGB 4/3/2"]],
  NDVI: [
    "NDVI",
    ["2166ac", "d73027", "fdae61", "ffffbf", "a6d96a", "006837"],
    ["−0.2", "0.0", "0.2", "0.4", "0.6", "0.8"],
  ],
  NDVI_Classes: [
    "NDVI classes",
    ["2166ac", "d73027", "fdae61", "a6d96a", "006837"],
    [
      "Negative · < 0",
      "Very low · 0–0.2",
      "Sparse · 0.2–0.4",
      "Moderate · 0.4–0.6",
      "Dense · ≥ 0.6",
    ],
  ],
  Builtup: ["Built-up land", ["6a51a3"], ["Built-up"]],
  NDVI_Change: [
    "NDVI difference",
    ["b2182b", "ef8a62", "ffffbf", "a6d96a", "006837"],
    ["−0.5", "−0.25", "0", "0.25", "0.5"],
  ],
  Vegetation_Change: [
    "Vegetation change",
    ["d7191c", "fdae61", "ffffbf", "a6d96a", "006837"],
    [
      "Decline > 0.20",
      "Decline 0.05–0.20",
      "Stable ±0.05",
      "Gain 0.05–0.20",
      "Gain > 0.20",
    ],
  ],
  Urban_Expansion: ["Urban expansion", ["d01cb6"], ["New built-up land"]],
  Urban_Vegetation_Loss: ["Growth & decline", ["e32323"], ["Overlap"]],
};
let raster = true,
  active = [],
  viewKey = "",
  measuring = "",
  measurePts = [],
  measureLayer;
const pair = (k) =>
  raster
    ? ["TrueColour", "NDVI", "NDVI_Classes", "Builtup"].includes(k)
    : ["NDVI", "Built"].includes(k);
const filename = (y) => (pair(key) ? key + "_" + y : key);
const AtlasLayer = L.TileLayer.extend({
  _isValidTile(p) {
    return atlas[this.options.layerName].includes([p.z, p.x, p.y].join("-"));
  },
  getTileUrl(p) {
    const code = [p.z, p.x, p.y].join("-"),
      name = this.options.layerName;
    if (!atlas[name].includes(code)) return L.Util.emptyImageUrl;
    return window.inlineTiles
      ? inlineTiles[name + "/" + code]
      : "tiles/" + name + "/" + code + ".webp";
  },
});
function rasterDraw() {
  const ids = raster
    ? compare
      ? [filename(2019), filename(2025)]
      : [filename(year)]
    : [];
  if (viewKey !== ids.join("|")) {
    active.forEach((l) => l.remove());
    viewKey = ids.join("|");
    active = ids.map((name) => {
      const l = new AtlasLayer("", {
        tileSize: 1024,
        layerName: name,
        minNativeZoom: 10,
        maxNativeZoom: window.inlineTiles ? 11 : 14,
        maxZoom: 17,
        noWrap: true,
        opacity: alpha,
        keepBuffer: 1,
        bounds: bounds.pad(0.004),
        pane: "study",
        updateWhenIdle: true,
      });
      l.on("tileerror", () =>
        notice(
          "Map tile unavailable. Keep the tiles folder beside index.html.",
        ),
      );
      l.on("loading", () => ($("#busy").hidden = false)).on("load", () =>
        requestAnimationFrame(
          () => ($("#busy").hidden = !active.some((x) => x.isLoading())),
        ),
      );
      return l.addTo(m);
    });
  }
  active.forEach((l) => {
    if (l.options.opacity !== alpha) l.setOpacity(alpha);
  });
  $("#busy").hidden = !active.some((x) => x.isLoading());
  if (raster) cut();
}
function cut() {
  if (active.length !== 2) return;
  const x = (m.getSize().x * $(".split input").value) / 100;
  $("#line").style.left = x + "px";
  const p = m.containerPointToLayerPoint([x, 0]).x;
  active.forEach((l, i) => {
    let el = l.getContainer();
    if (el)
      el.style.clipPath =
        "polygon(" +
        (i ? p : -20000) +
        "px -20000px," +
        (i ? 20000 : p) +
        "px -20000px," +
        (i ? 20000 : p) +
        "px 20000px," +
        (i ? p : -20000) +
        "px 20000px)";
  });
}
function rasterLegend() {
  let [name, palette, labels] = thematic[key];
  let legend = palette.length
    ? labels
        .map(
          (n, i) =>
            '<div><i class=dot style="background:#' +
            palette[i] +
            '"></i>' +
            n +
            "</div>",
        )
        .join("")
    : labels[0];
  if (["NDVI", "NDVI_Change"].includes(key))
    legend =
      '<div class=gradient style="background:linear-gradient(to right,#' +
      palette.join(",#") +
      ')"></div><div class=row>' +
      labels[0] +
      "<span>" +
      labels.at(-1) +
      "</span></div>";
  return (
    "<button id=fold>" +
    name +
    " <span>−</span></button><div><small>" +
    (compare ? "2019 | 2025" : pair(key) ? year : "2019 → 2025") +
    " · " +
    (window.inlineTiles ? "Overview" : "10 m source") +
    "</small><div>" +
    legend +
    "</div></div>"
  );
}
function chooseMode(mode, k) {
  raster = mode;
  key = k;
  filter = null;
  compare = false;
  m.closePopup();
  render();
  tabs(1);
  if (small()) side.classList.remove("show");
}
function rasterPicker() {
  return (
    '<div class="row switch"><button class="' +
    (raster ? "on" : "") +
    '" onclick="chooseMode(true,\'NDVI\')">Imagery</button><button class="' +
    (!raster ? "on" : "") +
    '" onclick="chooseMode(false,\'NDVI\')">1 km grid</button></div>'
  );
}
function rasterMenu() {
  return (
    "<div class=box><h3>Compare years</h3>" +
    Object.keys(thematic)
      .map(
        (k) =>
          (k === "NDVI_Change" ? "<hr><h3>Change · 2019 to 2025</h3>" : "") +
          '<label><input type=radio name=metric value="' +
          k +
          '" ' +
          (k === key ? "checked" : "") +
          "> " +
          thematic[k][0] +
          "</label>",
      )
      .join("") +
    "</div>"
  );
}
function setupMeasure() {
  measureLayer = L.layerGroup().addTo(m);
  $("#ruler").onclick = () => toggleMeasure("distance");
  $("#area").onclick = () => toggleMeasure("area");
  $("#endMeasure").onclick = () => toggleMeasure("");
  $("#undo").onclick = () => {
    measurePts.pop();
    drawMeasure();
  };
  m.on("click", (e) => {
    if (measuring) measureClick(e.latlng);
  });
  m.on("dblclick", () => {
    if (measuring) notice("Click × to clear the measurement");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && measuring) toggleMeasure("");
  });
}
function toggleMeasure(mode) {
  measuring = mode === measuring ? "" : mode;
  measurePts = [];
  m.closePopup();
  $("#measure").hidden = !measuring;
  $("#map").classList.toggle("measuring", !!measuring);
  $("#ruler").classList.toggle("on", measuring === "distance");
  $("#area").classList.toggle("on", measuring === "area");
  if (measuring) m.doubleClickZoom.disable();
  else m.doubleClickZoom.enable();
  drawMeasure();
}
function measureClick(p) {
  measurePts.push(p);
  drawMeasure();
}
function drawMeasure() {
  let pts = measurePts,
    area = measuring === "area",
    n = pts.length;
  measureLayer.clearLayers();
  const style = {
    interactive: false,
    color: "#113b34",
    fillColor: "#ffcf55",
    fillOpacity: 0.4,
    weight: 3,
  };
  if (n > 1)
    (area && n >= 3 ? L.polygon : L.polyline)(pts, style).addTo(measureLayer);
  pts.forEach((p) =>
    L.circleMarker(p, { ...style, fillOpacity: 1, radius: 5 }).addTo(
      measureLayer,
    ),
  );
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[i],
      b = pts[(i + 1) % n];
    if (area)
      sum +=
        (((b.lng - a.lng) * Math.PI) / 180) *
        (Math.sin((a.lat * Math.PI) / 180) + Math.sin((b.lat * Math.PI) / 180));
    else if (i + 1 < n) sum += a.distanceTo(b);
  }
  $("#reading").textContent =
    n < (area ? 3 : 2)
      ? "Click " + (area ? "3+ points for area" : "2+ points for distance")
      : area
        ? "≈ " + fmt((Math.abs(sum) * 6371 ** 2) / 2, 4) + " km²"
        : fmt(sum / 1000, 3) + " km";
}
