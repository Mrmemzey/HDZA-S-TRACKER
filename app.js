const API_BASE = "https://fortnite-api.com";

const endpoints = [
  { group: "AES", name: "AES Keys", path: "/v2/aes", docs: "https://dash.fortnite-api.com/endpoints/aes", params: [{ name: "keyFormat", type: "select", options: ["hex", "base64"], defaultValue: "hex" }] },
  { group: "Banners", name: "Banners", path: "/v1/banners", docs: "https://dash.fortnite-api.com/endpoints/banners", language: true },
  { group: "Banners", name: "Banner Colors", path: "/v1/banners/colors", docs: "https://dash.fortnite-api.com/endpoints/banners" },
  { group: "Cosmetics", name: "All Cosmetics", path: "/v2/cosmetics", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true },
  { group: "Cosmetics", name: "New Cosmetics", path: "/v2/cosmetics/new", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true },
  { group: "Cosmetics", name: "BR Cosmetics List", path: "/v2/cosmetics/br", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true },
  { group: "Cosmetics", name: "Track Cosmetics List", path: "/v2/cosmetics/tracks", docs: "https://dash.fortnite-api.com/endpoints/cosmetics" },
  { group: "Cosmetics", name: "Instrument Cosmetics List", path: "/v2/cosmetics/instruments", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true },
  { group: "Cosmetics", name: "Car Cosmetics List", path: "/v2/cosmetics/cars", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true },
  { group: "Cosmetics", name: "Lego Cosmetics List", path: "/v2/cosmetics/lego", docs: "https://dash.fortnite-api.com/endpoints/cosmetics" },
  { group: "Cosmetics", name: "Lego Kit Cosmetics List", path: "/v2/cosmetics/lego/kits", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true },
  { group: "Cosmetics", name: "Bean Cosmetics List", path: "/v2/cosmetics/beans", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true },
  { group: "Cosmetics", name: "BR Cosmetic by ID", path: "/v2/cosmetics/br/{cosmeticId}", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true, params: [{ name: "cosmeticId", label: "Cosmetic ID", required: true, defaultValue: "CID_028_Athena_Commando_F" }] },
  { group: "Cosmetics", name: "BR Cosmetic Search", path: "/v2/cosmetics/br/search", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true, params: searchParams(false) },
  { group: "Cosmetics", name: "BR Cosmetics Search", path: "/v2/cosmetics/br/search/all", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true, params: searchParams(false, "Fishstick") },
  { group: "Cosmetics", name: "BR Cosmetics Search by IDs", path: "/v2/cosmetics/br/search/ids", docs: "https://dash.fortnite-api.com/endpoints/cosmetics", language: true, params: [{ name: "id", label: "Cosmetic IDs", required: true, defaultValue: "CID_028_Athena_Commando_F,CID_029_Athena_Commando_F", hint: "Comma-separated IDs" }] },
  { group: "Creator Code", name: "Creator Code", path: "/v2/creatorcode", docs: "https://dash.fortnite-api.com/endpoints/creatorcode", params: [{ name: "name", label: "Creator code", required: true, defaultValue: "Ninja" }] },
  { group: "Map", name: "BR Map", path: "/v1/map", docs: "https://dash.fortnite-api.com/endpoints/map", language: true },
  { group: "News", name: "News", path: "/v2/news", docs: "https://dash.fortnite-api.com/endpoints/news", language: true },
  { group: "News", name: "BR News", path: "/v2/news/br", docs: "https://dash.fortnite-api.com/endpoints/news", language: true },
  { group: "News", name: "STW News", path: "/v2/news/stw", docs: "https://dash.fortnite-api.com/endpoints/news", language: true },
  { group: "News", name: "Creative News", path: "/v2/news/creative", docs: "https://dash.fortnite-api.com/endpoints/news", language: true },
  { group: "Playlists", name: "Playlists", path: "/v1/playlists", docs: "https://dash.fortnite-api.com/endpoints/playlists", language: true },
  { group: "Playlists", name: "Playlist by ID", path: "/v1/playlists/{playlistId}", docs: "https://dash.fortnite-api.com/endpoints/playlists", language: true, params: [{ name: "playlistId", label: "Playlist ID", required: true, defaultValue: "Playlist_DefaultSolo" }] },
  { group: "Shop", name: "Shop", path: "/v2/shop", docs: "https://dash.fortnite-api.com/endpoints/shop", language: true },
  { group: "Stats", name: "BR Stats", path: "/v2/stats/br/v2", docs: "https://dash.fortnite-api.com/endpoints/stats", auth: true, params: [{ name: "name", label: "Player name", required: true }, { name: "accountType", type: "select", options: ["epic", "psn", "xbl"], defaultValue: "epic" }, { name: "timeWindow", type: "select", options: ["lifetime", "season"], defaultValue: "lifetime" }, { name: "image", type: "select", options: ["none", "all", "keyboardMouse", "gamepad", "touch"], defaultValue: "none" }] },
  { group: "Stats", name: "BR Stats by Account ID", path: "/v2/stats/br/v2/{accountId}", docs: "https://dash.fortnite-api.com/endpoints/stats", auth: true, params: [{ name: "accountId", label: "Account ID", required: true }, { name: "timeWindow", type: "select", options: ["lifetime", "season"], defaultValue: "lifetime" }, { name: "image", type: "select", options: ["none", "all", "keyboardMouse", "gamepad", "touch"], defaultValue: "none" }] }
];

