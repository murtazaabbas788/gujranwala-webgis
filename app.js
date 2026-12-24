"use strict";
const $ = (sel) => document.querySelector(sel),
  all = (sel) => [...document.querySelectorAll(sel)],
  fmt = (n, d = 2) =>
    n.toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    }),
  pct = (n) => fmt(n) + "%",
  s = stats;
const m = L.map("map", {
    zoomControl: false,
    zoomSnap: 0.1,
    zoomAnimation: false,
    minZoom: 7,
    maxZoom: 17,
    attributionControl: true,
  }),
  small = () => innerWidth <= 780;
const bounds = L.geoJSON(district).getBounds();
let fitZoom;
function fit() {
  m.closePopup();
  m.fitBounds(bounds, {
    paddingTopLeft: [15, 75],
    paddingBottomRight: [small() ? 10 : 48, 50],
  });
  fitZoom = m.getZoom();
}
fit();
m.createPane("study").style.cssText = "z-index:350;pointer-events:none";
L.control.scale({ imperial: false }).addTo(m);
let timer, tiles;
function notice(msg) {
  clearTimeout(timer);
  $("#toast").textContent = msg;
  $("#toast").hidden = false;
  timer = setTimeout(() => ($("#toast").hidden = true), 3800);
}
function base() {
  if (tiles) m.removeLayer(tiles);
  let i = $(".base").selectedIndex;
  $("#map").classList.toggle("night", i === 2);
  $("#map").classList.toggle("offline", i === 3);
  if (i === 3) return;
  $("#map").classList.toggle("daylight", i === 0);
  tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  });
  tiles
    .once("tileerror", () => {
      if ($(".base").selectedIndex !== 3)
        notice(
          "Background map unavailable. Local imagery and grid data still work.",
        );
    })
    .addTo(m);
}
$(".base").onchange = base;
base();
const places = [
  ["Gujranwala", 32.1617, 74.1883],
  ["Wazirabad", 32.443, 74.115],
  ["Kamoke", 31.974, 74.224],
  ["Nowshera Virkan", 31.963, 73.973],
  ["Qila Didar Singh", 32.137, 74.009],
  ["Alipur Chatha", 32.267, 73.817],
  ["Ghakhar Mandi", 32.3, 74.15],
];
const labels = L.layerGroup(
  places.map(([name, y, x], i) =>
    L.marker([y, x], {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: "maplabel" + (i ? "" : " city"),
        html: name,
        iconSize: [114, 20],
      }),
    }),
  ),
).addTo(m);
$("#places").innerHTML = places
  .map((p) => '<option value="' + p[0] + '">')
  .join("");
const fields = {
  NDVI: [
    "Mean NDVI",
    [-0.001, 0.2, 0.4, 0.6, 0.8],
    ["#447eb0", "#c86746", "#e9ac62", "#d8d77c", "#81bb67", "#237551"],
    [
      "Below 0",
      "0 – 0.2",
      "0.2 – 0.4",
      "0.4 – 0.6",
      "0.6 – 0.8",
      "0.8 and above",
    ],
  ],
  Built: [
    "Built-up cover",
    [5, 20, 40, 70],
    ["#ece7dc", "#d5bdce", "#ae87b6", "#86569b", "#572973"],
  ],
  NDVI_Change: [
    "NDVI change",
    [-0.2, -0.05, 0.05, 0.2],
    ["#b63d34", "#e68d54", "#f0dfae", "#9ac77b", "#277857"],
    ["High decline", "Decline", "Stable ±0.05", "Gain", "High gain"],
  ],
  Urban_Gain: [
    "New built-up area",
    [1, 5, 15, 30],
    ["#eceadc", "#e6ceac", "#ce9877", "#b26751", "#883934"],
  ],
  Veg_Loss: [
    "NDVI decline",
    [10, 25, 50, 75],
    ["#f5ebd1", "#f5c68b", "#ed9963", "#ce563b", "#922633"],
  ],
  Urban_Veg_Loss: [
    "Growth with decline",
    [1, 5, 15, 30],
    ["#ebeadd", "#f6ce93", "#e58a59", "#d74b3b", "#8a1827"],
  ],
};
fields.NDVI[1][0] = 0;
let key = "NDVI",
  year = 2025,
  compare = false,
  alpha = 0.96,
  mesh = false,
  filter = null,
  tab = 0,
  picked,
  position;
