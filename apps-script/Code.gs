/**
 * Japan Trip Map — shared database bridge (Google Apps Script Web App).
 *
 * The shared state lives in one JSON file in the "Japan Trip Map" Drive folder:
 *   { version, updatedAt, plan: { placeId: assignment }, dayCount, itineraries, itineraryRequest }
 *
 * GET  ?...            -> returns the current state JSON.
 * POST text/plain body -> { op: "...", ... } applies one atomic change under a
 *                         script lock and returns the updated state JSON.
 *
 * The browser sends POST with Content-Type: text/plain so it stays a CORS
 * "simple request" (no OPTIONS preflight, which Apps Script cannot answer).
 */

const FILE_ID = "1Z7BGGiaAuX9cD32tG9EPmcfdFOW6pNce";

function doGet(e) {
  try {
    const state = readState_();
    return json_(state);
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "";
    let body;
    try {
      body = JSON.parse(raw || "{}");
    } catch (parseErr) {
      return json_({ ok: false, error: "Body is not valid JSON" });
    }
    if (!body || typeof body !== "object" || !body.op) {
      return json_({ ok: false, error: "Missing op" });
    }

    lock.waitLock(10000);
    locked = true;

    const file = DriveApp.getFileById(FILE_ID);
    const state = parseState_(file.getBlob().getDataAsString());
    const result = applyOp_(state, body);
    if (result && result.error) {
      return json_({ ok: false, error: result.error, state: state });
    }

    state.version = (Number(state.version) || 0) + 1;
    state.updatedAt = new Date().toISOString();
    file.setContent(JSON.stringify(state, null, 2));
    return json_(state);
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err) });
  } finally {
    if (locked) lock.releaseLock();
  }
}

// ---------------------------------------------------------------- helpers

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function readState_() {
  return parseState_(DriveApp.getFileById(FILE_ID).getBlob().getDataAsString());
}

function parseState_(text) {
  let state;
  try {
    state = JSON.parse(text || "{}");
  } catch (err) {
    state = {};
  }
  if (!state || typeof state !== "object" || Array.isArray(state)) state = {};
  state.plan = normalizePlan_(state.plan);
  if (!Array.isArray(state.itineraries)) state.itineraries = [];
  if (state.itineraryRequest === undefined) state.itineraryRequest = null;
  if (typeof state.version !== "number") state.version = Number(state.version) || 0;
  return state;
}

function isPlaceId_(id) {
  return typeof id === "string" && id.length > 0 && id.length < 200 && id !== "__proto__" && id !== "constructor" && id !== "prototype";
}

function cleanAssignment_(a) {
  if (!a || typeof a !== "object") return null;
  if (a.type === "shortlist") {
    const out = { type: "shortlist" };
    if (isFiniteNumber_(a.index)) out.index = Math.max(0, Math.floor(Number(a.index)));
    return out;
  }
  if (a.type === "day") {
    const day = Math.floor(Number(a.day));
    if (!(day >= 1 && day <= 60)) return null;
    const out = { type: "day", day: day };
    if (isFiniteNumber_(a.index)) out.index = Math.max(0, Math.floor(Number(a.index)));
    return out;
  }
  return null;
}

function isFiniteNumber_(v) {
  return v !== undefined && v !== null && v !== "" && isFinite(Number(v));
}

// Accepts the canonical map { placeId: {type, day?, index?} } and, defensively,
// the app's older local shape { shortlist: [...], days: { "1": [...] } }.
function normalizePlan_(plan) {
  const out = {};
  if (!plan || typeof plan !== "object") return out;
  if (Array.isArray(plan.shortlist) || (plan.days && typeof plan.days === "object")) {
    const legacy = legacyToMap_(plan);
    for (const k in legacy) out[k] = legacy[k];
    return out;
  }
  for (const id in plan) {
    if (!Object.prototype.hasOwnProperty.call(plan, id) || !isPlaceId_(id)) continue;
    const a = cleanAssignment_(plan[id]);
    if (a) out[id] = a;
  }
  return out;
}

function legacyToMap_(plan) {
  const out = {};
  const days = plan.days && typeof plan.days === "object" ? plan.days : {};
  Object.keys(days).forEach(function (dayKey) {
    const ids = Array.isArray(days[dayKey]) ? days[dayKey] : [];
    const day = Math.floor(Number(dayKey));
    ids.forEach(function (id, i) {
      if (isPlaceId_(id) && day >= 1) out[id] = { type: "day", day: day, index: i };
    });
  });
  (Array.isArray(plan.shortlist) ? plan.shortlist : []).forEach(function (id, i) {
    if (isPlaceId_(id) && !out[id]) out[id] = { type: "shortlist", index: i };
  });
  return out;
}

function applyOp_(state, body) {
  switch (body.op) {
    case "assign": {
      if (!isPlaceId_(body.placeId)) return { error: "Invalid placeId" };
      const a = cleanAssignment_(body.assignment);
      if (!a) return { error: "Invalid assignment" };
      state.plan[body.placeId] = a;
      return null;
    }
    case "remove": {
      if (!isPlaceId_(body.placeId)) return { error: "Invalid placeId" };
      delete state.plan[body.placeId];
      return null;
    }
    case "bulkMerge": {
      let incoming = body.plan;
      if (incoming && typeof incoming === "object" && (Array.isArray(incoming.shortlist) || incoming.days)) {
        incoming = legacyToMap_(incoming);
      }
      if (!incoming || typeof incoming !== "object") return { error: "Invalid plan" };
      Object.keys(incoming).forEach(function (id) {
        if (!isPlaceId_(id)) return;
        if (Object.prototype.hasOwnProperty.call(state.plan, id)) return; // never overwrite shared picks
        const a = cleanAssignment_(incoming[id]);
        if (a) state.plan[id] = a;
      });
      if (isFiniteNumber_(body.dayCount)) {
        state.dayCount = Math.max(Number(state.dayCount) || 14, Math.floor(Number(body.dayCount)));
      }
      return null;
    }
    case "clearPlan": {
      state.plan = {};
      return null;
    }
    case "setDayCount": {
      if (!isFiniteNumber_(body.dayCount)) return { error: "Invalid dayCount" };
      state.dayCount = Math.min(60, Math.max(1, Math.floor(Number(body.dayCount))));
      return null;
    }
    case "requestItinerary": {
      state.itineraryRequest = {
        requestedAt: typeof body.requestedAt === "string" && body.requestedAt ? body.requestedAt : new Date().toISOString(),
        note: typeof body.note === "string" ? body.note.slice(0, 2000) : "",
        selectedCount: Object.keys(state.plan).length,
        status: "pending"
      };
      return null;
    }
    case "setItineraries": {
      if (!Array.isArray(body.itineraries)) return { error: "itineraries must be an array" };
      state.itineraries = body.itineraries;
      if (state.itineraryRequest) {
        state.itineraryRequest.status = "fulfilled";
        state.itineraryRequest.fulfilledAt = new Date().toISOString();
      }
      state.itinerariesUpdatedAt = new Date().toISOString();
      return null;
    }
    default:
      return { error: "Unknown op: " + String(body.op) };
  }
}