const $ = (selector) => document.querySelector(selector);
let selectedEndpoint = endpoints[0];

function searchParams(required, defaultName = "") {
  return [
    { name: "name", label: "Name", required, defaultValue: defaultName },
    { name: "matchMethod", type: "select", options: ["full", "contains", "starts", "ends"], defaultValue: defaultName ? "contains" : "full" },
    { name: "type", label: "Type" },
    { name: "rarity", label: "Rarity" }
  ];
}

function setStatus(message, error = false) {
  $("#apiStatus").textContent = message;
  $("#apiStatus").className = error ? "error" : "";
  $("#lastUpdated").textContent = new Date().toLocaleString();
}

function getApiKey() {
  return $("#apiKey").value.trim();
}

function saveApiKey() {
  const value = getApiKey();
  if (value) {
    localStorage.setItem("hdzaTrackerApiKey", value);
  }
}

function buildUrl(endpoint, values = {}) {
  const language = $("#language")?.value || "en";
  let path = endpoint.path.replace(/\{(\w+)\}/g, (_, key) => encodeURIComponent(values[key] || ""));
  const url = new URL(API_BASE + path);

  if (endpoint.language) {
    url.searchParams.set("language", language);
  }

  for (const param of endpoint.params || []) {
    if (endpoint.path.includes(`{${param.name}}`)) continue;
    const value = values[param.name];
    if (!value) continue;

    if (param.name === "id" && value.includes(",")) {
      value.split(",").map((item) => item.trim()).filter(Boolean).forEach((id) => url.searchParams.append("id", id));
    } else {
      url.searchParams.set(param.name, value);
    }
  }

  return url;
}

async function request(endpoint, values = {}) {
  const headers = {};
  if (endpoint.auth) {
    const key = getApiKey();
    if (!key) throw new Error("This endpoint requires an API key.");
    headers.Authorization = key;
    saveApiKey();
  }

  const response = await fetch(buildUrl(endpoint, values), { headers });
  const json = await response.json().catch(() => ({}));
  if (!response.ok || json.status === 403 || json.status === 404 || json.status === 400) {
    throw new Error(json.error || json.message || `Request failed with ${response.status}`);
  }
  return json;
}

function dataArray(payload) {
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  if (Array.isArray(payload?.data?.entries)) return payload.data.entries;
  if (Array.isArray(payload?.data?.br?.motds)) return payload.data.br.motds;
  if (Array.isArray(payload?.data?.motds)) return payload.data.motds;
  if (Array.isArray(payload?.data?.pois)) return payload.data.pois;
  return [];
}

function firstImage(item) {
  return item?.images?.icon || item?.images?.featured || item?.images?.smallIcon || item?.displayAsset?.url || item?.newDisplayAsset?.renderImages?.[0]?.image || item?.tileImage || item?.image || "";
}

function setLoading(container, label = "Loading") {
  container.innerHTML = `<p class="loading">${label}...</p>`;
}