const featureMap = new Map(),
  panel = $("article"),
  side = $("aside");
function prop(k = key, y = year) {
  return ["NDVI", "Built"].includes(k) ? k + "_" + y : k;
}
function color(v) {
  const [, cuts, colors] = fields[key];
  if (key === "NDVI_Change")
    return colors[
      v < -0.2 ? 0 : v < -0.05 ? 1 : v <= 0.05 ? 2 : v <= 0.2 ? 3 : 4
    ];
  return colors[cuts.filter((b) => v >= b).length];
}
function passes(p) {
  return !filter || p[filter.key] >= filter.value;
}
const paint = (left) => (f) => {
  if (raster)
    return {
      fill: true,
      fillOpacity: 0,
      stroke: mesh,
      color: "#243934",
      weight: 0.6,
      opacity: 0.5,
    };
  let p = f.properties,
    v = p[prop(key, compare ? (left ? 2019 : 2025) : year)],
    ok = passes(p);
  return {
    fillColor: color(v),
    fillOpacity: ok ? alpha : 0.065,
    stroke: true,
    color: mesh ? "#163e30" : color(v),
    weight: mesh ? 0.65 : 0.65,
    opacity: ok ? (mesh ? 0.6 : alpha * 0.6) : 0.025,
  };
};
const right = L.canvas({ padding: 0.3 }),
  left = L.canvas({ padding: 0.3 });
