# Japan Trip Map — shared Drive sync (Apps Script bridge)

The site is static (GitHub Pages), so it cannot write to Google Drive by itself.
This tiny Apps Script Web App sits in front of one JSON file in your Drive and
lets every browser read and update the shared plan with no login and no PIN.

## What's in Drive

- Folder: **Japan Trip Map** — https://drive.google.com/drive/folders/1kuCdmWvY_gK0cMVEsKDJSkCC7EnC7Zq9
- File: **japan-trip-state.json** — file ID `1Z7BGGiaAuX9cD32tG9EPmcfdFOW6pNce`
  (https://drive.google.com/file/d/1Z7BGGiaAuX9cD32tG9EPmcfdFOW6pNce/view)

`Code.gs` already has this file ID filled in.

## Deploy in 4 steps (about a minute)

1. Open https://script.google.com and click **New project**. Name it *Japan Trip Map Sync*.
   Delete the sample code, paste the full contents of [`Code.gs`](./Code.gs), and click **Save**.
2. Click **Deploy → New deployment**, then the gear icon → **Web app**.
3. Set **Execute as: Me** (`prateek.parijat@gmail.com`) and **Who has access: Anyone**, then click **Deploy**.
   Approve the permissions prompt (it only needs access to your Drive files and to run as you).
4. Copy the **Web app URL** (it ends in `/exec`) and send it to Travel.
   Travel puts it into `sync-config.js` as `endpoint: "<that URL>"`, and the site switches to live shared sync.

To check it worked, open the `/exec` URL in a browser: it should show the JSON state
(`{"version":1,...}`).

If you edit `Code.gs` later, use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**
so the same `/exec` URL picks up the change.

## How the API works

- `GET <exec URL>` returns the current state JSON.
- `POST <exec URL>` with a `text/plain` body containing JSON `{ "op": "...", ... }`.
  `text/plain` keeps the request a CORS "simple request", so the browser never sends an
  `OPTIONS` preflight (Apps Script cannot answer preflights). Each write takes a script
  lock, re-reads the latest file, applies one change, bumps `version`, updates
  `updatedAt`, writes the file back and returns the new state.

| op | fields | effect |
| --- | --- | --- |
| `assign` | `placeId`, `assignment: { type: "shortlist" \| "day", day?, index? }` | sets `plan[placeId]` |
| `remove` | `placeId` | deletes `plan[placeId]` |
| `bulkMerge` | `plan` (map, or the app's old `{shortlist, days}` shape), `dayCount?` | adds only placeIds missing from the shared plan |
| `clearPlan` | – | `plan = {}` |
| `setDayCount` | `dayCount` | stores the "+ Add Day" count so every device shows the same day picker |
| `requestItinerary` | `note?`, `requestedAt?` | sets `itineraryRequest = { requestedAt, note, selectedCount, status: "pending" }` |
| `setItineraries` | `itineraries: [...]` | replaces `itineraries` and marks a pending request `fulfilled` |

Shared state shape:

```json
{
  "version": 1,
  "updatedAt": "2026-12-28T12:23:12.243Z",
  "plan": { "shibuya-crossing": { "type": "shortlist", "index": 0 } },
  "dayCount": 14,
  "itineraries": [],
  "itineraryRequest": null
}
```

## Publishing itineraries (for Travel)

Travel can write itineraries straight into `japan-trip-state.json` through the Drive
connector, or POST `{"op":"setItineraries","itineraries":[...]}` to the `/exec` URL.
Every open window picks up the change within about 8 seconds.

Itinerary option shape the site renders (all fields optional except `days`):

```json
{
  "id": "option-1",
  "title": "Classic Golden Route",
  "subtitle": "Tokyo → Kyoto → Osaka, relaxed pace",
  "dates": "24 Mar – 5 Apr 2027",
  "durationDays": 13,
  "bestFor": "First visit, cherry blossoms",
  "budgetInr": "₹3.8–4.4 lakh for two",
  "flights": {
    "outbound": { "route": "BLR → NRT", "airline": "…", "flightNo": "…", "depart": "…", "arrive": "…", "fareInr": "…" },
    "return":   { "route": "KIX → BLR", "airline": "…", "flightNo": "…", "depart": "…", "arrive": "…", "fareInr": "…" },
    "note": "Booking note"
  },
  "stays": [ { "city": "Tokyo", "nights": 5, "neighbourhood": "Shinjuku", "suggestion": "Hotel name", "nightlyRateInr": "₹…" } ],
  "days": [ { "day": 1, "date": "24 Mar", "city": "Tokyo", "title": "Arrive", "morning": "…", "afternoon": "…", "evening": "…", "stops": ["shibuya-crossing", { "id": "shibuya-sky" }] } ],
  "skipped": [ { "placeId": "…", "name": "…", "reason": "…" } ],
  "builtFromCount": 24,
  "updatedAt": "2026-12-28T12:00:00Z"
}
```

`stops` entries may be place ids or `{ "id": ..., "name": ... }`; known ids become
clickable chips that open that place's detail card.