async function loadFeatured() {
  setStatus("Loading live data");
  setLoading($("#shopItems"), "Loading shop");
  setLoading($("#newsItems"), "Loading news");

  try {
    const [shop, news, map, aes, cosmetics, playlists] = await Promise.all([
      request(endpoints.find((endpoint) => endpoint.name === "Shop")),
      request(endpoints.find((endpoint) => endpoint.name === "BR News")),
      request(endpoints.find((endpoint) => endpoint.name === "BR Map")),
      request(endpoints.find((endpoint) => endpoint.name === "AES Keys")),
      request(endpoints.find((endpoint) => endpoint.name === "BR Cosmetics List")),
      request(endpoints.find((endpoint) => endpoint.name === "Playlists"))
    ]);

    renderShop(shop);
    renderNews(news);
    renderMap(map);
    renderAes(aes);
    $("#cosmeticsCount").textContent = formatNumber(dataArray(cosmetics).length);
    $("#playlistCount").textContent = formatNumber(dataArray(playlists).length);
    setStatus("Live data loaded");
  } catch (error) {
    setStatus(error.message, true);
  }
}

function renderShop(payload) {
  const entries = dataArray(payload).slice(0, 8);
  $("#shopCount").textContent = formatNumber(dataArray(payload).length);
  $("#shopDate").textContent = payload?.data?.date ? new Date(payload.data.date).toLocaleDateString() : "Today";
  $("#shopItems").innerHTML = entries.map((entry) => {
    const item = entry.brItems?.[0] || entry.instruments?.[0] || entry.cars?.[0] || entry.tracks?.[0] || entry.items?.[0] || entry;
    const price = entry.finalPrice || entry.regularPrice || entry.price?.finalPrice || "";
    return cardHtml(item.name || entry.devName || "Shop item", firstImage(item), price ? `${formatNumber(price)} V-Bucks` : item.type?.displayValue || "Shop");
  }).join("");
}

function renderNews(payload) {
  const items = dataArray(payload).slice(0, 4);
  $("#newsItems").innerHTML = items.map((item) => `
    <article class="news-card">
      ${item.image ? `<img src="${escapeAttr(item.image)}" alt="">` : ""}
      <div>
        <strong>${escapeHtml(item.title || "Fortnite news")}</strong>
        <span>${escapeHtml(item.body || item.tabTitle || "Latest update")}</span>
      </div>
    </article>
  `).join("") || "<p>No news items returned.</p>";
}

function renderMap(payload) {
  const data = payload.data || {};
  const pois = data.pois || [];
  $("#poiCount").textContent = formatNumber(pois.length);
  $("#mapMeta").textContent = `${formatNumber(pois.length)} POIs`;
  $("#mapImage").src = data.images?.pois || data.images?.blank || "https://fortnite-api.com/images/map_en.png";
  $("#poiPreview").innerHTML = pois.slice(0, 16).map((poi) => `<span>${escapeHtml(poi.name || "POI")}</span>`).join("");
}

function renderAes(payload) {
  const data = payload.data || {};
  $("#aesKey").textContent = data.mainKey || data.key || "No key returned";
  $("#aesBuild").textContent = data.build || data.updated || "Current Fortnite-API AES payload";
}

function cardHtml(name, image, meta) {
  return `
    <article class="shop-card">
      ${image ? `<img src="${escapeAttr(image)}" alt="">` : ""}
      <div>
        <strong>${escapeHtml(name)}</strong>
        <span>${escapeHtml(String(meta || ""))}</span>
      </div>
    </article>
  `;
}

function renderEndpointList() {
  $("#endpointList").innerHTML = endpoints.map((endpoint, index) => `
    <button class="endpoint-card ${endpoint === selectedEndpoint ? "active" : ""}" type="button" data-index="${index}">
      <strong>${escapeHtml(endpoint.name)}</strong>
      <span>${escapeHtml(endpoint.group)} · ${escapeHtml(endpoint.path)}</span>
    </button>
  `).join("");
}

function selectEndpoint(endpoint) {
  selectedEndpoint = endpoint;
  $("#endpointGroup").textContent = endpoint.group;
  $("#endpointName").textContent = endpoint.name;
  $("#endpointUrl").href = endpoint.docs;
  renderEndpointForm(endpoint);
  renderEndpointList();
  $("#endpointOutput").innerHTML = `<pre>${escapeHtml(buildUrl(endpoint, readEndpointValues()).toString())}</pre>`;
}