const grid = L.geoJSON(cells, {
  renderer: right,
  style: paint(false),
  onEachFeature: (f, l) => {
    featureMap.set(f.properties.Grid_ID, l);
    l.on("click", (e) => inspect(l, e.latlng));
  },
}).addTo(m);
const other = L.geoJSON(cells, {
  renderer: left,
  onEachFeature: (f, l) => l.on("click", (e) => inspect(l, e.latlng)),
  style: paint(true),
});
const border = L.geoJSON(district, {
  interactive: false,
  color: "#174537",
  weight: 2,
  fill: false,
}).addTo(m);
function clip() {
  if (raster) {
    if (compare) cut();
    return;
  }
  if (!compare || !left._container) return;
  const x = (m.getSize().x * $(".split input").value) / 100;
  $("#line").style.left = x + "px";
  const el = left._container;
  right._container.style.clipPath =
    "inset(0 0 0 " +
    Math.max(
      0,
      document.querySelector("#map").getBoundingClientRect().left +
        x -
        right._container.getBoundingClientRect().left,
    ) +
    "px)";

  el.style.clipPath =
    "inset(0 " +
    Math.max(
      0,
      el.getBoundingClientRect().right -
        $("#map").getBoundingClientRect().left -
        x,
    ) +
    "px 0 0)";
}
m.on("move resize zoomend moveend", clip);
$(".split input").oninput = clip;
function render() {
  grid.setStyle(paint(false));
  if (compare && !raster) {
    if (!m.hasLayer(other)) other.addTo(m);
    other.setStyle(paint(true));
    clip();
  } else {
    if (m.hasLayer(other)) m.removeLayer(other);
    right._container.style.clipPath = "";
  }
  rasterDraw();
  $(".split").hidden = $("#line").hidden = !compare;
  all(".tools button").forEach((b, i) =>
    b.classList.toggle(
      "on",
      i === 3
        ? compare
        : i === 4
          ? ["NDVI_Change", "Vegetation_Change"].includes(key)
          : !compare && pair(key) && i === (year === 2019 ? 1 : 2),
    ),
  );
  const [name, cuts, colors, descriptions] = fields[key] || [];
  $(".legend").innerHTML = raster
    ? rasterLegend()
    : "<button id=fold>" +
      name +
      " <span>−</span></button><div><small>" +
      (compare ? "2019 | 2025" : prop() === key ? "2019 → 2025" : year) +
      " · 1 km grid</small>" +
      colors
        .map(
          (v, i) =>
            '<div><i class=dot style="background:' +
            v +
            '"></i>' +
            (descriptions
              ? descriptions[i]
              : (cuts[i - 1] || 0) + "–" + (cuts[i] || 100) + "%") +
            "</div>",
        )
        .join("") +
      (filter ? "<button id=clear>Clear filter ×</button>" : "") +
      "</div>";
  $("#fold").onclick = () => {
    let d = $("#fold").nextSibling;
    d.hidden = !d.hidden;
    $("#fold span").textContent = d.hidden ? "+" : "−";
  };
  if ($("#clear"))
    $("#clear").onclick = () => {
      filter = null;
      render();
      tabs(tab);
    };
}
function setLayer(k, y = year, both = false) {
  key = k;
  year = y;
  compare = both;
  filter = null;
  m.closePopup();
  render();
  if (tab) tabs(1);
  if (small()) side.classList.remove("show");
}
function inspect(l, at) {
  if (measuring && at) return; // The map handles each measurement click once.
  m.closePopup();
  const p = l.feature.properties;
  if (picked) picked.remove();
  picked = L.geoJSON(l.feature, {
    interactive: false,
    weight: 3,
    color: "#102f29",
    fillColor: "#ffc845",
    fillOpacity: 0.35,
  }).addTo(m);
  let rows = [
    ["Mean NDVI", fmt(p.NDVI_2019, 3), fmt(p.NDVI_2025, 3)],
    ["Built-up", pct(p.Built_2019), pct(p.Built_2025)],
  ];
  let html =
    "<div class=tag>1 KM GRID " +
    p.Grid_ID +
    " · " +
    fmt(p.Area_km2, 4) +
    " km²</div><h3>Cell summary</h3><table><tr><th></th><th>2019</th><th>2025</th></tr>" +
    rows
      .map(
        (r) => "<tr>" + r.map((a) => "<td>" + a + "</td>").join("") + "</tr>",
      )
      .join("") +
    "</table><hr>" +
    [
      ["Mean NDVI change", fmt(p.NDVI_Change, 3)],
      ["New built-up", pct(p.Urban_Gain)],
      ["Greenness decline", pct(p.Veg_Loss)],
      ["Growth with decline", pct(p.Urban_Veg_Loss)],
    ]
      .map((a) => "<div class=row>" + a[0] + "<b>" + a[1] + "</b></div>")
      .join("") +
    "<small>Percentages refer to valid cell area.</small>";
  L.popup({
    minWidth: 225,
    maxWidth: 270,
    autoPanPaddingTopLeft: [12, 80],
    autoPanPaddingBottomRight: [15, 45],
  })
    .setLatLng(at || l.getBounds().getCenter())
    .setContent(html)
    .openOn(m);
}
m.on("popupclose", () => {
  if (picked) picked.remove();
});
function findPlace(q) {
  if (measuring) toggleMeasure("");
  q = q.toLowerCase().trim();
  let l = featureMap.get(q.replace(/\s/g, "")),
    p = places.find((a) => a[0].toLowerCase().startsWith(q));
  if (!q || (!l && !p))
    return notice("Choose a listed town or enter a grid ID like 426,3554.");
  side.classList.remove("show");
  m.closePopup();
  if (l) {
    m.setView(l.getBounds().getCenter(), 13, { animate: false });
    inspect(l);
  } else m.setView(p.slice(1), 12);
}
$("#searchForm").onsubmit = (e) => {
  e.preventDefault();
  findPlace($("#search").value);
};
$("#search").onchange = (e) => findPlace(e.target.value);
function bars(title, a, b, unit, col) {
  return (
    "<div class=box><h3>" +
    title +
    "</h3>" +
    [a, b]
      .map(
        (v, i) =>
          '<div title="' +
          v +
          '" class="row bars"><span>' +
          (i ? 2025 : 2019) +
          '</span><div class=bar><div style="width:' +
          (v / Math.max(a, b)) * 100 +
          "%;background:" +
          (i ? col : "#a3b9a5") +
          '"></div></div><b>' +
          fmt(v, unit ? 2 : 3) +
          unit +
          "</b></div>",
      )
      .join("") +
    "<button data-expand>Enlarge ↗</button></div>"
  );
}
function donut(title, items) {
  const total = items.reduce((a, b) => a + b[1], 0);
  let angle = 0;
  const stops = items.map(
    ([n, v, c]) => c + " " + angle + "% " + (angle += (v / total) * 100) + "%",
  );
  return (
    "<div class=box><h3>" +
    title +
    '</h3><div class=row><div class=ring style="background:conic-gradient(' +
    stops.join(",") +
    ')"><b>' +
    fmt((items[0][1] / total) * 100, 1) +
    '%</b></div><div style="flex:1">' +
    items
      .map(
        ([n, v, c]) =>
          '<div class="row bars"><span><i class=dot style="background:' +
          c +
          '"></i>' +
          n +
          "</span><b>" +
          fmt((v / total) * 100, 1) +
          "%</b></div>",
      )
      .join("") +
    "</div></div><p>" +
    items.map(([n, v]) => n + " " + fmt(v)).join(" · ") +
    " km²</p><button data-expand>Enlarge ↗</button></div>"
  );
}
const coverage = s.NDVI_Decline_km2 + s.Stable_Area_km2 + s.NDVI_Gain_km2;
const overlapBase =
  (s.Urban_Vegetation_Loss_km2 * 100) / s.Urban_Vegetation_Loss_Percent;
