/* Japan Trip Map — 4-Lens Mobile-First Itinerary Planner */
(function () {
  "use strict";

  const PLACES = window.PLACES || [];
  const ITIN_MEDIA = window.ITINERARY_MEDIA || { stopPhotos: {}, options: {}, days: {} };
  const AVAILABLE_THUMBS = new Set(["C1ULyrdP-Kv","C4ik0LXr7Sb","C6yI11dPqBn","C8ZDxWTKkRJ","DDba6kMydB-","DFBUX40I6pr","DFFbM4Oz55R","DFHEd0QKSgI","DFUCxSIybWJ","DFtr8toT0v8","DJ0mloqToO2","DJlpzq_Kgis","DK6Pgb-MvjF","DK7Pu_dvFX_","DKCK_W2zvDF","DKRueXHpUBV","DKZO7YIybIC","DKi_yLozaIb","DL0uXWhzi6i","DL2FiNHyY7o","DL4oUt8zrDr","DL7LchcP-Ba","DL7maOxRblZ","DL9sjPjzexW","DLIufSmxQI-","DLS2eCDzMra","DLUWdG7t12z","DLg-kqKTbX6","DLgnz05yalp","DLrrfnNTXj0","DLzXfS8T88y","DM-czXdyN0-","DMCe-ECyr93","DMDJFFHyAJe","DMO1hQKq6yk","DMPkoObvZJe","DMTSuFlTzfn","DMUwqR8vnUL","DMWl_fPSoEO","DMXbdu1BnHF","DMhIaG2Tg2a","DMkcCyITRFh","DMorDyWvy25","DMwaZfCz-iU","DN20eDz5h1J","DN22ZgH5q5v","DN6ihzDk4Df","DN9sLjrk36g","DNH_Ke7y5a5","DNKJFIJvvV8","DNLlr87Tr8R","DNNfLfeT-yQ","DNRVallzk6P","DNZav41z9dd","DNkRNJEuadB","DNpVmq3p-Jy","DNpuOuuS3D8","DNsiH6lQta8","DNxNFzt5NhX","DNxg4kH4hgv","DO5qgvWCVZG","DOBDDnMAafW","DONozbVj0ZH","DOcxE6VgT42","DOfIF6Xjd-C","DOfqeBdgRiK","DOhis3bjzvF","DOi0-CcEwDn","DOk7rgwEt_e","DOlJwa1ge9O","DOnXI-lgego","DOr_-Pukjrn","DP47QfzkvTC","DP55Cstk-te","DP57xStEbCb","DP8rv6jERpa","DPDVlknjti_","DPLn8AbDJhn","DPNXonrkrNM","DPQkqLOjh6K","DPTZIXHD5ZV","DPWDn6VDKpF","DPk-A4Uklmt","DQ1L_lqkdvD","DQ3ANL8Ejfv","DQ5FZTMEs_1","DQ6vRHsEW5q","DQ9VlReiZOF","DQB-Eo-k8im","DQJPdAsE1MH","DQJRkl4kkRa","DQKvEiVDR1M","DQNu5f4kuNR","DQOfWFZEvYL","DQQ50_fkmQh","DQWOF_nEsJK","DQ_cEDjCXUE","DQ_jB9Hk3uA","DQiR0oBEn75","DQnEBPCk8Bf","DQqRO8CkmG8","DQrB5KVj737","DQrO8WYD1FI","DQwJ4CiEmpg","DR1bwb3D4b3","DR3UB0JFO5H","DR4UOz8E8iE","DR4VBAuD_IL","DRD3nCcksDf","DREpOA6jx_h","DRHAQIAjySt","DRJt8HUkRP5","DRMJsZZE5kn","DRPFTtMkhGM","DRRa2hXEoN5","DRS5WsqEwYh","DRTXtpcFKsk","DRUh3hsD1IU","DRVs2Jcj9b0","DRdpLfjibIp","DRg09yXD2Rz","DRmTSWYEVY8","DRty82LE7xg","DS00x1dEsA6","DS2MHIYksxR","DS2RKDejFKC","DS4ZD7Lj8fO","DS4pk60gZrY","DS6YdHSkrQS","DS8gQwhEyeL","DSCW6iKknof","DSDHR1rkoOH","DSEMvGmEyui","DSEZLZ2ki_a","DSFqaDCEi-3","DSGUKL6j1mf","DSHZ4gUAb2E","DSHhDdvExfT","DSJcSW_E1ka","DSJxeOHEZxd","DSKM_7MERML","DSKOJbvE-pV","DSNJwECCWwb","DSUU4QQiTkU","DSW88g6iaJs","DSZWp5xEl3w","DSZpIr8Eg_D","DSdsuFMksSb","DSeCptpk7pW","DSes2d3E1t1","DSjBad6E797","DSmhxKqErFA","DSq90jYEksi","DSuIrHJkaZa","DSv1BMdkxY8","DSv43S6Eu9O","DSw5L3LD24c","DSwhcjEkiRk","DSwteexERvy","DT-rSuACCTr","DT2jXTxEmEg","DT2nPrOk5oG","DT36Z4sgsgP","DT4BTAHEnof","DT6ZGz8Etmy","DT72OqlCV4P","DT7GpcdkWjt","DT97zUpCW1n","DT9T45QAYmK","DTAFD_vE2rj","DTAQmpqkQr-","DTEYKcyk5IU","DTIE2PeEitw","DTIQJkmEYKf","DTJ3mWhkxe_","DTKEPLGkWck","DTNP9sAEoOf","DTPkzgwkqw6","DTQg8iQE8w_","DTWh3p9k5Uo","DTZU_Crj8Wy","DTaBIEHiS5H","DTbsf5BEix_","DTdV2F4CAbX","DTfYUbhkxbW","DTg2JbyEoX0","DTkiQyNk8sO","DToRptok9ee","DTrYRcHiWzB","DTrp-DJkluR","DTukWFSE3TZ","DTysAs3kshT","DTz33W3j6J2","DU2XzIMieXy","DU4dlVGkioE","DU8Ol44kjm5","DUAiLleEYhS","DUDKmXQko8-","DUDSy2GAUc9","DULAQI6kfKy","DUM2prpgd-g","DUSDQUaEuvS","DUSWVCjEYQm","DUThdspFIHy","DUULOilEsIN","DUWZfalk222","DUZM5-kE881","DUbGQHICfS1","DUgxpTrEXjo","DUhRObVgZ5a","DUnSUkkkmUG","DUnXwpUk_Id","DUnbJnKEmNo","DUpu0ZdE8Ym","DUshS2zkpJp","DUv8mkKk0D0","DUvL7nUkqEk","DUxv3DlEuyE","DV-T1dcAe51","DV0TEvWAFpl","DV0gv6vAYeR","DV3AXuCE5G0","DV5P41aOxrm","DV5m13ME0nS","DV8IQDCj6qi","DVADu9BEjFx","DVAPVQMknj3","DVGe19kEobU","DVGhDpyk3mo","DVGvYigCUNP","DVIxxy6D_2c","DVJYfAxjbJi","DVM3nkkEvgC","DVO9bOPkwC9","DVPAtdSkw_6","DVQWrDhE0WR","DVRsYzRk9pC","DVS7pCcE2DK","DVUae3LEmvF","DVUboc7kflV","DVVsowgkQvC","DVXXBSBErSt","DVYHKqRAAou","DVYmDDAj0gk","DVZWd38jy-6","DVay9X0E0GK","DVbMsAPk3VX","DVfcJ3OEmzn","DVgSFv7kZpA","DVhYJABEt_Y","DVihqVwj2LU","DVku0RgkfGv","DVlK4Dkki8X","DVlMoh9yps1","DVlb3hgkvkq","DVmWXBpk45V","DVn3GoZk9xi","DVnNnOZE2s8","DVssjuOE0wn","DVuYJiZCeol","DW54Z-EisG4","DW8XjCjiU6a","DWBlnMJEgjx","DWD0z0zDiI8","DWDA35_kzAw","DWDHW8clast","DWDNYBWvMVq","DWEacXLEgPe","DWEcubBiSZ_","DWFxpJFgXoS","DWIx6PSkuL7","DWKta82kUF8","DWL5nYgBo_P","DWLe7YCk67X","DWLr1A6EkL-","DWNWyFnD7yx","DWP838eAcgb","DWQ-16aEWX5","DWQtsfVktmg","DWTG239ksVN","DWTUbxzE8BH","DWTUmoxEsxB","DWTn5yTE-WT","DWU7KS8E4IH","DWV1T2fikBr","DWYaGynjGZg","DWYvb7QjRMN","DWbq7J2E1m0","DWceN3wEwP8","DWdkFKzD24F","DWfUhtKCvry","DWi3CVdhcsK","DWkrjffErWe","DWlXOSPShnN","DWm827zAV4n","DWyNEeJE4RF","DX-jdklhjkl","DX6O8RlzThn","DX6Vm-WhNBN","DX9CvMvTW9H","DXBTl4fRKW1","DXEpuzGjwK-","DXJzcmXk3VJ","DXKrMn-k7ZG","DXLR_lXkS3q","DXPHXrhjIvP","DXRi46VDwAv","DXT6OaLDTkv","DXT7shbEmpT","DXWYifVEbQL","DXbfZx_gKLW","DXd37THDtYj","DXeTHxwT5fy","DXgfQRSzxj-","DXgwP_3kosd","DXjrpSSiSzB","DXl0jq9iaGA","DXlw4EmCUZJ","DXmEAB2E3ud","DXo-DVLkvrD","DXoUGaMv_QN","DXq9ao-DiQ7","DXq_ckPkRaD","DXtbRQkTcBv","DXx05h1git6","DXxyOEeQLSe","DXyBIGnPDEh","DXyf59oKlrh","DY0_PnRmx5O","DY4DGIwzfAX","DY4R_eUvU-2","DYD73NhJhhF","DYGk0D6Sx4n","DYJ28tOgfRk","DYJKVF-CLwK","DYJyoP6sp3r","DYLrpPQSBkP","DYMZkxxzkQL","DYMwypIxyrl","DYN7k5ESCMw","DYO5iyjyv-1","DYPP5SOBaIM","DYRcMRgRw3D","DYRfc3MSeZM","DYRyo9ZvfJT","DYUGny1zXEP","DYVV1fHzyfU","DYWLRQKgq4X","DYb1APATcZF","DYcBEHUvvZI","DYdb212Tln5","DYeJHCRxa1S","DYedKNRh3rj","DYhPvXsyjPl","DYi5q8TBb3-","DYjhXG4SBbi","DYmHy2TRFXp","DYoyoaHJqFq","DYozlnStOG7","DYrZOxThmdX","DYrcBUmlZ-Y","DYtGaSmT08B","DYwGWMLKhk7","DYyzInlSH_p","DYzlZ_mvnYw","DZ01kFBThE1","DZ9br-azbM5","DZACWIOTc18","DZASOr8vEfF","DZRhQWWTTja","DZV30zRyneI","DZW8t0ETBSf","DZW_0n1zcg5","DZcgotSTHaj","DZj7Ty8JnGA","DZpK_3uNqgO","DZsAdRrJ_Mf","DZtvPvsxvNA","DZzK-ABPT_Y","Da24oc9TpqC","Da4TrNaPTnS","Da7Wpfvhwpo","Da7dE_aRs6l","DaCcz1nydBf","DaPHFABJ3mB","Dab3KVeRO-2","Dacq-DUhv-H","DapwMs8PLpn","Daxg1JSpJ8C","DazJgpkvXq3","Db-onUTBdmE","DbA8xofTCIH","DbDBY97SyCg","DbIS1UNzdGA","DbLOs-Fhmsg","DbLVDQzgW-5","DbNSMNXTOQU","DbR2A11FJmq","DbV-UT2tnuM","Dbc5MywhsZo","DbnaLfOTzHR","DbssegjTnuU","Dbwa3BWTFZ5","DbxmVTfiH9D","DcFFeC5BTiB","DcLFFWGT002","DcYYhLixrAu","DcnE-TDRQNd","DcvZb9lERQp","DcvaKV8J85L","Dd2zH2qRpU4","Dd3ip9APXF0","Dd8YqdnBlDZ","DdDrDnJT7SO","DdFsSEfRuHc","DdG1u1hSR_l","DdJACf3Tf16","DdNnJc-TXQr","DdVYM5Ik107","Dd_i3Zyznr8","Dddy57mzKya","DdrS21vvfTh","Ddyu6G1JH2D","De08OvZETK_","De0U9l1lVEB","De1FEiSD_dG","De1QULbzRdZ","De1zIWKPlDB","De25zxUu4N8","De7LpK4T2e6","De9TNXXgnDJ","DeCUUqyS9PC","DeHS-6JhsbI","DeIef96Srm0","DeIjgk4hIAt","DeJv3a_yPVm","DeJxhoOPk92","DeLOnxTTlRw","DeLeuahjsZq","DeWzo_dN5h1","DeboxyNsmY9","DeeOmQyjV3r","DeeX6DvzYZv","DeecT9dASqd","Deguf4gBAah","DejJzBIJmCl","DeojZg1oqrq","DepCuKGTcvn","DeqYMfsyPdx","DerASuZS7vb","DetYk80y6zB","Dey-gQCPP_o","DeyF38kPlN6","Df6AP9LvLdn","Df6mRJnz_I1","Df8pfqaDN-_","Df9muUJuZ0r","DfA_f1fDztz","DfB9AfEMYxV","DfBawYSAhfZ","DfEMfChIshB","DfHg4TRxNcC","DfIE4GORrEP","DfN3SsuSQ8n","DfNp7s5xlbm","DfZSpAommez","Df_HhZWRj6o","DfjwNL2jLnX","Dfqx-VPRLZR","DftUIF5p_3N","DfwptvXSLtm","Dfybw4VypI4","DfzNne5zVRe","Dg0C60xziUm","Dg3wXGuh9eu","Dg8BBpftjDv","DgFAxgNEjLv","DgKSmZGIQxo","DgKX8FPPShj","DgTf-FABpom","DggUsyETj5-","DghwfCPJcuN","DgkH5R8RXZG","DgkVRmbNLyM","Dgm42AjN6c7","DgmWlLftFPf","DgorzvfJXmP","DgpChYSMOAh","DgqxjT_hJUm","Dgrk1QvSHRI","DhHom6JRinh","DhHzp7QRpU_","DhMyHsOTL9s","DhShlHYu3VP","DhU-JPIBGx1","DhZ36eptshS","DhZrTglSE7J"]);

  const ZONES = [
    "Tokyo", "Osaka", "Kyoto", "Nara", "Hyogo", "Hiroshima", "Ehime", "Wakayama",
    "Naoshima", "Nagano", "Gifu", "Ishikawa", "Gunma", "Fuji", "Nikko", "Kamakura", "Tochigi",
    "Miyagi", "Hokkaido", "Okinawa", "Fukuoka", "Shiga"
  ];

  const COLORS = {
    Tokyo: "#c84b31",
    Osaka: "#1f6f6a",
    Kyoto: "#7d3c5c",
    Nara: "#a67c2d",
    Hyogo: "#5c4a7a",
    Hiroshima: "#943a4b",
    Ehime: "#7a4458",
    Wakayama: "#2f6b5a",
    Naoshima: "#a84858",
    Nagano: "#3d6b3a",
    Gifu: "#6b7a3a",
    Ishikawa: "#8f6a3b",
    Gunma: "#4f6d8c",
    Fuji: "#2b5f8a",
    Nikko: "#3d6b54",
    Kamakura: "#c4784a",
    Tochigi: "#8a6232",
    Miyagi: "#2f5278",
    Hokkaido: "#4a6488",
    Okinawa: "#1f8a94",
    Fukuoka: "#8c4a32",
    Shiga: "#5a7a55"
  };

  const AREAS = [
    { id: "tokyo", label: "Tokyo+", fullLabel: "Tokyo & nearby", color: "#c84b31", zones: ["Tokyo", "Kamakura", "Nikko", "Tochigi", "Fuji"] },
    { id: "osaka", label: "Osaka+", fullLabel: "Osaka & nearby", color: "#1f6f6a", zones: ["Osaka", "Nara", "Hyogo", "Wakayama"] },
    { id: "kyoto", label: "Kyoto", fullLabel: "Kyoto", color: "#7d3c5c", zones: ["Kyoto"] },
    { id: "nagano", label: "Nagano+", fullLabel: "Nagano & nearby", color: "#3d6b3a", zones: ["Nagano", "Gifu", "Ishikawa", "Gunma"] },
    { id: "hiroshima", label: "Hiroshima+", fullLabel: "Hiroshima & nearby", color: "#943a4b", zones: ["Hiroshima", "Naoshima", "Ehime"] },
    { id: "miyagi", label: "Miyagi", fullLabel: "Miyagi", color: "#2f5278", zones: ["Miyagi"] },
    { id: "other", label: "Other", fullLabel: "Hokkaido, Okinawa & more", color: "#4a6488", zones: ["Hokkaido", "Okinawa", "Fukuoka", "Shiga"] }
  ];

  const EXPERIENCE_META = [
    {
      name: "Culture",
      color: "#7d3c5c",
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h18M5 7v13M19 7v13M2 4h20M8 11h8M12 7v4"/></svg>'
    },
    {
      name: "Food",
      color: "#c84b31",
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3"/></svg>'
    },
    {
      name: "Nature",
      color: "#3d6b3a",
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21h8M12 17v4M12 3L4 17h16L12 3z"/></svg>'
    },
    {
      name: "Local life",
      color: "#2b4570",
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
    },
    {
      name: "Shopping",
      color: "#a67c2d",
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
    },
    {
      name: "Sights",
      color: "#1f6f6a",
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>'
    },
    {
      name: "Stays",
      color: "#5c4a7a",
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 17v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6M2 17h20M4 9V6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v3"/></svg>'
    },
    {
      name: "Animals",
      color: "#943a4b",
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>'
    },
    {
      name: "Getting around",
      color: "#2f5278",
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16M12 3v8M8 19l-2 3M16 19l2 3M8 15h.01M16 15h.01"/></svg>'
    }
  ];

  const KINDS = EXPERIENCE_META.map((e) => e.name);
  const STORAGE_KEY = "japan_trip_plan_v1";

  // ==================== STATE ====================
  const state = {
    tab: "map",                 // mobile: "map" | "locations" | "experiences" | "plan" | "itineraries"
    desktopTab: "locations",    // desktop sidebar: "locations" | "experiences" | "plan" | "itineraries"
    exploreLens: "locations",   // last Explore lens: "locations" | "experiences"
    // Map filters
    area: "all",
    town: "all",
    kind: "all",
    pinFilter: "all",           // "all" | "exact" | "example"
    planFilter: "all",          // "all" | "planned" | "shortlist" | "unplanned"
    query: "",
    dayFocus: null,             // null | "shortlist" | number (1..N)
    // Locations view state
    locationDrill: null,        // null | area.id
    locationKindFilter: "all",  // "all" | kindName
    locationQuery: "",
    // Experiences view state
    experienceDrill: null,      // null | kindName
    experienceAreaFilter: "all",// "all" | area.id
    experienceQuery: "",
    // Selected place & itinerary
    selectedId: null,
    plan: loadPlan(),
    // Legacy mirror of whether the Itineraries tab is showing (kept for history snapshots)
    planSection: "selected",
    itineraries: [],
    itineraryRequest: null,
    itinerariesUpdatedAt: null,
    itineraryOption: 0,
    itinMapRoute: null,         // null | { optionIdx, dayNum, label, stops }
    bloomMode: false            // Sakura Blooming Calendar layer on the map
  };

  function loadPlan() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            dayCount: Math.max(14, Number(parsed.dayCount) || 14),
            shortlist: Array.isArray(parsed.shortlist) ? parsed.shortlist : [],
            days: parsed.days && typeof parsed.days === "object" ? parsed.days : {}
          };
        }
      }
    } catch (_) {}
    return { dayCount: 14, shortlist: [], days: {} };
  }

  function savePlan() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.plan));
    } catch (_) {}
    broadcastLocalPlan();
  }

  // ==================== PLAN HELPERS ====================
  function getPlaceAssignment(placeId) {
    for (const [dayKey, ids] of Object.entries(state.plan.days)) {
      if (Array.isArray(ids) && ids.includes(placeId)) {
        return { type: "day", day: Number(dayKey), index: ids.indexOf(placeId) };
      }
    }
    if (state.plan.shortlist.includes(placeId)) {
      return { type: "shortlist" };
    }
    return { type: "none" };
  }

  function removePlaceFromPlan(placeId) {
    state.plan.shortlist = state.plan.shortlist.filter((id) => id !== placeId);
    for (const dayKey of Object.keys(state.plan.days)) {
      state.plan.days[dayKey] = (state.plan.days[dayKey] || []).filter((id) => id !== placeId);
      if (!state.plan.days[dayKey].length) delete state.plan.days[dayKey];
    }
  }

  function assignPlace(placeId, target) {
    removePlaceFromPlan(placeId);
    if (target === "shortlist") {
      state.plan.shortlist.push(placeId);
    } else if (target && target.startsWith("day:")) {
      const dayNum = Number(target.slice(4));
      if (!state.plan.days[dayNum]) state.plan.days[dayNum] = [];
      state.plan.days[dayNum].push(placeId);
      if (dayNum > state.plan.dayCount) state.plan.dayCount = dayNum;
    }
    savePlan();
    updateAll();
    syncSendAssignment(placeId);
  }

  function moveInDay(dayNum, placeId, delta) {
    const arr = state.plan.days[dayNum];
    if (!arr) return;
    const idx = arr.indexOf(placeId);
    const nextIdx = idx + delta;
    if (idx < 0 || nextIdx < 0 || nextIdx >= arr.length) return;
    [arr[idx], arr[nextIdx]] = [arr[nextIdx], arr[idx]];
    savePlan();
    updateAll();
    syncSendDayOrder(dayNum);
  }

  function getPlanStats() {
    let dayPlaces = 0;
    let activeDays = 0;
    for (const ids of Object.values(state.plan.days)) {
      if (Array.isArray(ids) && ids.length) {
        activeDays++;
        dayPlaces += ids.length;
      }
    }
    const shortlist = state.plan.shortlist.length;
    return { dayPlaces, shortlist, activeDays, total: dayPlaces + shortlist };
  }

  function countPlannedIn(list) {
    let n = 0;
    for (const p of list) {
      if (getPlaceAssignment(p.id).type !== "none") n++;
    }
    return n;
  }

  // ==================== DATA HELPERS ====================
  const placeById = new Map(PLACES.map((p) => [p.id, p]));

  function areaById(id) {
    return AREAS.find((a) => a.id === id) || null;
  }

  function areaForZone(zoneName) {
    return AREAS.find((a) => a.zones.includes(zoneName)) || AREAS[AREAS.length - 1];
  }

  function townKey(place) {
    return place.town || "__none__";
  }

  const REEL_FALLBACK_SVG = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"></rect><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>';
  const REEL_FALLBACK_HTML = '<span class="reel-fallback">' + REEL_FALLBACK_SVG + '</span>';
  window.REEL_FALLBACK_HTML = REEL_FALLBACK_HTML;

  function reelCode(url) {
    const m = String(url || "").match(/\/reel\/([^/?#]+)/);
    return m ? m[1] : "";
  }

  function youtubeId(url) {
    const m = String(url || "").match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  }

  // Local cover image for a video card: thumbs/<code>.jpg for Instagram,
  // thumbs/yt-<id>.jpg for a verified YouTube replacement video.
  function reelThumbPath(url) {
    const yt = youtubeId(url);
    if (yt) return "thumbs/yt-" + yt + ".jpg";
    const code = reelCode(url);
    return code && AVAILABLE_THUMBS.has(code) ? "thumbs/" + code + ".jpg" : "";
  }

  function getPrimaryThumb(place) {
    if (!place) return null;
    if (place.hero) return place.hero;
    const curated = ITIN_MEDIA.stopPhotos && ITIN_MEDIA.stopPhotos[place.id];
    if (curated && curated.photo) return curated.photo;
    if (!place.reels || !place.reels.length) return null;
    for (const r of place.reels) {
      const t = reelThumbPath(r);
      if (t) return t;
    }
    return null;
  }

  function getItinOptionMedia(opt) {
    if (!opt || !opt.id || !ITIN_MEDIA.options) return null;
    return ITIN_MEDIA.options[opt.id] || null;
  }

  function getItinStopPhoto(ref, place) {
    const id = (place && place.id) || (typeof ref === "string" ? ref : (ref && (ref.placeId || ref.id))) || "";
    const sp = id && ITIN_MEDIA.stopPhotos && ITIN_MEDIA.stopPhotos[id];
    if (sp && sp.photo) return sp.photo;
    return place ? getPrimaryThumb(place) : null;
  }

  function getStayPhoto(stay) {
    const raw = [stay && stay.city, stay && stay.area, stay && stay.neighbourhood, stay && stay.name].filter(Boolean).join(" ").toLowerCase();
    if (raw.includes("shirakawa")) return "thumbs/hero-shirakawa-go.jpg";
    if (raw.includes("takayama")) return "thumbs/hero-takayama-old-town.jpg";
    if (raw.includes("kanazawa")) return "thumbs/hero-kanazawa-chaya-omicho.jpg";
    if (raw.includes("sasayama")) return "thumbs/hero-sasayama-castle-town.jpg";
    if (raw.includes("fukuyama")) return "thumbs/hero-fukuyama-castle-stay.jpg";
    if (raw.includes("ozu")) return "thumbs/hero-ozu-castle-stay.jpg";
    if (raw.includes("shima")) return "thumbs/hero-shima-onsen.jpg";
    if (raw.includes("hakone")) return "thumbs/hero-hakone-ryokan.jpg";
    if (raw.includes("nagano") || raw.includes("yudanaka")) return "thumbs/hero-yudanaka.jpg";
    if (raw.includes("matsumoto")) return "thumbs/hero-matsumoto-castle.jpg";
    if (raw.includes("nakasendo") || raw.includes("kiso") || raw.includes("magome") || raw.includes("tsumago")) return "thumbs/hero-nakasendo.jpg";
    if (raw.includes("kyoto")) return "thumbs/hero-gion.jpg";
    if (raw.includes("osaka")) return "thumbs/hero-kuromon.jpg";
    if (raw.includes("tokyo") || raw.includes("yanaka") || raw.includes("kuramae")) return "thumbs/itin-yanaka.jpg";
    if (raw.includes("nara")) return "thumbs/hero-nara-deer.jpg";
    if (raw.includes("onomichi")) return "thumbs/itin-onomichi.jpg";
    return "thumbs/hero-gion.jpg";
  }

  function getItinDayMedia(opt, dayNum, d) {
    const key = (opt && opt.id ? opt.id : "") + ":" + dayNum;
    if (ITIN_MEDIA.days && ITIN_MEDIA.days[key]) return ITIN_MEDIA.days[key];
    const photos = [];
    const seen = new Set();
    const stops = Array.isArray(d && d.stops) ? d.stops : [];
    stops.forEach((ref) => {
      const p = findPlaceLoose(ref);
      const ph = getItinStopPhoto(ref, p);
      if (ph && !seen.has(ph)) {
        seen.add(ph);
        photos.push({ photo: ph, caption: stopLabel(ref, p), placeId: p ? p.id : undefined });
      }
    });
    return { photos, videos: [] };
  }

  function openItinVideoModal(videos, startIndex, title, trigger) {
    if (!Array.isArray(videos) || !videos.length) return;
    const urls = videos.map((v) => v.url).filter(Boolean);
    if (!urls.length) return;
    openReelViewer({ name: title || "Trip Preview", headline: title || "Trip Preview", reels: urls }, startIndex || 0, trigger);
  }

  function compactFlightSummary(leg) {
    if (!leg) return "";
    if (typeof leg === "string") return leg;
    const route = textOf(leg.route || [leg.from, leg.to].filter(Boolean).join(" → "));
    const shortRoute = route
      .replace(/Bengaluru\s*\(BLR\)/gi, "BLR")
      .replace(/Tokyo Haneda \/ Narita\s*\(HND\/NRT\)/gi, "HND/NRT")
      .replace(/Tokyo\s*\(HND\/NRT\)/gi, "HND/NRT")
      .replace(/Osaka Kansai\s*\(KIX\)/gi, "KIX");
    const stops = leg.stops !== undefined && leg.stops !== "" ? (Number(leg.stops) === 0 ? "Non-stop" : leg.stops + " stop") : "";
    const dur = textOf(leg.duration);
    return [shortRoute, stops, dur].filter(Boolean).join(" · ");
  }

  function getDistinctThumbs(list, maxCount) {
    const seen = new Set();
    const out = [];
    for (const p of list) {
      const t = getPrimaryThumb(p);
      if (t && !seen.has(t)) {
        seen.add(t);
        out.push(t);
        if (out.length >= maxCount) break;
      }
    }
    return out;
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = (d) => (d * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDist(km) {
    if (km < 1) return Math.round(km * 1000) + " m";
    if (km < 10) return km.toFixed(1) + " km";
    return Math.round(km) + " km";
  }

  function getNearbyPlaces(place, limit) {
    return PLACES.filter((other) => other.id !== place.id)
      .map((other) => ({
        place: other,
        km: haversineKm(place.lat, place.lng, other.lat, other.lng)
      }))
      .sort((a, b) => a.km - b.km)
      .slice(0, limit);
  }

  function googleMapsUrl(place) {
    const query = place.pin === "exact"
      ? place.lat + "," + place.lng
      : encodeURIComponent(place.name + ", " + (place.town || place.zone) + ", Japan");
    return "https://www.google.com/maps/search/?api=1&query=" + query;
  }

  // Headline helpers: the experience headline is the primary title, and the
  // real place name (plus town/zone) is the secondary line.
  function placeTitle(place) {
    return place.headline || place.name;
  }

  function placeSubtitle(place) {
    const loc = place.town && place.town !== place.zone
      ? place.town + " · " + place.zone
      : place.zone;
    if (!place.headline || place.headline === place.name) return loc;
    const name = (place.name || "").toLowerCase();
    const town = (place.town || "").toLowerCase();
    // Drop the location when the place name already says it (e.g. "Niijima").
    if (!loc || name === loc.toLowerCase() || (town && name === town)) return place.name;
    return place.name + " · " + loc;
  }

  function matchesQuery(place, queryStr) {
    const q = (queryStr || "").trim().toLowerCase();
    if (!q) return true;
    const hay = [
      place.headline,
      place.name,
      place.brief,
      place.town,
      place.zone,
      place.tips,
      (place.types || []).join(" ")
    ].join(" ").toLowerCase();
    return hay.includes(q);
  }

  function activeFilterCount() {
    let n = 0;
    if (state.kind !== "all") n++;
    if (state.town !== "all") n++;
    if (state.pinFilter !== "all") n++;
    if (state.planFilter !== "all") n++;
    return n;
  }

  function matchesMapFilters(place) {
    if (state.dayFocus !== null) {
      if (state.dayFocus === "shortlist") {
        return state.plan.shortlist.includes(place.id);
      }
      const ids = state.plan.days[state.dayFocus] || [];
      return ids.includes(place.id);
    }

    if (state.area !== "all") {
      const a = areaById(state.area);
      if (a && !a.zones.includes(place.zone)) return false;
    }
    if (state.town !== "all" && townKey(place) !== state.town) return false;
    if (state.kind !== "all" && !(place.types || []).includes(state.kind)) return false;
    if (state.pinFilter !== "all" && place.pin !== state.pinFilter) return false;

    if (state.planFilter !== "all") {
      const asgn = getPlaceAssignment(place.id);
      if (state.planFilter === "planned" && asgn.type === "none") return false;
      if (state.planFilter === "shortlist" && asgn.type !== "shortlist") return false;
      if (state.planFilter === "unplanned" && asgn.type !== "none") return false;
    }

    return matchesQuery(place, state.query);
  }

  // "My Selections" = every saved place (Shortlist + every day).
  function getSelectedPlaces() {
    return PLACES.filter((p) => getPlaceAssignment(p.id).type !== "none");
  }

  function isSelectionsOnly() {
    return state.planFilter === "planned" && state.dayFocus === null && state.itinMapRoute === null;
  }

  function toggleSelectionsOnMap() {
    if (isSelectionsOnly()) {
      state.planFilter = "all";
      updateAll();
      fitMapToPlaces(getFilteredMapPlaces());
      return;
    }
    if (!getSelectedPlaces().length) {
      showToast("No selections yet — save places to see them on the map");
      return;
    }
    // Show ONLY the selections: drop region/town/kind/pin/search/day focus/itinerary route.
    state.itinMapRoute = null;
    state.dayFocus = null;
    state.area = "all";
    state.town = "all";
    state.kind = "all";
    state.pinFilter = "all";
    state.query = "";
    state.planFilter = "planned";
    syncMapSearch();
    updateFilterHash();
    updateAll();
    fitMapToPlaces(getFilteredMapPlaces());
  }

  function getFilteredMapPlaces() {
    if (typeof state.dayFocus === "number") {
      const ids = state.plan.days[state.dayFocus] || [];
      return ids.map((id) => placeById.get(id)).filter(Boolean);
    }
    return PLACES.filter(matchesMapFilters);
  }

  function isDesktop() {
    return window.matchMedia("(min-width: 900px)").matches;
  }

  function jumpToMapWithFilters({ area = "all", kind = "all", town = "all" }) {
    state.itinMapRoute = null;
    state.dayFocus = null;
    state.area = area;
    state.kind = kind;
    state.town = town;
    state.planFilter = "all";
    state.pinFilter = "all";
    state.query = "";
    syncMapSearch();
    updateFilterHash();
    if (!isDesktop()) setTab("map");
    updateAll();
    fitMapToPlaces(getFilteredMapPlaces());
  }

  // ==================== DOM REFS ====================
  const el = {
    mapSearch: document.getElementById("map-search"),
    mapSearchClear: document.getElementById("map-search-clear"),
    mapFilterBtn: document.getElementById("map-filter-btn"),
    mapAreaPills: document.getElementById("map-area-pills"),
    dayFocusBanner: document.getElementById("day-focus-banner"),
    dayFocusText: document.getElementById("day-focus-text"),
    dayFocusClear: document.getElementById("day-focus-clear"),
    mapCountPill: document.getElementById("map-count-pill"),
    fabFit: document.getElementById("fab-fit"),
    fabPlanToggle: document.getElementById("fab-plan-toggle"),

    locationsPane: document.getElementById("locations-pane"),
    locationsHeader: document.getElementById("locations-header"),
    locationsContent: document.getElementById("locations-content"),

    experiencesPane: document.getElementById("experiences-pane"),
    experiencesHeader: document.getElementById("experiences-header"),
    experiencesContent: document.getElementById("experiences-content"),

    planPane: document.getElementById("plan-pane"),
    planContent: document.getElementById("plan-content"),
    planCopyBtn: document.getElementById("plan-copy-btn"),
    planExportBtn: document.getElementById("plan-export-btn"),

    navTabs: document.querySelectorAll(".nav-tab"),
    navPlanBadge: document.getElementById("nav-plan-badge"),
    navItinBadge: document.getElementById("nav-itin-badge"),
    navItinDot: document.getElementById("nav-itin-dot"),
    desktopItinBadges: document.querySelectorAll(".desktop-itin-badge"),
    desktopItinDots: document.querySelectorAll(".desktop-itin-dot"),
    exploreSwitchBtns: document.querySelectorAll(".explore-switch [data-explore]"),
    planPaneTitle: document.getElementById("plan-pane-title"),
    planActionsRow: document.querySelector("#plan-pane .plan-actions-row"),
    desktopTabs: document.querySelectorAll(".desktop-tab-btn"),
    desktopPlanBadges: document.querySelectorAll(".desktop-plan-badge"),

    backdrop: document.getElementById("sheet-backdrop"),
    detailSheet: document.getElementById("detail-sheet"),
    detailScroll: document.getElementById("detail-scroll"),
    detailClose: document.getElementById("detail-close"),
    filterSheet: document.getElementById("filter-sheet"),
    filterScroll: document.getElementById("filter-scroll"),
    filterClose: document.getElementById("filter-close"),
    filterReset: document.getElementById("filter-reset"),
    filterApply: document.getElementById("filter-apply"),
    toast: document.getElementById("toast")
  };

  // ==================== TOAST ====================
  let toastTimer = null;
  function showToast(msg, action) {
    clearTimeout(toastTimer);
    el.toast.textContent = "";
    const text = document.createElement("span");
    text.className = "toast-text";
    text.textContent = msg;
    el.toast.appendChild(text);
    if (action) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toast-action";
      btn.textContent = action.label;
      btn.addEventListener("click", () => {
        clearTimeout(toastTimer);
        el.toast.classList.remove("is-visible", "has-action");
        action.onClick();
      });
      el.toast.appendChild(btn);
    }
    el.toast.classList.toggle("has-action", Boolean(action));
    el.toast.classList.add("is-visible");
    toastTimer = setTimeout(() => {
      el.toast.classList.remove("is-visible", "has-action");
    }, action ? 4000 : 2200);
  }

  // ==================== REMOVE FROM PLAN (with undo) ====================
  const REMOVE_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>';

  function assignmentLabel(asgn) {
    if (!asgn || asgn.type === "none") return "Shortlist";
    return asgn.type === "day" ? "Day " + asgn.day : "Shortlist";
  }

  function restoreAssignment(placeId, asgn) {
    if (!asgn || asgn.type === "none") return;
    removePlaceFromPlan(placeId);
    if (asgn.type === "shortlist") {
      const idx = Math.min(asgn.index ?? state.plan.shortlist.length, state.plan.shortlist.length);
      state.plan.shortlist.splice(idx, 0, placeId);
    } else {
      const key = String(asgn.day);
      if (!state.plan.days[key]) state.plan.days[key] = [];
      const arr = state.plan.days[key];
      const idx = Math.min(asgn.index ?? arr.length, arr.length);
      arr.splice(idx, 0, placeId);
    }
    savePlan();
    updateAll();
    syncSendAssignment(placeId);
  }

  function removeWithUndo(placeId, afterRemove) {
    const asgn = getPlaceAssignment(placeId);
    if (asgn.type === "none") return;
    if (asgn.type === "shortlist") asgn.index = state.plan.shortlist.indexOf(placeId);
    removePlaceFromPlan(placeId);
    savePlan();
    updateAll();
    syncSend({ op: "remove", placeId: placeId });
    if (afterRemove) afterRemove();
    showToast("Removed from " + assignmentLabel(asgn), {
      label: "Undo",
      onClick: () => {
        restoreAssignment(placeId, asgn);
        if (state.selectedId === placeId && el.detailSheet.classList.contains("is-open")) {
          openPlaceDetail(placeId, false);
        }
        showToast("Restored to " + assignmentLabel(asgn));
      }
    });
  }

  function createRemoveButton(place, where) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "plan-remove-btn";
    btn.setAttribute("aria-label", "Remove " + placeTitle(place) + " from " + where);
    btn.title = "Remove";
    btn.innerHTML = REMOVE_ICON + "<span>Remove</span>";
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      removeWithUndo(place.id);
    });
    return btn;
  }

  // ==================== MAP INIT ====================
  const map = L.map("map", {
    zoomControl: false,
    maxZoom: 18,
    minZoom: 4
  }).setView([36.2, 138.0], 6);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
  }).addTo(map);

  const clusterGroup = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 42,
    spiderfyOnMaxZoom: true,
    iconCreateFunction: function (cluster) {
      const count = cluster.getChildCount();
      let cls = "custom-cluster";
      let size = 34;
      if (count >= 25) {
        cls += " custom-cluster--lg";
        size = 42;
      } else if (count >= 10) {
        cls += " custom-cluster--md";
        size = 38;
      }
      return L.divIcon({
        html: "<span>" + count + "</span>",
        className: cls,
        iconSize: [size, size]
      });
    }
  });
  map.addLayer(clusterGroup);

  const dayRouteLayer = L.layerGroup().addTo(map);
  const markers = new Map();


  // ---- Sakura Blooming Calendar (late March – early April 2027) ----
  const BLOOM_STAGES = {
    peak: { icon: "🌸", label: "Peak Bloom", window: "Late Mar–Early Apr", color: "#e0457b" },
    opening: { icon: "🌷", label: "Opening / Early Bloom", window: "Early Apr", color: "#f08fb0" },
    pre: { icon: "🏔", label: "Pre-Bloom / Spring Snow", window: "Mid–Late Apr bloom", color: "#5b8fd6" }
  };

  function bloomStageOf(place) {
    if (!place) return "peak";
    const town = String(place.town || "");
    const zone = String(place.zone || "");
    const id = String(place.id || "");
    const text = (id + " " + String(place.name || "") + " " + town).toLowerCase();
    if (id === "fuji-summit") return "pre";
    if (/kanazawa|takayama/.test(text) && /kanazawa/.test(text)) return "opening";
    if (town === "Hakone" || town === "Kawaguchiko" || zone === "Fuji") return "opening";
    if (/takayama|shirakawa|nakasendo|tsumago|magome|kiso/.test(text)) return /takayama/.test(text) ? "pre" : "pre";
    if (["Nagano", "Gunma", "Gifu", "Miyagi", "Hokkaido", "Nikko", "Tochigi"].includes(zone)) return "pre";
    if (town === "Koyasan" || town === "Sandankyo" || town === "Okutama" || town === "Hinohara") return "pre";
    return "peak";
  }

  function bloomIsAlps(place) {
    const text = (String(place.id || "") + " " + String(place.name || "") + " " + String(place.town || "") + " " + String(place.zone || "")).toLowerCase();
    return /shirakawa|takayama|nakasendo|tsumago|magome|kiso|nagano|matsumoto|alps|hakuba|kamikochi|gifu/.test(text);
  }

  function parseTripDate(raw) {
    const m = String(raw || "").match(/(\d{1,2})\s+(Mar|Apr)/i);
    if (!m) return null;
    return { day: Number(m[1]), month: m[2].toLowerCase() === "mar" ? 3 : 4 };
  }

  function shortTripDate(raw) {
    const d = parseTripDate(raw);
    if (!d) return "";
    return (d.month === 3 ? "Mar " : "Apr ") + d.day;
  }

  // Expected status on the visit date (falls back to late March when no date).
  // Forecast full-bloom dates, 2027 (month, day). JMC 17 Dec 2026 unless noted.
  function forecastFullBloom(place) {
    if (!place) return null;
    const id = String(place.id || "");
    const town = String(place.town || "");
    const zone = String(place.zone || "");
    const text = (id + " " + String(place.name || "") + " " + town).toLowerCase();
    if (/shirakawa|gokayama/.test(text)) return { m: 4, d: 14, label: "Shirakawa-go", src: "Tabidachi" };
    if (/takayama/.test(text)) return { m: 4, d: 14, label: "Takayama", src: "Tabidachi" };
    if (/nakasendo|tsumago|magome|kiso/.test(text)) return null;
    if (/kawaguchi|fuji/.test(text) || town === "Kawaguchiko") return { m: 4, d: 12, label: "Lake Kawaguchi", src: "Tabidachi" };
    if (town === "Hakone" || zone === "Fuji") return { m: 4, d: 12, label: "Lake Kawaguchi (near Hakone)", src: "Tabidachi" };
    if (/matsumoto|nakamachi/.test(text)) return { m: 4, d: 8, label: "Matsumoto", src: "Tabidachi" };
    if (/kanazawa/.test(text)) return { m: 4, d: 2, label: "Kanazawa", src: "JMC" };
    if (zone === "Nara" || /nara/.test(text)) return { m: 4, d: 3, label: "Nara", src: "Tabidachi" };
    if (zone === "Kyoto" || /kyoto/.test(text)) return { m: 4, d: 1, label: "Kyoto", src: "JMC" };
    if (zone === "Osaka" || /osaka/.test(text)) return { m: 3, d: 31, label: "Osaka", src: "JMC" };
    if (/sasayama/.test(text)) return { m: 4, d: 1, label: "Kyoto (nearest forecast for Sasayama)", src: "JMC" };
    if (/himeji/.test(text)) return { m: 4, d: 1, label: "Kyoto (nearest forecast for Himeji)", src: "JMC" };
    if (zone === "Hiroshima" || zone === "Ehime" || /hiroshima|fukuyama|onomichi|takehara|okunoshima|miyajima/.test(text)) return { m: 3, d: 31, label: "Hiroshima", src: "JMC" };
    if (zone === "Nagano" || zone === "Gunma" || /nagano|obuse|jigokudani|yudanaka|shima/.test(text)) return { m: 4, d: 8, label: "Nagano", src: "JMC" };
    if (zone === "Tokyo" || /tokyo|kawagoe|kamakura/.test(text)) return { m: 3, d: 27, label: "Tokyo", src: "JMC" };
    return { m: 3, d: 30, label: "Nagoya", src: "JMC" };
  }

  function dayOfYear2027(m, d) {
    const mdays = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let n = d;
    for (let i = 1; i < m; i++) n += mdays[i];
    return n;
  }

  // Forecast full bloom and days relative to it, or pre-bloom for mountain stops.
  function bloomStatusText(place, dateRaw) {
    const d = parseTripDate(dateRaw);
    const f = forecastFullBloom(place);
    if (!f) return "🏔 Pre-bloom · Kiso Valley blossoms later in April";
    const fb = (f.m === 3 ? "Mar " : "Apr ") + f.d;
    if (!d) return "🌸 Full bloom " + fb;
    const diff = dayOfYear2027(d.month, d.day) - dayOfYear2027(f.m, f.d);
    if (bloomStageOf(place) === "pre" && diff <= -5) return "🏔 Pre-bloom · full bloom " + fb;
    if (diff === 0) return "🌸 Full bloom " + fb + " · full-bloom day";
    const n = Math.abs(diff);
    return "🌸 Full bloom " + fb + " · " + n + (n === 1 ? " day " : " days ") + (diff < 0 ? "before" : "after");
  }

  function bloomActive() {
    return !!state.bloomMode || !!(state.itinMapRoute && state.itinMapRoute.stops && state.itinMapRoute.stops.length);
  }

  function bloomRingClass(place) {
    return bloomActive() ? " bloom-ring bloom-ring--" + bloomStageOf(place) : "";
  }

  function bloomBadgeHtml(place) {
    if (!bloomActive()) return "";
    return '<span class="bloom-badge bloom-badge--' + bloomStageOf(place) + '" aria-hidden="true">' + BLOOM_STAGES[bloomStageOf(place)].icon + "</span>";
  }

  function routeStopBloomTip(stop, idx) {
    const dayBit = stop.routeDay ? "Day " + stop.routeDay + (stop.routeDate ? " (" + shortTripDate(stop.routeDate) + ")" : "") + " · " : "";
    return "<strong>" + (idx + 1) + ". " + escapeHtml(stop.name || "Stop") + "</strong><br>" + escapeHtml(dayBit) + bloomStatusText(stop, stop.routeDate);
  }

  let bloomLegendCollapsed = true;
  function renderBloomLegend() {
    const box = document.getElementById("bloom-legend");
    if (!box) return;
    const show = bloomActive();
    box.hidden = !show;
    if (!show) return;
    box.classList.toggle("is-collapsed", bloomLegendCollapsed);
    const body = box.querySelector(".bloom-legend-body");
    const toggle = box.querySelector(".bloom-legend-toggle");
    toggle.setAttribute("aria-expanded", bloomLegendCollapsed ? "false" : "true");
    if (body.childElementCount) return;
    body.innerHTML = ["peak", "opening", "pre"].map((k) => {
      const st = BLOOM_STAGES[k];
      return '<div class="bloom-legend-row"><span class="bloom-legend-dot bloom-ring--' + k + '">' + st.icon + '</span><span><strong>' + st.label + '</strong> <em>(' + st.window + ')</em><br><span class="bloom-legend-places">' +
        (k === "peak" ? "Tokyo, Yokohama, Kamakura, Kyoto, Osaka, Nara, Himeji, Hiroshima/Setouchi, Fukuoka, Kyushu"
          : k === "opening" ? "Kanazawa, Hakone, Fuji Five Lakes, Izu, Nagoya/Gifu lowlands"
          : "Nakasendo (Kiso Valley), Takayama, Shirakawa-go, Nagano/Shima Onsen, Tohoku, Hokkaido") +
        "</span></span></div>";
    }).join("");
  }

  function buildMarkerIcon(place, dayOrderIndex) {
    const color = COLORS[place.zone] || "#5b564e";
    const isSelected = state.selectedId === place.id;

    if (typeof dayOrderIndex === "number") {
      return L.divIcon({
        className: "",
        html: '<div class="map-pin map-pin--day-order' + (isSelected ? " map-pin--selected" : "") + bloomRingClass(place) + '">' + (dayOrderIndex + 1) + bloomBadgeHtml(place) + "</div>",
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });
    }

    const asgn = getPlaceAssignment(place.id);
    if (asgn.type === "day") {
      return L.divIcon({
        className: "",
        html: '<div class="map-pin map-pin--planned' + (isSelected ? " map-pin--selected" : "") + bloomRingClass(place) + '" style="background:' + color + '">D' + asgn.day + bloomBadgeHtml(place) + "</div>",
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
    }
    if (asgn.type === "shortlist") {
      return L.divIcon({
        className: "",
        html: '<div class="map-pin map-pin--planned' + (isSelected ? " map-pin--selected" : "") + bloomRingClass(place) + '" style="background:' + color + '"><span class="map-pin-star">&#9733;</span>' + bloomBadgeHtml(place) + "</div>",
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
    }

    return L.divIcon({
      className: "",
      html: '<div class="map-pin' + (isSelected ? " map-pin--selected" : "") + bloomRingClass(place) + '" style="background:' + color + '">' + bloomBadgeHtml(place) + "</div>",
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
  }

  for (const place of PLACES) {
    const marker = L.marker([place.lat, place.lng], {
      icon: buildMarkerIcon(place),
      title: placeTitle(place)
    });
    marker.on("click", () => openPlaceDetail(place.id, true));
    markers.set(place.id, marker);
  }

  function mapPadding() {
    if (isDesktop()) {
      return { paddingTopLeft: [24, 110], paddingBottomRight: [24, 60] };
    }
    return { paddingTopLeft: [16, 126], paddingBottomRight: [16, 110] };
  }

  function fitMapToPlaces(list) {
    if (!list.length) return;
    if (list.length === 1) {
      map.flyTo([list[0].lat, list[0].lng], 14, { duration: 0.45 });
      return;
    }
    const bounds = L.latLngBounds(list.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds.pad(0.18), Object.assign({ animate: true, maxZoom: 14 }, mapPadding()));
  }

  function buildItinRouteIcon(orderIdx, stop) {
    const isSelected = stop.id && state.selectedId === stop.id;
    return L.divIcon({
      className: "",
      html: '<div class="map-pin map-pin--itin-route' + (isSelected ? " map-pin--selected" : "") + bloomRingClass(stop) + '">' + (orderIdx + 1) + bloomBadgeHtml(stop) + "</div>",
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });
  }

  function renderMap() {
    const list = getFilteredMapPlaces();
    clusterGroup.clearLayers();
    dayRouteLayer.clearLayers();

    if (state.itinMapRoute && state.itinMapRoute.stops && state.itinMapRoute.stops.length) {
      const route = state.itinMapRoute;
      const latlngs = [];
      route.stops.forEach((stop, idx) => {
        const ll = [stop.lat, stop.lng];
        latlngs.push(ll);
        const m = L.marker(ll, {
          icon: buildItinRouteIcon(idx, stop),
          title: (idx + 1) + ". " + (stop.name || "Stop"),
          zIndexOffset: 500 + idx
        });
        m.bindTooltip(routeStopBloomTip(stop, idx), { direction: "top", offset: [0, -14], className: "bloom-tip", opacity: 0.97 });
        if (stop.id && placeById.has(stop.id)) {
          m.on("click", () => openPlaceDetail(stop.id, true));
        }
        dayRouteLayer.addLayer(m);
      });
      if (latlngs.length > 1) {
        L.polyline(latlngs, {
          color: "#ffffff",
          weight: 6,
          opacity: 0.78
        }).addTo(dayRouteLayer);
        L.polyline(latlngs, {
          color: "#c84b31",
          weight: 3.5,
          opacity: 0.88,
          dashArray: route.dayNum === null ? "8 6" : null
        }).addTo(dayRouteLayer);
      }
      el.dayFocusBanner.hidden = false;
      el.dayFocusBanner.classList.add("is-itin-route");
      el.dayFocusText.textContent = route.label.replace(" · Full Route", "") + " · " + route.stops.length + (route.stops.length === 1 ? " stop" : " stops");
      el.dayFocusClear.textContent = "× Clear route";
      renderItinRouteSwitch(route);
      el.mapCountPill.textContent = route.stops.length + (route.stops.length === 1 ? " route stop" : " route stops");
      el.fabPlanToggle.classList.remove("is-active");
      el.fabPlanToggle.setAttribute("aria-pressed", "false");
      renderBloomLegend();
      return;
    }

    el.dayFocusBanner.classList.remove("is-itin-route");
    renderItinRouteSwitch(null);
    el.dayFocusClear.textContent = "Show all";

    if (typeof state.dayFocus === "number") {
      const latlngs = [];
      list.forEach((place, idx) => {
        const m = markers.get(place.id);
        m.setIcon(buildMarkerIcon(place, idx));
        dayRouteLayer.addLayer(m);
        latlngs.push([place.lat, place.lng]);
      });
      if (latlngs.length > 1) {
        L.polyline(latlngs, {
          color: "#2b4570",
          weight: 3,
          opacity: 0.72,
          dashArray: "7 7"
        }).addTo(dayRouteLayer);
      }
      el.dayFocusBanner.hidden = false;
      el.dayFocusText.textContent = "Day " + state.dayFocus + " · " + list.length + (list.length === 1 ? " stop" : " stops");
    } else if (state.dayFocus === "shortlist") {
      list.forEach((place) => {
        const m = markers.get(place.id);
        m.setIcon(buildMarkerIcon(place));
        (state.bloomMode ? dayRouteLayer : clusterGroup).addLayer(m);
      });
      el.dayFocusBanner.hidden = false;
      el.dayFocusText.textContent = "Shortlist · " + list.length + (list.length === 1 ? " place" : " places");
    } else {
      list.forEach((place) => {
        const m = markers.get(place.id);
        m.setIcon(buildMarkerIcon(place));
        (state.bloomMode ? dayRouteLayer : clusterGroup).addLayer(m);
      });
      if (state.kind !== "all") {
        el.dayFocusBanner.hidden = false;
        el.dayFocusText.textContent = state.kind + (state.area !== "all" ? " in " + areaById(state.area).label : "") + " · " + list.length;
      } else {
        el.dayFocusBanner.hidden = true;
      }
    }

    const selOnly = isSelectionsOnly();
    const selCount = getSelectedPlaces().length;
    if (selOnly) {
      el.mapCountPill.textContent = list.length === selCount
        ? selCount + " selected"
        : list.length + " of " + selCount + " selected";
    } else {
      el.mapCountPill.textContent = list.length + (list.length === 1 ? " place" : " places");
    }
    el.fabPlanToggle.classList.toggle("is-active", selOnly);
    el.fabPlanToggle.setAttribute("aria-pressed", selOnly ? "true" : "false");
    const fabLabel = el.fabPlanToggle.querySelector("span");
    if (fabLabel) fabLabel.textContent = selOnly ? "Showing Selections · Show All" : "Selections (" + selCount + ")";
    el.fabPlanToggle.setAttribute("aria-label", selOnly ? "Showing only my selections. Show all places" : "Show my " + selCount + " selections on the map");
    renderBloomLegend();
  }


  // ---- Itinerary route quick access (map chips, banner switcher, card/sub-tab buttons) ----
  function optionRouteName(opt, i) {
    const t = textOf(opt && (opt.title || opt.theme || opt.shortLabel));
    return "Option " + (i + 1) + (t ? " · " + t : "");
  }

  function clearItinRoute() {
    state.itinMapRoute = null;
    renderMapAreaPills();
    renderMap();
    fitMapToPlaces(getFilteredMapPlaces());
    renderPlan();
  }

  // Plot an option's full route. With toggle=true, tapping the option that is
  // already fully on the map clears it again.
  function showOptionRoute(i, toggle) {
    const opt = state.itineraries[i];
    if (!opt) return;
    if (toggle && isItinRouteActive(i, null)) {
      clearItinRoute();
      return;
    }
    const stops = getOptionRouteStops(opt);
    if (!stops.length) {
      showToast("No mappable coordinates for this option yet");
      return;
    }
    state.itineraryOption = i;
    state.dayFocus = null;
    state.itinMapRoute = {
      optionIdx: i,
      dayNum: null,
      label: "Option " + (i + 1) + " · Full Route",
      stops: stops
    };
    if (!isDesktop() && state.tab !== "map") setTab("map");
    renderMapAreaPills();
    renderMap();
    renderPlan();
    setTimeout(() => {
      map.invalidateSize();
      fitMapToPlaces(stops);
    }, isDesktop() ? 20 : 120);
  }

  function appendItineraryRouteChips() {
    const list = Array.isArray(state.itineraries) ? state.itineraries : [];
    if (!list.length) return;
    list.forEach((opt, i) => {
      const chip = document.createElement("button");
      chip.type = "button";
      const active = isItinRouteActive(i, null) || (!!state.itinMapRoute && state.itinMapRoute.optionIdx === i);
      chip.className = "area-pill area-pill--itin-route" + (active ? " is-active" : "");
      chip.dataset.itinRouteChip = String(i);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
      const name = optionRouteName(opt, i);
      chip.title = name + (active ? " — tap to clear route" : " — show route on map");
      chip.setAttribute("aria-label", name + (active ? ". Showing on map, tap to clear" : ". Show route on map"));
      const icon = document.createElement("span");
      icon.className = "pill-route-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "🗺";
      const lbl = document.createElement("span");
      lbl.textContent = "Opt " + (i + 1);
      chip.append(icon, lbl);
      chip.addEventListener("click", () => showOptionRoute(i, true));
      el.mapAreaPills.appendChild(chip);
    });
  }

  function appendBloomPill() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "map-bloom-pill";
    btn.className = "area-pill area-pill--bloom" + (state.bloomMode ? " is-active" : "");
    btn.setAttribute("aria-pressed", state.bloomMode ? "true" : "false");
    btn.title = "Sakura Blooming Calendar · late March – early April";
    btn.setAttribute("aria-label", state.bloomMode ? "Hide sakura bloom stages" : "Show sakura bloom stages for late March to early April");
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "🌸";
    const lbl = document.createElement("span");
    lbl.textContent = "Bloom";
    btn.append(icon, lbl);
    btn.addEventListener("click", () => {
      state.bloomMode = !state.bloomMode;
      
      renderMapAreaPills();
      renderMap();
    });
    el.mapAreaPills.appendChild(btn);
  }

  function renderItinRouteSwitch(route) {
    let sw = document.getElementById("itin-route-switch");
    const list = Array.isArray(state.itineraries) ? state.itineraries : [];
    if (!route || list.length < 2) {
      if (sw) sw.remove();
      return;
    }
    if (!sw) {
      sw = document.createElement("div");
      sw.id = "itin-route-switch";
      sw.className = "itin-route-switch";
      sw.setAttribute("role", "group");
      sw.setAttribute("aria-label", "Switch itinerary route");
      el.dayFocusText.insertAdjacentElement("afterend", sw);
    }
    sw.innerHTML = "";
    list.forEach((opt, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "itin-route-switch-btn";
      b.dataset.itinRouteSwitch = String(i);
      const on = route.optionIdx === i;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.title = optionRouteName(opt, i);
      b.setAttribute("aria-label", "Show " + optionRouteName(opt, i) + " on map");
      b.textContent = String(i + 1);
      b.addEventListener("click", () => { if (!on || route.dayNum !== null) showOptionRoute(i, false); });
      sw.appendChild(b);
    });
  }

  function renderMapAreaPills() {
    const pillsScroll = el.mapAreaPills.scrollLeft;
    el.mapAreaPills.innerHTML = "";
    queueMicrotask(() => { el.mapAreaPills.scrollLeft = pillsScroll; });
    const counts = { all: PLACES.length };
    for (const a of AREAS) {
      counts[a.id] = PLACES.filter((p) => a.zones.includes(p.zone)).length;
    }
    const selOnly = isSelectionsOnly();
    const selCount = getSelectedPlaces().length;

    const items = [{ id: "all", label: "All Japan", color: null }, { id: "__selections__", label: "My Selections", color: null }, ...AREAS];
    for (const item of items) {
      const btn = document.createElement("button");
      btn.type = "button";
      if (item.id === "__selections__") {
        btn.className = "area-pill area-pill--selections";
        btn.id = "map-selections-pill";
        btn.setAttribute("aria-pressed", selOnly ? "true" : "false");
        btn.setAttribute("aria-label", "Show my selections on the map (" + selCount + ")");
        const star = document.createElement("span");
        star.className = "pill-star";
        star.setAttribute("aria-hidden", "true");
        star.textContent = "★";
        const sl = document.createElement("span");
        sl.textContent = item.label;
        const sc = document.createElement("span");
        sc.className = "pill-count";
        sc.textContent = selCount;
        btn.append(star, sl, sc);
        btn.addEventListener("click", toggleSelectionsOnMap);
        el.mapAreaPills.appendChild(btn);
        appendItineraryRouteChips();
        appendBloomPill();
        continue;
      }
      btn.className = "area-pill";
      btn.setAttribute("aria-pressed", state.area === item.id && state.dayFocus === null && !selOnly && !state.itinMapRoute ? "true" : "false");

      if (item.color) {
        const dot = document.createElement("span");
        dot.className = "pill-dot";
        dot.style.background = item.color;
        btn.appendChild(dot);
      }
      const lbl = document.createElement("span");
      lbl.textContent = item.label;
      const cnt = document.createElement("span");
      cnt.className = "pill-count";
      cnt.textContent = counts[item.id];
      btn.append(lbl, cnt);

      btn.addEventListener("click", () => {
        state.itinMapRoute = null;
        state.dayFocus = null;
        if (state.planFilter === "planned") state.planFilter = "all";
        state.area = item.id;
        state.town = "all";
        updateFilterHash();
        updateAll();
        fitMapToPlaces(getFilteredMapPlaces());
      });
      el.mapAreaPills.appendChild(btn);
    }
  }

  function updateFilterButton() {
    const count = activeFilterCount();
    el.mapFilterBtn.classList.toggle("has-filters", count > 0);
    const badge = el.mapFilterBtn.querySelector(".filter-badge");
    if (count > 0) {
      badge.hidden = false;
      badge.textContent = String(count);
    } else {
      badge.hidden = true;
    }
  }

  // ==================== SHARED PLACE CARD ====================
  function createPlaceCard(place) {
    const card = document.createElement("div");
    card.className = "place-card" + (state.selectedId === place.id ? " is-selected" : "");
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    const thumbUrl = getPrimaryThumb(place);
    const thumbDiv = document.createElement("div");
    if (thumbUrl) {
      thumbDiv.className = "card-thumb";
      const img = document.createElement("img");
      img.src = thumbUrl;
      img.alt = placeTitle(place);
      img.loading = "lazy";
      thumbDiv.appendChild(img);
    } else {
      thumbDiv.className = "card-thumb card-thumb--fallback";
      thumbDiv.style.background = COLORS[place.zone] || "#5b564e";
      thumbDiv.innerHTML =
        '<span class="fallback-zone">' + escapeHtml(place.zone) + "</span>" +
        '<span class="fallback-type">' + escapeHtml((place.types && place.types[0]) || "Spot") + "</span>";
    }

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = placeTitle(place);

    const meta = document.createElement("div");
    meta.className = "card-meta";
    const dot = document.createElement("span");
    dot.className = "zone-dot";
    dot.style.background = COLORS[place.zone] || "#5b564e";
    const loc = document.createElement("span");
    loc.textContent = placeSubtitle(place);
    meta.append(dot, loc);

    const brief = document.createElement("p");
    brief.className = "card-brief";
    brief.textContent = place.brief || "";

    const footer = document.createElement("div");
    footer.className = "card-footer";

    const tags = document.createElement("div");
    tags.className = "card-tags";
    for (const t of (place.types || [])) {
      const chip = document.createElement("span");
      chip.className = "tag-chip";
      chip.textContent = t;
      tags.appendChild(chip);
    }
    if (place.pin === "example") {
      const ex = document.createElement("span");
      ex.className = "tag-chip tag-chip--example";
      ex.textContent = "Example";
      tags.appendChild(ex);
    }
    if (place.spring_tag === "Closed / Limited") {
      const closed = document.createElement("span");
      closed.className = "tag-chip tag-chip--closed";
      closed.textContent = "⚠ Closed / Limited late Mar";
      tags.appendChild(closed);
    }

    const planBtn = document.createElement("button");
    planBtn.type = "button";
    const asgn = getPlaceAssignment(place.id);
    if (asgn.type === "day") {
      planBtn.className = "card-plan-btn is-day";
      planBtn.textContent = "Day " + asgn.day;
    } else if (asgn.type === "shortlist") {
      planBtn.className = "card-plan-btn is-shortlist";
      planBtn.innerHTML = "&#9733; Saved";
    } else {
      planBtn.className = "card-plan-btn";
      planBtn.textContent = "+ Save";
    }

    planBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const cur = getPlaceAssignment(place.id);
      if (cur.type === "none") {
        assignPlace(place.id, "shortlist");
        showToast("Saved to Shortlist");
      } else {
        openPlaceDetail(place.id, false);
      }
    });

    const planWrap = document.createElement("div");
    planWrap.className = "card-plan-wrap";
    planWrap.appendChild(planBtn);
    if (asgn.type !== "none") {
      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "card-remove-btn";
      rm.setAttribute("aria-label", "Remove " + placeTitle(place) + " from " + assignmentLabel(asgn));
      rm.title = "Remove from Shortlist";
      rm.innerHTML = "&#10005;";
      rm.addEventListener("click", (e) => {
        e.stopPropagation();
        removeWithUndo(place.id);
      });
      planWrap.appendChild(rm);
    }
    footer.append(tags, planWrap);
    body.append(title, meta, brief, footer);
    card.append(thumbDiv, body);

    card.addEventListener("click", () => openPlaceDetail(place.id, true));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPlaceDetail(place.id, true);
      }
    });

    return card;
  }

  // ==================== LOCATIONS VIEW ====================
  function renderLocations() {
    el.locationsHeader.innerHTML = "";
    el.locationsContent.innerHTML = "";

    if (!state.locationDrill) {
      // OVERVIEW: Region / Area cards + global search
      const top = document.createElement("div");
      top.className = "view-header-top";
      top.innerHTML =
        '<h1 class="view-title">Locations</h1>' +
        '<span class="view-subtitle">' + PLACES.length + " places · " + AREAS.length + " regions</span>";

      const searchRow = buildSearchBox(state.locationQuery, "Search any place, town, or note…", (val) => {
        state.locationQuery = val;
        renderLocationsBodyOnly();
      });

      el.locationsHeader.append(top, searchRow);
      renderLocationsBodyOnly();
      return;
    }

    // DRILL-DOWN INTO A REGION
    const areaObj = areaById(state.locationDrill);
    if (!areaObj) {
      state.locationDrill = null;
      renderLocations();
      return;
    }

    const areaPlaces = PLACES.filter((p) => areaObj.zones.includes(p.zone));
    const uniqueTowns = new Set(areaPlaces.map((p) => p.town || p.zone));

    const topRow = document.createElement("div");
    topRow.className = "drill-top-row";

    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "back-pill";
    backBtn.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="15 18 9 12 15 6"></polyline></svg>' +
      "<span>Locations</span>";
    backBtn.addEventListener("click", () => {
      const cur = navCurrent();
      // Only unwind with history.back() when this entry was created by opening
      // the region itself; then the entry right before it is the Locations
      // overview. If the user switched tabs (or anything else) since, the
      // previous entry can be another tab, so go up in place instead.
      if (cur && cur.idx > 0 && cur.via === "locationDrill" && cur.locationDrill && !cur.detailId && !cur.reelOpen) {
        state.locationQuery = "";
        history.back();
        return;
      }
      state.locationDrill = null;
      state.locationKindFilter = "all";
      state.locationQuery = "";
      if (!isDesktop()) state.tab = "locations";
      state.desktopTab = "locations";
      renderLocations();
      applyLayout();
      el.locationsContent.scrollTop = 0;
      navReplace();
    });

    const mapBtn = document.createElement("button");
    mapBtn.type = "button";
    mapBtn.className = "drill-map-btn";
    mapBtn.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>' +
      "<span>View on Map</span>";
    mapBtn.addEventListener("click", () => {
      jumpToMapWithFilters({ area: areaObj.id, kind: state.locationKindFilter });
    });

    topRow.append(backBtn, mapBtn);

    const titleRow = document.createElement("div");
    titleRow.className = "drill-title-row";
    titleRow.innerHTML =
      '<h1 class="drill-title">' + escapeHtml(areaObj.fullLabel) + "</h1>" +
      '<span class="view-subtitle">' + areaPlaces.length + " places · " + uniqueTowns.size + (uniqueTowns.size === 1 ? " town" : " towns") + "</span>";

    // Experience filter pills inside this location
    const pills = document.createElement("div");
    pills.className = "area-pills";
    const typeCounts = {};
    for (const p of areaPlaces) {
      for (const t of (p.types || [])) typeCounts[t] = (typeCounts[t] || 0) + 1;
    }
    const availableKinds = KINDS.filter((k) => typeCounts[k] > 0).sort((a, b) => typeCounts[b] - typeCounts[a]);

    for (const [val, lbl, cnt] of [["all", "All", areaPlaces.length], ...availableKinds.map((k) => [k, k, typeCounts[k]])]) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "area-pill";
      btn.setAttribute("aria-pressed", state.locationKindFilter === val ? "true" : "false");
      btn.innerHTML = "<span>" + escapeHtml(lbl) + '</span><span class="pill-count">' + cnt + "</span>";
      btn.addEventListener("click", () => {
        state.locationKindFilter = val;
        renderLocations();
      });
      pills.appendChild(btn);
    }

    el.locationsHeader.append(topRow, titleRow, pills);

    // Filtered places grouped by Town / Sub-location
    const filtered = areaPlaces.filter((p) => {
      if (state.locationKindFilter !== "all" && !(p.types || []).includes(state.locationKindFilter)) return false;
      return true;
    });

    if (!filtered.length) {
      el.locationsContent.innerHTML = '<div class="empty-state"><h3>No matching places</h3><p>Try picking another experience filter.</p></div>';
      return;
    }

    const byTown = new Map();
    for (const p of filtered) {
      const key = p.town || p.zone;
      if (!byTown.has(key)) byTown.set(key, []);
      byTown.get(key).push(p);
    }

    const sortedTowns = [...byTown.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));

    for (const [townName, list] of sortedTowns) {
      const heading = document.createElement("div");
      heading.className = "group-heading";
      heading.innerHTML = "<span>" + escapeHtml(townName) + "</span><span>" + list.length + "</span>";
      el.locationsContent.appendChild(heading);

      const grid = document.createElement("div");
      grid.className = "cards-grid";
      for (const p of list) grid.appendChild(createPlaceCard(p));
      el.locationsContent.appendChild(grid);
    }
  }

  function renderLocationsBodyOnly() {
    el.locationsContent.innerHTML = "";
    const q = state.locationQuery.trim();
    if (q) {
      const matches = PLACES.filter((p) => matchesQuery(p, q));
      const banner = document.createElement("div");
      banner.className = "search-results-banner";
      banner.textContent = matches.length + (matches.length === 1 ? " match" : " matches") + ' for "' + q + '"';
      el.locationsContent.appendChild(banner);
      if (!matches.length) {
        el.locationsContent.innerHTML += '<div class="empty-state"><h3>No places found</h3><p>Try another keyword or clear search.</p></div>';
        return;
      }
      const grid = document.createElement("div");
      grid.className = "cards-grid";
      for (const p of matches) grid.appendChild(createPlaceCard(p));
      el.locationsContent.appendChild(grid);
      return;
    }

    const wrap = document.createElement("div");
    wrap.className = "region-cards";

    for (const area of AREAS) {
      const areaPlaces = PLACES.filter((p) => area.zones.includes(p.zone));
      if (!areaPlaces.length) continue;

      const thumbs = getDistinctThumbs(areaPlaces, 3);
      const savedCount = countPlannedIn(areaPlaces);

      // Top towns
      const townCounts = {};
      const typeCounts = {};
      for (const p of areaPlaces) {
        const tn = p.town || p.zone;
        townCounts[tn] = (townCounts[tn] || 0) + 1;
        for (const t of (p.types || [])) typeCounts[t] = (typeCounts[t] || 0) + 1;
      }
      const topTowns = Object.entries(townCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map((x) => x[0]);
      const topTypes = Object.entries(typeCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4);

      const card = document.createElement("button");
      card.type = "button";
      card.className = "region-card";
      card.dataset.areaId = area.id;

      const mosaicClass =
        thumbs.length === 1 ? "region-mosaic region-mosaic--single"
        : thumbs.length === 2 ? "region-mosaic region-mosaic--double"
        : "region-mosaic";

      const imgsHtml = thumbs.length
        ? thumbs.map((src) => '<img src="' + src + '" alt="" loading="lazy">').join("")
        : '<div style="grid-column:1/-1;background:linear-gradient(135deg,' + area.color + ',#1a1917)"></div>';

      card.innerHTML =
        '<div class="' + mosaicClass + '">' +
        imgsHtml +
        '<div class="region-mosaic-scrim">' +
        '<span class="region-count-pill"><span class="zone-dot" style="background:' + area.color + '"></span>' + areaPlaces.length + " places</span>" +
        (savedCount > 0 ? '<span class="region-saved-pill">' + savedCount + " in Shortlist</span>" : "") +
        "</div></div>" +
        '<div class="region-card-body">' +
        '<div class="region-card-head">' +
        '<h2 class="region-card-title">' + escapeHtml(area.fullLabel) + "</h2>" +
        '<svg class="region-card-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"></polyline></svg>' +
        "</div>" +
        '<p class="region-card-towns">' + escapeHtml(topTowns.join(" · ")) + "</p>" +
        '<div class="region-type-chips">' +
        topTypes.map(([t, c]) => '<span class="tag-chip">' + c + " " + escapeHtml(t) + "</span>").join("") +
        "</div></div>";

      card.addEventListener("click", () => {
        state.locationDrill = area.id;
        state.locationKindFilter = "all";
        renderLocations();
        el.locationsContent.scrollTop = 0;
        navPush("locationDrill");
      });

      wrap.appendChild(card);
    }

    el.locationsContent.appendChild(wrap);
  }

  // ==================== EXPERIENCES VIEW ====================
  function renderExperiences() {
    el.experiencesHeader.innerHTML = "";
    el.experiencesContent.innerHTML = "";

    if (!state.experienceDrill) {
      const top = document.createElement("div");
      top.className = "view-header-top";
      top.innerHTML =
        '<h1 class="view-title">Experiences</h1>' +
        '<span class="view-subtitle">' + EXPERIENCE_META.length + " categories</span>";

      const searchRow = buildSearchBox(state.experienceQuery, "Search experiences, food, culture…", (val) => {
        state.experienceQuery = val;
        renderExperiencesBodyOnly();
      });

      el.experiencesHeader.append(top, searchRow);
      renderExperiencesBodyOnly();
      return;
    }

    // DRILL-DOWN INTO AN EXPERIENCE CATEGORY
    const kindName = state.experienceDrill;
    const kindPlaces = PLACES.filter((p) => (p.types || []).includes(kindName));

    const regionsRepresented = new Set(kindPlaces.map((p) => areaForZone(p.zone).id));

    const topRow = document.createElement("div");
    topRow.className = "drill-top-row";

    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "back-pill";
    backBtn.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="15 18 9 12 15 6"></polyline></svg>' +
      "<span>Experiences</span>";
    backBtn.addEventListener("click", () => {
      const cur = navCurrent();
      // Only unwind with history.back() when this entry was created by opening
      // the experience itself; then the entry right before it is the
      // Experiences overview. If the user switched tabs (or anything else)
      // since, the previous entry can be another tab (e.g. Locations), so go
      // up in place instead.
      if (cur && cur.idx > 0 && cur.via === "experienceDrill" && cur.experienceDrill && !cur.detailId && !cur.reelOpen) {
        state.experienceQuery = "";
        history.back();
        return;
      }
      state.experienceDrill = null;
      state.experienceAreaFilter = "all";
      state.experienceQuery = "";
      if (!isDesktop()) state.tab = "experiences";
      state.desktopTab = "experiences";
      renderExperiences();
      applyLayout();
      el.experiencesContent.scrollTop = 0;
      navReplace();
    });

    const mapBtn = document.createElement("button");
    mapBtn.type = "button";
    mapBtn.className = "drill-map-btn";
    mapBtn.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>' +
      "<span>View on Map</span>";
    mapBtn.addEventListener("click", () => {
      jumpToMapWithFilters({ area: state.experienceAreaFilter, kind: kindName });
    });

    topRow.append(backBtn, mapBtn);

    const titleRow = document.createElement("div");
    titleRow.className = "drill-title-row";
    titleRow.innerHTML =
      '<h1 class="drill-title">' + escapeHtml(kindName) + "</h1>" +
      '<span class="view-subtitle">' + kindPlaces.length + " places · " + regionsRepresented.size + (regionsRepresented.size === 1 ? " region" : " regions") + "</span>";

    // Region filter pills inside this Experience
    const pills = document.createElement("div");
    pills.className = "area-pills";
    const areaCounts = {};
    for (const p of kindPlaces) {
      const aid = areaForZone(p.zone).id;
      areaCounts[aid] = (areaCounts[aid] || 0) + 1;
    }
    const availableAreas = AREAS.filter((a) => areaCounts[a.id] > 0).sort((a, b) => areaCounts[b.id] - areaCounts[a.id]);

    for (const item of [{ id: "all", label: "All regions", color: null, cnt: kindPlaces.length }, ...availableAreas.map((a) => ({ id: a.id, label: a.label, color: a.color, cnt: areaCounts[a.id] }))]) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "area-pill";
      btn.setAttribute("aria-pressed", state.experienceAreaFilter === item.id ? "true" : "false");
      btn.innerHTML =
        (item.color ? '<span class="pill-dot" style="background:' + item.color + '"></span>' : "") +
        "<span>" + escapeHtml(item.label) + '</span><span class="pill-count">' + item.cnt + "</span>";
      btn.addEventListener("click", () => {
        state.experienceAreaFilter = item.id;
        renderExperiences();
      });
      pills.appendChild(btn);
    }

    el.experiencesHeader.append(topRow, titleRow, pills);

    // Filtered places grouped by Region / Location
    const filtered = kindPlaces.filter((p) => {
      if (state.experienceAreaFilter !== "all" && areaForZone(p.zone).id !== state.experienceAreaFilter) return false;
      return true;
    });

    if (!filtered.length) {
      el.experiencesContent.innerHTML = '<div class="empty-state"><h3>No matching places</h3><p>Try picking another region filter.</p></div>';
      return;
    }

    for (const area of availableAreas) {
      const group = filtered.filter((p) => area.zones.includes(p.zone));
      if (!group.length) continue;

      const heading = document.createElement("div");
      heading.className = "group-heading";
      heading.innerHTML = "<span>" + escapeHtml(area.fullLabel) + "</span><span>" + group.length + "</span>";
      el.experiencesContent.appendChild(heading);

      const grid = document.createElement("div");
      grid.className = "cards-grid";
      for (const p of group) grid.appendChild(createPlaceCard(p));
      el.experiencesContent.appendChild(grid);
    }
  }

  function renderExperiencesBodyOnly() {
    el.experiencesContent.innerHTML = "";
    const q = state.experienceQuery.trim();
    if (q) {
      const matches = PLACES.filter((p) => matchesQuery(p, q));
      const banner = document.createElement("div");
      banner.className = "search-results-banner";
      banner.textContent = matches.length + (matches.length === 1 ? " match" : " matches") + ' for "' + q + '"';
      el.experiencesContent.appendChild(banner);
      if (!matches.length) {
        el.experiencesContent.innerHTML += '<div class="empty-state"><h3>No places found</h3><p>Try another keyword or clear search.</p></div>';
        return;
      }
      const grid = document.createElement("div");
      grid.className = "cards-grid";
      for (const p of matches) grid.appendChild(createPlaceCard(p));
      el.experiencesContent.appendChild(grid);
      return;
    }

    const grid = document.createElement("div");
    grid.className = "exp-grid";

    for (const meta of EXPERIENCE_META) {
      const list = PLACES.filter((p) => (p.types || []).includes(meta.name));
      if (!list.length) continue;

      const thumb = getDistinctThumbs(list, 1)[0] || null;
      const savedCount = countPlannedIn(list);

      const areaCounts = {};
      for (const p of list) {
        const a = areaForZone(p.zone);
        areaCounts[a.label] = (areaCounts[a.label] || 0) + 1;
      }
      const topCities = Object.entries(areaCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map((x) => x[0].replace("+", ""));

      const card = document.createElement("button");
      card.type = "button";
      card.className = "exp-card";
      card.dataset.expName = meta.name;

      card.innerHTML =
        '<div class="exp-banner" style="background:' + meta.color + '">' +
        (thumb ? '<img src="' + thumb + '" alt="" loading="lazy">' : "") +
        '<div class="exp-banner-overlay">' +
        '<span class="exp-icon-badge" style="background:' + meta.color + '">' + meta.icon + "</span>" +
        '<span class="exp-count-badge">' + list.length + "</span>" +
        "</div></div>" +
        '<div class="exp-card-body">' +
        '<h2 class="exp-card-title">' + escapeHtml(meta.name) + "</h2>" +
        '<p class="exp-card-cities">' + escapeHtml(topCities.join(", ")) + "</p>" +
        (savedCount > 0 ? '<div class="exp-card-saved">' + savedCount + " in Shortlist</div>" : "") +
        "</div>";

      card.addEventListener("click", () => {
        state.experienceDrill = meta.name;
        state.experienceAreaFilter = "all";
        renderExperiences();
        el.experiencesContent.scrollTop = 0;
        navPush("experienceDrill");
      });

      grid.appendChild(card);
    }

    el.experiencesContent.appendChild(grid);
  }

  function buildSearchBox(initialValue, placeholder, onInput) {
    const row = document.createElement("div");
    row.className = "search-row";

    const box = document.createElement("div");
    box.className = "search-box";
    box.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>';

    const input = document.createElement("input");
    input.type = "search";
    input.placeholder = placeholder;
    input.value = initialValue;
    input.setAttribute("aria-label", placeholder);

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "search-clear";
    clearBtn.setAttribute("aria-label", "Clear search");
    clearBtn.hidden = !initialValue;
    clearBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

    input.addEventListener("input", () => {
      clearBtn.hidden = !input.value;
      onInput(input.value);
    });
    clearBtn.addEventListener("click", () => {
      input.value = "";
      clearBtn.hidden = true;
      onInput("");
      input.focus();
    });

    box.append(input, clearBtn);
    row.appendChild(box);
    return row;
  }

  // ==================== MY PLAN VIEW ====================
  function createDaySelectOptions(currentValue) {
    let html = '<option value="none"' + (currentValue === "none" ? " selected" : "") + ">Remove</option>";
    html += '<option value="shortlist"' + (currentValue === "shortlist" ? " selected" : "") + ">Shortlist</option>";
    for (let d = 1; d <= state.plan.dayCount; d++) {
      const val = "day:" + d;
      html += '<option value="' + val + '"' + (currentValue === val ? " selected" : "") + ">Day " + d + "</option>";
    }
    return html;
  }

  function renderPlan() {
    const stats = getPlanStats();

    if (stats.total > 0) {
      el.navPlanBadge.hidden = false;
      el.navPlanBadge.textContent = String(stats.total);
    } else {
      el.navPlanBadge.hidden = true;
    }

    el.desktopPlanBadges.forEach((b) => {
      if (stats.total > 0) {
        b.hidden = false;
        b.textContent = String(stats.total);
      } else {
        b.hidden = true;
      }
    });

    updateItineraryBadges();

    el.planContent.innerHTML = "";
    el.planContent.appendChild(buildPlanSectionBar());

    if (showingItineraries()) {
      renderItineraries();
      return;
    }
    renderSelectedPlan(stats);
  }

  function renderSelectedPlan(stats) {
    const statsEl = document.createElement("div");
    statsEl.className = "plan-stats";
    statsEl.innerHTML =
      '<div class="stat-tile"><div class="stat-num">' + stats.dayPlaces + '</div><div class="stat-label">Scheduled</div></div>' +
      '<div class="stat-tile"><div class="stat-num">' + stats.shortlist + '</div><div class="stat-label">Shortlist</div></div>' +
      '<div class="stat-tile"><div class="stat-num">' + stats.activeDays + '</div><div class="stat-label">Active Days</div></div>';
    el.planContent.appendChild(statsEl);

    if (stats.total === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML =
        "<h3>Your Shortlist is empty</h3>" +
        "<p>Browse by Locations, Experiences, or Map to save spots to your Shortlist or assign them to Day 1–14.</p>" +
        '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">' +
        '<button type="button" class="btn-primary" id="empty-loc-btn">Browse Locations</button>' +
        '<button type="button" class="btn-outline" id="empty-exp-btn" style="height:44px">Experiences</button>' +
        "</div>";
      el.planContent.appendChild(empty);
      document.getElementById("empty-loc-btn").addEventListener("click", () => setTab("locations"));
      document.getElementById("empty-exp-btn").addEventListener("click", () => setTab("experiences"));
      return;
    }

    const dayNumbers = Object.keys(state.plan.days)
      .map(Number)
      .filter((d) => (state.plan.days[d] || []).length > 0)
      .sort((a, b) => a - b);

    for (const dayNum of dayNumbers) {
      const ids = state.plan.days[dayNum];
      const dayPlaces = ids.map((id) => placeById.get(id)).filter(Boolean);
      const zones = [...new Set(dayPlaces.map((p) => p.zone))];

      const card = document.createElement("section");
      card.className = "day-card";

      const header = document.createElement("div");
      header.className = "day-card-header";
      header.innerHTML =
        '<div><h3 class="day-card-title">Day ' + dayNum + "</h3>" +
        '<div class="day-card-sub">' + escapeHtml(zones.join(", ")) + " · " + dayPlaces.length + (dayPlaces.length === 1 ? " stop" : " stops") + "</div></div>";

      const mapBtn = document.createElement("button");
      mapBtn.type = "button";
      mapBtn.className = "day-map-btn";
      mapBtn.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>' +
        "<span>Map</span>";
      mapBtn.addEventListener("click", () => {
        state.dayFocus = dayNum;
        if (!isDesktop()) setTab("map");
        updateAll();
        fitMapToPlaces(getFilteredMapPlaces());
      });
      header.appendChild(mapBtn);

      const itemsWrap = document.createElement("div");
      itemsWrap.className = "day-items";

      dayPlaces.forEach((place, idx) => {
        const row = document.createElement("div");
        row.className = "day-item";

        const num = document.createElement("span");
        num.className = "day-order-num";
        num.textContent = String(idx + 1);

        const main = document.createElement("button");
        main.type = "button";
        main.className = "day-item-main";
        main.innerHTML =
          '<div class="day-item-name">' + escapeHtml(placeTitle(place)) + "</div>" +
          '<div class="day-item-meta">' + escapeHtml(placeSubtitle(place) + (place.time ? " · " + place.time.split(/\.\s+/)[0] : "")) + "</div>";
        main.addEventListener("click", () => openPlaceDetail(place.id, true));

        const actions = document.createElement("div");
        actions.className = "day-item-actions";

        const upBtn = document.createElement("button");
        upBtn.type = "button";
        upBtn.className = "icon-btn-sm";
        upBtn.setAttribute("aria-label", "Move up");
        upBtn.disabled = idx === 0;
        upBtn.innerHTML = "&#8593;";
        upBtn.addEventListener("click", () => moveInDay(dayNum, place.id, -1));

        const downBtn = document.createElement("button");
        downBtn.type = "button";
        downBtn.className = "icon-btn-sm";
        downBtn.setAttribute("aria-label", "Move down");
        downBtn.disabled = idx === dayPlaces.length - 1;
        downBtn.innerHTML = "&#8595;";
        downBtn.addEventListener("click", () => moveInDay(dayNum, place.id, 1));

        const moveSel = document.createElement("select");
        moveSel.className = "day-move-select";
        moveSel.setAttribute("aria-label", "Move " + place.name);
        moveSel.innerHTML = createDaySelectOptions("day:" + dayNum);
        moveSel.addEventListener("change", () => {
          if (moveSel.value === "none") {
            removeWithUndo(place.id);
            return;
          }
          assignPlace(place.id, moveSel.value);
          showToast("Moved " + place.name);
        });

        actions.append(upBtn, downBtn, moveSel);

        const controls = document.createElement("div");
        controls.className = "day-item-controls";
        controls.append(actions, createRemoveButton(place, "Day " + dayNum));
        row.append(num, main, controls);
        itemsWrap.appendChild(row);
      });

      card.append(header, itemsWrap);
      el.planContent.appendChild(card);
    }

    if (state.plan.shortlist.length > 0) {
      const slPlaces = state.plan.shortlist.map((id) => placeById.get(id)).filter(Boolean);
      const card = document.createElement("section");
      card.className = "day-card";

      const header = document.createElement("div");
      header.className = "day-card-header";
      header.innerHTML =
        '<div><h3 class="day-card-title">&#9733; Shortlist</h3>' +
        '<div class="day-card-sub">' + slPlaces.length + (slPlaces.length === 1 ? " unassigned place" : " unassigned places") + "</div></div>";

      const mapBtn = document.createElement("button");
      mapBtn.type = "button";
      mapBtn.className = "day-map-btn";
      mapBtn.textContent = "Show on Map";
      mapBtn.addEventListener("click", () => {
        state.dayFocus = "shortlist";
        if (!isDesktop()) setTab("map");
        updateAll();
        fitMapToPlaces(getFilteredMapPlaces());
      });
      header.appendChild(mapBtn);

      const itemsWrap = document.createElement("div");
      itemsWrap.className = "day-items";

      for (const place of slPlaces) {
        const row = document.createElement("div");
        row.className = "day-item";

        const dot = document.createElement("span");
        dot.className = "zone-dot";
        dot.style.background = COLORS[place.zone] || "#5b564e";

        const main = document.createElement("button");
        main.type = "button";
        main.className = "day-item-main";
        main.innerHTML =
          '<div class="day-item-name">' + escapeHtml(placeTitle(place)) + "</div>" +
          '<div class="day-item-meta">' + escapeHtml(placeSubtitle(place)) + "</div>";
        main.addEventListener("click", () => openPlaceDetail(place.id, true));

        const moveSel = document.createElement("select");
        moveSel.className = "day-move-select";
        moveSel.setAttribute("aria-label", "Assign " + place.name + " to a day");
        moveSel.innerHTML = createDaySelectOptions("shortlist");
        moveSel.addEventListener("change", () => {
          if (moveSel.value === "none") {
            removeWithUndo(place.id);
            return;
          }
          assignPlace(place.id, moveSel.value);
          showToast("Updated Shortlist");
        });

        const controls = document.createElement("div");
        controls.className = "day-item-controls";
        controls.append(moveSel, createRemoveButton(place, "Shortlist"));
        row.append(dot, main, controls);
        itemsWrap.appendChild(row);
      }

      card.append(header, itemsWrap);
      el.planContent.appendChild(card);
    }

    const addDayWrap = document.createElement("div");
    addDayWrap.style.cssText = "display:flex;justify-content:center;padding-top:6px;";
    const addDayBtn = document.createElement("button");
    addDayBtn.type = "button";
    addDayBtn.className = "btn-outline";
    addDayBtn.textContent = "+ Add Day " + (state.plan.dayCount + 1);
    addDayBtn.addEventListener("click", () => {
      state.plan.dayCount++;
      savePlan();
      renderPlan();
      syncSend({ op: "setDayCount", dayCount: state.plan.dayCount });
      showToast("Added Day " + state.plan.dayCount + " to day picker");
    });
    addDayWrap.appendChild(addDayBtn);
    el.planContent.appendChild(addDayWrap);
  }

  const SPRING_TAG_CLASS = {
    "Peak Sakura Window": "sakura",
    "High Spring Crowds": "crowds",
    "Closed / Limited": "closed",
    "Cool / Lingering Snow": "cool",
    "Great Spring Pick": "great",
    "Warm / Early Spring": "warm"
  };

  function springCalloutHtml(place) {
    if (!place.spring_note) return "";
    const tag = place.spring_tag || "";
    const kind = SPRING_TAG_CLASS[tag] || "great";
    return (
      '<div class="spring-box spring-box--' + kind + '">' +
      '<div class="spring-box-head"><h3><span aria-hidden="true">🌸</span> Late Mar – Early Apr</h3>' +
      (tag ? '<span class="spring-pill spring-pill--' + kind + '">' + (kind === "closed" ? "⚠ " : "") + escapeHtml(tag) + "</span>" : "") +
      "</div>" +
      "<p>" + escapeHtml(place.spring_note) + "</p>" +
      '<p class="spring-footnote">Seasonal expectations, not guarantees. Blossom dates are forecasts and can shift by days.</p>' +
      "</div>"
    );
  }

  // ==================== PLACE DETAIL SHEET ====================
  function openPlaceDetail(id, panMap) {
    const place = placeById.get(id);
    if (!place) return;
    const wasOpen = el.detailSheet.classList.contains("is-open");
    state.selectedId = id;

    const thumbUrl = getPrimaryThumb(place);
    const asgn = getPlaceAssignment(place.id);
    const asgnVal = asgn.type === "day" ? "day:" + asgn.day : asgn.type === "shortlist" ? "shortlist" : "none";
    const selectClass = asgn.type === "day" ? "" : asgn.type === "shortlist" ? " is-shortlist" : " is-unassigned";

    let dayOptions = '<option value="none"' + (asgnVal === "none" ? " selected" : "") + ">" + (asgn.type === "none" ? "+ Add to Shortlist" : "Remove from Shortlist") + "</option>";
    dayOptions += '<option value="shortlist"' + (asgnVal === "shortlist" ? " selected" : "") + ">&#9733; Shortlist</option>";
    for (let d = 1; d <= state.plan.dayCount; d++) {
      const val = "day:" + d;
      dayOptions += '<option value="' + val + '"' + (asgnVal === val ? " selected" : "") + ">Day " + d + "</option>";
    }

    const heroHtml = thumbUrl
      ? '<div class="detail-hero"><img src="' + thumbUrl + '" alt="' + escapeHtml(placeTitle(place)) + '"><div class="detail-hero-scrim">' +
        '<span class="hero-badge"><span class="zone-dot" style="background:' + (COLORS[place.zone] || "#fff") + '"></span>' + escapeHtml(place.zone) + "</span>" +
        (place.pin === "example" ? '<span class="hero-badge hero-badge--example">Example pin</span>' : '<span class="hero-badge">Exact pin</span>') +
        "</div></div>"
      : '<div class="detail-hero detail-hero--editorial" style="background:linear-gradient(135deg,' + (COLORS[place.zone] || "#2b4570") + ', #1a1917)">' +
        '<span class="hero-badge">' + escapeHtml(place.zone) + "</span>" +
        (place.pin === "example" ? '<span class="hero-badge hero-badge--example">Example pin</span>' : '<span class="hero-badge">Exact pin</span>') +
        "</div>";

    const tagsHtml = (place.types || [])
      .map((t) => '<span class="tag-chip">' + escapeHtml(t) + "</span>")
      .join("");

    let reelsHtml = "";
    if (place.reels && place.reels.length) {
      const cards = place.reels.map((url, idx) => {
        const thumb = reelThumbPath(url);
        const isYt = !!youtubeId(url);
        const kind = isYt ? "Video" : "Reel";
        return (
          '<button type="button" class="reel-card" data-reel-idx="' + idx + '" aria-label="Play ' + kind + ' ' + (idx + 1) + ' here">' +
          '<div class="reel-thumb">' +
          (thumb
            ? '<img src="' + thumb + '" alt="' + (isYt ? "YouTube video " : "Instagram Reel ") + (idx + 1) + '" loading="lazy" onerror="this.outerHTML=window.REEL_FALLBACK_HTML||\'\'">'
            : REEL_FALLBACK_HTML) +
          '<span class="reel-play"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg></span>' +
          (isYt ? '<span class="reel-source">YouTube</span>' : "") +
          '</div><div class="reel-label">' + kind + " " + (idx + 1) + "</div></button>"
        );
      }).join("");
      reelsHtml =
        '<div class="detail-section"><h3>' + (place.reels.some((u) => youtubeId(u)) ? "Reels &amp; Videos" : "Instagram Reels") + '</h3><div class="reels-strip">' +
        cards +
        '</div><p class="footnote">Curated for trip-planning value. Tap to play here.</p></div>';
    }

    const nearby = getNearbyPlaces(place, 3);
    const nearbyHtml = nearby.length
      ? '<div class="detail-section"><h3>Nearby on this map</h3><div class="nearby-list">' +
        nearby.map(({ place: np, km }) =>
          '<button type="button" class="nearby-item" data-nearby-id="' + escapeHtml(np.id) + '">' +
          '<div><div class="nearby-name">' + escapeHtml(placeTitle(np)) + '</div>' +
          (np.headline && np.headline !== np.name ? '<div class="nearby-place">' + escapeHtml(np.name) + '</div>' : "") +
          '<div class="nearby-meta">' + escapeHtml((np.town || np.zone) + " · " + (np.types || []).slice(0, 2).join(", ")) + "</div></div>" +
          '<span class="nearby-dist">' + formatDist(km) + "</span></button>"
        ).join("") +
        "</div></div>"
      : "";

    el.detailScroll.innerHTML =
      heroHtml +
      '<h2 class="detail-title">' + escapeHtml(placeTitle(place)) + "</h2>" +
      (place.headline && place.headline !== place.name ? '<div class="detail-place">' + escapeHtml(place.name) + "</div>" : "") +
      '<div class="detail-subtitle">' +
      "<span>" + escapeHtml(place.town && place.town !== place.zone ? place.town + ", " + place.zone : place.zone) + "</span>" +
      (tagsHtml ? "<span>·</span>" + tagsHtml : "") +
      "</div>" +
      '<div class="detail-actions">' +
      '<div class="day-assign-wrap">' +
      '<select class="day-assign-select' + selectClass + '" id="detail-day-select" aria-label="Assign to trip day">' + dayOptions + "</select>" +
      '<svg class="day-assign-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="' + (asgn.type === "none" ? "#2b4570" : "#ffffff") + '" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
      "</div>" +
      '<a class="action-pill" href="' + googleMapsUrl(place) + '" target="_blank" rel="noopener noreferrer">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>' +
      "<span>Maps</span></a>" +
      '<button type="button" class="action-pill" id="detail-share-btn" aria-label="Copy share link">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>' +
      "</button>" +
      "</div>" +
      (asgn.type !== "none"
        ? '<div class="detail-plan-row"><span class="detail-plan-status">In ' + escapeHtml(assignmentLabel(asgn)) + '</span>' +
          '<button type="button" class="detail-remove-btn" id="detail-remove-btn" aria-label="Remove from ' + escapeHtml(assignmentLabel(asgn)) + '">' +
          REMOVE_ICON + "<span>Remove from " + escapeHtml(assignmentLabel(asgn)) + "</span></button></div>"
        : "") +
      '<div class="info-tiles">' +
      '<div class="info-tile"><div class="info-tile-label"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>Time</div><div class="info-tile-value">' + escapeHtml(place.time || "Flexible") + "</div></div>" +
      '<div class="info-tile"><div class="info-tile-label"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M6 6l6 6 6-6M7 14h10M7 18h10"></path></svg>Cost</div><div class="info-tile-value">' + escapeHtml(place.cost || "Varies") + "</div></div>" +
      "</div>" +
      springCalloutHtml(place) +
      (place.brief ? '<div class="detail-section"><h3>What it is</h3><p>' + escapeHtml(place.brief) + "</p></div>" : "") +
      (place.tips ? '<div class="tips-box"><h3>Traveler Notes</h3><p>' + escapeHtml(place.tips) + "</p></div>" : "") +
      reelsHtml +
      nearbyHtml;

    el.detailScroll.scrollTop = 0;

    const daySel = document.getElementById("detail-day-select");
    daySel.addEventListener("change", () => {
      const val = daySel.value;
      if (val === "none") {
        removeWithUndo(place.id, () => openPlaceDetail(place.id, false));
        return;
      }
      assignPlace(place.id, val);
      showToast(val === "shortlist" ? "Saved to Shortlist" : "Added to Day " + val.slice(4));
      openPlaceDetail(place.id, false);
    });

    const detailRemove = document.getElementById("detail-remove-btn");
    if (detailRemove) {
      detailRemove.addEventListener("click", () => {
        removeWithUndo(place.id, () => openPlaceDetail(place.id, false));
      });
    }

    document.getElementById("detail-share-btn").addEventListener("click", async () => {
      const shareUrl = location.origin + location.pathname + "#" + encodeURIComponent(place.id);
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Link copied");
      } catch (_) {
        showToast("Link ready in address bar");
      }
    });

    el.detailScroll.querySelectorAll("[data-reel-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openReelViewer(place, Number(btn.getAttribute("data-reel-idx")), btn);
      });
    });

    el.detailScroll.querySelectorAll("[data-nearby-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPlaceDetail(btn.getAttribute("data-nearby-id"), true);
      });
    });

    resetSheetDragStyles();
    el.filterSheet.classList.remove("is-open");
    el.detailSheet.classList.add("is-open");
    el.backdrop.classList.add("is-open");
    syncOverlayOpenClass();
    // A newly opened card gets its own history entry so Back closes it.
    // Switching to a nearby place inside an open card just updates that entry.
    if (!wasOpen) navPush("detail");
    else navReplace();

    renderMap();
    if (panMap) {
      const zoom = Math.max(map.getZoom(), 13);
      if (isDesktop()) {
        map.flyTo([place.lat, place.lng], zoom, { duration: 0.45 });
      } else {
        const pt = map.project([place.lat, place.lng], zoom);
        pt.y += window.innerHeight * 0.24;
        map.flyTo(map.unproject(pt, zoom), zoom, { duration: 0.45 });
      }
    }
  }

  function closeSheets() {
    resetSheetDragStyles();
    el.detailSheet.classList.remove("is-open");
    el.filterSheet.classList.remove("is-open");
    el.backdrop.classList.remove("is-open");
    if (state.selectedId) {
      state.selectedId = null;
      updateFilterHash();
      renderMap();
      renderLocations();
      renderExperiences();
    }
    syncOverlayOpenClass();
  }

  // UI-driven sheet close (X, backdrop, drag-down, Escape, Apply). When the
  // current history entry is the one that opened the sheet, unwind it with
  // history.back() so a later Back press does not replay the closed sheet.
  function requestCloseSheets() {
    const detailOpen = el.detailSheet.classList.contains("is-open");
    const filterOpen = el.filterSheet.classList.contains("is-open");
    if (!detailOpen && !filterOpen) {
      closeSheets();
      return;
    }
    const cur = navCurrent();
    if (cur && cur.idx > 0 && !cur.reelOpen && ((detailOpen && cur.detailId) || (filterOpen && cur.filterOpen))) {
      history.back();
      return;
    }
    closeSheets();
    navReplace();
  }

  // ==================== FILTER SHEET (MAP) ====================
  function openFilterSheet() {
    resetSheetDragStyles();
    renderFilterSheetBody();
    el.detailSheet.classList.remove("is-open");
    el.filterSheet.classList.add("is-open");
    el.backdrop.classList.add("is-open");
    syncOverlayOpenClass();
    navPush("filter");
  }

  function renderFilterSheetBody() {
    el.filterScroll.innerHTML = "";

    const title = document.createElement("h2");
    title.className = "filter-sheet-title";
    title.textContent = "Filter map";
    el.filterScroll.appendChild(title);

    const kindGroup = document.createElement("div");
    kindGroup.className = "filter-group";
    kindGroup.innerHTML = '<div class="filter-group-label">Experience type</div>';
    const kindWrap = document.createElement("div");
    kindWrap.className = "chip-wrap";
    for (const [val, lbl] of [["all", "All types"], ...KINDS.map((k) => [k, k])]) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "filter-chip";
      chip.setAttribute("aria-pressed", state.kind === val ? "true" : "false");
      chip.textContent = lbl;
      chip.addEventListener("click", () => {
        state.dayFocus = null;
        state.kind = val;
        renderFilterSheetBody();
        updateAll();
      });
      kindWrap.appendChild(chip);
    }
    kindGroup.appendChild(kindWrap);
    el.filterScroll.appendChild(kindGroup);

    if (state.area !== "all") {
      const areaObj = areaById(state.area);
      const towns = [...new Set(PLACES.filter((p) => areaObj && areaObj.zones.includes(p.zone)).map(townKey))].sort();
      if (towns.length > 1) {
        const townGroup = document.createElement("div");
        townGroup.className = "filter-group";
        townGroup.innerHTML = '<div class="filter-group-label">Town / Neighbourhood</div>';
        const townWrap = document.createElement("div");
        townWrap.className = "chip-wrap";
        for (const [val, lbl] of [["all", "All towns"], ...towns.map((t) => [t, t === "__none__" ? "General" : t])]) {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "filter-chip";
          chip.setAttribute("aria-pressed", state.town === val ? "true" : "false");
          chip.textContent = lbl;
          chip.addEventListener("click", () => {
            state.dayFocus = null;
            state.town = val;
            renderFilterSheetBody();
            updateAll();
          });
          townWrap.appendChild(chip);
        }
        townGroup.appendChild(townWrap);
        el.filterScroll.appendChild(townGroup);
      }
    }

    const planGroup = document.createElement("div");
    planGroup.className = "filter-group";
    planGroup.innerHTML = '<div class="filter-group-label">Trip plan status</div>';
    const planWrap = document.createElement("div");
    planWrap.className = "chip-wrap";
    for (const [val, lbl] of [
      ["all", "All"],
      ["planned", "In Shortlist"],
      ["shortlist", "Shortlisted"],
      ["unplanned", "Not yet planned"]
    ]) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "filter-chip";
      chip.setAttribute("aria-pressed", state.planFilter === val ? "true" : "false");
      chip.textContent = lbl;
      chip.addEventListener("click", () => {
        state.dayFocus = null;
        state.planFilter = val;
        renderFilterSheetBody();
        updateAll();
      });
      planWrap.appendChild(chip);
    }
    planGroup.appendChild(planWrap);
    el.filterScroll.appendChild(planGroup);

    const pinGroup = document.createElement("div");
    pinGroup.className = "filter-group";
    pinGroup.innerHTML = '<div class="filter-group-label">Pin type</div>';
    const pinWrap = document.createElement("div");
    pinWrap.className = "chip-wrap";
    for (const [val, lbl] of [
      ["all", "All pins"],
      ["exact", "Exact locations"],
      ["example", "Example spots"]
    ]) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "filter-chip";
      chip.setAttribute("aria-pressed", state.pinFilter === val ? "true" : "false");
      chip.textContent = lbl;
      chip.addEventListener("click", () => {
        state.dayFocus = null;
        state.pinFilter = val;
        renderFilterSheetBody();
        updateAll();
      });
      pinWrap.appendChild(chip);
    }
    pinGroup.appendChild(pinWrap);
    el.filterScroll.appendChild(pinGroup);

    const n = getFilteredMapPlaces().length;
    el.filterApply.textContent = "Show " + n + (n === 1 ? " place" : " places");
  }

  function resetMapFilters() {
    state.area = "all";
    state.town = "all";
    state.kind = "all";
    state.pinFilter = "all";
    state.planFilter = "all";
    state.dayFocus = null;
    state.query = "";
    syncMapSearch();
    updateFilterHash();
    updateAll();
    fitMapToPlaces(getFilteredMapPlaces());
    if (el.filterSheet.classList.contains("is-open")) renderFilterSheetBody();
  }

  // ==================== EXPORT / COPY PLAN ====================
  function buildPlanText() {
    const lines = ["Japan Trip Itinerary", "====================", ""];
    const dayNumbers = Object.keys(state.plan.days)
      .map(Number)
      .filter((d) => (state.plan.days[d] || []).length > 0)
      .sort((a, b) => a - b);

    for (const d of dayNumbers) {
      lines.push("Day " + d);
      const list = state.plan.days[d].map((id) => placeById.get(id)).filter(Boolean);
      list.forEach((p, idx) => {
        lines.push("  " + (idx + 1) + ". " + p.name + " (" + (p.town || p.zone) + ")");
        if (p.time || p.cost) {
          lines.push("     " + [p.time, p.cost].filter(Boolean).join(" | "));
        }
        lines.push("     " + googleMapsUrl(p));
      });
      lines.push("");
    }

    if (state.plan.shortlist.length) {
      lines.push("Shortlist (Unassigned)");
      for (const id of state.plan.shortlist) {
        const p = placeById.get(id);
        if (p) lines.push("  - " + p.name + " (" + (p.town || p.zone) + ")");
      }
      lines.push("");
    }

    return lines.join("\n");
  }

  // ==================== TABS & LAYOUT ====================
  // Top-level navigation:
  //   mobile bottom bar: Map | Explore (Locations | Experiences) | My Plan | Itineraries
  //   desktop sidebar:        Explore (Locations | Experiences) | My Plan | Itineraries
  // "locations" / "experiences" remain the internal pane ids; "explore" resolves
  // to whichever lens (state.exploreLens) was last used.
  const SIDEBAR_TABS = ["locations", "experiences", "plan", "itineraries"];

  function isExplorePane(tab) {
    return tab === "locations" || tab === "experiences";
  }

  function resolveTab(tab) {
    if (tab === "explore") return state.exploreLens === "experiences" ? "experiences" : "locations";
    return tab;
  }

  // Which pane the plan-pane element is currently showing depends on the
  // viewport: itineraries live in the same pane as My Plan, with a different header.
  function showingItineraries() {
    return isDesktop() ? state.desktopTab === "itineraries" : state.tab === "itineraries";
  }

  function syncPlanSectionMirror() {
    state.planSection = showingItineraries() ? "itineraries" : "selected";
  }

  function setTab(nextTab) {
    nextTab = resolveTab(nextTab);
    const changed = state.tab !== nextTab;
    state.tab = nextTab;
    if (SIDEBAR_TABS.includes(nextTab)) {
      state.desktopTab = nextTab;
    }
    if (isExplorePane(nextTab)) state.exploreLens = nextTab;
    applyLayout();
    if (changed) navPush("tab");
  }

  function setDesktopTab(nextTab) {
    nextTab = resolveTab(nextTab);
    if (!SIDEBAR_TABS.includes(nextTab)) return;
    const changed = state.desktopTab !== nextTab;
    state.desktopTab = nextTab;
    // Keep the mobile tab in step so rotating / resizing lands on the same view.
    state.tab = nextTab;
    if (isExplorePane(nextTab)) state.exploreLens = nextTab;
    applyLayout();
    if (changed) navPush("tab");
  }

  function setExploreLens(lens) {
    if (!isExplorePane(lens)) return;
    state.exploreLens = lens;
    if (isDesktop()) setDesktopTab(lens);
    else setTab(lens);
  }

  function updateExploreSwitch() {
    const lens = isDesktop()
      ? (isExplorePane(state.desktopTab) ? state.desktopTab : state.exploreLens)
      : (isExplorePane(state.tab) ? state.tab : state.exploreLens);
    el.exploreSwitchBtns.forEach((btn) => {
      const on = btn.dataset.explore === lens ? "true" : "false";
      btn.setAttribute("aria-selected", on);
      btn.setAttribute("aria-pressed", on);
    });
  }

  function updatePlanPaneChrome() {
    const itin = showingItineraries();
    if (el.planPaneTitle) el.planPaneTitle.textContent = itin ? "Itineraries" : "Shortlist";
    if (el.planActionsRow) el.planActionsRow.hidden = itin;
    el.planPane.setAttribute("aria-label", itin ? "Itinerary options" : "Your Shortlist");
  }

  function applyLayout() {
    const desktop = isDesktop();
    const wasItin = state.planSection === "itineraries";
    if (desktop) {
      el.locationsPane.hidden = state.desktopTab !== "locations";
      el.experiencesPane.hidden = state.desktopTab !== "experiences";
      el.planPane.hidden = !(state.desktopTab === "plan" || state.desktopTab === "itineraries");
      el.desktopTabs.forEach((btn) => {
        const key = btn.dataset.desktopTab;
        const on = key === "explore" ? isExplorePane(state.desktopTab) : key === state.desktopTab;
        btn.setAttribute("aria-selected", on ? "true" : "false");
      });
    } else {
      el.locationsPane.hidden = state.tab !== "locations";
      el.experiencesPane.hidden = state.tab !== "experiences";
      el.planPane.hidden = !(state.tab === "plan" || state.tab === "itineraries");
      el.navTabs.forEach((btn) => {
        const key = btn.dataset.tab;
        const on = key === "explore" ? isExplorePane(state.tab) : key === state.tab;
        btn.setAttribute("aria-selected", on ? "true" : "false");
      });
    }
    updateExploreSwitch();
    updatePlanPaneChrome();
    syncPlanSectionMirror();
    if (wasItin !== (state.planSection === "itineraries")) renderPlan();
    setTimeout(() => map.invalidateSize(), 60);
  }

  function syncMapSearch() {
    if (el.mapSearch.value !== state.query) el.mapSearch.value = state.query;
    el.mapSearchClear.hidden = state.query.length === 0;
  }

  // ==================== HASH ROUTING ====================
  function updateFilterHash() {
    let hash = "";
    if (state.area !== "all") {
      hash = "#area/" + state.area;
      if (state.town !== "all") {
        hash += "/" + encodeURIComponent(state.town === "__none__" ? "_" : state.town);
      }
    }
    history.replaceState(history.state, "", location.pathname + location.search + hash);
  }

  function readHash() {
    const hash = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!hash) return;

    const townFrom = (parts) => {
      if (parts.length < 2) return "all";
      const raw = parts.slice(1).join("/");
      return raw === "_" ? "__none__" : raw;
    };

    if (hash.startsWith("town/")) {
      const name = hash.slice(5);
      const place = PLACES.find((p) => p.town === name);
      if (place) {
        state.area = areaForZone(place.zone).id;
        state.town = townKey(place);
        updateAll();
        fitMapToPlaces(getFilteredMapPlaces());
      }
      return;
    }

    if (hash.startsWith("area/")) {
      const parts = hash.slice(5).split("/");
      if (areaById(parts[0])) {
        state.area = parts[0];
        state.town = townFrom(parts);
        updateAll();
        fitMapToPlaces(getFilteredMapPlaces());
      }
      return;
    }

    if (hash.startsWith("zone/")) {
      const parts = hash.slice(5).split("/");
      const zoneName = ZONES.find((z) => z.toLowerCase() === parts[0].toLowerCase());
      if (zoneName) {
        state.area = areaForZone(zoneName).id;
        state.town = townFrom(parts);
        updateAll();
        fitMapToPlaces(getFilteredMapPlaces());
      }
      return;
    }

    if (placeById.has(hash)) {
      openPlaceDetail(hash, true);
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateAll() {
    if (isSelectionsOnly() && !getSelectedPlaces().length) state.planFilter = "all";
    renderMapAreaPills();
    updateFilterButton();
    renderMap();
    renderLocations();
    renderExperiences();
    renderPlan();
  }

  // ==================== EVENT LISTENERS ====================
  el.mapSearch.addEventListener("input", (e) => {
    state.query = e.target.value;
    if (state.query.trim()) { state.dayFocus = null; state.itinMapRoute = null; }
    syncMapSearch();
    renderMap();
  });

  el.mapSearchClear.addEventListener("click", () => {
    state.query = "";
    syncMapSearch();
    renderMap();
  });

  el.mapFilterBtn.addEventListener("click", openFilterSheet);
  el.filterClose.addEventListener("click", requestCloseSheets);
  el.detailClose.addEventListener("click", requestCloseSheets);
  // ==================== SHEET DRAG TO CLOSE ====================
  // Downward drags on a bottom sheet follow the finger and dismiss past a
  // threshold; otherwise the sheet springs back. Listeners are non-passive so
  // a downward drag at the top of the sheet can cancel Chrome's pull-to-refresh.
  const SHEET_DRAG = {
    lockPx: 6,          // movement before we decide the gesture direction
    closePx: 90,        // dragged further than this -> dismiss
    flickPx: 35,        // minimum travel for a flick to dismiss
    flickVelocity: 0.45 // px/ms downward
  };
  let sheetDrag = null;
  let sheetCloseTimer = null;
  let suppressClickUntil = 0;

  function sheetScrollFor(sheet) {
    return sheet === el.filterSheet ? el.filterScroll : el.detailScroll;
  }

  function clearSheetDragStyles(sheet) {
    sheet.classList.remove("is-dragging");
    sheet.style.transform = "";
    sheet.style.transition = "";
  }

  function resetSheetDragStyles() {
    if (sheetCloseTimer) {
      clearTimeout(sheetCloseTimer);
      sheetCloseTimer = null;
    }
    clearSheetDragStyles(el.detailSheet);
    clearSheetDragStyles(el.filterSheet);
    el.backdrop.style.opacity = "";
    el.backdrop.style.transition = "";
  }

  function setSheetDragOffset(sheet, dy) {
    sheet.style.transform = "translate3d(0, " + dy + "px, 0)";
    const h = sheet.offsetHeight || window.innerHeight;
    const fade = Math.max(0, 1 - dy / Math.max(240, h * 0.8));
    el.backdrop.style.transition = "none";
    el.backdrop.style.opacity = String(fade);
  }

  function springSheetBack(sheet) {
    sheet.classList.remove("is-dragging");
    sheet.style.transition = "";
    sheet.style.transform = "";
    el.backdrop.style.transition = "";
    el.backdrop.style.opacity = "";
  }

  function dismissSheetByDrag(sheet, dy) {
    sheet.classList.remove("is-dragging");
    sheet.style.transition = "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)";
    sheet.style.transform = "translate3d(0, " + (sheet.offsetHeight + 24) + "px, 0)";
    el.backdrop.style.transition = "opacity 0.22s ease";
    el.backdrop.style.opacity = "0";
    suppressClickUntil = Date.now() + 400;
    if (sheetCloseTimer) clearTimeout(sheetCloseTimer);
    sheetCloseTimer = setTimeout(() => {
      sheetCloseTimer = null;
      requestCloseSheets();
    }, 200);
  }

  function beginSheetGesture(sheet, x, y, target, kind) {
    if (isDesktop()) return;
    if (!sheet.classList.contains("is-open")) return;
    if (sheetCloseTimer) resetSheetDragStyles();
    const onClose = !!(target && target.closest && target.closest(".sheet-close"));
    const onHandle = !onClose && !!(target && target.closest && target.closest(".sheet-handle-bar"));
    sheetDrag = {
      sheet,
      kind,
      onHandle,
      ignore: onClose,
      startX: x,
      startY: y,
      samples: [{ y, t: performance.now() }],
      dy: 0,
      mode: "pending", // pending | drag | native
      moved: false
    };
  }

  // Returns true when the caller should preventDefault on this move.
  function moveSheetGesture(x, y, cancelable) {
    const g = sheetDrag;
    if (!g || g.ignore) return false;
    const dx = x - g.startX;
    const dy = y - g.startY;
    g.samples.push({ y, t: performance.now() });
    if (g.samples.length > 12) g.samples.shift();

    if (g.mode === "pending") {
      if (Math.abs(dx) < SHEET_DRAG.lockPx && Math.abs(dy) < SHEET_DRAG.lockPx) return false;
      const vertical = Math.abs(dy) > Math.abs(dx);
      if (!vertical) {
        g.mode = "native"; // horizontal swipe (e.g. Reels strip) stays native
        return false;
      }
      if (g.onHandle) {
        if (dy > 0) {
          g.mode = "drag";
        } else {
          g.mode = "native";
          return false;
        }
      } else {
        const scrollEl = sheetScrollFor(g.sheet);
        if (dy > 0 && scrollEl.scrollTop <= 0) {
          g.mode = "drag";
        } else {
          g.mode = "native"; // scrolling up, or content already scrolled
          return false;
        }
      }
      g.sheet.classList.add("is-dragging");
    }

    if (g.mode !== "drag") return false;
    g.dy = Math.max(0, dy);
    g.moved = g.moved || g.dy > SHEET_DRAG.lockPx;
    setSheetDragOffset(g.sheet, g.dy);
    return cancelable;
  }

  function endSheetGesture(cancelled) {
    const g = sheetDrag;
    sheetDrag = null;
    if (!g || g.ignore) return;
    if (g.mode !== "drag") return;
    if (g.moved) suppressClickUntil = Date.now() + 350;
    // Downward velocity over roughly the last 100ms of the gesture.
    const samples = g.samples;
    const last = samples[samples.length - 1];
    let ref = samples[0];
    for (let i = samples.length - 1; i >= 0; i--) {
      ref = samples[i];
      if (last.t - samples[i].t >= 100) break;
    }
    const span = last.t - ref.t;
    const idle = performance.now() - last.t;
    const velocity = idle > 80 || span <= 0 ? 0 : (last.y - ref.y) / span; // paused before lifting = no flick
    const shouldClose = !cancelled && (
      g.dy > SHEET_DRAG.closePx ||
      (velocity > SHEET_DRAG.flickVelocity && g.dy > SHEET_DRAG.flickPx)
    );
    if (shouldClose) dismissSheetByDrag(g.sheet, g.dy);
    else springSheetBack(g.sheet);
  }

  function attachSheetDrag(sheet) {
    sheet.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) {
        sheetDrag = null;
        return;
      }
      const t = e.touches[0];
      beginSheetGesture(sheet, t.clientX, t.clientY, e.target, "touch");
    }, { passive: true });

    sheet.addEventListener("touchmove", (e) => {
      if (!sheetDrag || sheetDrag.kind !== "touch" || sheetDrag.sheet !== sheet) return;
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      if (moveSheetGesture(t.clientX, t.clientY, e.cancelable) && e.cancelable) {
        e.preventDefault();
      }
    }, { passive: false });

    sheet.addEventListener("touchend", () => endSheetGesture(false), { passive: true });
    sheet.addEventListener("touchcancel", () => endSheetGesture(true), { passive: true });

    // Mouse / pen drag on the handle (touch is handled above).
    const handle = sheet.querySelector(".sheet-handle-bar");
    handle.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      beginSheetGesture(sheet, e.clientX, e.clientY, e.target, "pointer");
      if (sheetDrag && !sheetDrag.ignore) {
        try { handle.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });
    handle.addEventListener("pointermove", (e) => {
      if (!sheetDrag || sheetDrag.kind !== "pointer" || sheetDrag.sheet !== sheet) return;
      if (moveSheetGesture(e.clientX, e.clientY, e.cancelable) && e.cancelable) e.preventDefault();
    });
    const endPointer = (e) => {
      if (!sheetDrag || sheetDrag.kind !== "pointer" || sheetDrag.sheet !== sheet) return;
      endSheetGesture(e.type === "pointercancel");
    };
    handle.addEventListener("pointerup", endPointer);
    handle.addEventListener("pointercancel", endPointer);
  }

  attachSheetDrag(el.detailSheet);
  attachSheetDrag(el.filterSheet);

  document.addEventListener("click", (e) => {
    if (Date.now() < suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);


  el.backdrop.addEventListener("click", requestCloseSheets);
  el.filterReset.addEventListener("click", resetMapFilters);
  el.filterApply.addEventListener("click", () => {
    requestCloseSheets();
    fitMapToPlaces(getFilteredMapPlaces());
  });

  el.dayFocusClear.addEventListener("click", () => {
    const wasItin = !!state.itinMapRoute;
    state.itinMapRoute = null;
    state.dayFocus = null;
    state.kind = "all";
    updateAll();
    renderMapAreaPills();
    fitMapToPlaces(getFilteredMapPlaces());
    if (wasItin) renderPlan();
  });

  el.fabFit.addEventListener("click", () => {
    if (state.itinMapRoute && state.itinMapRoute.stops.length) {
      fitMapToPlaces(state.itinMapRoute.stops);
      return;
    }
    fitMapToPlaces(getFilteredMapPlaces());
  });

  const bloomLegendToggle = document.querySelector("#bloom-legend .bloom-legend-toggle");
  if (bloomLegendToggle) {
    bloomLegendToggle.addEventListener("click", () => {
      bloomLegendCollapsed = !bloomLegendCollapsed;
      renderBloomLegend();
    });
  }

  el.fabPlanToggle.addEventListener("click", toggleSelectionsOnMap);

  el.navTabs.forEach((btn) => {
    btn.addEventListener("click", () => setTab(btn.dataset.tab));
  });

  el.desktopTabs.forEach((btn) => {
    btn.addEventListener("click", () => setDesktopTab(btn.dataset.desktopTab));
  });

  el.exploreSwitchBtns.forEach((btn) => {
    btn.addEventListener("click", () => setExploreLens(btn.dataset.explore));
  });

  el.planCopyBtn.addEventListener("click", async () => {
    const stats = getPlanStats();
    if (stats.total === 0) {
      showToast("Add places to your Shortlist first");
      return;
    }
    try {
      await navigator.clipboard.writeText(buildPlanText());
      showToast("Itinerary copied to clipboard");
    } catch (_) {
      showToast("Could not copy automatically");
    }
  });

  el.planExportBtn.addEventListener("click", () => {
    const stats = getPlanStats();
    if (stats.total === 0) {
      showToast("Add places to your Shortlist first");
      return;
    }
    const blob = new Blob([JSON.stringify(state.plan, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "japan-trip-plan.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported japan-trip-plan.json");
  });

  document.addEventListener("keydown", (e) => {
    if (isReelViewerOpen()) {
      if (e.key === "Escape") requestCloseReelViewer();
      else if (e.key === "ArrowLeft") stepReelViewer(-1);
      else if (e.key === "ArrowRight") stepReelViewer(1);
      return;
    }
    if (e.key === "Escape") requestCloseSheets();
  });

  window.addEventListener("hashchange", readHash);
  window.addEventListener("resize", applyLayout);


  // ==================== IN-PAGE REEL VIEWER ====================
  // Reels play inside the app through Instagram's official /embed/ page, so
  // tapping a Reel never opens a new tab or hands off to the Instagram app.
  const reelViewer = {
    root: document.getElementById("reel-modal"),
    stage: document.getElementById("reel-modal-stage"),
    loading: document.getElementById("reel-modal-loading"),
    title: document.getElementById("reel-modal-title"),
    count: document.getElementById("reel-modal-count"),
    note: document.getElementById("reel-modal-note"),
    external: document.getElementById("reel-modal-external"),
    prev: document.getElementById("reel-prev"),
    next: document.getElementById("reel-next"),
    close: document.getElementById("reel-modal-close"),
    backdrop: document.getElementById("reel-modal-backdrop"),
    place: null,
    index: 0,
    frame: null,
    loadTimer: null,
    returnFocus: null,
  };

  function isReelViewerOpen() {
    return !!reelViewer.root && !reelViewer.root.hidden;
  }

  function clearReelFrame() {
    if (reelViewer.loadTimer) {
      clearTimeout(reelViewer.loadTimer);
      reelViewer.loadTimer = null;
    }
    if (reelViewer.frame) {
      // Removing the iframe stops playback and audio immediately. Do not set
      // its src first: navigating an attached iframe adds a session-history
      // entry, which would make Back step through old videos.
      const frame = reelViewer.frame;
      reelViewer.frame = null;
      frame.onload = null;
      frame.remove();
    }
  }

  function renderReelViewer() {
    const place = reelViewer.place;
    const reels = (place && place.reels) || [];
    const url = reels[reelViewer.index];
    const code = reelCode(url);
    const yt = youtubeId(url);
    clearReelFrame();
    reelViewer.title.textContent = placeTitle(place);
    reelViewer.count.textContent = (yt ? "Video " : "Reel ") + (reelViewer.index + 1) + " of " + reels.length;
    const multi = reels.length > 1;
    reelViewer.prev.hidden = !multi;
    reelViewer.next.hidden = !multi;
    reelViewer.prev.disabled = reelViewer.index <= 0;
    reelViewer.next.disabled = reelViewer.index >= reels.length - 1;
    reelViewer.external.href = url || "#";
    reelViewer.external.textContent = yt ? "Open on YouTube ↗" : "Open on Instagram ↗";
    reelViewer.stage.classList.toggle("is-youtube", !!yt);
    // Reels with no saved cover are the ones whose accounts limit logged-out viewing.
    reelViewer.note.hidden = !!yt || !!(code && AVAILABLE_THUMBS.has(code));
    if (!code && !yt) return;

    reelViewer.loading.hidden = false;
    const frame = document.createElement("iframe");
    frame.className = "reel-modal-frame";
    frame.title = (yt ? "YouTube video " : "Instagram Reel ") + (reelViewer.index + 1) + " for " + placeTitle(place);
    frame.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share");
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    frame.setAttribute("scrolling", "no");
    frame.onload = () => {
      if (reelViewer.frame === frame) reelViewer.loading.hidden = true;
    };
    // Load the embed in a fresh iframe and give it its URL before it joins the
    // document, so switching Next/Prev never mutates an attached iframe's src.
    const embedSrc = yt
      ? "https://www.youtube.com/embed/" + encodeURIComponent(yt) + "?playsinline=1&rel=0"
      : "https://www.instagram.com/reel/" + encodeURIComponent(code) + "/embed/";
    if (yt) frame.classList.add("reel-modal-frame--youtube");
    frame.src = embedSrc;
    reelViewer.frame = frame;
    reelViewer.stage.appendChild(frame);
    // Don't leave the spinner forever if the embed is slow or blocked.
    reelViewer.loadTimer = setTimeout(() => {
      reelViewer.loading.hidden = true;
    }, 12000);
  }

  function openReelViewer(place, index, trigger) {
    if (!reelViewer.root || !place || !place.reels || !place.reels.length) return;
    reelViewer.place = place;
    reelViewer.index = Math.max(0, Math.min(index || 0, place.reels.length - 1));
    reelViewer.returnFocus = trigger || document.activeElement;
    const wasOpen = isReelViewerOpen();
    reelViewer.root.hidden = false;
    document.body.classList.add("reel-modal-open");
    syncOverlayOpenClass();
    renderReelViewer();
    if (!wasOpen) navPush("reel");
    reelViewer.close.focus({ preventScroll: true });
  }

  function closeReelViewer() {
    if (!isReelViewerOpen()) return;
    clearReelFrame();
    reelViewer.root.hidden = true;
    reelViewer.place = null;
    document.body.classList.remove("reel-modal-open");
    syncOverlayOpenClass();
    const back = reelViewer.returnFocus;
    reelViewer.returnFocus = null;
    if (back && document.contains(back) && typeof back.focus === "function") {
      back.focus({ preventScroll: true });
    }
  }

  function stepReelViewer(delta) {
    if (!isReelViewerOpen() || !reelViewer.place) return;
    const n = reelViewer.place.reels.length;
    const next = reelViewer.index + delta;
    if (next < 0 || next >= n) return;
    reelViewer.index = next;
    renderReelViewer();
    // Same modal, different video: update the entry instead of adding one.
    navReplace();
  }

  if (reelViewer.root) {
    reelViewer.close.addEventListener("click", requestCloseReelViewer);
    reelViewer.backdrop.addEventListener("click", requestCloseReelViewer);
    reelViewer.prev.addEventListener("click", () => stepReelViewer(-1));
    reelViewer.next.addEventListener("click", () => stepReelViewer(1));
    // Horizontal swipe across the top bar / footer moves between reels.
    let swipeX = null;
    let swipeY = null;
    reelViewer.root.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1 || e.target.closest(".reel-modal-stage")) {
        swipeX = null;
        return;
      }
      swipeX = e.touches[0].clientX;
      swipeY = e.touches[0].clientY;
    }, { passive: true });
    reelViewer.root.addEventListener("touchend", (e) => {
      if (swipeX === null) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - swipeX;
      const dy = t.clientY - swipeY;
      swipeX = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) stepReelViewer(dx < 0 ? 1 : -1);
    }, { passive: true });
  }


  // ==================== IN-APP BACK NAVIGATION ====================
  // Every meaningful UI step (tab switch, drill-down, filter sheet, place
  // card, reel viewer) gets a history entry that stores the full UI state.
  // Android / browser Back then walks back through those steps via popstate
  // instead of leaving the page.
  //
  // Stack layout once the user has interacted:
  //   [page before ours?] [sentinel] [guard = home] [step] [step] ...
  // The sentinel is the entry the page loaded on. Landing back on it re-pushes
  // the home guard, so Back from the root stays inside the app.
  const NAV_APP = "japan-trip-map";
  let isRestoringFromHistory = false;
  let navReady = false;
  let navInteracted = false;
  let navSentinelArmed = false;
  let navGuardPending = false;

  function isDetailSheetOpen() {
    return el.detailSheet.classList.contains("is-open");
  }

  function isFilterSheetOpen() {
    return el.filterSheet.classList.contains("is-open");
  }

  function syncOverlayOpenClass() {
    const open = isDetailSheetOpen() || isFilterSheetOpen() || isReelViewerOpen();
    document.documentElement.classList.toggle("overlay-open", open);
    document.body.classList.toggle("overlay-open", open);
  }

  function navCurrent() {
    const s = history.state;
    return s && s.app === NAV_APP ? s : null;
  }

  function captureNavState() {
    const detailOpen = isDetailSheetOpen();
    const reelOpen = isReelViewerOpen();
    return {
      app: NAV_APP,
      idx: 0,
      sentinel: false,
      tab: state.tab,
      desktopTab: state.desktopTab,
      locationDrill: state.locationDrill || null,
      locationKindFilter: state.locationKindFilter,
      experienceDrill: state.experienceDrill || null,
      experienceAreaFilter: state.experienceAreaFilter,
      filterOpen: isFilterSheetOpen(),
      detailId: detailOpen ? state.selectedId : null,
      reelOpen: reelOpen,
      reelIndex: reelOpen ? reelViewer.index : 0,
      reelPlaceId: reelOpen && reelViewer.place ? reelViewer.place.id : null,
      area: state.area,
      town: state.town,
      exploreLens: state.exploreLens === "experiences" ? "experiences" : "locations",
      planSection: showingItineraries() ? "itineraries" : "selected"
    };
  }

  function navHashFor(snap) {
    if (snap.detailId) return "#" + encodeURIComponent(snap.detailId);
    if (snap.area && snap.area !== "all") {
      let hash = "#area/" + snap.area;
      if (snap.town && snap.town !== "all") {
        hash += "/" + encodeURIComponent(snap.town === "__none__" ? "_" : snap.town);
      }
      return hash;
    }
    return "";
  }

  function navUrlFor(snap) {
    return location.pathname + location.search + navHashFor(snap);
  }

  // `via` records which action created the entry ("tab", "locationDrill",
  // "experienceDrill", "detail", "filter", "reel"). The Back pills use it to
  // tell whether the entry right before this one is their overview.
  function navPush(via) {
    if (!navReady || isRestoringFromHistory) return;
    const cur = navCurrent();
    const snap = captureNavState();
    snap.idx = ((cur && cur.idx) || 0) + 1;
    snap.via = via || null;
    history.pushState(snap, "", navUrlFor(snap));
  }

  function navReplace() {
    if (!navReady || isRestoringFromHistory) return;
    const cur = navCurrent();
    const snap = captureNavState();
    if (cur) {
      snap.idx = cur.idx || 0;
      snap.sentinel = !!cur.sentinel;
      snap.via = cur.via || null;
    }
    history.replaceState(snap, "", navUrlFor(snap));
  }

  function requestCloseReelViewer() {
    if (!isReelViewerOpen()) return;
    const cur = navCurrent();
    if (cur && cur.idx > 0 && cur.reelOpen) {
      history.back();
      return;
    }
    closeReelViewer();
    navReplace();
  }

  function applyNavState(snap) {
    isRestoringFromHistory = true;
    try {
      const tabs = ["map", "locations", "experiences", "plan", "itineraries"];
      let snapTab = snap.tab === "explore" ? (snap.exploreLens || "locations") : snap.tab;
      let snapDesktop = snap.desktopTab === "explore" ? (snap.exploreLens || "locations") : snap.desktopTab;
      // Entries saved before Itineraries became its own tab stored it as
      // My Plan + planSection "itineraries".
      if (snap.planSection === "itineraries") {
        if (snapTab === "plan") snapTab = "itineraries";
        if (snapDesktop === "plan") snapDesktop = "itineraries";
      }
      state.tab = tabs.includes(snapTab) ? snapTab : "map";
      state.desktopTab = SIDEBAR_TABS.includes(snapDesktop) ? snapDesktop : "locations";
      if (snap.exploreLens === "locations" || snap.exploreLens === "experiences") {
        state.exploreLens = snap.exploreLens;
      } else if (isExplorePane(state.tab)) {
        state.exploreLens = state.tab;
      } else if (isExplorePane(state.desktopTab)) {
        state.exploreLens = state.desktopTab;
      }

      const locChanged = (state.locationDrill || null) !== (snap.locationDrill || null);
      state.locationDrill = snap.locationDrill || null;
      state.locationKindFilter = snap.locationKindFilter || "all";
      const expChanged = (state.experienceDrill || null) !== (snap.experienceDrill || null);
      state.experienceDrill = snap.experienceDrill || null;
      state.experienceAreaFilter = snap.experienceAreaFilter || "all";

      const wantSection = showingItineraries() ? "itineraries" : "selected";
      if (state.planSection !== wantSection) {
        state.planSection = wantSection;
        renderPlan();
      } else if (el.planPaneTitle) {
        updatePlanPaneChrome();
      }

      const area = snap.area || "all";
      const town = snap.town || "all";
      const filtersChanged = state.area !== area || state.town !== town;
      if (filtersChanged) {
        state.area = area;
        state.town = town;
      }

      applyLayout();
      if (locChanged) {
        renderLocations();
        el.locationsContent.scrollTop = 0;
      }
      if (expChanged) {
        renderExperiences();
        el.experiencesContent.scrollTop = 0;
      }
      if (filtersChanged) {
        syncMapSearch();
        renderMapAreaPills();
        updateFilterButton();
        renderMap();
      }

      const wantDetail = snap.detailId && placeById.has(snap.detailId) ? snap.detailId : null;
      const wantFilter = !!snap.filterOpen && !wantDetail;
      const wantReel = !!snap.reelOpen && !!wantDetail;

      if (isReelViewerOpen() && (!wantReel || (reelViewer.place && reelViewer.place.id !== (snap.reelPlaceId || wantDetail)))) {
        closeReelViewer();
      }

      if (wantDetail) {
        if (!isDetailSheetOpen() || state.selectedId !== wantDetail) openPlaceDetail(wantDetail, false);
        if (isFilterSheetOpen()) {
          el.filterSheet.classList.remove("is-open");
        }
      } else if (isDetailSheetOpen()) {
        closeSheets();
      }

      if (wantFilter) {
        if (!isFilterSheetOpen()) openFilterSheet();
      } else if (isFilterSheetOpen()) {
        closeSheets();
      }
      if (!wantDetail && !wantFilter) el.backdrop.classList.remove("is-open");

      if (wantReel) {
        const place = placeById.get(snap.reelPlaceId || wantDetail);
        const idx = Math.max(0, Number(snap.reelIndex) || 0);
        if (place && (!isReelViewerOpen() || reelViewer.place !== place || reelViewer.index !== idx)) {
          openReelViewer(place, idx, null);
        }
      } else if (isReelViewerOpen()) {
        closeReelViewer();
      }
      syncOverlayOpenClass();
    } finally {
      isRestoringFromHistory = false;
    }
  }

  function navRootSnapshot(from) {
    const base = Object.assign({}, from, {
      idx: 0,
      sentinel: false,
      filterOpen: false,
      detailId: null,
      reelOpen: false,
      reelIndex: 0,
      reelPlaceId: null
    });
    if (from.detailId) {
      // A shared place link sits on top of the plain Map view.
      base.tab = "map";
      base.area = "all";
      base.town = "all";
    }
    return base;
  }

  // After the first user interaction, make sure there is a guard entry above
  // the sentinel so Back from the root lands on the sentinel (and gets
  // re-pushed) instead of leaving the page.
  function armNavSentinel() {
    if (!navReady || !navInteracted || navSentinelArmed) return;
    const cur = navCurrent();
    if (!cur) return;
    if ((cur.idx || 0) > 0) {
      navSentinelArmed = true;
      return;
    }
    if (cur.sentinel) return;
    const live = captureNavState();
    const sentinel = navRootSnapshot(live);
    sentinel.sentinel = true;
    history.replaceState(sentinel, "", navUrlFor(sentinel));
    live.idx = 1;
    history.pushState(live, "", navUrlFor(live));
    navSentinelArmed = true;
  }

  function onNavPopState(e) {
    const snap = e.state && e.state.app === NAV_APP ? e.state : null;
    if (!snap) {
      // Entry without our state (e.g. a plain hash change): fall back to hash routing.
      readHash();
      return;
    }
    if (snap.sentinel) {
      const home = navRootSnapshot(snap);
      if (navInteracted) {
        home.idx = 1;
        history.pushState(home, "", navUrlFor(home));
        navGuardPending = false;
      } else {
        // No interaction yet: keep the guard un-pushed until the user acts.
        navGuardPending = true;
      }
      applyNavState(home);
      return;
    }
    navGuardPending = false;
    applyNavState(snap);
  }

  function markNavInteraction() {
    navInteracted = true;
    if (navGuardPending) {
      const cur = navCurrent();
      if (cur && cur.sentinel) {
        const home = navRootSnapshot(captureNavState());
        home.idx = 1;
        history.pushState(home, "", navUrlFor(home));
      }
      navGuardPending = false;
    }
    armNavSentinel();
  }

  ["pointerdown", "touchstart", "keydown", "click"].forEach((type) => {
    window.addEventListener(type, markNavInteraction, { capture: true, passive: true });
  });
  window.addEventListener("popstate", onNavPopState);

  function initNavHistory() {
    const snap = captureNavState();
    snap.idx = 0;
    history.replaceState(snap, "", location.pathname + location.search + location.hash);
    navReady = true;
    syncOverlayOpenClass();
  }

  // ==================== SHARED SYNC (Google Drive via Apps Script) ====================
  // The shared state lives in japan-trip-state.json in the "Japan Trip Map" Drive
  // folder, reached through the Apps Script Web App URL in sync-config.js.
  // Shared plan shape: { placeId: { type: "shortlist" | "day", day?, index? } }.
  const SYNC_CFG = window.JAPAN_TRIP_SYNC || {};
  const SYNC_ENDPOINT = typeof SYNC_CFG.endpoint === "string" ? SYNC_CFG.endpoint.trim() : "";
  const SYNC_POLL_MS = 8000;
  const SYNC_MIGRATED_KEY = "japan_trip_sync_migrated_v1";
  const ITIN_CACHE_KEY = "japan_trip_itineraries_v1";
  const sync = {
    enabled: !!SYNC_ENDPOINT,
    status: SYNC_ENDPOINT ? "connecting" : "local",
    version: null,
    inFlight: 0,
    queue: Promise.resolve(),
    pulling: false,
    pullAgain: false,
    timer: null,
    channel: null
  };

  function isPlainObject(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }

  function safePlaceId(id) {
    return typeof id === "string" && id.length > 0 && id !== "__proto__" && id !== "constructor" && id !== "prototype";
  }

  function cleanAssignment(a) {
    if (!isPlainObject(a)) return null;
    const idx = Number(a.index);
    const hasIdx = a.index !== undefined && a.index !== null && Number.isFinite(idx);
    if (a.type === "shortlist") {
      const out = { type: "shortlist" };
      if (hasIdx) out.index = idx;
      return out;
    }
    if (a.type === "day") {
      const day = Math.floor(Number(a.day));
      if (!(day >= 1)) return null;
      const out = { type: "day", day: day };
      if (hasIdx) out.index = idx;
      return out;
    }
    return null;
  }

  // Local plan ({ dayCount, shortlist, days }) -> shared map with positions.
  function localPlanToShared(plan) {
    const out = {};
    (plan.shortlist || []).forEach((id, i) => {
      if (safePlaceId(id)) out[id] = { type: "shortlist", index: i };
    });
    Object.keys(plan.days || {}).forEach((dayKey) => {
      const ids = Array.isArray(plan.days[dayKey]) ? plan.days[dayKey] : [];
      const day = Number(dayKey);
      ids.forEach((id, i) => {
        if (safePlaceId(id) && day >= 1) out[id] = { type: "day", day: day, index: i };
      });
    });
    return out;
  }

  // Shared map (or the older local shape) -> local plan.
  function sharedPlanToLocal(shared, dayCountHint) {
    const plan = { dayCount: Math.max(14, Number(dayCountHint) || 14), shortlist: [], days: {} };
    if (!isPlainObject(shared)) return plan;
    if (Array.isArray(shared.shortlist) || isPlainObject(shared.days)) {
      plan.dayCount = Math.max(plan.dayCount, Number(shared.dayCount) || 14);
      plan.shortlist = Array.isArray(shared.shortlist) ? shared.shortlist.filter(safePlaceId) : [];
      if (isPlainObject(shared.days)) {
        Object.keys(shared.days).forEach((k) => {
          if (Array.isArray(shared.days[k]) && shared.days[k].length) plan.days[k] = shared.days[k].filter(safePlaceId);
        });
      }
      return plan;
    }
    const shortlist = [];
    const days = {};
    let seq = 0;
    Object.keys(shared).forEach((id) => {
      if (!safePlaceId(id)) return;
      const a = cleanAssignment(shared[id]);
      if (!a) return;
      const order = a.index !== undefined ? a.index : 1e6 + seq;
      seq++;
      if (a.type === "shortlist") shortlist.push({ id, order });
      else {
        const key = String(a.day);
        (days[key] = days[key] || []).push({ id, order });
      }
    });
    const byOrder = (x, y) => x.order - y.order;
    plan.shortlist = shortlist.sort(byOrder).map((x) => x.id);
    Object.keys(days).forEach((k) => {
      plan.days[k] = days[k].sort(byOrder).map((x) => x.id);
      if (Number(k) > plan.dayCount) plan.dayCount = Number(k);
    });
    return plan;
  }

  function sharedPlanIsEmpty(shared) {
    if (!isPlainObject(shared)) return true;
    if (Array.isArray(shared.shortlist) || isPlainObject(shared.days)) {
      return sharedPlanToLocal(shared).shortlist.length === 0 &&
        Object.keys(sharedPlanToLocal(shared).days).length === 0;
    }
    return Object.keys(shared).filter((id) => cleanAssignment(shared[id])).length === 0;
  }

  function localPlanHasPlaces(plan) {
    if (!plan) return false;
    if ((plan.shortlist || []).length) return true;
    return Object.values(plan.days || {}).some((ids) => Array.isArray(ids) && ids.length);
  }

  function readStoredLocalPlan() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return isPlainObject(parsed) ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function assignmentForSync(placeId) {
    const a = getPlaceAssignment(placeId);
    if (a.type === "shortlist") return { type: "shortlist", index: state.plan.shortlist.indexOf(placeId) };
    if (a.type === "day") {
      const ids = state.plan.days[String(a.day)] || [];
      return { type: "day", day: a.day, index: Math.max(0, ids.indexOf(placeId)) };
    }
    return null;
  }

  function syncSendAssignment(placeId) {
    const assignment = assignmentForSync(placeId);
    if (!assignment) return;
    syncSend({ op: "assign", placeId: placeId, assignment: assignment });
  }

  function syncSendDayOrder(dayNum) {
    const ids = state.plan.days[String(dayNum)] || [];
    ids.forEach((id, i) => {
      syncSend({ op: "assign", placeId: id, assignment: { type: "day", day: Number(dayNum), index: i } });
    });
  }

  // Queue writes so they reach Drive in the order the user made them.
  function syncSend(op) {
    if (!sync.enabled) return;
    sync.inFlight++;
    updateSyncPill();
    sync.queue = sync.queue
      .then(() => syncPost(op))
      .then((remote) => {
        sync.inFlight = Math.max(0, sync.inFlight - 1);
        if (remote && remote.ok === false) throw new Error(remote.error || "Sync write failed");
        if (remote && isPlainObject(remote)) applyRemoteState(remote, { fromWrite: true });
        setSyncStatus("live");
      })
      .catch((err) => {
        sync.inFlight = Math.max(0, sync.inFlight - 1);
        console.warn("Shared sync write failed:", err);
        setSyncStatus("error");
      });
  }

  async function syncPost(op) {
    const res = await fetch(SYNC_ENDPOINT, {
      method: "POST",
      // text/plain keeps this a CORS "simple request" (no preflight).
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(op),
      redirect: "follow"
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  }

  async function syncGet() {
    const sep = SYNC_ENDPOINT.includes("?") ? "&" : "?";
    const res = await fetch(SYNC_ENDPOINT + sep + "_=" + Date.now(), {
      method: "GET",
      redirect: "follow",
      cache: "no-store"
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!isPlainObject(data) || data.ok === false) throw new Error((data && data.error) || "Bad sync response");
    return data;
  }

  async function syncPull(reason) {
    if (!sync.enabled) return;
    if (document.visibilityState !== "visible" && reason !== "initial") return;
    // Don't let a stale read race an optimistic local change.
    if (sync.inFlight > 0) return;
    if (sync.pulling) {
      sync.pullAgain = true;
      return;
    }
    sync.pulling = true;
    try {
      const remote = await syncGet();
      if (sync.inFlight === 0) {
        applyRemoteState(remote, { initial: reason === "initial" });
        setSyncStatus("live");
      }
    } catch (err) {
      console.warn("Shared sync read failed:", err);
      setSyncStatus("error");
    } finally {
      sync.pulling = false;
      if (sync.pullAgain) {
        sync.pullAgain = false;
        setTimeout(() => syncPull("again"), 250);
      }
    }
  }

  function setSyncStatus(next) {
    if (!sync.enabled) next = "local";
    if (sync.status === next) return;
    sync.status = next;
    updateSyncPill();
  }

  function syncPillLabel() {
    if (!sync.enabled) return "Local only · connect Drive sync to share across devices";
    if (sync.status === "connecting") return "Connecting to shared Shortlist…";
    if (sync.status === "error") return "Sync issue · showing last saved copy";
    if (sync.inFlight > 0) return "Syncing…";
    return "Synced · Live";
  }

  function updateSyncPill() {
    document.querySelectorAll(".sync-pill").forEach((pill) => {
      const mode = !sync.enabled ? "local" : sync.status === "error" ? "error" : sync.status === "connecting" ? "connecting" : sync.inFlight > 0 ? "syncing" : "live";
      pill.dataset.mode = mode;
      const text = pill.querySelector(".sync-pill-text");
      if (text) text.textContent = syncPillLabel();
      if (SYNC_CFG.driveFolderUrl && !sync.enabled) pill.title = "Shared Drive folder: " + SYNC_CFG.driveFolderUrl;
    });
  }

  function buildSyncPill() {
    const pill = document.createElement("div");
    pill.className = "sync-pill";
    pill.setAttribute("role", "status");
    pill.innerHTML = '<span class="sync-dot" aria-hidden="true"></span><span class="sync-pill-text"></span>';
    pill.querySelector(".sync-pill-text").textContent = syncPillLabel();
    pill.dataset.mode = !sync.enabled ? "local" : sync.status;
    return pill;
  }

  function planSignature(plan) {
    return JSON.stringify({ s: plan.shortlist, d: plan.days, c: plan.dayCount });
  }

  // Apply a shared state snapshot without disturbing an open detail card or reel.
  function applyRemoteState(remote, opts) {
    opts = opts || {};
    const version = Number(remote.version);
    const hasVersion = Number.isFinite(version);
    // Ignore a read that started before a newer write landed. Compare updatedAt
    // too, so a state file restored/replaced with a lower version still applies.
    if (hasVersion && sync.version !== null && version < sync.version && !opts.fromWrite) {
      const remoteAt = Date.parse(remote.updatedAt || "");
      const knownAt = Date.parse(sync.updatedAt || "");
      if (!(Number.isFinite(remoteAt) && Number.isFinite(knownAt) && remoteAt > knownAt)) return;
    }

    let changedPlan = false;
    const beforeAssignment = state.selectedId ? JSON.stringify(getPlaceAssignment(state.selectedId)) : null;

    if (isPlainObject(remote.plan) || Array.isArray(remote.plan)) {
      const nextPlan = sharedPlanToLocal(remote.plan, remote.dayCount || state.plan.dayCount);
      if (remote.dayCount) nextPlan.dayCount = Math.max(nextPlan.dayCount, Number(remote.dayCount) || 14);
      else nextPlan.dayCount = Math.max(nextPlan.dayCount, Number(state.plan.dayCount) || 14);
      if (planSignature(nextPlan) !== planSignature(state.plan)) {
        state.plan = nextPlan;
        changedPlan = true;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.plan)); } catch (_) {}
      }
    }

    let changedItin = false;
    if (Array.isArray(remote.itineraries)) {
      const sig = JSON.stringify([remote.itineraries, remote.itineraryRequest || null, remote.itinerariesUpdatedAt || null]);
      const cur = JSON.stringify([state.itineraries, state.itineraryRequest || null, state.itinerariesUpdatedAt || null]);
      if (sig !== cur) {
        const previous = Array.isArray(state.itineraries) ? state.itineraries : [];
        const selected = previous[state.itineraryOption];
        const activeRoute = state.itinMapRoute;
        const routeOption = activeRoute ? previous[activeRoute.optionIdx] : null;
        state.itineraries = remote.itineraries;
        state.itineraryRequest = remote.itineraryRequest || null;
        state.itinerariesUpdatedAt = remote.itinerariesUpdatedAt || null;

        // Keep the same itinerary selected when the shared list changes or shrinks.
        if (selected && selected.id) {
          const nextIndex = state.itineraries.findIndex(o => o && o.id === selected.id);
          state.itineraryOption = nextIndex >= 0 ? nextIndex : 0;
        }
        if (state.itineraryOption >= state.itineraries.length) state.itineraryOption = 0;

        let changedRoute = false;
        if (activeRoute) {
          changedRoute = true;
          const nextIndex = routeOption && routeOption.id
            ? state.itineraries.findIndex(o => o && o.id === routeOption.id) : -1;
          const nextOption = nextIndex >= 0 ? state.itineraries[nextIndex] : null;
          let stops = [];
          if (nextOption) {
            if (activeRoute.dayNum === null || activeRoute.dayNum === undefined) {
              stops = getOptionRouteStops(nextOption);
            } else {
              const day = (nextOption.days || []).find((d, i) => (d.day || i + 1) === activeRoute.dayNum);
              if (day) stops = getDayRouteStops(day);
            }
          }
          if (nextOption && stops.length) {
            state.itinMapRoute = Object.assign({}, activeRoute, {
              optionIdx: nextIndex,
              label: "Option " + (nextIndex + 1) + (activeRoute.dayNum === null || activeRoute.dayNum === undefined
                ? " · Full Route" : " · Day " + activeRoute.dayNum),
              stops: stops
            });
          } else {
            state.itinMapRoute = null;
          }
          itinUi.expandedDays = {};
        }
        changedItin = true;
        cacheItineraries();
        renderMapAreaPills();
        if (changedRoute) {
          renderMap();
          if (state.itinMapRoute) fitMapToPlaces(state.itinMapRoute.stops);
          else fitMapToPlaces(getFilteredMapPlaces());
        }
      }
    }

    if (hasVersion) sync.version = version;
    if (remote.updatedAt) sync.updatedAt = remote.updatedAt;

    if (changedPlan) refreshAfterPlanSync(beforeAssignment);
    else if (changedItin) renderPlan();
  }

  function refreshAfterPlanSync(beforeAssignment) {
    const planScroll = el.planContent ? el.planContent.scrollTop : 0;
    updateAll();
    if (el.planContent) el.planContent.scrollTop = planScroll;
    // Keep an open experience card in sync if that place's assignment changed.
    if (isDetailSheetOpen() && state.selectedId && !isReelViewerOpen()) {
      const after = JSON.stringify(getPlaceAssignment(state.selectedId));
      if (after !== beforeAssignment) {
        const top = el.detailScroll.scrollTop;
        openPlaceDetail(state.selectedId, false);
        el.detailScroll.scrollTop = top;
      }
    }
  }

  function cacheItineraries() {
    try {
      localStorage.setItem(ITIN_CACHE_KEY, JSON.stringify({
        itineraries: state.itineraries,
        itineraryRequest: state.itineraryRequest,
        itinerariesUpdatedAt: state.itinerariesUpdatedAt
      }));
    } catch (_) {}
  }

  function loadCachedItineraries() {
    try {
      const raw = localStorage.getItem(ITIN_CACHE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.itineraries)) {
        state.itineraries = parsed.itineraries;
        state.itineraryRequest = parsed.itineraryRequest || null;
        state.itinerariesUpdatedAt = parsed.itinerariesUpdatedAt || null;
      }
    } catch (_) {}
  }

  async function loadStaticItineraries() {
    try {
      const res = await fetch("./itineraries.json", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const list = Array.isArray(data) ? data : data && Array.isArray(data.itineraries) ? data.itineraries : null;
      if (!list) return;
      state.itineraries = list;
      if (data && data.itineraryRequest) state.itineraryRequest = data.itineraryRequest;
      renderPlan();
    } catch (_) {
      // No static itineraries file: keep whatever is cached.
    }
  }

  // Same-browser tabs: instant sync through BroadcastChannel + storage events.
  function broadcastLocalPlan() {
    if (!sync.channel) return;
    try {
      sync.channel.postMessage({ type: "plan", plan: state.plan });
    } catch (_) {}
  }

  function adoptLocalPlanFromOtherTab(plan) {
    if (!isPlainObject(plan)) return;
    const next = {
      dayCount: Math.max(14, Number(plan.dayCount) || 14),
      shortlist: Array.isArray(plan.shortlist) ? plan.shortlist : [],
      days: isPlainObject(plan.days) ? plan.days : {}
    };
    if (planSignature(next) === planSignature(state.plan)) return;
    const before = state.selectedId ? JSON.stringify(getPlaceAssignment(state.selectedId)) : null;
    state.plan = next;
    refreshAfterPlanSync(before);
  }

  function initSameBrowserSync() {
    try {
      if ("BroadcastChannel" in window) {
        sync.channel = new BroadcastChannel("japan-trip-map-sync");
        sync.channel.addEventListener("message", (e) => {
          const msg = e.data || {};
          if (msg.type === "plan") adoptLocalPlanFromOtherTab(msg.plan);
          else if (msg.type === "itineraries" && !sync.enabled) {
            state.itineraries = Array.isArray(msg.itineraries) ? msg.itineraries : state.itineraries;
            state.itineraryRequest = msg.itineraryRequest || null;
            renderPlan();
          } else if (msg.type === "pull" && sync.enabled) {
            syncPull("broadcast");
          }
        });
      }
    } catch (_) {
      sync.channel = null;
    }
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try { adoptLocalPlanFromOtherTab(JSON.parse(e.newValue)); } catch (_) {}
      } else if (e.key === ITIN_CACHE_KEY && e.newValue && !sync.enabled) {
        loadCachedItineraries();
        renderPlan();
      }
    });
  }

  function maybeMigrateLocalPlan(remote, localBefore) {
    let migrated = false;
    try { migrated = localStorage.getItem(SYNC_MIGRATED_KEY) === "1"; } catch (_) {}
    if (migrated) return;
    try { localStorage.setItem(SYNC_MIGRATED_KEY, "1"); } catch (_) {}
    const local = localBefore || readStoredLocalPlan();
    if (!sharedPlanIsEmpty(remote.plan) || !localPlanHasPlaces(local)) return;
    // First connect: carry this browser's existing picks into the empty shared plan.
    const normalized = {
      shortlist: Array.isArray(local.shortlist) ? local.shortlist : [],
      days: isPlainObject(local.days) ? local.days : {}
    };
    state.plan = {
      dayCount: Math.max(14, Number(local.dayCount) || 14),
      shortlist: normalized.shortlist.slice(),
      days: JSON.parse(JSON.stringify(normalized.days))
    };
    refreshAfterPlanSync(null);
    syncSend({ op: "bulkMerge", plan: localPlanToShared(normalized), dayCount: state.plan.dayCount });
  }

  function initSharedSync() {
    loadCachedItineraries();
    initSameBrowserSync();

    if (!sync.enabled) {
      loadStaticItineraries();
      return;
    }

    (async () => {
      try {
        const remote = await syncGet();
        const version = Number(remote.version);
        const localBefore = readStoredLocalPlan();
        applyRemoteState(remote, { initial: true });
        if (Number.isFinite(version)) sync.version = version;
        setSyncStatus("live");
        maybeMigrateLocalPlan(remote, localBefore);
      } catch (err) {
        console.warn("Shared sync initial load failed:", err);
        setSyncStatus("error");
      }
    })();

    sync.timer = setInterval(() => {
      if (document.visibilityState === "visible") syncPull("poll");
    }, SYNC_POLL_MS);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") syncPull("visible");
    });
    window.addEventListener("focus", () => syncPull("focus"));
    window.addEventListener("online", () => syncPull("online"));
  }

  // ==================== MY PLAN: SELECTED / ITINERARIES ====================
  const itinUi = {
    noteOpen: false,
    noteDraft: "",
    noteExpanded: false,
    sending: false,
    confirmed: "",
    subtab: "overview",
    expandedDays: {}
  };

  // My Plan and Itineraries are now separate top-level tabs, so the old
  // Selected | Itineraries sub-switch is gone; only the shared-sync pill remains.
  function buildPlanSectionBar() {
    const wrap = document.createElement("div");
    wrap.className = "plan-section-bar plan-section-bar--sync-only";
    wrap.appendChild(buildSyncPill());
    return wrap;
  }

  function updateItineraryBadges() {
    const count = Array.isArray(state.itineraries) ? state.itineraries.filter(isPlainObject).length : 0;
    const req = state.itineraryRequest;
    const pending = !!(req && req.status !== "fulfilled");
    const badges = [el.navItinBadge].concat(Array.from(el.desktopItinBadges || []));
    badges.forEach((b) => {
      if (!b) return;
      b.hidden = count === 0;
      b.textContent = String(count);
    });
    const dots = [el.navItinDot].concat(Array.from(el.desktopItinDots || []));
    dots.forEach((d) => {
      if (!d) return;
      d.hidden = !pending;
    });
  }

  function formatWhen(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    try {
      return d.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
      }) + " IST";
    } catch (_) {
      return d.toISOString();
    }
  }

  function textOf(v) {
    if (v === null || v === undefined) return "";
    if (typeof v === "string" || typeof v === "number") return String(v);
    if (Array.isArray(v)) return v.map(textOf).filter(Boolean).join(" · ");
    if (isPlainObject(v)) {
      return Object.values(v).map(textOf).filter(Boolean).join(" · ");
    }
    return "";
  }

  function findPlaceLoose(ref) {
    if (!ref) return null;
    if (typeof ref === "object") {
      if (ref.id && placeById.has(ref.id)) return placeById.get(ref.id);
      if (ref.placeId && placeById.has(ref.placeId)) return placeById.get(ref.placeId);
      ref = ref.name || ref.title || "";
    }
    const str = String(ref).trim();
    if (!str) return null;
    if (placeById.has(str)) return placeById.get(str);
    const lower = str.toLowerCase();
    return PLACES.find((p) => String(p.name).toLowerCase() === lower) || null;
  }

  function stopLabel(ref, place) {
    if (place) return place.name;
    if (ref && typeof ref === "object") return ref.name || ref.title || ref.id || ref.placeId || "Stop";
    return String(ref || "Stop");
  }

  function resolveStopPlace(ref) {
    const found = findPlaceLoose(ref);
    if (found && Number.isFinite(found.lat) && Number.isFinite(found.lng)) return found;
    if (isPlainObject(ref) && Number.isFinite(Number(ref.lat)) && Number.isFinite(Number(ref.lng))) {
      return {
        id: ref.id || ref.placeId || null,
        name: stopLabel(ref, null),
        lat: Number(ref.lat),
        lng: Number(ref.lng)
      };
    }
    return null;
  }

  function withRouteDay(p, day) {
    return Object.assign({}, p, {
      routeDay: day && day.day !== undefined ? day.day : null,
      routeDate: day && day.date ? day.date : null
    });
  }

  function getDayRouteStops(day) {
    const out = [];
    const seen = new Set();
    for (const ref of (Array.isArray(day && day.stops) ? day.stops : [])) {
      const p = resolveStopPlace(ref);
      if (!p) continue;
      const key = p.id || (p.lat.toFixed(4) + "," + p.lng.toFixed(4));
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(withRouteDay(p, day));
    }
    return out;
  }

  function getOptionRouteStops(opt) {
    const out = [];
    const seen = new Set();
    const days = Array.isArray(opt && opt.days) ? opt.days : [];
    for (const d of days) {
      for (const p of getDayRouteStops(d)) {
        const key = p.id || (p.lat.toFixed(4) + "," + p.lng.toFixed(4));
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(p);
      }
    }
    return out;
  }

  function isItinRouteActive(optionIdx, dayNum) {
    if (!state.itinMapRoute) return false;
    return state.itinMapRoute.optionIdx === optionIdx && state.itinMapRoute.dayNum === (dayNum === undefined ? null : dayNum);
  }

  function showItinRouteOnMap(optionIdx, dayNum, label, stops) {
    if (!stops || !stops.length) {
      showToast("No mappable coordinates for this selection yet");
      return;
    }
    if (isItinRouteActive(optionIdx, dayNum)) {
      state.itinMapRoute = null;
      renderMapAreaPills();
      renderMap();
      fitMapToPlaces(getFilteredMapPlaces());
      renderPlan();
      return;
    }
    state.dayFocus = null;
    state.itinMapRoute = {
      optionIdx: optionIdx,
      dayNum: dayNum === undefined ? null : dayNum,
      label: label,
      stops: stops
    };
    if (!isDesktop()) {
      setTab("map");
    }
    renderMapAreaPills();
    renderMap();
    renderPlan();
    setTimeout(() => {
      map.invalidateSize();
      fitMapToPlaces(stops);
    }, isDesktop() ? 20 : 120);
  }

  function getExpandedDaySet(optIdx, days) {
    if (!itinUi.expandedDays[optIdx]) {
      const firstNum = days.length ? (days[0].day || 1) : 1;
      itinUi.expandedDays[optIdx] = new Set([firstNum]);
    }
    return itinUi.expandedDays[optIdx];
  }

  function shortCityLabel(city) {
    return String(city || "")
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/\s*Castle Town/i, "")
      .trim();
  }

  function shortBudgetLabel(raw) {
    const s = textOf(raw);
    if (!s) return "";
    const noParen = s.replace(/\s*\([^)]*\)/g, "").trim();
    return noParen.replace(/\s*\/\s*person/i, " /pp").replace(/\s+–\s+/g, "–");
  }

  function shortOptionTitle(opt, idx) {
    const theme = textOf(opt.shortLabel || opt.theme);
    if (theme) return theme;
    const t = textOf(opt.title);
    return t ? t.split("—")[0].split(":")[0].trim() : "Option " + (idx + 1);
  }

  function parseStayBadges(rawName) {
    const text = textOf(rawName);
    const badges = [];
    const cleaned = text.replace(/\[([^\]]+)\]/g, (_, inner) => {
      const low = inner.toLowerCase();
      if (low.includes("castle")) {
        badges.push({ kind: "castle", label: "Castle Stay" });
      } else if (low.includes("nature") || low.includes("minshuku") || low.includes("ryokan") || low.includes("shukubo") || low.includes("temple")) {
        badges.push({ kind: "nature", label: "Nature Stay" });
      } else if (low.includes("splurge")) {
        badges.push({ kind: "splurge", label: "Splurge" });
      } else {
        badges.push({ kind: "heritage", label: inner.trim() });
      }
      return "";
    }).replace(/\s{2,}/g, " ").trim();
    return { name: cleaned || text, badges: badges };
  }

  function optionHighlightLine(opt) {
    const stays = Array.isArray(opt.stays) ? opt.stays : [];
    const highlights = [];
    for (const s of stays) {
      const parsed = parseStayBadges(s.name);
      if (parsed.badges.some((b) => b.kind === "castle")) {
        highlights.push(shortCityLabel(s.city) + " castle");
      } else if (parsed.badges.some((b) => b.kind === "nature")) {
        highlights.push(shortCityLabel(s.city));
      }
    }
    if (highlights.length) return highlights.slice(0, 3).join(" · ");
    return textOf(opt.bestFor || opt.subtitle);
  }

  function deriveRouteSpine(opt) {
    const stays = Array.isArray(opt.stays) ? opt.stays : [];
    if (stays.length) {
      return stays.map((s) => ({
        city: shortCityLabel(s.city || "Stop"),
        nights: Number(s.nights) || 0,
        isSpecial: parseStayBadges(s.name).badges.length > 0
      }));
    }
    const days = Array.isArray(opt.days) ? opt.days : [];
    const hubs = [];
    for (const d of days) {
      const c = shortCityLabel(String(d.city || "").split("→").pop().split("&")[0].trim());
      if (!c) continue;
      if (hubs.length && hubs[hubs.length - 1].city === c) {
        hubs[hubs.length - 1].nights += 1;
      } else {
        hubs.push({ city: c, nights: 1, isSpecial: false });
      }
    }
    return hubs;
  }

  function findStayForDay(opt, dayIdx, totalDays) {
    const stays = Array.isArray(opt.stays) ? opt.stays : [];
    if (!stays.length || dayIdx >= totalDays - 1) return null;
    let cursor = 0;
    for (const s of stays) {
      const n = Math.max(1, Number(s.nights) || 1);
      if (dayIdx >= cursor && dayIdx < cursor + n) return s;
      cursor += n;
    }
    return null;
  }

  function detectDayTransit(day) {
    if (day.transit) return { icon: "🚆", label: textOf(day.transit) };
    const blob = [day.title, day.city, day.summary, day.morning, day.afternoon].map(textOf).join(" ");
    if (/shinkansen|bullet train/i.test(blob)) {
      const dur = blob.match(/(\d+\s*h(?:r|rs)?(?:\s*\d+\s*m(?:in)?)?|~?\d+\s*min)/i);
      return { icon: "🚄", label: "Shinkansen" + (dur ? " · " + dur[1].replace(/\s+/g, " ") : "") };
    }
    if (/ferry|boat/i.test(blob)) return { icon: "⛴", label: "Ferry" };
    if (/ropeway|cable car/i.test(blob)) return { icon: "🚡", label: "Ropeway" };
    if (/highway bus|alpico|nohi bus|bus\s*\(/i.test(blob)) return { icon: "🚌", label: "Alpine Bus" };
    if (/thunderbird|haruka|rapi:t|limited express|kintetsu|fukuchiyama|odakyu|romancecar|jr\s+[a-z]/i.test(blob)) {
      return { icon: "🚆", label: "JR / Express" };
    }
    if (/\bKIX\b|\bHND\b|\bNRT\b|arrive\s+tokyo|arrive\s+osaka|→\s*bengaluru/i.test(blob)) {
      return { icon: "✈", label: "Flight" };
    }
    return null;
  }

  function shortDateLabel(raw) {
    return textOf(raw).replace(/\s+20\d\d\b/, "").trim();
  }

  function getSkippedItems(skipped) {
    if (!skipped) return { summary: "", items: [] };
    if (Array.isArray(skipped)) return { summary: "", items: skipped };
    if (isPlainObject(skipped)) {
      return {
        summary: textOf(skipped.summary || skipped.note || ""),
        items: Array.isArray(skipped.items) ? skipped.items : []
      };
    }
    return { summary: String(skipped), items: [] };
  }

  function renderItineraries() {
    const root = document.createElement("div");
    root.className = "itin-view";

    root.appendChild(buildItineraryRequestBar());

    const list = Array.isArray(state.itineraries) ? state.itineraries.filter(isPlainObject) : [];
    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state itin-empty";
      empty.innerHTML =
        '<div class="itin-empty-mark" aria-hidden="true">旅</div>' +
        "<h3>No itineraries yet</h3>" +
        "<p>Pick your favourite experiences across any device, then request an itinerary—2–3 complete 12–13 day options with best dates, flights, stays, and what to skip will appear here automatically.</p>";
      root.appendChild(empty);
      el.planContent.appendChild(root);
      return;
    }

    if (state.itineraryOption >= list.length) state.itineraryOption = 0;

    if (list.length > 1) {
      root.appendChild(buildOptionCompareStrip(list));
    }

    root.appendChild(buildItineraryOption(list[state.itineraryOption], state.itineraryOption));
    el.planContent.appendChild(root);
  }

  function buildOptionCompareStrip(list) {
    const strip = document.createElement("div");
    strip.className = "itin-compare-strip";
    strip.setAttribute("role", "tablist");
    strip.setAttribute("aria-label", "Compare itinerary options");

    list.forEach((opt, i) => {
      const active = i === state.itineraryOption;
      const om = getItinOptionMedia(opt);
      const btn = document.createElement("div");
      btn.tabIndex = 0;
      btn.className = "itin-compare-card itin-compare-card--visual" + (active ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.dataset.itinOption = String(i);

      const days = opt.durationDays || (Array.isArray(opt.days) ? opt.days.length : "");
      const dates = shortDateLabel(opt.dates || [opt.startDate, opt.endDate].filter(Boolean).join(" – "));
      const budget = shortBudgetLabel(opt.budgetInr || opt.budget || opt.estimatedBudgetInr);
      const title = (om && om.shortTitle) || shortOptionTitle(opt, i);
      const tagline = (om && om.tagline) || optionHighlightLine(opt);
      const heroSrc = (om && om.hero) || "thumbs/hero-gion.jpg";

      btn.innerHTML =
        '<img class="itin-compare-hero-img" src="' + escapeHtml(heroSrc) + '" alt="' + escapeHtml(title) + '" loading="eager">' +
        '<div class="itin-compare-scrim"></div>' +
        '<div class="itin-compare-top">' +
          '<span class="itin-compare-num">Option ' + (i + 1) + (days ? " · " + escapeHtml(String(days)) + "d" : "") + "</span>" +
        "</div>" +
        '<div class="itin-compare-overlay">' +
          '<div class="itin-compare-title">' + escapeHtml(title) + "</div>" +
          '<div class="itin-compare-pills">' +
            (dates ? '<span class="itin-compare-pill">' + escapeHtml(dates) + "</span>" : "") +
            (budget ? '<span class="itin-compare-pill is-budget">' + escapeHtml(budget) + "</span>" : "") +
          "</div>" +
          (tagline ? '<div class="itin-compare-hi">' + escapeHtml(tagline) + "</div>" : "") +
        "</div>";

      const selectThis = () => {
        if (state.itineraryOption === i) return;
        state.itineraryOption = i;
        renderPlan();
      };
      btn.addEventListener("click", selectThis);
      btn.addEventListener("keydown", (e) => {
        if (e.target !== btn) return;
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectThis(); }
      });

      if (getOptionRouteStops(opt).length) {
        const onMap = isItinRouteActive(i, null);
        const mapBtn = document.createElement("button");
        mapBtn.type = "button";
        mapBtn.className = "itin-compare-map-btn" + (onMap ? " is-active" : "");
        mapBtn.dataset.itinCardMap = String(i);
        mapBtn.setAttribute("aria-pressed", onMap ? "true" : "false");
        mapBtn.setAttribute("aria-label", (onMap ? "Option " + (i + 1) + " route is on the map. Tap to clear" : "Show Option " + (i + 1) + " route on the map"));
        mapBtn.title = optionRouteName(opt, i);
        mapBtn.innerHTML = onMap
          ? '<span aria-hidden="true">✓</span><span>On Map</span>'
          : '<span aria-hidden="true">🗺</span><span>Map</span>';
        mapBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          showOptionRoute(i, true);
        });
        btn.querySelector(".itin-compare-top").appendChild(mapBtn);
      }

      strip.appendChild(btn);
    });

    return strip;
  }

  function buildItineraryRequestBar() {
    const bar = document.createElement("div");
    bar.className = "itin-request";

    const req = state.itineraryRequest;
    const pending = !!(req && req.status !== "fulfilled");
    const hasNote = !!(req && req.note && String(req.note).trim());

    const top = document.createElement("div");
    top.className = "itin-request-top";
    const info = document.createElement("div");
    info.className = "itin-request-info";

    if (pending) {
      info.innerHTML =
        '<div class="itin-req-status is-pending"><span class="itin-req-dot"></span><strong>Generating itineraries…</strong></div>' +
        "<span>Requested " + escapeHtml(formatWhen(req.requestedAt) || "just now") +
        (req.selectedCount !== undefined ? " · " + Number(req.selectedCount) + " selected" : "") + "</span>";
    } else if (req && req.status === "fulfilled") {
      info.innerHTML =
        '<div class="itin-req-status is-fulfilled"><span class="itin-req-dot"></span><strong>' + (hasNote ? "Your instructions" : "Shared itineraries") + "</strong></div>" +
        "<span>Fulfilled " + escapeHtml(formatWhen(req.fulfilledAt || req.requestedAt) || "") +
        (req.selectedCount !== undefined ? " · " + Number(req.selectedCount) + " selected" : "") + "</span>";
    } else {
      info.innerHTML =
        '<div class="itin-req-status"><strong>Shared 12–13 day itineraries</strong></div>' +
        "<span>Built automatically from everyone's selected experiences</span>";
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = hasNote || state.itineraries.length ? "btn-outline itin-request-btn" : "btn-primary itin-request-btn";
    btn.id = "itin-request-btn";
    btn.textContent = pending ? "Edit request" : (state.itineraries.length ? "Edit & Refresh" : "Request Itineraries");
    btn.setAttribute("aria-expanded", itinUi.noteOpen ? "true" : "false");
    btn.addEventListener("click", () => {
      itinUi.noteOpen = !itinUi.noteOpen;
      if (itinUi.noteOpen && !itinUi.noteDraft && req && req.note) {
        itinUi.noteDraft = req.note;
      }
      renderPlan();
      if (itinUi.noteOpen) {
        const ta = document.getElementById("itin-note");
        if (ta) ta.focus({ preventScroll: true });
      }
    });
    top.append(info, btn);
    bar.appendChild(top);

    if (hasNote && !itinUi.noteOpen) {
      const noteText = String(req.note).trim();
      const isLong = noteText.length > 130 || noteText.split("\n").length > 2;
      const instr = document.createElement("div");
      instr.className = "itin-instr-card";
      const p = document.createElement("div");
      p.className = "itin-instr-text" + (isLong && !itinUi.noteExpanded ? " is-clamped" : "");
      p.textContent = noteText;
      instr.appendChild(p);
      if (isLong) {
        const tog = document.createElement("button");
        tog.type = "button";
        tog.className = "itin-instr-toggle";
        tog.textContent = itinUi.noteExpanded ? "Show less" : "Show full instructions";
        tog.addEventListener("click", () => {
          itinUi.noteExpanded = !itinUi.noteExpanded;
          renderPlan();
        });
        instr.appendChild(tog);
      }
      bar.appendChild(instr);
    }

    if (itinUi.noteOpen) {
      const box = document.createElement("div");
      box.className = "itin-note-box";
      box.innerHTML =
        '<label for="itin-note">Custom instructions <span>(optional · pre-filled with your last request)</span></label>' +
        '<textarea id="itin-note" rows="3" maxlength="600" placeholder="e.g. bullet train, castle stay, hosted nature stay, pace, budget…"></textarea>' +
        '<div class="itin-note-actions">' +
        '<button type="button" class="btn-outline" id="itin-note-cancel">Cancel</button>' +
        '<button type="button" class="btn-primary" id="itin-note-send">Save & Generate</button>' +
        "</div>";
      const ta = box.querySelector("textarea");
      ta.value = itinUi.noteDraft || (req && req.note) || "";
      ta.addEventListener("input", () => { itinUi.noteDraft = ta.value; });
      box.querySelector("#itin-note-cancel").addEventListener("click", () => {
        itinUi.noteOpen = false;
        itinUi.noteDraft = "";
        renderPlan();
      });
      box.querySelector("#itin-note-send").addEventListener("click", () => submitItineraryRequest(ta.value.trim()));
      bar.appendChild(box);
    }

    if (itinUi.confirmed) {
      const confirm = document.createElement("p");
      confirm.className = "itin-request-confirm";
      confirm.id = "itin-request-confirm";
      confirm.textContent = itinUi.confirmed;
      bar.appendChild(confirm);
    }
    return bar;
  }

  function submitItineraryRequest(note) {
    const requestedAt = new Date().toISOString();
    state.itineraryRequest = {
      requestedAt: requestedAt,
      note: note || "",
      selectedCount: getPlanStats().total,
      status: "pending"
    };
    itinUi.noteOpen = false;
    itinUi.noteDraft = "";
    itinUi.confirmed = sync.enabled
      ? "Request saved — automatic generation is triggered and 2–3 fresh 12–13 day options will appear here shortly."
      : "Request saved on this device. Connect Drive sync to trigger automatic itinerary generation.";
    cacheItineraries();
    if (sync.enabled) {
      syncSend({ op: "requestItinerary", note: note || "", requestedAt: requestedAt });
    } else if (sync.channel) {
      try {
        sync.channel.postMessage({ type: "itineraries", itineraries: state.itineraries, itineraryRequest: state.itineraryRequest });
      } catch (_) {}
    }
    renderPlan();
  }

  function flightLegHtml(label, leg) {
    if (!leg) return "";
    if (typeof leg === "string") {
      return '<div class="itin-flight-leg"><div class="itin-flight-label">' + escapeHtml(label) + "</div><div>" + escapeHtml(leg) + "</div></div>";
    }
    const route = textOf(leg.route || [leg.from, leg.to].filter(Boolean).join(" → "));
    const meta = [leg.airline, leg.flightNo || leg.flight, leg.stops !== undefined && leg.stops !== "" ? (Number(leg.stops) === 0 ? "Non-stop" : leg.stops + " stop") : "", leg.duration]
      .map(textOf).filter(Boolean).join(" · ");
    const times = [leg.date, leg.depart && leg.arrive ? leg.depart + " → " + leg.arrive : (leg.depart || leg.arrive || leg.time)]
      .map(textOf).filter(Boolean).join(" · ");
    const fare = textOf(leg.fareInr || leg.fare || leg.price);
    return '<div class="itin-flight-leg">' +
      '<div class="itin-flight-label">' + escapeHtml(label) + "</div>" +
      (route ? '<div class="itin-flight-route">' + escapeHtml(route) + "</div>" : "") +
      (times ? '<div class="itin-flight-meta">' + escapeHtml(times) + "</div>" : "") +
      (meta ? '<div class="itin-flight-meta">' + escapeHtml(meta) + "</div>" : "") +
      (fare ? '<div class="itin-flight-fare">' + escapeHtml(fare) + "</div>" : "") +
      "</div>";
  }

  function buildItineraryOption(opt, idx) {
    const card = document.createElement("article");
    card.className = "itin-option";
    card.dataset.itinId = opt.id || "option-" + (idx + 1);

    const days = Array.isArray(opt.days) ? opt.days : [];
    const skipData = getSkippedItems(opt.skipped);
    const skipCount = skipData.items.length;
    const om = getItinOptionMedia(opt);

    // Compact Visual Header (eliminates dense prose wall before the fold)
    const head = document.createElement("header");
    head.className = "itin-option-head itin-option-head--compact";
    head.innerHTML =
      '<div class="itin-option-kicker">Option ' + (idx + 1) + (opt.theme ? " · " + escapeHtml(textOf(opt.theme)) : "") + "</div>" +
      '<h2 class="itin-option-title">' + escapeHtml((om && om.shortTitle) || textOf(opt.title) || "Itinerary option " + (idx + 1)) + "</h2>";
    card.appendChild(head);

    // Sticky Sub-Tabs: Overview | Day-by-Day | Skipped + Map pill
    const subtabs = document.createElement("div");
    subtabs.className = "itin-subtabs";
    subtabs.setAttribute("role", "tablist");
    subtabs.setAttribute("aria-label", "Itinerary sections");

    const tabs = [
      { id: "overview", label: "Overview", count: null },
      { id: "days", label: "Day-by-Day", count: days.length || null },
      { id: "skipped", label: "Skipped", count: skipCount || null }
    ];
    if (!skipCount && !skipData.summary && itinUi.subtab === "skipped") {
      itinUi.subtab = "overview";
    }

    tabs.forEach((t) => {
      if (t.id === "skipped" && !skipCount && !skipData.summary) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "itin-subtab-btn";
      b.dataset.itinSubtab = t.id;
      const active = itinUi.subtab === t.id;
      if (active) b.classList.add("is-active");
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.innerHTML = escapeHtml(t.label) + (t.count !== null ? '<span class="itin-subtab-count">' + t.count + "</span>" : "");
      b.addEventListener("click", () => {
        if (itinUi.subtab === t.id) return;
        itinUi.subtab = t.id;
        renderPlan();
      });
      subtabs.appendChild(b);
    });

    if (getOptionRouteStops(opt).length) {
      const onMap = isItinRouteActive(idx, null);
      const subMap = document.createElement("button");
      subMap.type = "button";
      subMap.className = "itin-subtab-map" + (onMap ? " is-active" : "");
      subMap.dataset.itinSubtabMap = String(idx);
      subMap.setAttribute("aria-pressed", onMap ? "true" : "false");
      subMap.innerHTML = onMap
        ? '<span aria-hidden="true">✓</span><span>On Map</span>'
        : '<span aria-hidden="true">🗺</span><span>Map</span>';
      subMap.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        showOptionRoute(idx, true);
      });
      subtabs.appendChild(subMap);
    }
    card.appendChild(subtabs);

    // Sub-tab Body
    const body = document.createElement("div");
    body.className = "itin-subtab-body";
    if (itinUi.subtab === "days") {
      body.appendChild(buildDaysSubtab(opt, idx, days));
    } else if (itinUi.subtab === "skipped") {
      body.appendChild(buildSkippedSubtab(skipData));
    } else {
      body.appendChild(buildOverviewSubtab(opt, idx));
    }
    card.appendChild(body);

    const foot = document.createElement("footer");
    foot.className = "itin-foot";
    const builtFrom = opt.builtFromCount !== undefined ? opt.builtFromCount : opt.selectedCount;
    const updated = opt.updatedAt || state.itinerariesUpdatedAt;
    foot.textContent = [
      updated ? "Updated " + formatWhen(updated) : "",
      builtFrom !== undefined && builtFrom !== null ? "Built from " + builtFrom + " shortlisted experiences" : ""
    ].filter(Boolean).join(" · ");
    if (foot.textContent) card.appendChild(foot);

    return card;
  }

  function buildOverviewSubtab(opt, idx) {
    const frag = document.createDocumentFragment();
    const routeStops = getOptionRouteStops(opt);
    const routeActive = isItinRouteActive(idx, null);
    const om = getItinOptionMedia(opt);

    // 1. Visual Route Photo Strip (peeking horizontal photo cards)
    const gallery = (om && Array.isArray(om.routeGallery) && om.routeGallery.length) ? om.routeGallery : [];
    if (gallery.length) {
      const galSec = document.createElement("section");
      galSec.className = "itin-block itin-visual-block";
      const galHead = document.createElement("div");
      galHead.className = "itin-spine-head";
      galHead.innerHTML = '<h3 class="itin-block-title">Route highlights</h3>';
      if (routeStops.length) {
        const mapBtn = document.createElement("button");
        mapBtn.type = "button";
        mapBtn.className = "itin-map-pill" + (routeActive ? " is-active" : "");
        mapBtn.id = "itin-show-full-route";
        mapBtn.innerHTML = routeActive
          ? '<span aria-hidden="true">✓</span><span>On map</span>'
          : '<span aria-hidden="true">🗺</span><span>Full route</span>';
        mapBtn.addEventListener("click", () => {
          showItinRouteOnMap(idx, null, "Option " + (idx + 1) + " · Full Route", routeStops);
        });
        galHead.appendChild(mapBtn);
      }
      galSec.appendChild(galHead);

      const strip = document.createElement("div");
      strip.className = "itin-route-strip";
      gallery.forEach((g) => {
        const p = g.placeId ? findPlaceLoose(g.placeId) : null;
        const tile = document.createElement(p ? "button" : "div");
        tile.className = "itin-route-card" + (p ? " is-link" : "");
        if (p) {
          tile.type = "button";
          tile.addEventListener("click", () => openPlaceDetail(p.id, false));
        }
        tile.innerHTML =
          '<div class="itin-route-img-wrap">' +
            '<img src="' + escapeHtml(g.photo) + '" alt="' + escapeHtml(g.label) + '" loading="eager">' +
            '<span class="itin-route-day-badge">D' + escapeHtml(String(g.day)) + "</span>" +
            (g.bloom ? '<span class="itin-route-bloom-badge">🌸 ' + escapeHtml(g.bloom) + "</span>" : "") +
          "</div>" +
          '<div class="itin-route-meta">' +
            '<div class="itin-route-label">' + escapeHtml(g.label) + "</div>" +
            (g.sublabel ? '<div class="itin-route-sub">' + escapeHtml(g.sublabel) + "</div>" : "") +
          "</div>";
        strip.appendChild(tile);
      });
      galSec.appendChild(strip);
      frag.appendChild(galSec);
    }

    // 2. Curated Watch & Preview Horizontal Video Strip
    const videos = (om && Array.isArray(om.videos) && om.videos.length) ? om.videos : [];
    if (videos.length) {
      const vidSec = document.createElement("section");
      vidSec.className = "itin-block itin-visual-block";
      vidSec.innerHTML = '<div class="itin-spine-head"><h3 class="itin-block-title">Watch & preview</h3><span class="itin-section-hint">' + videos.length + " videos · swipe →</span></div>";
      const vStrip = document.createElement("div");
      vStrip.className = "itin-watch-strip";
      videos.forEach((v, vi) => {
        const vCard = document.createElement("button");
        vCard.type = "button";
        vCard.className = "itin-watch-card";
        vCard.innerHTML =
          '<div class="itin-watch-thumb-wrap">' +
            '<img src="' + escapeHtml(v.thumb) + '" alt="' + escapeHtml(v.label || v.title) + '" loading="eager">' +
            '<span class="itin-watch-play" aria-hidden="true">▶</span>' +
          "</div>" +
          '<div class="itin-watch-meta">' +
            '<div class="itin-watch-title">' + escapeHtml(v.label || v.title) + "</div>" +
            (v.channel ? '<div class="itin-watch-ch">' + escapeHtml(v.channel) + "</div>" : "") +
          "</div>";
        vCard.addEventListener("click", () => openItinVideoModal(videos, vi, (om.shortTitle || "Itinerary") + " · Videos", vCard));
        vStrip.appendChild(vCard);
      });
      vidSec.appendChild(vStrip);
      frag.appendChild(vidSec);
    }

    // 3. Compact At-a-Glance Grid + Route Spine
    const glanceSec = document.createElement("section");
    glanceSec.className = "itin-block itin-spine-block";
    glanceSec.innerHTML = '<div class="itin-spine-head"><h3 class="itin-block-title">At a glance</h3></div>';

    const hubs = deriveRouteSpine(opt);
    if (hubs.length) {
      const chain = document.createElement("div");
      chain.className = "itin-spine-chain";
      hubs.forEach((h, hi) => {
        const pill = document.createElement("span");
        pill.className = "itin-spine-hub" + (h.isSpecial ? " is-special" : "");
        pill.innerHTML = escapeHtml(h.city) + (h.nights ? "<strong>" + h.nights + "n</strong>" : "");
        chain.appendChild(pill);
        if (hi < hubs.length - 1) {
          const arr = document.createElement("span");
          arr.className = "itin-spine-arrow";
          arr.setAttribute("aria-hidden", "true");
          arr.textContent = "→";
          chain.appendChild(arr);
        }
      });
      glanceSec.appendChild(chain);
    }

    const duration = opt.durationDays || (Array.isArray(opt.days) ? opt.days.length : "");
    const dates = shortDateLabel(opt.dates || [opt.startDate, opt.endDate].filter(Boolean).join(" – "));
    const budget = shortBudgetLabel(opt.budgetInr || opt.budget || opt.estimatedBudgetInr);
    const outSummary = opt.flights && isPlainObject(opt.flights) ? compactFlightSummary(opt.flights.outbound || opt.flights.there) : "";
    const retSummary = opt.flights && isPlainObject(opt.flights) ? compactFlightSummary(opt.flights.return || opt.flights.back) : "";
    const stays = Array.isArray(opt.stays) ? opt.stays : [];
    const specialStays = stays.filter((s) => parseStayBadges(s.name || s.hotel || s.property || "").badges.length > 0).length;

    const facts = document.createElement("div");
    facts.className = "itin-overview-facts itin-glance-grid";
    facts.innerHTML =
      (dates || duration ? '<div class="itin-fact"><dt>📅 Dates</dt><dd>' + escapeHtml([dates, duration ? duration + "d" : ""].filter(Boolean).join(" · ")) + "</dd></div>" : "") +
      (budget ? '<div class="itin-fact"><dt>💴 Est. budget</dt><dd>' + escapeHtml(budget) + "</dd></div>" : "") +
      (outSummary ? '<div class="itin-fact"><dt>✈ Outbound</dt><dd>' + escapeHtml(outSummary) + "</dd></div>" : "") +
      (retSummary ? '<div class="itin-fact"><dt>✈ Return</dt><dd>' + escapeHtml(retSummary) + "</dd></div>" : "") +
      (stays.length ? '<div class="itin-fact itin-fact--wide"><dt>🏯 Stays</dt><dd>' + stays.length + " hubs" + (specialStays ? " · " + specialStays + " Castle / Nature heritage stay" + (specialStays > 1 ? "s" : "") : "") + "</dd></div>" : "");
    glanceSec.appendChild(facts);

    // Optional collapsed flight details disclosure (zero prose wall by default)
    if (opt.flights && isPlainObject(opt.flights)) {
      const det = document.createElement("details");
      det.className = "itin-disclosure";
      det.innerHTML =
        "<summary>Flight & fare details</summary>" +
        '<div class="itin-flight-grid">' +
          flightLegHtml("Outbound", opt.flights.outbound || opt.flights.there) +
          flightLegHtml("Return", opt.flights.return || opt.flights.back) +
        "</div>";
      glanceSec.appendChild(det);
    }
    frag.appendChild(glanceSec);

    // 4. Visual Peeking Stays Strip
    if (stays.length) {
      const sec = document.createElement("section");
      sec.className = "itin-block itin-visual-block";
      sec.innerHTML =
        '<div class="itin-spine-head"><h3 class="itin-block-title">Stays (' + stays.length + ' hubs)</h3><span class="itin-section-hint">swipe →</span></div>' +
        '<ul class="itin-stay-cards itin-stay-cards--strip">' +
        stays.map((s) => {
          const parsed = parseStayBadges(s.name || s.hotel || s.property || "");
          const nights = s.nights ? s.nights + "n" : "";
          const rate = textOf(s.nightlyRateInr || s.rateInr || s.pricePerNight);
          const photo = getStayPhoto(s);
          const badgesHtml = parsed.badges.map((b) =>
            '<span class="itin-stay-badge is-' + b.kind + '">' + escapeHtml(b.label) + "</span>"
          ).join("");
          return '<li class="itin-stay-card itin-stay-card--visual">' +
            '<div class="itin-stay-img-wrap">' +
              '<img src="' + escapeHtml(photo) + '" alt="' + escapeHtml(textOf(s.city || parsed.name)) + '" loading="eager">' +
              (nights ? '<span class="itin-stay-nights-pill">' + escapeHtml(nights) + "</span>" : "") +
              (rate ? '<span class="itin-stay-rate-pill">' + escapeHtml(rate) + "/n</span>" : "") +
            "</div>" +
            '<div class="itin-stay-body">' +
              '<div class="itin-stay-hub"><strong>' + escapeHtml(textOf(s.city || s.area || "")) + "</strong></div>" +
              '<div class="itin-stay-name">' + escapeHtml(parsed.name) + "</div>" +
              (badgesHtml ? '<div class="itin-stay-badges">' + badgesHtml + "</div>" : "") +
            "</div>" +
          "</li>";
        }).join("") + "</ul>";
      frag.appendChild(sec);
    }

    return frag;
  }

  function buildDaysSubtab(opt, idx, days) {
    const wrap = document.createElement("div");
    wrap.className = "itin-days-wrap";

    if (!days.length) {
      wrap.innerHTML = '<div class="itin-block"><p class="itin-note">No day-by-day schedule in this option yet.</p></div>';
      return wrap;
    }

    const expandedSet = getExpandedDaySet(idx, days);
    const allOpen = days.every((d, di) => expandedSet.has(d.day || di + 1));

    // Compact Toolbar: Day count + Expand/Collapse all
    const bar = document.createElement("div");
    bar.className = "itin-days-toolbar";
    const meta = document.createElement("span");
    meta.className = "itin-days-meta";
    meta.textContent = days.length + " days · tap photos to explore";

    const actions = document.createElement("div");
    actions.className = "itin-days-actions";

    const toggleAll = document.createElement("button");
    toggleAll.type = "button";
    toggleAll.className = "itin-text-btn";
    toggleAll.textContent = allOpen ? "Collapse all" : "Expand all";
    toggleAll.addEventListener("click", () => {
      if (allOpen) {
        expandedSet.clear();
        expandedSet.add(days[0].day || 1);
      } else {
        days.forEach((d, di) => expandedSet.add(d.day || di + 1));
      }
      renderPlan();
    });
    actions.appendChild(toggleAll);
    bar.append(meta, actions);
    wrap.appendChild(bar);

    // Quick Day Jump Pills (D1..D13)
    const jump = document.createElement("div");
    jump.className = "itin-day-jump";
    jump.setAttribute("role", "navigation");
    jump.setAttribute("aria-label", "Jump to day");
    days.forEach((d, di) => {
      const num = d.day || di + 1;
      const jb = document.createElement("button");
      jb.type = "button";
      jb.className = "itin-jump-pill" + (expandedSet.has(num) ? " is-open" : "") + (isItinRouteActive(idx, num) ? " is-mapped" : "");
      jb.textContent = "D" + num;
      jb.title = "Day " + num + (d.city ? " · " + textOf(d.city) : "");
      jb.addEventListener("click", () => {
        expandedSet.add(num);
        renderPlan();
        requestAnimationFrame(() => {
          const target = document.getElementById("itin-day-card-" + idx + "-" + num);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });
      jump.appendChild(jb);
    });
    wrap.appendChild(jump);

    // Visual Day Cards
    const listEl = document.createElement("div");
    listEl.className = "itin-day-list";

    days.forEach((d, di) => {
      const num = d.day || di + 1;
      const isOpen = expandedSet.has(num);
      const dayStops = getDayRouteStops(d);
      const dayMapped = isItinRouteActive(idx, num);
      const transit = detectDayTransit(d);
      const dm = getItinDayMedia(opt, num, d);
      const leadPhoto = (dm.photos && dm.photos[0] && dm.photos[0].photo) || "";

      const card = document.createElement("div");
      card.className = "itin-day-card" + (isOpen ? " is-open" : "") + (dayMapped ? " is-mapped" : "");
      card.id = "itin-day-card-" + idx + "-" + num;

      // Header Row with crisp lead thumbnail
      const hdr = document.createElement("div");
      hdr.className = "itin-day-card-head";
      hdr.setAttribute("role", "button");
      hdr.setAttribute("tabindex", "0");
      hdr.setAttribute("aria-expanded", isOpen ? "true" : "false");

      const thumbWrap = document.createElement("div");
      thumbWrap.className = "itin-day-head-thumb";
      thumbWrap.innerHTML =
        (leadPhoto ? '<img src="' + escapeHtml(leadPhoto) + '" alt="Day ' + num + '" loading="eager">' : "") +
        '<span class="itin-day-badge-overlay">D' + num + "</span>";

      const main = document.createElement("div");
      main.className = "itin-day-head-main";
      main.innerHTML =
        '<div class="itin-day-meta-row">' +
          (d.city ? '<span class="itin-day-city">' + escapeHtml(textOf(d.city)) + "</span>" : "") +
          (d.date ? '<span class="itin-day-date">' + escapeHtml(shortDateLabel(d.date)) + "</span>" : "") +
          (transit ? '<span class="itin-day-transit">' + escapeHtml(typeof transit === 'string' ? transit : [transit.icon, transit.label].filter(Boolean).join(' ')) + "</span>" : "") +
        "</div>" +
        '<div class="itin-day-title">' + escapeHtml(textOf(d.title) || "Day " + num) + "</div>" +
        (d.bloom ? '<div class="itin-day-bloom">🌸 ' + escapeHtml(textOf(d.bloom)) + "</div>" : "");

      const right = document.createElement("div");
      right.className = "itin-day-head-right";

      if (dayStops.length) {
        const dMapBtn = document.createElement("button");
        dMapBtn.type = "button";
        dMapBtn.className = "itin-day-map-btn" + (dayMapped ? " is-active" : "");
        dMapBtn.title = dayMapped ? "Clear Day " + num + " route" : "Show Day " + num + " on map";
        dMapBtn.setAttribute("aria-label", dMapBtn.title);
        dMapBtn.innerHTML = dayMapped ? "✓" : "🗺";
        dMapBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          showItinRouteOnMap(idx, num, "Option " + (idx + 1) + " · Day " + num, dayStops);
        });
        right.appendChild(dMapBtn);
      }

      const chev = document.createElement("span");
      chev.className = "itin-day-chev";
      chev.setAttribute("aria-hidden", "true");
      chev.textContent = isOpen ? "▾" : "▸";
      right.appendChild(chev);

      hdr.append(thumbWrap, main, right);
      const toggleDay = () => {
        if (expandedSet.has(num)) expandedSet.delete(num);
        else expandedSet.add(num);
        renderPlan();
      };
      hdr.addEventListener("click", toggleDay);
      hdr.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleDay();
        }
      });
      card.appendChild(hdr);

      // Visual-First Expanded Body
      if (isOpen) {
        const body = document.createElement("div");
        body.className = "itin-day-card-body";

        // 1. Peeking Horizontal Stop Photo Strip
        if (dm.photos && dm.photos.length) {
          const pStrip = document.createElement("div");
          pStrip.className = "itin-day-photos";
          dm.photos.forEach((item) => {
            const place = item.placeId ? findPlaceLoose(item.placeId) : null;
            const bloomTxt = place ? bloomStatusText(place, d.date) : "";
            const tile = document.createElement(place ? "button" : "div");
            tile.className = "itin-day-photo-tile" + (place ? " is-link" : "");
            if (place) {
              tile.type = "button";
              tile.addEventListener("click", () => openPlaceDetail(place.id, false));
            }
            tile.innerHTML =
              '<img src="' + escapeHtml(item.photo) + '" alt="' + escapeHtml(item.caption) + '" loading="eager">' +
              '<div class="itin-day-photo-scrim"></div>' +
              (bloomTxt ? '<span class="itin-day-photo-bloom">' + escapeHtml((bloomTxt.indexOf('🌸') === 0 ? '' : '🌸 ') + bloomTxt.split("·")[0].trim()) + "</span>" : "") +
              '<span class="itin-day-photo-cap">' + escapeHtml(item.caption) + "</span>";
            pStrip.appendChild(tile);
          });
          body.appendChild(pStrip);
        }

        // 2. Compact Watch Video Chips
        if (dm.videos && dm.videos.length) {
          const vRow = document.createElement("div");
          vRow.className = "itin-day-videos";
          dm.videos.forEach((v, vi) => {
            const vBtn = document.createElement("button");
            vBtn.type = "button";
            vBtn.className = "itin-video-chip";
            vBtn.innerHTML = '<span class="itin-video-chip-play" aria-hidden="true">▶</span><span>' + escapeHtml(v.label || "Watch preview") + "</span>";
            vBtn.addEventListener("click", () => openItinVideoModal(dm.videos, vi, "Day " + num + " · " + (d.city || "Preview"), vBtn));
            vRow.appendChild(vBtn);
          });
          body.appendChild(vRow);
        }

        // 3. Concise 1-line summary (clamped)
        if (d.summary) {
          const sum = document.createElement("p");
          sum.className = "itin-day-summary itin-day-summary--tight";
          sum.textContent = textOf(d.summary);
          body.appendChild(sum);
        }

        // 4. Tappable Stop Chips
        const rawStops = Array.isArray(d.stops) ? d.stops : [];
        if (rawStops.length) {
          const stopsEl = document.createElement("div");
          stopsEl.className = "itin-stops";
          rawStops.forEach((ref) => {
            const place = findPlaceLoose(ref);
            const chip = document.createElement(place ? "button" : "span");
            chip.className = "itin-stop-chip" + (place ? " is-link" : "");
            if (place) {
              chip.type = "button";
              chip.addEventListener("click", () => openPlaceDetail(place.id, false));
            }
            chip.textContent = stopLabel(ref, place);
            stopsEl.appendChild(chip);
          });
          body.appendChild(stopsEl);
        }

        // 5. Stay Chip
        const nightStay = d.stay || findStayForDay(opt, di, days.length);
        if (nightStay) {
          const stayRow = document.createElement("div");
          stayRow.className = "itin-day-stay";
          const sName = isPlainObject(nightStay) ? parseStayBadges(nightStay.name).name : textOf(nightStay);
          stayRow.innerHTML = '<span class="itin-day-stay-lbl">🌙 Stay</span><span>' + escapeHtml(sName) + "</span>";
          body.appendChild(stayRow);
        }

        // 6. Optional collapsed "Read full day notes" disclosure for Morning/Afternoon/Evening prose
        const slots = [
          ["Morning", textOf(d.morning)],
          ["Afternoon", textOf(d.afternoon)],
          ["Evening", textOf(d.evening)]
        ].filter((s) => s[1]);

        if (slots.length) {
          const det = document.createElement("details");
          det.className = "itin-day-details";
          det.innerHTML =
            "<summary>Read full day notes</summary>" +
            '<div class="itin-day-timeline">' +
              slots.map(([label, txt]) =>
                '<div class="itin-day-slot-row"><span class="itin-slot-lbl">' + label + "</span><p>" + escapeHtml(txt) + "</p></div>"
              ).join("") +
            "</div>";
          body.appendChild(det);
        }

        card.appendChild(body);
      }

      listEl.appendChild(card);
    });

    wrap.appendChild(listEl);
    return wrap;
  }

  function buildSkippedSubtab(skipData) {
    const sec = document.createElement("section");
    sec.className = "itin-block itin-skip-tab";

    let html = "";
    if (skipData.summary) {
      html += '<div class="itin-skip-summary">' + escapeHtml(skipData.summary) + "</div>";
    }
    if (skipData.items.length) {
      html += '<ul class="itin-skip-cards">' + skipData.items.map((item) => {
        if (!isPlainObject(item)) {
          const p = findPlaceLoose(item);
          const ph = getItinStopPhoto(item, p);
          return '<li class="itin-skip-card itin-skip-card--visual">' +
            (ph ? '<img class="itin-skip-thumb" src="' + escapeHtml(ph) + '" alt="" loading="eager">' : "") +
            '<div class="itin-skip-body"><strong>' + escapeHtml(stopLabel(item, p)) + "</strong></div>" +
          "</li>";
        }
        const p = findPlaceLoose(item.placeId || item.id || item.name);
        const name = item.name || (p ? p.name : item.placeId || item.id) || "Experience";
        const reason = textOf(item.reason || item.why);
        const ph = getItinStopPhoto(item.placeId || item.id, p);
        const pid = p ? ' data-place-id="' + escapeHtml(p.id) + '"' : "";
        return '<li class="itin-skip-card itin-skip-card--visual">' +
          (ph ? '<img class="itin-skip-thumb" src="' + escapeHtml(ph) + '" alt="' + escapeHtml(textOf(name)) + '" loading="eager">' : "") +
          '<div class="itin-skip-body">' +
            "<strong" + (p ? ' class="itin-skip-link"' + pid + ' role="button" tabindex="0"' : "") + ">" + escapeHtml(textOf(name)) + "</strong>" +
            (reason ? '<p class="itin-skip-reason">' + escapeHtml(reason) + "</p>" : "") +
          "</div>" +
        "</li>";
      }).join("") + "</ul>";
    }
    sec.innerHTML = html;
    sec.querySelectorAll(".itin-skip-link").forEach((n) => {
      const open = () => openPlaceDetail(n.dataset.placeId, false);
      n.addEventListener("click", open);
      n.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    return sec;
  }

  // ==================== BOOT ====================
  syncMapSearch();
  initSharedSync();
  updateAll();
  applyLayout();
  fitMapToPlaces(PLACES);
  readHash();
  initNavHistory();
})();