function renderEndpointForm(endpoint) {
  const fields = [...(endpoint.params || [])];
  if (endpoint.auth) {
    fields.unshift({ name: "apiKeyMirror", label: "API key", type: "password", defaultValue: getApiKey(), hint: "Used from the Player Lookup key field" });
  }

  $("#endpointForm").innerHTML = fields.map((param) => {
    const label = param.label || toTitle(param.name);
    if (param.type === "select") {
      return `<label>${escapeHtml(label)}<select name="${param.name}">${param.options.map((option) => `<option value="${escapeAttr(option)}" ${option === param.defaultValue ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select></label>`;
    }
    const type = param.type === "password" ? "password" : "text";
    return `<label>${escapeHtml(label)}<input name="${param.name}" type="${type}" value="${escapeAttr(param.defaultValue || "")}" placeholder="${escapeAttr(param.hint || "")}" ${param.required ? "required" : ""}></label>`;
  }).join("") || "<p>No parameters required.</p>";
}

function readEndpointValues() {
  const form = new FormData($("#endpointForm"));
  const values = {};
  for (const [key, value] of form.entries()) {
    if (key === "apiKeyMirror") {
      if (value) $("#apiKey").value = value;
      continue;
    }
    values[key] = String(value).trim();
  }
  return values;
}

async function runSelectedEndpoint() {
  $("#endpointOutput").innerHTML = "<pre class=\"loading\">Running endpoint...</pre>";
  try {
    const values = readEndpointValues();
    const payload = await request(selectedEndpoint, values);
    $("#endpointOutput").innerHTML = previewPayload(payload);
    setStatus(`${selectedEndpoint.name} loaded`);
  } catch (error) {
    $("#endpointOutput").innerHTML = `<pre class="error">${escapeHtml(error.message)}</pre>`;
    setStatus(error.message, true);
  }
}

function previewPayload(payload) {
  const items = dataArray(payload).slice(0, 12);
  const visualItems = items.filter((item) => firstImage(item) || item.image);
  if (visualItems.length) {
    return `<div class="preview-grid">${visualItems.slice(0, 8).map((item) => cardHtml(item.name || item.title || item.id || "Result", firstImage(item) || item.image, item.type?.displayValue || item.rarity?.displayValue || item.id || ""))}</div><pre>${escapeHtml(JSON.stringify(payload, null, 2))}</pre>`;
  }
  return `<pre>${escapeHtml(JSON.stringify(payload, null, 2))}</pre>`;
}

async function fetchStats(event) {
  event.preventDefault();
  $("#statsResult").innerHTML = "<p class=\"loading\">Fetching stats...</p>";

  try {
    const payload = await request(endpoints.find((endpoint) => endpoint.name === "BR Stats"), {
      name: $("#playerName").value.trim(),
      accountType: $("#accountType").value,
      timeWindow: $("#timeWindow").value,
      image: "none"
    });
    renderStats(payload);
    setStatus("Stats loaded");
  } catch (error) {
    $("#statsResult").innerHTML = `<p class="error">${escapeHtml(error.message)}</p>`;
    setStatus(error.message, true);
  }
}

function renderStats(payload) {
  const data = payload.data || {};
  const all = data.stats?.all?.overall || data.stats?.all || {};
  const cards = [
    ["Wins", all.wins],
    ["Matches", all.matches],
    ["Kills", all.kills],
    ["K/D", all.kd],
    ["Win rate", all.winRate ? `${all.winRate}%` : undefined],
    ["Minutes", all.minutesPlayed],
    ["Score", all.score],
    ["Players outlived", all.playersOutlived]
  ];

  $("#statsResult").innerHTML = `
    <div class="stats-grid">
      ${cards.map(([label, value]) => `<article><span class="metric">${escapeHtml(formatStat(value))}</span><span>${escapeHtml(label)}</span></article>`).join("")}
    </div>
  `;
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString();
}

function formatStat(value) {
  if (value === undefined || value === null || value === "") return "--";
  return typeof value === "number" ? value.toLocaleString() : String(value);
}

function toTitle(value) {
  return value.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" }[char]));
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function init() {
  $("#apiKey").value = localStorage.getItem("hdzaTrackerApiKey") || "";
  renderEndpointList();
  selectEndpoint(selectedEndpoint);
  loadFeatured();

  $("#refreshFeatured").addEventListener("click", loadFeatured);
  $("#statsForm").addEventListener("submit", fetchStats);
  $("#endpointList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-index]");
    if (button) selectEndpoint(endpoints[Number(button.dataset.index)]);
  });
  $("#runEndpoint").addEventListener("click", runSelectedEndpoint);
  $("#copyEndpoint").addEventListener("click", async () => {
    const url = buildUrl(selectedEndpoint, readEndpointValues()).toString();
    await navigator.clipboard.writeText(url);
    setStatus("Endpoint URL copied");
  });
  $("#language").addEventListener("change", () => selectEndpoint(selectedEndpoint));
}

document.addEventListener("DOMContentLoaded", init);