function dashboard() {
  return `
<div class=tag> <svg aria-hidden="true" class="lucide lucide-map-pin" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" /> </svg>  PUNJAB, PAKISTAN</div><h2>District overview</h2><p>Feb–Mar 2019 & 2025 &nbsp; · &nbsp; ${fmt(s.Total_Area_km2)} km²</p>
<button id=overlap><span>Growth with vegetation decline</span><strong>${fmt(s.Urban_Vegetation_Loss_km2)} <small>km²</small></strong><span class=jump>View overlap on map  <svg aria-hidden="true" class="lucide lucide-arrow-up-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M7 7h10v10" /> <path d="M7 17 17 7" /> </svg> </span></button>
<div class=cards><div class=card><small> <svg aria-hidden="true" class="lucide lucide-leaf" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /> <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /> </svg> Mean NDVI</small><b>${fmt(s.Mean_NDVI_2025, 3)}</b><em>−${fmt(-s.Mean_NDVI_Change, 3)}</em> since 2019</div><div class=card><small> <svg aria-hidden="true" class="lucide lucide-building-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" /> <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /> <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" /> <path d="M10 6h4" /> <path d="M10 10h4" /> <path d="M10 14h4" /> <path d="M10 18h4" /> </svg> Built-up area</small><b>${fmt(s.Builtup_2025_km2, 1)} <small>km²</small></b><em>+${pct(s.Builtup_Change_Percent)}</em> since 2019</div></div>
${donut("Change in greenness", [
  ["Decline", s.NDVI_Decline_km2, "#e56f53"],
  ["Stable", s.Stable_Area_km2, "#eec068"],
  ["Gain", s.NDVI_Gain_km2, "#13987c"],
])}
<button class=green id=compare> <svg aria-hidden="true" class="lucide lucide-columns-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M12 3v18" /> </svg> Compare 2019 and 2025</button>
${bars("Vegetated area", s.Vegetation_2019_km2, s.Vegetation_2025_km2, " km²", "#247452")}
${bars("Built-up area", s.Builtup_2019_km2, s.Builtup_2025_km2, " km²", "#9868ab")}
${bars("Mean NDVI", s.Mean_NDVI_2019, s.Mean_NDVI_2025, "", "#247452")}
${donut("New development", [
  ["With decline", s.Urban_Vegetation_Loss_km2, "#e56f53"],
  ["Other", overlapBase - s.Urban_Vegetation_Loss_km2, "#86569b"],
])}
<p>Based on valid observations. The district totals come from GEE pixel statistics. Select a cell on the map for local values.</p>`;
}
function layers() {
  return `<div class=tag>GOOGLE EARTH ENGINE</div><h2>Map layers</h2>
${rasterPicker()}<p>${raster ? "Select a raster, then use the year buttons above the map. Click any location for its grid summary." : "Compare local statistics in 3,806 clipped cells."}</p>
${raster ? rasterMenu() : gridMenu()}
<div class=box><label>Layer opacity <b id=opacity>${Math.round(alpha * 100)}%</b><input type=range id=fade value=${alpha * 100}></label>
<label><input type=checkbox id=mesh ${mesh ? "checked" : ""}> Grid outlines</label><label><input type=checkbox id=border ${m.hasLayer(border) ? "checked" : ""}> District boundary</label><label><input type=checkbox id=labels ${m.hasLayer(labels) ? "checked" : ""}> Place names</label></div>`;
}
function gridMenu() {
  return `<div class=box>${Object.keys(fields)
    .map(
      (k) =>
        '<label><input type=radio name=metric value="' +
        k +
        '" ' +
        (k === key ? "checked" : "") +
        "> " +
        fields[k][0] +
        "</label>",
    )
    .join("")}</div>`;
}
function analysis() {
  return `<div class=tag>SPATIAL ANALYSIS</div><h2>Find hotspots</h2><p>Highlight cells where the selected activity covers at least the chosen percentage of valid area.</p>
<div class=box><select id=metric aria-label="Choose hotspot measure">${["Urban_Veg_Loss", "Urban_Gain", "Veg_Loss"].map((k) => '<option value="' + k + '" ' + (filter?.key === k ? "selected" : "") + ">" + fields[k][0] + "</option>").join("")}</select><label>Minimum share <b id=threshold>${filter?.value ?? 10}%</b><input type=range id=rate value=${filter?.value ?? 10}></label></div><button class=green id=apply>Highlight matching cells</button><button id=reset>Clear filter</button><div id=results></div><h3 class=sub>LOOK UP A CELL OR TOWN</h3><form id=lookup><input aria-label="Grid ID or city" list=places placeholder="426,3554"><button>Locate</button></form>`;
}
function ranking() {
  if (!filter) return;
  const matches = cells.features
    .map((f) => f.properties)
    .filter(passes)
    .sort((a, b) => b[filter.key] - a[filter.key]);
  $("#results").innerHTML =
    "<h3 class=sub>" +
    matches.length +
    " OF " +
    featureMap.size +
    " CELLS · " +
    filter.value +
    "% OR MORE</h3><p>Top matches by share. Boundary cells can be smaller than 1 km².</p>" +
    matches
      .slice(0, 8)
      .map(
        (p) =>
          '<button class=rank data-cell="' +
          p.Grid_ID +
          '"><span>' +
          p.Grid_ID +
          " · " +
          fmt(p.Area_km2, 3) +
          " km²</span><b>" +
          pct(p[filter.key]) +
          "</b></button>",
      )
      .join("");
}
function tabs(i) {
  tab = i;
  all("nav button").forEach((b, j) => b.classList.toggle("on", i === j));
  panel.innerHTML =
    [dashboard, layers, analysis][i]() +
    '<div class=mobilelinks><button onclick="about()">About the data</button><button onclick="downloads()">Downloads</button></div>';
  if (i === 1) {
    all("[name=metric]").forEach((r) => (r.onchange = () => setLayer(r.value)));
    $("#fade").oninput = (e) => {
      alpha = e.target.value / 100;
      $("#opacity").textContent = e.target.value + "%";
      render();
    };
    $("#mesh").onchange = (e) => {
      mesh = e.target.checked;
      render();
    };
    for (let [selector, l] of [
      ["#border", border],
      ["#labels", labels],
    ])
      $(selector).onchange = (e) =>
        e.target.checked ? l.addTo(m) : l.remove();
  } else if (i === 2) {
    $("#rate").oninput = (e) =>
      ($("#threshold").textContent = e.target.value + "%");
    $("#lookup").onsubmit = (e) => {
      e.preventDefault();
      findPlace($("#lookup input").value);
    };
    $("#apply").onclick = () => {
      raster = false;
      key = $("#metric").value;
      filter = { key, value: +$("#rate").value };
      compare = false;
      m.closePopup();
      render();
      ranking();
      if (small()) side.classList.remove("show");
    };
    $("#reset").onclick = () => {
      filter = null;
      key = "NDVI";
      render();
      tabs(2);
      fit();
    };
    ranking();
  } else {
    $("#overlap").onclick = () => {
      raster = true;
      tabs(1);
      setLayer("Urban_Vegetation_Loss");
    };
    $("#compare").onclick = () => {
      raster = true;
      setLayer("NDVI", 2025, true);
    };
  }
  side.scrollTop = 0;
}
function dialog(html) {
  $("#content").innerHTML = html;
  $("dialog").showModal();
}
function about() {
  dialog(`<div class=tag>MET418 · METHODS & SOURCES</div><h2>Gujranwala District</h2>
<p>By Murtaza bin Abbas · COMSATS University Islamabad</p><p>This project compares urban growth and vegetation across Gujranwala District in February and March of 2019 and 2025. The 12 raster layers use 10 m source pixels, reprojected into web map tiles for display. Pop-ups and hotspot rankings use 3,806 clipped grid cells. Zooming in on a cell does not change its statistics. Labels are approximate town centres.</p>
<h3>Where did vegetation change?</h3>
<p>In the February–March composites, Gujranwala city stands out as a lower-NDVI area surrounded by greener fields. A band of lower greenness also extends southeast towards Kamoke. Red patches on the overlap map cluster along parts of the urban fringe.</p>
<p>For example, in grid cell 426,3554, mean NDVI fell from 0.612 to 0.271 while built-up cover rose from 25.09% to 91.24%. This local change was much greater than the district-wide NDVI drop of 0.012. Crop cycles can also change greenness, so the overlap is evidence of association, not proof of a cause.</p>
<h3>Vegetation</h3><p>February–March Sentinel-2 surface reflectance composites used scenes below 30% cloud cover, retained SCL classes 4–7 and took the median. NDVI = (B8 − B4) / (B8 + B4). Vegetated pixels had NDVI ≥ 0.2.</p>
<p>Decline means a drop greater than 0.05. Gain means a rise greater than 0.05. The grid change map uses mean cell differences, while the decline layer shows the fraction of pixels that declined. Valid NDVI area was ${fmt(coverage)} km². Vegetated area fell by ${fmt(s.Vegetation_2019_km2 - s.Vegetation_2025_km2)} km².</p>
<h3>Development</h3><p>Dynamic World V1 (Google and WRI, CC BY 4.0) supplied the most frequent land cover class in each period. Newly built-up land changed to class 6. Gross expansion was ${fmt(s.Urban_Expansion_km2)} km² and the net increase was ${fmt(s.Builtup_2025_km2 - s.Builtup_2019_km2)} km².</p>
<p>Overlap requires new built-up land, initial NDVI ≥ 0.2 and a drop greater than 0.05. The dashboard percentage uses new development with valid NDVI. Cell percentages use all jointly valid pixels in the cell. Seasonal farming and classification uncertainty can affect the results. Overlap alone cannot prove causation.</p>
<a href="https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED" target="_blank" rel="noopener">Sentinel-2 · Copernicus ↗</a><a href="https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_DYNAMICWORLD_V1" target="_blank" rel="noopener">Dynamic World ↗</a>`);
}
function downloads() {
  dialog(
    "<div class=tag>GOOGLE EARTH ENGINE</div><h2>Download data</h2><p>Original district statistics and spatial layers. Use Print to save a map as PDF.</p>" +
      ["Statistics.csv", "Grid.geojson", "Boundary.geojson"]
        .map(
          (name, i) =>
            '<a download="Gujranwala_' +
            name +
            '" id="file' +
            i +
            '">↓ &nbsp; Gujranwala_' +
            name +
            "</a>",
        )
        .join(""),
  );
  const csv = Object.keys(s);
  [
    window.rawCSV ||
      "District," +
        csv.join(",") +
        "\nGujranwala," +
        Object.values(s).join(","),
    JSON.stringify(cells),
    JSON.stringify(district),
  ].forEach((d, i) => {
    const a = $("#file" + i),
      url = URL.createObjectURL(
        new Blob([d], { type: i ? "application/geo+json" : "text/csv" }),
      );
    a.href = url;
    $("dialog").addEventListener("close", () => URL.revokeObjectURL(url), {
      once: true,
    });
  });
}
$("#theme").onclick = () => document.body.classList.toggle("dark");
$("#close").onclick = () => $("dialog").close();
panel.onclick = (e) => {
  let a = e.target.closest("button");
  if (a?.dataset.cell) findPlace(a.dataset.cell);
  if (a?.hasAttribute("data-expand"))
    dialog(
      "<div class=tag>GUJRANWALA · FEB–MAR 2019 & 2025</div>" +
        a.parentNode.outerHTML,
    );
};
$("#about").onclick = about;
$("#download").onclick = downloads;
all("nav button").forEach((b, i) => (b.onclick = () => tabs(i)));
$("#print").onclick = () => window.print();
$("#mobile").onclick = () => side.classList.toggle("show");
all(".tools button").forEach(
  (b, i) =>
    (b.onclick = () => {
      if (!i) {
        side.classList.toggle("collapsed");
        m.invalidateSize();
        clip();
        return;
      }
      setLayer(
        i === 4
          ? raster
            ? "Vegetation_Change"
            : "NDVI_Change"
          : pair(key)
            ? key
            : "NDVI",
        i === 1 ? 2019 : 2025,
        i === 3,
      );
    }),
);
all(".zoom button").forEach(
  (b, i) =>
    (b.onclick = async () => {
      if (i === 0) m.zoomIn();
      if (i === 1) m.zoomOut();
      if (i === 2) fit();
      if (i === 3) m.locate({ setView: false });
      if (i === 4)
        try {
          if (document.fullscreenElement) await document.exitFullscreen();
          else await document.documentElement.requestFullscreen();
        } catch {
          notice("Fullscreen is unavailable in this browser.");
        }
    }),
);
m.on("locationfound", (e) => {
  if (position) position.remove();
  position = L.circleMarker(e.latlng, {
    radius: 7,
    fillOpacity: 1,
    color: "#367fc6",
  }).addTo(m);
  m.setView(e.latlng, 12);
});
m.on("locationerror", () =>
  notice("Location unavailable. Check browser permissions."),
);
m.on(
  "mousemove",
  (e) =>
    ($("#coords").textContent =
      e.latlng.lat.toFixed(4) + "° N  ·  " + e.latlng.lng.toFixed(4) + "° E"),
);
window.onresize = () => {
  if (small()) side.classList.remove("collapsed");
  m.invalidateSize();
  if (!measuring && !m._popup && m.getZoom() <= fitZoom) fit();
  clip();
};
setupMeasure();
tabs(0);
render();

$("#mini").onsubmit = (e) => {
  e.preventDefault();
  findPlace($("#mini input").value);
};
document.addEventListener("keydown", (e) => {
  if ($("dialog").open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Escape") {
    side.classList.remove("show");
    if (measuring) toggleMeasure("");
    return;
  }
  if (e.key !== "/" || e.target.matches("input,select,textarea")) return;
  e.preventDefault();
  if (small()) side.classList.add("show");
  $(small() ? "#mini input" : "#search").focus();
});
all("button[title]").forEach((b) => b.setAttribute("aria-label", b.title));
