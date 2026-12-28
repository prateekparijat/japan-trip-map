#!/usr/bin/env python3
"""Write places.js for the trip map. Run from this directory."""
import json
import re
from pathlib import Path

from place_tags import KINDS, TAGS

# pin: exact = the place itself. example = one representative spot for a category.
P = []

def add(id, zone, name, lat, lng, pin, brief, time, cost, tips, reels):
    P.append({
        "id": id, "zone": zone, "name": name, "lat": lat, "lng": lng, "pin": pin,
        "brief": brief, "time": time, "cost": cost, "tips": tips, "reels": reels,
    })

add("sumo-asageiko","Tokyo","Sumo morning practice",35.6968,139.7933,"example",
"Early training at a sumo stable. Drills, shiko stomps, and sparring, quiet and physical rather than a staged show.",
"Usually 6:00–10:00. Allow 1–1.5 hours. Most visits need a booking.","Free at some stable windows. Guided visits about ¥3,000–8,000.",
"Arrive early, stay quiet, and do not photograph without permission. Confirm the current visitor rule. The pin is Ryogoku, where many stables sit.",
["https://www.instagram.com/reel/DYJyoP6sp3r/","https://www.instagram.com/reel/DOnXI-lgego/","https://www.instagram.com/reel/DTQg8iQE8w_/"])
add("tokyo-sento","Tokyo","Neighbourhood sento",35.7265,139.8235,"example",
"Ordinary public baths in residential Tokyo. Wash at the stations first, then soak. Routine and local, not a performance.",
"45–90 minutes.","Usually ¥500–800.",
"Quieter outside the evening peak. Cash is still common. Tattoo rules differ by bath. The pin is Denkiyu in Kyojima, one real example.",
["https://www.instagram.com/reel/DdG1u1hSR_l/","https://www.instagram.com/reel/DXT7shbEmpT/","https://www.instagram.com/reel/DSdsuFMksSb/"])
add("teamlab-planets","Tokyo","teamLab Planets",35.6493,139.7896,"exact",
"Barefoot digital-art space in Toyosu. Water, mirrors, and rooms you walk through. Sensory, not only visual.",
"1.5–2.5 hours. Timed entry.","About ¥3,800–4,800.",
"Book weeks ahead. Feet get wet. Lockers are on site. The water rooms are the difference from Borderless.",
["https://www.instagram.com/reel/DYwGWMLKhk7/","https://www.instagram.com/reel/DJlpzq_Kgis/","https://www.instagram.com/reel/DFHEd0QKSgI/"])
add("teamlab-borderless","Tokyo","teamLab Borderless",35.6604,139.7402,"exact",
"A large digital-art museum in Azabudai Hills with no fixed route. Rooms connect and the works move.",
"2–3 hours. Timed entry.","About ¥3,800–4,800.",
"Book ahead. Shoes stay on. It feels larger and more maze-like than Planets.",
["https://www.instagram.com/reel/C4ik0LXr7Sb/","https://www.instagram.com/reel/DVuYJiZCeol/","https://www.instagram.com/reel/DFBUX40I6pr/"])
add("edo-tokyo-museum","Tokyo","Edo-Tokyo Open-Air Architectural Museum",35.7158,139.5136,"exact",
"Historic buildings moved into Koganei Park, from Edo houses to early Showa shops and a public bath. Some rooms informed Ghibli drawings.",
"Half a day with travel. 1.5–2.5 hours on site. About 40–60 minutes from central Tokyo plus a short bus.","About ¥400.",
"Closed Mondays. Pair it with a walk in the park.",
[
"https://www.instagram.com/reel/DWfUhtKCvry/",
"https://www.instagram.com/reel/DK6Pgb-MvjF/",
"https://www.instagram.com/reel/DX6p1tKTGxP/"])
add("hands-on","Tokyo","Hands-on workshops",35.6442,139.6988,"example",
"Small kintsugi or sushi sessions. A short class in a real shop is closer to a living practice than a large tourist show.",
"Usually 1.5–3 hours.","About ¥5,000–15,000.",
"Book a small group. Check English support and the cancellation rule. The pin is a Nakameguro sushi classroom used as the example.",
["https://www.instagram.com/reel/DT2jXTxEmEg/","https://www.instagram.com/reel/DMXYtG5PP9v/","https://www.instagram.com/reel/DT7GpcdkWjt/"])
add("meiji-jingu","Tokyo","Meiji Jingu",35.6764,139.6993,"exact",
"A Shinto shrine inside a forest of trees planted in the 1920s. The gravel path from Harajuku drops the city noise quickly.",
"40–70 minutes for the approach and shrine. The inner garden adds 30–45 minutes.","Grounds free. Inner garden about ¥500.",
"Enter from Harajuku. Weekday mornings are quieter.",
["https://www.instagram.com/reel/DL7maOxRblZ/","https://www.instagram.com/reel/DKCK_W2zvDF/","https://www.instagram.com/reel/DMDJFFHyAJe/"])
add("shinjuku-gyoen","Tokyo","Shinjuku Gyoen",35.6852,139.7100,"exact",
"A large park with lawns, a Japanese garden, and formal plantings. Strong for a slow walk, and for cherry blossom in spring.",
"1–2 hours. A few minutes from Shinjuku-Gyoenmae.","¥500.",
"Weekday mornings are quieter. Peak sakura weekends may use timed entry.",
["https://www.instagram.com/reel/DWdkFKzD24F/","https://www.instagram.com/reel/DWTG239ksVN/","https://www.instagram.com/reel/DWKta82kUF8/"])
add("mount-takao","Tokyo","Mount Takao",35.6252,139.2436,"exact",
"The closest real mountain to central Tokyo, with marked trails, Yakuoin near the summit, and Fuji views on a clear day.",
"50–60 minutes from Shinjuku. The hike is 2–4 hours, shorter with the cable car or lift.","Train about ¥500–800 one way. Lift about ¥500–900. Trail free.",
"Go early on a weekday. Clear-day Fuji views are the reward.",
["https://www.instagram.com/reel/DTNP9sAEoOf/","https://www.instagram.com/reel/DWDHW8clast/","https://www.instagram.com/reel/DKRueXHpUBV/"])
add("mitake","Tokyo","Mitake gorge and Mount Mitake",35.8015,139.1848,"exact",
"Riverside paths along the Tama, or a cable car and trail up to Musashi Mitake Shrine and the mossy Rock Garden.",
"70–90 minutes from central Tokyo. Walks of 1–3 hours.","Train fare. Cable car roughly ¥500–1,000 one way. Trail free.",
"The lower river path fits a shorter walk. The mountain adds more.",
["https://www.instagram.com/reel/DRS5WsqEwYh/","https://www.instagram.com/reel/DYjhXG4SBbi/","https://www.instagram.com/reel/DbxmVTfiH9D/"])
add("okutama","Tokyo","Okutama and Hatonosu Gorge",35.8078,139.1245,"exact",
"Further gorges, suspension bridges, and the Lake Okutama circuit, inside Chichibu-Tama-Kai National Park.",
"A full day from central Tokyo.","Train fare. Trails free.",
"Carry a bear bell on deeper trails and read the notices. The pin is Hatonosu Gorge.",
["https://www.instagram.com/reel/DY0_PnRmx5O/","https://www.instagram.com/reel/DZ9br-azbM5/","https://www.instagram.com/reel/DcLFFWGT002/"])
add("sayama","Tokyo","Sayama Hills and Totoro Forest",35.7894,139.4142,"exact",
"Protected woodland on the Tokyo–Saitama border, with short paths and the old farmhouse called Kurosuke House.",
"About an hour from central Tokyo. Walks of 1–2 hours.","Forest free. The house is ¥500 and needs a reservation.",
"The house opens only on some mornings. The walking is the main point. The pin is Kurosuke House.",
["https://www.instagram.com/reel/DVYHKqRAAou/","https://www.instagram.com/reel/DZtvPvsxvNA/","https://www.instagram.com/reel/DaCcz1nydBf/"])
add("niijima","Tokyo","Niijima",34.3772,139.2572,"exact",
"An Izu island with a long white beach, surf, and an open-air onsen that mixes with seawater.",
"Overnight. Jet from Takeshiba about 2 h 50 min; the morning jet does not run every day. The large ship leaves at night and arrives the next morning.","Dec 2026 adult one way: jet ¥13,560, large ship 2nd class ¥8,850. Chofu flight ¥16,600. Lodging extra. Yunohama open-air bath is free. It is swimsuit-only and closed for cleaning from 6:00 to 9:00.",
"Confirm that day's port before you leave. The bath is 24 hours and swimsuits are required; the hot shower is paid.",
["https://www.instagram.com/reel/DMhIaG2Tg2a/","https://www.instagram.com/reel/DNKJFIJvvV8/","https://www.instagram.com/reel/C8ZDxWTKkRJ/"])
add("shikinejima","Tokyo","Shikinejima",34.3205,139.2162,"exact",
"A smaller Izu island with coastal onsen, including Jinata, where hot spring water meets the sea.",
"Overnight. Jet from Takeshiba about 3 h 10 min on the days it stops here. The large ship is an overnight passage.","Dec 2026 adult one way: jet ¥13,560, large ship 2nd class ¥8,850. Lodging extra. The three outdoor baths, including Jinata, are free.",
"Bring a swimsuit. No hot shower and no eating in the bath. Tide changes Jinata. Cleaning can close a bath.",
["https://www.instagram.com/reel/DTg2JbyEoX0/","https://www.instagram.com/reel/DS6YdHSkrQS/","https://www.instagram.com/reel/Da4TrNaPTnS/"])
add("oshima","Tokyo","Izu Oshima",34.736,139.399,"exact",
"A volcanic Izu island with a coastal cycling loop and hiking on Mount Mihara.",
"Overnight, or a long day. Jets from Takeshiba take about 1 h 45 min, at 8:35 and 13:25 in the current timetable.","Dec 2026 adult one way: jet ¥10,650, large ship 2nd class ¥6,570. Lodging extra.",
"The day's island port can change with weather. Check volcanic notices before Mount Mihara. The pin is the mountain.",
[
"https://www.instagram.com/reel/DMWl_fPSoEO/",
"https://www.instagram.com/reel/DDba6kMydB-/",
"https://www.instagram.com/reel/DWlXOSPShnN/"])
add("enoshima","Tokyo","Enoshima and the Shonan coast",35.2998,139.4803,"exact",
"A small island linked by a bridge, with sea caves, a lighthouse, and the Shonan beach towns around it. Fuji is visible on a clear day.",
"Half a day to a full day by train.","Walking is free. Caves, the Sea Candle, and the escalator are ticketed.",
"Weekends are busy. The island has a lot of stairs.",
["https://www.instagram.com/reel/DfZSpAommez/","https://www.instagram.com/reel/DNpuOuuS3D8/","https://www.instagram.com/reel/DgpChYSMOAh/"])
add("hinohara","Tokyo","Hinohara and the Akigawa",35.727,139.149,"exact",
"A remote village and forest walks beyond the usual Okutama stations. The train ends, then a bus.",
"A full day. Shinjuku to Akigawa is about an hour on the Chuo and Itsukaichi lines, then a Nishi-Tokyo bus of about 20 minutes toward the village hall.","Example fares seen on planners: Shinjuku–Akigawa about ¥720–910, then the bus about ¥510. The valley itself has no entry fee on the pages checked.",
"Check the last bus back. The pin is the Kita-Akigawa valley.",
["https://www.instagram.com/reel/DXKrMn-k7ZG/","https://www.instagram.com/reel/DVYmDDAj0gk/","https://www.instagram.com/reel/DVIxxy6D_2c/"])
add("yanaka","Tokyo","Yanaka",35.7265,139.7665,"exact",
"Low wooden houses, small temples, the cemetery, and the short Yanaka Ginza shopping street. One of the older neighbourhoods still intact.",
"1.5–3 hours. Five minutes from Nippori.","Free to walk. Food often ¥200–1,500.",
"Pair it with Nezu Shrine. Many shops close by early evening. Yuyake Dandan is the sunset stair.",
["https://www.instagram.com/reel/DeCUUqyS9PC/","https://www.instagram.com/reel/DeecT9dASqd/","https://www.instagram.com/reel/DZzK-ABPT_Y/"])
add("monzen-nakacho","Tokyo","Monzen-Nakacho",35.6722,139.7958,"exact",
"Tomioka Hachimangu, a covered shopping street, family restaurants, a neighbourhood sento, and old tea rooms. Daily rhythm, low visitor density.",
"1–2 hours.","Free to walk.",
"Easy to combine with Fukagawa Fudo. Weekdays are quieter.",
["https://www.instagram.com/reel/DVhYJABEt_Y/","https://www.instagram.com/reel/DSEZLZ2ki_a/","https://www.instagram.com/reel/DNpVmq3p-Jy/"])
add("kuramae","Tokyo","Kuramae",35.7028,139.7915,"exact",
"Former warehouses a short walk from Asakusa, now used by stationery, leather, ceramics, and small coffee shops. Some workshops are still working.",
"1–2 hours.","Free to walk.",
"Slower than Asakusa’s main street. Good for browsing.",
["https://www.instagram.com/reel/DYRyo9ZvfJT/","https://www.instagram.com/reel/DVbMsAPk3VX/","https://www.instagram.com/reel/DU8Ol44kjm5/"])
add("shibamata","Tokyo","Shibamata",35.7582,139.8782,"exact",
"The Taishakuten approach in eastern Tokyo, still a local shopping street of grilled senbei and small shops.",
"Half a day including the train, about 50–60 minutes.","Free to walk.",
"Best as its own half day, not a quick add-on.",
["https://www.instagram.com/reel/DYLrpPQSBkP/","https://www.instagram.com/reel/DWU7KS8E4IH/","https://www.instagram.com/reel/DVlMoh9yps1/"])
add("kita-senju","Tokyo","Kita-Senju and Adachi Market",35.7495,139.8048,"exact",
"A working shotengai and the smaller Adachi seafood wholesale market that supplies neighbourhood restaurants.",
"1–2 hours.","Free to walk.",
"Go for ordinary commercial life. The market is utilitarian. The pin is Kita-Senju.",
["https://www.instagram.com/reel/DUZM5-kE881/","https://www.instagram.com/reel/DVADu9BEjFx/","https://www.instagram.com/reel/DLS2eCDzMra/"])
add("kagurazaka","Tokyo","Kagurazaka",35.7015,139.7402,"exact",
"Cobblestone side lanes with a remaining geisha-district character, ryotei, and French-leaning cafes.",
"1–2 hours.","Free to walk.",
"Evening feels different from daytime. Less crowded than Yanaka or Asakusa.",
["https://www.instagram.com/reel/DeLOnxTTlRw/","https://www.instagram.com/reel/DbDBY97SyCg/","https://www.instagram.com/reel/DMO1hQKq6yk/"])
add("sugamo","Tokyo","Sugamo",35.7334,139.7394,"exact",
"Jizo-dori, often called the older residents’ shopping street. Everyday goods, food, and a local pace.",
"45–90 minutes.","Free to walk.",
"A clear contrast with youth shopping districts.",
["https://www.instagram.com/reel/DXyroPFhBRT/","https://www.instagram.com/reel/DYVV1fHzyfU/","https://www.instagram.com/reel/DUhRObVgZ5a/"])
add("ningyocho","Tokyo","Ningyocho",35.6862,139.7822,"exact",
"An older neighbourhood with small shops and a quieter pace than the main tourist streets.",
"About an hour.","Free to walk.",
"Best combined with nearby Ningyocho lanes and Amazake Yokocho, not treated as a full-day destination.",
["https://www.instagram.com/reel/DRTXtpcFKsk/","https://www.instagram.com/reel/DQiR0oBEn75/","https://www.instagram.com/reel/DQ_cEDjCXUE/"])
add("fukagawa-fudo","Tokyo","Fukagawa Fudo",35.6734,139.7966,"exact",
"An active temple near Monzen-Nakacho with regular goma fire rituals.",
"30–60 minutes. Check the ritual times.","Free.",
"Watch quietly. Easy to pair with the Monzen-Nakacho walk.",
["https://www.instagram.com/reel/DZRhQWWTTja/","https://www.instagram.com/reel/DYMZkxxzkQL/","https://www.instagram.com/reel/DVVsowgkQvC/"])
add("toyosu","Tokyo","Toyosu Market",35.6454,139.7818,"exact",
"The wholesale fish market that moved from Tsukiji. Restaurants and public viewing are open in market hours. The auction floor is not a casual walk-in.",
"A morning visit.","Public areas free. Food extra.",
"Closed Sundays, most holidays, and some Wednesdays. Yurikamome to Shijo-mae.",
["https://www.instagram.com/reel/DWEcubBiSZ_/","https://www.instagram.com/reel/DU2XzIMieXy/","https://www.instagram.com/reel/DS00x1dEsA6/"])
add("tsukiji","Tokyo","Tsukiji Outer Market",35.6654,139.7707,"exact",
"The retail streets that stayed after the wholesale market moved. Seafood stalls, knives, and standing snacks.",
"1–2 hours.","Free to enter. Food often ¥500–2,000.",
"Go early. It is crowded by mid-morning and more visitor-oriented than Toyosu.",
["https://www.instagram.com/reel/DXgfQRSzxj-/","https://www.instagram.com/reel/DVZWd38jy-6/","https://www.instagram.com/reel/DWTUmoxEsxB/"])
add("kappabashi","Tokyo","Kappabashi",35.7126,139.7886,"exact",
"About 800 metres of kitchenware, knives, tableware, plastic food samples, and restaurant equipment between Asakusa and Ueno.",
"1–2 hours. Many shops close Sunday.","Free to browse.",
"Weekday mornings are best. Bring some cash. Knife shops may allow a test cut.",
["https://www.instagram.com/reel/DTAQmpqkQr-/","https://www.instagram.com/reel/DbV-UT2tnuM/","https://www.instagram.com/reel/DTKEPLGkWck/"])
add("nippori-fabric","Tokyo","Nippori Fabric Town",35.7278,139.7708,"exact",
"About a kilometre of fabric, trim, and sewing shops used by makers more than by general visitors.",
"1–2 hours.","Free to browse.",
"Shops are small and specialised.",
["https://www.instagram.com/reel/DVgSFv7kZpA/","https://www.instagram.com/reel/DSq90jYEksi/","https://www.instagram.com/reel/DONozbVj0ZH/"])
add("jimbocho","Tokyo","Jimbocho",35.6956,139.7575,"exact",
"A few streets of new, used, and specialist bookshops.",
"1–2 hours.","Free to browse.",
"Many shops close early. Better as a slow browse.",
["https://www.instagram.com/reel/DfA_f1fDztz/","https://www.instagram.com/reel/De1QULbzRdZ/","https://www.instagram.com/reel/DTJ3mWhkxe_/"])
add("nishi-ogi","Tokyo","Nishi-Ogikubo",35.7042,139.5997,"exact",
"Antique shops, odd lots, and independent cafes, with less visitor traffic than the central vintage streets.",
"1–2 hours.","Free to browse.",
"Shops are small. A quieter specialty stop.",
["https://www.instagram.com/reel/DWceN3wEwP8/","https://www.instagram.com/reel/DUDSy2GAUc9/","https://www.instagram.com/reel/DRUh3hsD1IU/"])
add("shimokitazawa","Tokyo","Shimokitazawa",35.6614,139.6682,"exact",
"Independent thrift and vintage clothing, small music rooms, and a counter-culture street.",
"1–3 hours.","Free to walk.",
"A local creative rhythm, less polished than the big shopping districts.",
["https://www.instagram.com/reel/DW54Z-EisG4/","https://www.instagram.com/reel/DUw5fM0AWxa/","https://www.instagram.com/reel/DWEacXLEgPe/"])
add("koenji","Tokyo","Koenji",35.7052,139.6496,"exact",
"A stronger underground music and punk history than Shimokitazawa, with independent shops and small venues.",
"1–2 hours.","Free to walk.",
"Distinct from the more fashion-led vintage areas.",
["https://www.instagram.com/reel/DdNnJc-TXQr/","https://www.instagram.com/reel/DXyf59oKlrh/","https://www.instagram.com/reel/DWV1T2fikBr/"])
add("nakano-broadway","Tokyo","Nakano Broadway",35.7092,139.6654,"exact",
"A 1960s complex of anime, manga, vintage toys, and Mandarake. Dense and maze-like.",
"1–2 hours.","Free to enter.",
"Better if you already collect something. It is easy to get lost.",
["https://www.instagram.com/reel/DfjwNL2jLnX/","https://www.instagram.com/reel/DQB-Eo-k8im/","https://www.instagram.com/reel/DN20eDz5h1J/"])
add("gotokuji","Tokyo","Gotokuji",35.6486,139.6474,"exact",
"A quieter temple in Setagaya, known as a home of the beckoning-cat figures.",
"30–60 minutes on site, plus the train.","Free.",
"Less crowded than central temples. The cats are the reason most people come.",
["https://www.instagram.com/reel/DZV30zRyneI/","https://www.instagram.com/reel/DSEMvGmEyui/","https://www.instagram.com/reel/DRVs2Jcj9b0/"])
add("shibuya-crossing","Tokyo","Shibuya Crossing and Hachiko",35.6595,139.7004,"exact",
"The scramble crossing and the Hachiko statue.",
"15–30 minutes.","Free.",
"Crowded at most hours. A short stop.",
["https://www.instagram.com/reel/DepCuKGTcvn/","https://www.instagram.com/reel/DS2MHIYksxR/","https://www.instagram.com/reel/DRmTSWYEVY8/"])
add("shibuya-sky","Tokyo","Shibuya Sky",35.6584,139.7022,"exact",
"An open-air deck at about 229 metres on Shibuya Scramble Square.",
"45–90 minutes. Timed entry.","About ¥2,000–3,000.",
"Sunset slots sell out. Book ahead.",
["https://www.instagram.com/reel/DVS7pCcE2DK/","https://www.instagram.com/reel/DSJcSW_E1ka/","https://www.instagram.com/reel/DL0uXWhzi6i/"])
add("skytree","Tokyo","Tokyo Skytree",35.7101,139.8107,"exact",
"Japan’s tallest structure, with decks at 350 m and 450 m. Fuji is possible on a clear day.",
"1–2 hours. The current ticket page does not state the walk from Oshiage.","Tembo Deck from ¥1,800. Galleria ¥1,400, and only with a deck ticket. Combo from ¥3,000. An older same-day table still lists the deck at ¥2,400 weekday / ¥2,600 holiday. Check the date.",
"A ¥500 fee is added at the 4th-floor counter for deck and combo tickets. Galleria sales can stop when it is full.",
["https://www.instagram.com/reel/DbR2A11FJmq/","https://www.instagram.com/reel/DXx05h1git6/","https://www.instagram.com/reel/DR3UB0JFO5H/"])
add("tokyo-tower","Tokyo","Tokyo Tower",35.6586,139.7454,"exact",
"The red lattice tower and its observation decks.",
"About an hour on the deck. Main Deck is open 9:00–23:00.","Adult Main Deck ¥1,500. Top Deck Tour ¥3,300 online or ¥3,500 at the counter, and it includes 150 m and 250 m.",
"The top is a timed tour every 15 minutes, not a walk-up ticket. Night lighting is the usual reason to go.",
["https://www.instagram.com/reel/De1zIWKPlDB/","https://www.instagram.com/reel/DWFxpJFgXoS/","https://www.instagram.com/reel/DSGUKL6j1mf/"])
add("tmg","Tokyo","Tokyo Metropolitan Government observatory",35.6896,139.6917,"exact",
"Free observation decks in the Shinjuku government building.",
"30–60 minutes.","Free.",
"A practical alternative to a paid deck. Check for a temporary closure.",
["https://www.instagram.com/reel/DdFsSEfRuHc/","https://www.instagram.com/reel/DZW8t0ETBSf/","https://www.instagram.com/reel/DOcxE6VgT42/"])
add("sensoji","Tokyo","Senso-ji and Nakamise",35.7148,139.7967,"exact",
"The main Asakusa temple and the shop-lined approach. High visitor density. Side streets are a bit quieter.",
"45–90 minutes.","Free.",
"The approach is heavily commercial. Step off it for a calmer sense of the blocks.",
["https://www.instagram.com/reel/DeeX6DvzYZv/","https://www.instagram.com/reel/DfIE4GORrEP/","https://www.instagram.com/reel/DSW88g6iaJs/"])
add("east-gardens","Tokyo","Imperial Palace East Gardens",35.6852,139.7570,"exact",
"Public gardens on the old Edo Castle site, with remaining earthworks.",
"45–90 minutes.","Free.",
"Closed some Mondays and holidays. Quieter than most central parks on a weekday.",
["https://www.instagram.com/reel/DVXXBSBErSt/","https://www.instagram.com/reel/DVAPVQMknj3/","https://www.instagram.com/reel/DPk-A4Uklmt/"])
add("hamarikyu","Tokyo","Hamarikyu Gardens",35.6597,139.7634,"exact",
"A waterfront garden with a teahouse and a tidal pond.",
"45–90 minutes. About 7 minutes on foot from Tsukiji-shijo or Shiodome. Open 9:00–17:00, last entry 16:30.","Adult ¥300.",
"Closed 29 Dec–1 Jan. The seawater pond is the point. Pets are not allowed.",
["https://www.instagram.com/reel/DfEMfChIshB/","https://www.instagram.com/reel/De08OvZETK_/","https://www.instagram.com/reel/DOfIF6Xjd-C/"])
add("akihabara","Tokyo","Akihabara",35.6984,139.7731,"exact",
"Anime, manga, electronics, arcades, and figure shops packed into a few blocks.",
"1–3 hours.","Free to walk.",
"It works better with a specific interest.",
["https://www.instagram.com/reel/DgkVRmbNLyM/","https://www.instagram.com/reel/Dgm42AjN6c7/","https://www.instagram.com/reel/DSl0BO1k0WU/"])
add("takeshita","Tokyo","Harajuku and Takeshita Street",35.6715,139.7030,"exact",
"Youth fashion and a dense commercial strip in front of Harajuku Station.",
"45–90 minutes.","Free to walk.",
"Weekends are extremely crowded. Side streets are slightly calmer. Only one recent Reel clearly showed the street.",
[
"https://www.instagram.com/reel/DUnbJnKEmNo/",
"https://www.instagram.com/reel/DZpK_3uNqgO/",
"https://www.instagram.com/reel/DUThdspFIHy/"])
add("ginza","Tokyo","Ginza",35.6717,139.7649,"exact",
"Department stores, luxury shopping, and the Kabukiza area.",
"1–3 hours.","Free to walk.",
"More polished than a neighbourhood shopping street. Weekend afternoons close the main avenue to cars.",
["https://www.instagram.com/reel/DYRfc3MSeZM/","https://www.instagram.com/reel/DT9T45QAYmK/","https://www.instagram.com/reel/DSNJwECCWwb/"])
add("ghibli","Tokyo","Studio Ghibli Museum",35.6962,139.5704,"exact",
"The Mitaka museum of the studio’s work. Tickets are timed and sell out.",
"Half a day with travel.","Set by the official sale, often about ¥1,000.",
"There are no same-day tickets. Book when the system opens. Indoor photography is restricted.",
["https://www.instagram.com/reel/Dg8BBpftjDv/","https://www.instagram.com/reel/DV-T1dcAe51/","https://www.instagram.com/reel/DQrO8WYD1FI/"])
add("tnm","Tokyo","Tokyo National Museum",35.7188,139.7765,"exact",
"The major museum in Ueno for Japanese art, archaeology, and historical objects.",
"1.5–3 hours. Open 9:30–17:00, later on Friday and Saturday.","General exhibition adult ¥1,000. The garden fee was not stated on the ticket page.",
"From August 2026, suitcases are not allowed in. Buy online; the counter can take more than 30 minutes.",
["https://www.instagram.com/reel/DeboxyNsmY9/","https://www.instagram.com/reel/DazJgpkvXq3/","https://www.instagram.com/reel/DPLn8AbDJhn/"])
add("warner","Tokyo","Warner Bros. Studio Tour Tokyo",35.7424,139.6472,"exact",
"A studio tour of the Harry Potter films, in Nerima.",
"Half a day to a full day. Hours change by date.","From July 2026, an adult standard ticket is ¥6,600–¥7,300 depending on the day.",
"Buy the date you will go. There is no single flat price.",
["https://www.instagram.com/reel/DfwptvXSLtm/","https://www.instagram.com/reel/DWTUbxzE8BH/","https://www.instagram.com/reel/DVihqVwj2LU/"])
add("ueno-zoo","Tokyo","Ueno Zoo",35.7163,139.7713,"exact",
"The city zoo inside Ueno Park.",
"2–3 hours. Open 9:30–17:00, last entry 16:00.","Adult ¥600. 65 and over ¥300.",
"Closed Mondays, and also 28 Dec 2026 through 1 Jan 2027. It is a city zoo, not a wild enclosure.",
["https://www.instagram.com/reel/Dey-gQCPP_o/","https://www.instagram.com/reel/DbD3V9LNOV2/","https://www.instagram.com/reel/DT-rSuACCTr/"])
add("disney","Tokyo","Tokyo Disneyland and DisneySea",35.6329,139.8804,"exact",
"Two large theme parks in Urayasu. Each is its own day.",
"A full day per park.","Adult 1-Day Passport ¥7,900–¥10,900. One park, one date. The calendar shows that day's price.",
"Tickets for the date two months ahead go on sale at 14:00. The pin sits between the two gates.",
["https://www.instagram.com/reel/DggUsyETj5-/","https://www.instagram.com/reel/DftUIF5p_3N/","https://www.instagram.com/reel/DeeOmQyjV3r/"])
add("sumo-basho","Tokyo","Sumo tournament at Ryogoku",35.6969,139.7935,"exact",
"The official tournaments at Ryogoku Kokugikan in January, May, and September.",
"Half a day or more. JR Ryogoku west exit is a 2-minute walk.","January 2027 list: cheapest reserved chair D ¥3,000. A box seat (masu B) is ¥11,000 on a weekday. Ringside is ¥25,000 on a weekday.",
"The January 2027 page said tickets were sold out, with face-value resale only. This is the tournament, not morning practice.",
["https://www.instagram.com/reel/Ddyu6G1JH2D/","https://www.instagram.com/reel/DYO5iyjyv-1/","https://www.instagram.com/reel/DUSWVCjEYQm/"])
add("kabuki","Tokyo","Kabuki at the Kabukiza",35.6694,139.7678,"exact",
"Kabuki in Ginza. Single-act tickets exist for a shorter visit.",
"The January 2027 day programme runs about 11:00–15:35, and the evening about 16:30–21:05. One act is much shorter.","That programme: a full seat is ¥5,000–¥20,000. A single act on the 4th floor is ¥1,800 or ¥2,100, plus a ¥110 fee.",
"Single-act tickets go on sale at noon the day before, at the left-hand door. You stay on the 4th floor.",
["https://www.instagram.com/reel/DZjCaH4th_E/","https://www.instagram.com/reel/DYJ28tOgfRk/","https://www.instagram.com/reel/DTz33W3j6J2/"])
add("odaiba","Tokyo","Odaiba",35.629,139.776,"exact",
"Reclaimed waterfront with Rainbow Bridge views and a mix of leisure buildings.",
"Half a day.","Free to walk. Attractions extra.",
"Easy to combine with teamLab Planets. More developed than an old neighbourhood.",
["https://www.instagram.com/reel/De0U9l1lVEB/","https://www.instagram.com/reel/DdVYM5Ik107/","https://www.instagram.com/reel/DWTn5yTE-WT/"])
add("golden-gai","Tokyo","Golden Gai and Omoide Yokocho",35.6939,139.7046,"exact",
"Tiny bars in Shinjuku. Golden Gai is the late-night alley. Omoide Yokocho is more about grilled food.",
"An evening.","No single tariff. A visitor guide puts the cover near ¥500–1,000. Read the door sign. Drink prices are per bar.",
"Some bars are members only, and many are cash only. Rooms are very small. The pin is Golden Gai. Omoide Yokocho is a few minutes west.",
["https://www.instagram.com/reel/DX6O8RlzThn/","https://www.instagram.com/reel/DTaBIEHiS5H/","https://www.instagram.com/reel/DO0Q_lYAH0m/"])
add("fuji-day","Tokyo","Mount Fuji day trips",35.517,138.755,"exact",
"A full day toward Fuji, usually Kawaguchiko or Hakone. Views depend on the weather.",
"A full day. The highway bus from Shinjuku to Kawaguchiko Station is about 1 h 45 min, with many departures.","Adult bus one way ¥2,000 online, ¥2,200 at the counter. A cruise or ropeway is extra and was not priced here.",
"Book on Fujiyama Connect. The bus stops in front of Kawaguchiko Station. The pin is the north shore. Hakone is a different route.",
["https://www.instagram.com/reel/Df9muUJuZ0r/","https://www.instagram.com/reel/Df_HhZWRj6o/","https://www.instagram.com/reel/DP55Cstk-te/"])

# Osaka
add("osaka-sento","Osaka","Neighbourhood sento",34.662,135.497,"example",
"Ordinary public baths still used as neighbourhood facilities.",
"45–90 minutes.","Often about ¥600.",
"Rules differ by bath. The pin is a sento in the Namba wholesale-market area, one example.",
["https://www.instagram.com/reel/DcvZb9lERQp/","https://www.instagram.com/reel/DYrcBUmlZ-Y/","https://www.instagram.com/reel/DTrp-DJkluR/"])
add("sumo-studio","Osaka","Sumo Studio Osaka",34.6524,135.5062,"exact",
"A small session near Shinsekai with former professionals or strong amateurs. Short demonstration and limited participation.",
"1–1.5 hours.","About ¥3,000–6,000.",
"Book ahead. This is not morning stable practice and not an official tournament.",
["https://www.instagram.com/reel/Da24oc9TpqC/","https://www.instagram.com/reel/DT36Z4sgsgP/","https://www.instagram.com/reel/DVlK4Dkki8X/"])
add("hankai","Osaka","Hankai tram",34.612,135.493,"exact",
"A slow tram through southern neighbourhoods toward Sumiyoshi. Ordinary streets and shopping arcades, not a tourist loop.",
"About 16 minutes from Ebisucho to Sumiyoshi-torii-mae, and about 20 minutes to Abikomichi.","Adult flat fare ¥240 anywhere on the system. Cash or transit IC. Cards and QR are not accepted.",
"Board at the rear and pay at the front. One transfer is allowed at Sumiyoshi or Abikomichi. The pin is the Sumiyoshi end.",
["https://www.instagram.com/reel/DX-jdklhjkl/","https://www.instagram.com/reel/DV5m13ME0nS/","https://www.instagram.com/reel/DPNXonrkrNM/"])
add("kissaten","Osaka","Kissaten",34.669,135.501,"example",
"Showa-era coffee shops that still operate as ordinary local rooms, not as attractions.",
"30–60 minutes.","Coffee often ¥500–1,500.",
"Many are cash only. The pin is a Dotonbori kissaten used as one example.",
["https://www.instagram.com/reel/DToRptok9ee/","https://www.instagram.com/reel/DULAQI6kfKy/","https://www.instagram.com/reel/DN6ihzDk4Df/"])
add("osaka-castle-park","Osaka","Osaka Castle Park",34.6873,135.5262,"exact",
"Lawns and paths around the castle. The park and the keep are separate visits.",
"1–2 hours in the park. The keep is about 18 minutes on foot from JR Osaka-jo-koen or Morinomiya, and adds more time.","The city park page does not print a park fee. Keep admission is adult ¥1,200. Under junior high is free with proof.",
"The keep is closed 28 Dec–1 Jan, then 9:00–18:00. Bags are held for ¥100. Busy in cherry-blossom season.",
["https://www.instagram.com/reel/DgTf-FABpom/","https://www.instagram.com/reel/DVJYfAxjbJi/","https://www.instagram.com/reel/DWpzgJEESLG/"])
add("nakanoshima","Osaka","Nakanoshima Park",34.6932,135.5085,"exact",
"A narrow park on the river island between the Dojima and Tosabori rivers.",
"30–60 minutes.","Free.",
"A short break between central stops.",
[
"https://www.instagram.com/reel/Dg0C60xziUm/",
"https://www.instagram.com/reel/DYi5q8TBb3-/",
"https://www.instagram.com/reel/DYRcMRgRw3D/"])
add("keitakuen","Osaka","Tennoji Park and Keitakuen",34.6512,135.5118,"exact",
"Park space near Tennoji with a traditional garden, Keitakuen, around a pond.",
"45–90 minutes. About 5 minutes from Dobutsuen-mae exit 1. Open 9:30–17:00.","Keitakuen adult ¥300, cash only. The surrounding park is not on that ticket.",
"Closed Mondays and 29 Dec–1 Jan. Quieter than the main tourist zones.",
["https://www.instagram.com/reel/DWYvb7QjRMN/","https://www.instagram.com/reel/DVUboc7kflV/","https://www.instagram.com/reel/DP47QfzkvTC/"])
add("tsurumi","Osaka","Tsurumi Ryokuchi",34.711,135.580,"exact",
"A large outer park with open lawns and seasonal flowers.",
"1–2 hours.","Free.",
"Worth it when you want space rather than a historic garden.",
["https://www.instagram.com/reel/DUpu0ZdE8Ym/","https://www.instagram.com/reel/DcvaKV8J85L/","https://www.instagram.com/reel/DL9sjPjzexW/"])
add("nanko-birds","Osaka","Osaka Nanko Bird Sanctuary",34.635,135.425,"exact",
"A wetland with observation decks and short trails, useful for migratory birds.",
"1–2 hours. About 13 minutes on foot from Trade Center-mae.","The observation tower, the grounds, and the car park are free.",
"The tower is open 9:00–17:00 and closed Wednesdays. The grounds outside it stay open. Best in migration seasons. Only one Reel passed the check.",
["https://www.instagram.com/reel/DeIef96Srm0/"])
add("minoo","Osaka","Minoo Park and the falls",34.853,135.472,"exact",
"A mostly paved riverside path of about 3 km to a 33 m waterfall, with temples along the way and occasional wild macaques.",
"3–4 hours round trip, about 30 minutes north on the Hankyu line.","Trail free. The insect museum is extra.",
"Do not feed the macaques. The path fits a comfortable walk. Katsuo-ji or Minoh Onsen can share the day.",
["https://www.instagram.com/reel/Dbwa3BWTFZ5/","https://www.instagram.com/reel/DRPFTtMkhGM/","https://www.instagram.com/reel/DNRVallzk6P/"])
add("takedao","Osaka","Takedao abandoned railway",34.858,135.307,"exact",
"A gentle walk on a closed rail line, through tunnels and over bridges, on the border toward Hyogo.",
"Half a day including access.","Free.",
"Check seasonal closures. The pin is the Takedao end.",
["https://www.instagram.com/reel/DT2nPrOk5oG/","https://www.instagram.com/reel/DRMJsZZE5kn/","https://www.instagram.com/reel/DNsiH6lQta8/"])
add("ikoma","Osaka","Mount Hiraoka and Ikoma",34.679,135.650,"exact",
"Short hills east of the city, with views, as a lighter day than Mount Rokko.",
"Half a day. Hiraoka Park is about 6 minutes from Kintetsu Hiraoka. The Ikoma cable starts outside Kintetsu Ikoma Station and was not given an adult fare on its page.","No admission figure was published for the park. The cable says a child pays half the adult fare, without printing the adult fare.",
"The pin is the Ikoma ridge above Hiraoka. Treat the cable price as something to check at the station.",
["https://www.instagram.com/reel/DapwMs8PLpn/","https://www.instagram.com/reel/DXl4kECEYyU/","https://www.instagram.com/reel/DO0Tkb6k3PP/"])
add("rokko","Osaka","Mount Rokko",34.778,135.263,"exact",
"A longer day on the Hyogo side, with trails, views, and an onsen option at the end.",
"A full day. City bus to the cable is about 20–30 minutes from the Rokko rail stations, then the cable is about 10 minutes.","Cable adult one way ¥800, round trip ¥1,550. Transit IC is not accepted. Hotel Kobe Rokko Geihinkan’s day bath is ¥1,500 for an adult, plus a ¥75 bathing tax, from 11:00 to 14:00.",
"Treat it as its own day. Weekday midday cable cars are every 30 minutes. Recent Reels mostly show the Garden Terrace rather than a trail.",
["https://www.instagram.com/reel/DXq9ao-DiQ7/","https://www.instagram.com/reel/DS8gQwhEyeL/","https://www.instagram.com/reel/DSv43S6Eu9O/"])
add("nakazaki","Osaka","Nakazakicho",34.7082,135.5052,"exact",
"Pre-war wooden houses near Umeda. Narrow lanes with cafes, galleries, vintage shops, and small studios.",
"1–2 hours.","Free to walk. Coffee often ¥500–2,000.",
"Weekdays are quieter. The houses are still lived in.",
["https://www.instagram.com/reel/DeIjgk4hIAt/","https://www.instagram.com/reel/DWLe7YCk67X/","https://www.instagram.com/reel/DSAU_f9Exy4/"])
add("shinsekai","Osaka","Shinsekai",34.6522,135.5064,"exact",
"The retro entertainment district under Tsutenkaku. Kushikatsu streets and older shopfronts, less polished than Dotonbori.",
"1–2 hours.","Free to walk. A kushikatsu set often ¥1,000–2,500.",
"Grittier than the central tourist zone. Easy to combine with the tower.",
["https://www.instagram.com/reel/Db-onUTBdmE/","https://www.instagram.com/reel/DW8XjCjiU6a/","https://www.instagram.com/reel/DKi_yLozaIb/"])
add("semba","Osaka","Senba and Kitahama",34.691,135.507,"exact",
"The old merchant quarter, with early 20th-century commercial buildings, Tekijuku, and quiet back streets.",
"1–2 hours.","Free to walk.",
"Lower visitor density. The pin is Kitahama.",
["https://www.instagram.com/reel/DYmHy2TRFXp/","https://www.instagram.com/reel/DK7Pu_dvFX_/","https://www.instagram.com/reel/DQNu5f4kuNR/"])
add("horie","Osaka","Horie",34.6725,135.4912,"exact",
"A creative residential district west of Shinsaibashi, with independent cafes and design shops.",
"1–2 hours.","Free to walk.",
"Quieter than Dotonbori. The pin is Kita-Horie.",
["https://www.instagram.com/reel/Dddy57mzKya/","https://www.instagram.com/reel/DWkrjffErWe/","https://www.instagram.com/reel/DMwaZfCz-iU/"])
add("karahori","Osaka","Karahori Shotengai",34.676,135.515,"exact",
"A covered arcade of antiques, second-hand goods, and independent shops.",
"45–90 minutes.","Free to walk.",
"Specialty shopping rather than everyday groceries.",
[
"https://www.instagram.com/reel/DSHhDdvExfT/",
"https://www.instagram.com/reel/DOhis3bjzvF/",
"https://www.instagram.com/reel/DMorDyWvy25/"])
add("tanimachi","Osaka","Tanimachi 6-chome lanes",34.6755,135.5165,"exact",
"Older machiya and small workshops just off the Karahori arcade.",
"About an hour.","Free to walk.",
"Low visitor presence. Only one recent Reel showed the lane itself.",
[
"https://www.instagram.com/reel/DV5P41aOxrm/",
"https://www.instagram.com/reel/DWDNYBWvMVq/",
"https://www.instagram.com/reel/DP57xStEbCb/"])
add("nishinari","Osaka","Nishinari",34.650,135.498,"exact",
"Residential and shopping-street fabric south of Shinsekai, with a higher local-life density.",
"Flexible.","Free to walk.",
"Walk the streets rather than hunting a single sight. The pin is Haginochaya.",
["https://www.instagram.com/reel/DXlw4EmCUZJ/","https://www.instagram.com/reel/DTIE2PeEitw/","https://www.instagram.com/reel/DQnEBPCk8Bf/"])
add("kuromon","Osaka","Kuromon Ichiba",34.6654,135.5064,"exact",
"A covered market of about 580 metres near Namba. Seafood, produce, and cooked food, mixed local and visitor.",
"1–2 hours.","Free to enter.",
"It gets crowded. More visitor-oriented than Kizu.",
["https://www.instagram.com/reel/DcnE-TDRQNd/","https://www.instagram.com/reel/DZ01kFBThE1/","https://www.instagram.com/reel/DY4R_eUvU-2/"])
add("kizu","Osaka","Kizu Wholesale Market",34.6565,135.5015,"exact",
"A private wholesale market near Namba. Public access is mainly the morning market on the second and last Saturday.",
"A morning on a public day.","Free on those days. Purchases extra.",
"Check the Saturday schedule. This is wholesale rhythm, not a casual browse.",
["https://www.instagram.com/reel/DdDrDnJT7SO/","https://www.instagram.com/reel/DTrYRcHiWzB/","https://www.instagram.com/reel/DPDVlknjti_/"])
add("tenjinbashi","Osaka","Tenjinbashi-suji",34.710,135.511,"exact",
"The longest shopping street in Japan, about 2.6 km of everyday goods and food.",
"1–3 hours, usually in sections.","Free to walk.",
"Walk a section rather than forcing the full length. The pin is the Tenma end.",
["https://www.instagram.com/reel/DfB9AfEMYxV/","https://www.instagram.com/reel/DWyNEeJE4RF/","https://www.instagram.com/reel/DVM3nkkEvgC/"])
add("tsuruhashi","Osaka","Tsuruhashi",34.6652,135.5302,"exact",
"Korea Town market streets. Specialty ingredients, prepared food, and restaurants.",
"1–2 hours.","Free to walk.",
"A different food neighbourhood from Dotonbori or Kuromon.",
["https://www.instagram.com/reel/DVfcJ3OEmzn/","https://www.instagram.com/reel/DUAiLleEYhS/","https://www.instagram.com/reel/DL7LchcP-Ba/"])
add("katsuoji","Osaka","Katsuo-ji",34.865,135.448,"exact",
"A temple of many daruma, a short bus ride from the Minoo area.",
"An extra stop on a Minoo day. A taxi from Minoh-kayano is about 15 minutes. Open 8:00–17:00, later on Saturday.","Mountain-entry offering, adult ¥500.",
"Weekday buses from Minoh-kayano are listed from 9:00 to 15:00. Easy to combine with the falls and Minoh Onsen.",
["https://www.instagram.com/reel/DeqYMfsyPdx/","https://www.instagram.com/reel/DWQtsfVktmg/","https://www.instagram.com/reel/DOBDDnMAafW/"])
add("minoh-onsen","Osaka","Minoh Onsen",34.826,135.471,"exact",
"Day-use baths with city views, convenient after the forest walk.",
"1–2 hours. The free shuttle from Minoh-kayano takes about 20–25 minutes, or Hankyu Minoh Station is about 5 minutes on foot.","Spa Garden adult day entry until 17:00: ¥2,420 weekday, ¥2,860 weekend, ¥3,190 on busy days. From 17:00, ¥2,090. A bath tax is extra.",
"The shuttle does not take reservations and can turn people away when full. Only one Reel passed the check.",
["https://www.instagram.com/reel/Dd3ip9APXF0/"])
add("dotonbori","Osaka","Dotonbori and Shinsaibashi",34.6687,135.5013,"exact",
"The neon canal, street food, and the shopping streets beside it.",
"1–3 hours.","Free to walk. Food extra.",
"Extremely busy. Better as a short high-energy stop.",
["https://www.instagram.com/reel/DfBawYSAhfZ/","https://www.instagram.com/reel/Dacq-DUhv-H/","https://www.instagram.com/reel/DXfdbv3kxX6/"])
add("tsutenkaku","Osaka","Tsutenkaku",34.6525,135.5063,"exact",
"The tower in the middle of Shinsekai.",
"30–60 minutes. Ebisucho exit 3 is about 3 minutes on foot.","Adult deck ticket ¥1,500, for both the general deck and the outdoor deck. ¥1,800 from 30 Dec 2026 through 3 Jan 2027. ¥1,600 from April 2027.",
"You need a reserved entry time. Evening slots can sell out. Most useful with time in the streets below.",
["https://www.instagram.com/reel/DXd37THDtYj/","https://www.instagram.com/reel/DYrZOxThmdX/","https://www.instagram.com/reel/DMPkoObvZJe/"])
add("umeda-sky","Osaka","Umeda Sky Building",34.7054,135.4903,"exact",
"The floating-garden observatory in Umeda.",
"45–90 minutes. About 7–9 minutes on foot from JR Osaka or Umeda. Open 9:30–22:30.","Adult observatory ¥2,000. A web ticket bought by the day before is ¥1,800.",
"Sunset slots are popular.",
["https://www.instagram.com/reel/DfzNne5zVRe/","https://www.instagram.com/reel/Dab3KVeRO-2/","https://www.instagram.com/reel/DXLR_lXkS3q/"])
add("harukas","Osaka","Abeno Harukas",34.6458,135.5136,"exact",
"The Harukas 300 observatory, the highest public view in the city, above a large commercial complex.",
"45–90 minutes. The observatory is inside the Tennoji station complex. Take the shuttle elevator to the 16th-floor gate.","Adult ¥2,200 on the day, or ¥1,980 if bought online by the day before.",
"A clear day is the point. On the 15th, visitors 65 and older pay ¥1,000 at the counter.",
["https://www.instagram.com/reel/DfHg4TRxNcC/","https://www.instagram.com/reel/DS9uJu7kkAX/","https://www.instagram.com/reel/DSDHR1rkoOH/"])
add("usj","Osaka","Universal Studios Japan",34.6654,135.4323,"exact",
"A full-day theme park on the bay.",
"A full day. JR to Nishikujo, then the Yumesaki Line to Universal City.","Adult 1-day Studio Pass from ¥8,400. The price changes by date, and the lineup page does not print a top price.",
"There is no walk-up ticket window. Buy on the web, including on the day.",
["https://www.instagram.com/reel/DhZ36eptshS/","https://www.instagram.com/reel/Dfqx-VPRLZR/","https://www.instagram.com/reel/Dd2zH2qRpU4/"])
add("tennoji-zoo","Osaka","Tennoji Zoo",34.6524,135.5084,"exact",
"The city zoo inside Tennoji Park.",
"2–3 hours. Dobutsuen-mae is about 5 minutes on foot. Open 9:30–17:00, last entry 16:00.","Adult ¥800 since 1 July 2026. It was ¥500 before that. Children outside Osaka City ¥200. Preschool is free.",
"Closed Mondays, and 29 Dec–1 Jan. Osaka City elementary and junior high students, and city residents 65 and over, enter free with proof.",
["https://www.instagram.com/reel/DeJxhoOPk92/","https://www.instagram.com/reel/DWP838eAcgb/","https://www.instagram.com/reel/DOk7rgwEt_e/"])
add("kaiyukan","Osaka","Osaka Aquarium Kaiyukan",34.6545,135.4289,"exact",
"The large aquarium on Osaka Bay.",
"2–3 hours. Osakako Station exit 1 is about 5 minutes on foot.","Adult prices on the December 2026 calendar ran ¥2,700–¥3,500 by day. The day checked was ¥3,200.",
"A timed e-ticket is safer than the window. Last entry is one hour before closing. The central tank is the whale shark.",
[
"https://www.instagram.com/reel/DgorzvfJXmP/",
"https://www.instagram.com/reel/DTIQJkmEYKf/",
"https://www.instagram.com/reel/DXJzcmXk3VJ/"])
add("osaka-basho","Osaka","Sumo tournament in Osaka",34.666,135.501,"exact",
"The official Osaka basho when it is scheduled.",
"Half a day or more. The venue on the ticket page is Edion Arena Osaka.","The page still shows the March 2026 table, not a new list: tamari ¥20,000, chair D ¥3,500, chair A ¥6,500 on a weekday.",
"Do not treat that table as the next tournament until a new one is posted. Different from Sumo Studio. The pin is the arena.",
[
"https://www.instagram.com/reel/DVnNnOZE2s8/",
"https://www.instagram.com/reel/DUshS2zkpJp/"])
add("shitennoji-market","Osaka","Shitennoji flea market",34.6542,135.5163,"exact",
"A monthly antiques market at the temple, usually on the 21st and 22nd.",
"A morning on market days.","Free entry.",
"Check the dates. Good for second-hand finds.",
["https://www.instagram.com/reel/DTysAs3kshT/","https://www.instagram.com/reel/DSFqaDCEi-3/","https://www.instagram.com/reel/DQJPdAsE1MH/"])
add("spa-world","Osaka","Spa World",34.6494,135.5055,"exact",
"A large themed bath complex in Shinsekai.",
"2–4 hours. Dobutsuen-mae exit 5 is outside the door.","Onsen only, adult ¥1,500 every day. With the pool: ¥2,000 weekday, ¥2,700 on Saturday, Sunday, and holidays.",
"Tattoos are refused, including cover stickers. More commercial than a neighbourhood sento.",
["https://www.instagram.com/reel/DQ3ANL8Ejfv/","https://www.instagram.com/reel/DLzXfS8T88y/","https://www.instagram.com/reel/DLUWdG7t12z/"])
add("solaniwa","Osaka","Solaniwa Onsen",34.667,135.461,"exact",
"A deep-source spring complex in the Osaka Bay Tower.",
"2–3 hours. Connected to Bentencho Station, about 10 minutes by train from Umeda.","Adult day entry ¥2,310–¥3,630 by ticket type. From 17:00 some types drop to ¥1,980 or ¥2,420. A ¥150 bath tax is extra when the bath charge is over ¥1,500.",
"Closed on a listed Wednesday each month. Last entry 22:00. The main bath is on the 5th floor.",
[
"https://www.instagram.com/reel/DQrB5KVj737/",
"https://www.instagram.com/reel/DLIufSmxQI-/",
"https://www.instagram.com/reel/DhHzp7QRpU_/"])
add("osaka-ryokan","Osaka","Urban ryokan-style hotels",34.6665,135.5065,"example",
"City stays with tatami, yukata, and a large or natural bath. Onyado Nono is the one with a verified Reel.",
"Overnight. Osaka Metro from Namba to Nippombashi is about 2 minutes, then 1 minute from exit 6.","No room rate is printed on the hotel pages. The booking calendar is the price. Parking is ¥2,500 a stay, which is not the room.",
"The bath is Hanafū no Yu on the 2nd floor. Free night soba is 21:30–23:00. The pin is Onyado Nono Namba.",
[
"https://www.instagram.com/reel/DWD0z0zDiI8/",
"https://www.instagram.com/reel/DSUU4QQiTkU/",
"https://www.instagram.com/reel/DXgwP_3kosd/"])

# Hiroshima
add("miyajima","Hiroshima","Miyajima",34.2959,132.3198,"exact",
"Itsukushima Shrine and the floating torii, free-roaming deer, and Mount Misen by ropeway or on foot.",
"A full day. The ferry from Miyajimaguchi is about 10 minutes. The walk from Hiroshima Station to the pier was not timed on the pages checked.","JR ferry adult one way ¥180, or Matsudai ¥200. A ¥100 visitor tax is added on the way in. Itsukushima Shrine adult ¥300. Ropeway adult round trip ¥2,000.",
"Do not feed the deer. The ropeway shortens the climb. An overnight is quieter after day visitors leave.",
["https://www.instagram.com/reel/DgqxjT_hJUm/","https://www.instagram.com/reel/DfNp7s5xlbm/","https://www.instagram.com/reel/DS4ZD7Lj8fO/"])
add("mitaki","Hiroshima","Mitaki-dera",34.416,132.428,"exact",
"A temple with three waterfalls and a shorter walk, quieter than the main Miyajima sites.",
"1–2 hours on site, plus the trip from the city.","A ¥200 offering. About 15 minutes on foot from JR Mitaki. Open 8:00–17:30, until 17:00 in December and January.",
"A compact nature and temple combination.",
["https://www.instagram.com/reel/DYcBEHUvvZI/","https://www.instagram.com/reel/DXJrpKrgVXM/","https://www.instagram.com/reel/DSR1nekEu0_/"])
add("okunoshima","Hiroshima","Okunoshima",34.309,132.994,"exact",
"A small Inland Sea island with free-roaming rabbits, paths, and coastal views.",
"Half a day to a full day. The boat from Tadanoumi takes about 15 minutes.","Adult ferry one way ¥360, round trip ¥720.",
"Do not feed the rabbits human food. Weekends are busy.",
["https://www.instagram.com/reel/DZsAdRrJ_Mf/","https://www.instagram.com/reel/DUULOilEsIN/","https://www.instagram.com/reel/DSmhxKqErFA/"])
add("sandankyo","Hiroshima","Sandankyo Gorge",34.578,132.228,"exact",
"A gorge with walking trails, suspension bridges, and river scenery in Akiota.",
"Half a day to a full day.","The trail is free. The Kurobuchi boat is adult ¥500 round trip when it is running, usually late April to late November.",
"Fits a moderate walk. Check the season and the weather.",
["https://www.instagram.com/reel/Dd8YqdnBlDZ/","https://www.instagram.com/reel/DYD73NhJhhF/","https://www.instagram.com/reel/DQ6vRHsEW5q/"])
add("shimanami","Hiroshima","Shimanami Kaido",34.405,133.196,"exact",
"A cycling route across Seto Inland Sea islands, over long bridges.",
"A full day for a meaningful section. Several days for the whole route.","A cross bike or city cycle is ¥3,000 a day for an adult. The bicycle path toll is free through 31 March 2028.",
"Shorter segments are possible. Electric bikes are widely available. The pin is the Onomichi start.",
["https://www.instagram.com/reel/DXEpuzGjwK-/","https://www.instagram.com/reel/DXRi46VDwAv/","https://www.instagram.com/reel/DQ9VlReiZOF/"])
add("yokogawa","Hiroshima","Yokogawa",34.408,132.451,"exact",
"A local neighbourhood of ordinary shopping streets, away from the Peace Park and the main arcade.",
"1–2 hours.","Free to walk.",
"Higher local-life density than the memorial core.",
["https://www.instagram.com/reel/Dfybw4VypI4/","https://www.instagram.com/reel/DeojZg1oqrq/","https://www.instagram.com/reel/DVQWrDhE0WR/"])
add("hiroshima-okonomi","Hiroshima","Hiroshima-style okonomiyaki",34.393,132.459,"example",
"The local layered version, with cabbage, noodles, egg, and batter on a teppan.",
"45–90 minutes.","Usually ¥1,000–2,000.",
"Okonomimura concentrates many shops. A single neighbourhood counter is less of a visitor stop. The pin is a central counter area.",
[
"https://www.instagram.com/reel/DbssegjTnuU/",
"https://www.instagram.com/reel/DWIx6PSkuL7/",
"https://www.instagram.com/reel/DVmWXBpk45V/"])
add("hiroshima-oysters","Hiroshima","Hiroshima oysters",34.299,132.322,"exact",
"Seasonal oyster grills, especially around Miyajima and the bay.",
"Flexible around the meal.","On the Miyajima association list, one grilled oyster is ¥250 at Setouchi Grill Zipangu. An oyster okonomiyaki at Sakuramaru is ¥1,200. Other huts do not publish a price.",
"Strongest in the winter months. The pin is a grill on Miyajima.",
["https://www.instagram.com/reel/DXmEAB2E3ud/","https://www.instagram.com/reel/DV0gv6vAYeR/","https://www.instagram.com/reel/DSKM_7MERML/"])
add("miyajima-stay","Hiroshima","Miyajima ryokan and onsen stays",34.300,132.319,"example",
"Inns on Miyajima or the nearby coast, with tatami, kaiseki, and baths.",
"Overnight.","A published room rate was not on the pages checked. Budget it above a city business hotel and read the booking calendar.",
"Book early. Staying on the island is quieter after the day boats leave. The pin is the island shore.",
["https://www.instagram.com/reel/DbIS1UNzdGA/","https://www.instagram.com/reel/DZASOr8vEfF/","https://www.instagram.com/reel/DN9sLjrk36g/"])
add("peace-park","Hiroshima","Peace Memorial Park and the Atomic Bomb Dome",34.3955,132.4536,"exact",
"The memorial park and the preserved dome, the city’s central site of the 1945 bombing.",
"1–2 hours for the park and dome. The museum adds more.","The park is free and always open. The dome is viewed from outside the fence. The museum permanent exhibition is adult ¥200.",
"The tone is quiet. The museum is optional and takes longer.",
["https://www.instagram.com/reel/Dbc5MywhsZo/","https://www.instagram.com/reel/DbLVDQzgW-5/","https://www.instagram.com/reel/DVlb3hgkvkq/"])
add("hondori","Hiroshima","Hondori",34.394,132.458,"exact",
"The covered shopping arcade in the centre, with everyday shops and casual food.",
"45–90 minutes.","Free to walk.",
"A practical commercial street, about 577 metres from the park side toward Parco.",
["https://www.instagram.com/reel/DWm827zAV4n/","https://www.instagram.com/reel/DSZWp5xEl3w/","https://www.instagram.com/reel/DOfqeBdgRiK/"])
add("okonomimura","Hiroshima","Okonomimura",34.3925,132.462,"exact",
"A multi-storey building of Hiroshima-style okonomiyaki shops.",
"45–90 minutes.","Food usually ¥1,000–2,000.",
"Convenient, and more visitor-oriented than a single neighbourhood shop.",
[
"https://www.instagram.com/reel/DR4UOz8E8iE/",
"https://www.instagram.com/reel/DOi0-CcEwDn/",
"https://www.instagram.com/reel/C6yI11dPqBn/"])
add("onomichi","Hiroshima","Onomichi",34.409,133.205,"exact",
"A port town of hillside temples, cats, and coastal views, often used to start the Shimanami Kaido.",
"Half a day to a full day.","Free to walk.",
"The slopes and Cat Alley are the character of the town.",
["https://www.instagram.com/reel/DZj7Ty8JnGA/","https://www.instagram.com/reel/DVUae3LEmvF/","https://www.instagram.com/reel/DSCW6iKknof/"])
add("takehara","Hiroshima","Takehara",34.3415,132.907,"exact",
"A preserved merchant district with a quieter pace.",
"Half a day.","Free to walk.",
"Lower visitor density than Miyajima or central Hiroshima.",
["https://www.instagram.com/reel/DX6Vm-WhNBN/","https://www.instagram.com/reel/DSKOJbvE-pV/","https://www.instagram.com/reel/DQWOF_nEsJK/"])

# Nagano
add("jigokudani","Nagano","Jigokudani snow monkeys",36.733,138.462,"exact",
"Wild Japanese macaques in a hot-spring valley. The viewing area is managed. The animals are not captive.",
"Half a day from Yudanaka: bus about 15 minutes to the park entrance, then about 35 minutes on foot. From Nagano, add the train to Yudanaka.","From December 2026, adult ¥1,000 at the gate, or ¥880 online. This is not a bath.",
"Winter is the classic season. The path can be snowy. Do not feed or touch the monkeys.",
[
"https://www.instagram.com/reel/DVGhDpyk3mo/",
"https://www.instagram.com/reel/DT97zUpCW1n/",
"https://www.instagram.com/reel/DhMyHsOTL9s/"])
add("togakushi","Nagano","Togakushi and the cedar avenue",36.742,138.088,"exact",
"A shrine complex approached by a long avenue of old cedars.",
"Half a day from Nagano.","Walking the avenue is free.",
"The avenue is the visit. Local soba pairs naturally with it. The pin is Okusha.",
["https://www.instagram.com/reel/DgmWlLftFPf/","https://www.instagram.com/reel/DYUGny1zXEP/","https://www.instagram.com/reel/DTSJcnQCV66/"])
add("shibu","Nagano","Shibu Onsen",36.733,138.432,"exact",
"A historic onsen town with nine public baths that visitors hop between.",
"Half a day, or overnight.","Day visitors may use only bath 9, Shibu Oyu: adult ¥800, 10:00–17:00. The other eight outdoor baths are free for people staying in Shibu.",
"Buy a ticket at the tourist office, then a key-holder unlocks the bath. Book peak nights early.",
["https://www.instagram.com/reel/De9TNXXgnDJ/","https://www.instagram.com/reel/DSw5L3LD24c/","https://www.instagram.com/reel/DOlJwa1ge9O/"])
add("yudanaka","Nagano","Yudanaka Onsen",36.745,138.412,"exact",
"The onsen town next to the snow-monkey park, with inns and public baths.",
"Overnight if you are going to Jigokudani. Hotel Yudanaka is about 3 minutes from the station.","Yoshi-no-yu day bath, adult ¥700, 11:00–21:00. A room rate was not on the pages checked.",
"A practical base for the monkeys.",
["https://www.instagram.com/reel/DZACWIOTc18/","https://www.instagram.com/reel/DTNJD3OD6M8/","https://www.instagram.com/reel/DRg09yXD2Rz/"])
add("hakuba","Nagano","Hakuba Valley in the green season",36.698,137.861,"exact",
"Mountain hiking when the valley is green, rather than the ski season.",
"A full day or overnight.","At Iwatake, the 2026 green-season resort ticket is adult ¥2,900 and includes a gondola round trip. The 2026 season listed was 23 April–15 November.",
"The pin is Hakuba Goryu, where the recent hiking Reels were filmed. Lifts can stop for weather.",
[
"https://www.instagram.com/reel/DY4DGIwzfAX/",
"https://www.instagram.com/reel/DXl0jq9iaGA/",
"https://www.instagram.com/reel/DYdb212Tln5/"])
add("shiga","Nagano","Shiga Kogen",36.748,138.522,"exact",
"A high plateau of trails, ponds, and open mountain scenery.",
"A full day or overnight.","Transport, plus optional lifts.",
"Check seasonal road access.",
["https://www.instagram.com/reel/DYyzInlSH_p/","https://www.instagram.com/reel/DNZav41z9dd/","https://www.instagram.com/reel/DMXbdu1BnHF/"])
add("kamikochi","Nagano","Kamikochi",36.248,137.637,"exact",
"A high valley of river, forest, and trails. Private cars stop at the gate. You enter by bus or taxi.",
"A full day or overnight. Private cars stop at the gate.","Nohi Bus round trip Hirayu–Kamikochi is adult ¥2,800, valid 7 days. The 2026 buses run 17 April–15 November. The one-way fare was not on that page.",
"One of the strongest nature days in this zone. Book peak dates early. The pin is Kappa Bridge.",
["https://www.instagram.com/reel/DaPHFABJ3mB/","https://www.instagram.com/reel/DXi8Z3zE28J/","https://www.instagram.com/reel/DXoUGaMv_QN/"])
add("nakasendo","Nagano","Nakasendo (Magome–Tsumago hike)",35.5753,137.5951,"exact",
"Best-preserved section of the historic Nakasendo post road. The walk between Magome and Tsumago passes through forest and old post towns with wooden buildings and stone-paved sections of the original route.",
"2.5–4 hours on the trail (full day with access).","Free to walk. Optional luggage forwarding available.",
"Well marked and moderate. Luggage forwarding lets you walk with a daypack. Magome to Tsumago is slightly downhill overall. The pin is Tsumago, the Nagano end of the walk.",
["https://www.instagram.com/reel/DZOF4ojtnaW/","https://www.instagram.com/reel/DUnSUkkkmUG/","https://www.instagram.com/reel/DTdV2F4CAbX/"])
add("obuse","Nagano","Obuse",36.698,138.312,"exact",
"A small town of chestnut sweets and a Hokusai connection, at a slower pace.",
"Half a day from Nagano.","Free to walk. Food and small museums extra.",
"An easy add-on, mainly for the food and the museum.",
["https://www.instagram.com/reel/DbNSMNXTOQU/","https://www.instagram.com/reel/DXq_ckPkRaD/","https://www.instagram.com/reel/DTAFD_vE2rj/"])
add("zenkoji-approach","Nagano","Zenko-ji approach",36.6595,138.1875,"exact",
"The streets leading to the temple, with shops, restaurants, and older urban fabric.",
"1–2 hours.","Free to walk.",
"A stronger local rhythm than the halls alone.",
[
"https://www.instagram.com/reel/DR1bwb3D4b3/",
"https://www.instagram.com/reel/DSeCptpk7pW/",
"https://www.instagram.com/reel/DbA8xofTCIH/"])
add("zenkoji-hall","Nagano","Zenko-ji hall and the okaidan",36.6614,138.1878,"exact",
"The main temple, including the dark passage under the altar.",
"45–90 minutes. In December and February the inner hall closes at 16:00.","The inner hall, okaidan, and history museum are one ticket: general ¥800. Whether the approach and outer hall are free was not stated on that page.",
"On 28 December the inner hall closed at 8:30. The dark passage is the distinctive part.",
["https://www.instagram.com/reel/DXbfZx_gKLW/","https://www.instagram.com/reel/DVn3GoZk9xi/","https://www.instagram.com/reel/DUvL7nUkqEk/"])
add("zenkoji-shukubo","Nagano","Zenko-ji temple lodging",36.6608,138.1872,"exact",
"A night in a temple lodging, with morning prayers and vegetarian meals.",
"Overnight.","The 39 Zenko-ji lodgings list a weekday rate from ¥13,200 per adult with two meals. At Konokonbou, the Joun plan is ¥13,200, with other plans at ¥15,400 and ¥17,600. A lodging tax is extra.",
"Book ahead. The verified stay is Fuchinobo.",
["https://www.instagram.com/reel/DTfYUbhkxbW/","https://www.instagram.com/reel/DUM2prpgd-g/"])
add("shinshu-soba","Nagano","Shinshu soba",36.648,138.194,"example",
"The local buckwheat noodle, served all over Nagano city and the nearby towns.",
"30–60 minutes.","Often ¥800–1,500.",
"An everyday food of the region. The pin is central Nagano. One Reel is specifically Togakushi soba-making.",
[
"https://www.instagram.com/reel/DYzlZ_mvnYw/",
"https://www.instagram.com/reel/DXeTHxwT5fy/",
"https://www.instagram.com/reel/DfN3SsuSQ8n/"])
add("nozawa","Nagano","Nozawa Onsen",36.922,138.441,"exact",
"An onsen village with public baths and a strong local bathing habit.",
"Overnight is the right length.","The 13 outdoor baths ask for a voluntary donation, not a set fee. Furusato-no-yu is adult ¥700. Spa Rina is adult ¥900.",
"More village-like than a large resort.",
["https://www.instagram.com/reel/DYMwypIxyrl/","https://www.instagram.com/reel/DNxNFzt5NhX/","https://www.instagram.com/reel/DMCe-ECyr93/"])
add("matsumoto-castle","Nagano","Matsumoto Castle",36.2381,137.9689,"exact",
"An original castle with a preserved keep.",
"1–2 hours.","Adult e-ticket ¥1,200, timed. A paper ticket at the door is ¥1,300. Elementary and junior high ¥400.",
"Combine it with Nakamachi and Nawate for a fuller visit.",
["https://www.instagram.com/reel/DU9N7rSDVQ2/","https://www.instagram.com/reel/DUDKmXQko8-/","https://www.instagram.com/reel/DTZU_Crj8Wy/"])
add("nakamachi","Nagano","Matsumoto Nakamachi and Nawate",36.234,137.971,"exact",
"Merchant streets and the frog street beside the castle.",
"1–2 hours.","Free to walk.",
"Often more atmospheric than the castle interior alone. Only one recent Reel showed the street itself.",
[
"https://www.instagram.com/reel/DRdpLfjibIp/",
"https://www.instagram.com/reel/DRJt8HUkRP5/"])
add("karuizawa","Nagano","Karuizawa",36.348,138.597,"exact",
"A resort town of shops, cafes, and easy access to scenery.",
"Half a day to a full day.","Free to walk.",
"More commercial than the onsen villages. The pin is Kumoba Pond.",
[
"https://www.instagram.com/reel/DJ0mloqToO2/",
"https://www.instagram.com/reel/DN22ZgH5q5v/",
"https://www.instagram.com/reel/DT6ZGz8Etmy/"])

# Miyagi
add("matsushima","Miyagi","Matsushima Bay",38.368,141.064,"exact",
"A bay of pine-covered islands, seen from coastal paths and from boats.",
"Half a day to a full day. About 40 minutes by train from Sendai.","Paths free. Cruises extra.",
"Quieter in the evening after day visitors leave.",
["https://www.instagram.com/reel/DWBlnMJEgjx/","https://www.instagram.com/reel/DQ_jB9Hk3uA/","https://www.instagram.com/reel/DQ1L_lqkdvD/"])
add("akiu","Miyagi","Akiu Onsen valley and the falls",38.274,140.588,"exact",
"An onsen valley with waterfalls, including Akiu Great Falls, and the Rairaikyo gorge.",
"Half a day, or overnight.","Falls paths free. Onsen and stays extra.",
"A base that combines a moderate walk and a bath. The pin is the great falls.",
["https://www.instagram.com/reel/DYedKNRh3rj/","https://www.instagram.com/reel/DYb1APATcZF/","https://www.instagram.com/reel/DQOfWFZEvYL/"])
add("kinkasan","Miyagi","Kinkasan",38.297,141.568,"exact",
"An island off the Oshika Peninsula with free-roaming deer in a more natural setting.",
"A full day from Ayukawa, not a side trip from central Sendai. The scheduled boat is about 20 minutes.","Whale boat round trip, adult ¥3,000. A water taxi for up to 5 adults is ¥17,500.",
"Further than Matsushima. Give it its own day.",
[
"https://www.instagram.com/reel/DdcydobyRuP/",
"https://www.instagram.com/reel/DYtGaSmT08B/",
"https://www.instagram.com/reel/DPQkqLOjh6K/"])
add("tashirojima","Miyagi","Tashirojima",38.300,141.417,"exact",
"An island known for free-roaming cats. They are not a managed exhibit.",
"A full day. Ishinomaki Station to the Chuo terminal is about a 17-minute walk. The winter ride time was only printed as a timetable image.","Ajishima Line adult one way ¥1,250 to Odomari or Nitoda. Cash only.",
"Follow the local feeding rules. The transit is longer than for central Miyagi.",
["https://www.instagram.com/reel/DUbGQHICfS1/","https://www.instagram.com/reel/DT72OqlCV4P/","https://www.instagram.com/reel/DS4pk60gZrY/"])
add("urato","Miyagi","Urato Islands",38.333,141.128,"exact",
"Islands near Matsushima with a quieter coast than the main viewpoints.",
"Half a day to a full day. The first boat leaves Shiogama at 5:30 and reaches Katsurashima at 5:48.","Adult one way from Shiogama: Katsurashima ¥520, Nonoshima or Ishihama ¥580, Sabusawa or Hoojima ¥630.",
"Less visited than the primary Matsushima stops. The pin is Katsurashima.",
[
"https://www.instagram.com/reel/DXyBIGnPDEh/",
"https://www.instagram.com/reel/DVssjuOE0wn/",
"https://www.instagram.com/reel/DLgnz05yalp/"])
add("sendai-walks","Miyagi","Sendai parks and the Hirose River",38.265,140.872,"exact",
"Short city walks, especially the zelkova trees of Jozenji-dori and the Hirose riverbank.",
"30–90 minutes.","Free.",
"Green space without leaving the city. The pin is Jozenji-dori.",
["https://www.instagram.com/reel/DYeJHCRxa1S/","https://www.instagram.com/reel/DWvmMZ7JgfO/","https://www.instagram.com/reel/DVku0RgkfGv/"])
add("asaichi","Miyagi","Sendai Asaichi",38.261,140.882,"exact",
"A morning market for produce, pickles, and prepared food, a few minutes from Sendai Station.",
"A morning visit.","Free to enter.",
"Go early. It is a market, not a tourist food hall.",
["https://www.instagram.com/reel/DREpOA6jx_h/","https://www.instagram.com/reel/DQQ50_fkmQh/","https://www.instagram.com/reel/DMyx36rTZB-/"])
add("sendai-arcades","Miyagi","Ichibancho and Clis Road",38.260,140.870,"exact",
"Covered shopping streets of everyday shops and casual food.",
"45–90 minutes.","Free to walk.",
"Practical local commerce. The pin is the Ichibancho arcade.",
[
"https://www.instagram.com/reel/DSes2d3E1t1/",
"https://www.instagram.com/reel/DVPAtdSkw_6/"])
add("sendai-sento","Miyagi","Sendai neighbourhood sento",38.262,140.869,"example",
"Ordinary public baths in residential Sendai.",
"45–90 minutes.","Usually ¥500–800.",
"No public Reel of a neighbourhood bath passed. Hits were an izakaya, super-sento, or hotel baths.",
[])
add("gyutan","Miyagi","Gyutan",38.260,140.881,"example",
"Sendai’s thick-cut grilled beef tongue, often as a set with barley rice and oxtail soup.",
"45–90 minutes.","A set often ¥1,500–3,000.",
"Several long-running shops. The pin is the station area, where several of them sit.",
["https://www.instagram.com/reel/Dgrk1QvSHRI/","https://www.instagram.com/reel/DXWYifVEbQL/","https://www.instagram.com/reel/DWLr1A6EkL-/"])
add("zunda","Miyagi","Zunda mochi",38.260,140.871,"example",
"Sweetened green-soybean paste on mochi, or in other sweets. A local flavour you can eat while walking.",
"A short stop. The priced counter found is at Sendai Airport, open 8:00–19:00, not a downtown walk.","Zunda Saryo lists zunda mochi from ¥960, and a petit pack from ¥420.",
"Easy inside the shopping arcades. The pin is Ichibancho.",
["https://www.instagram.com/reel/DV0TEvWAFpl/","https://www.instagram.com/reel/DQJRkl4kkRa/","https://www.instagram.com/reel/DNxg4kH4hgv/"])
add("matsushima-oysters","Miyagi","Matsushima oysters",38.372,141.060,"exact",
"Seasonal oysters, roughly October to March, at waterfront grilling huts.",
"Flexible around the meal.","At Matsushima Kaki-goya MATSU, one raw oyster is ¥500. Three grilled Sanriku oysters are ¥1,080. A 45-minute steamed all-you-can-eat is ¥3,500 if you reserve.",
"A coastal food of the season. The pin is the shore near Matsushima-Kaigan.",
["https://www.instagram.com/reel/DXT6OaLDTkv/","https://www.instagram.com/reel/DPWDn6VDKpF/","https://www.instagram.com/reel/DP8rv6jERpa/"])
add("tanabata","Miyagi","Sendai Tanabata decorations",38.261,140.870,"exact",
"Large hanging decorations across the shopping streets during the August festival.",
"Flexible while you are in the city.","Free to view.",
"Only if the dates overlap. The pin is the arcade where the streamers hang.",
["https://www.instagram.com/reel/DNLlr87Tr8R/","https://www.instagram.com/reel/DNH_Ke7y5a5/","https://www.instagram.com/reel/DM-czXdyN0-/"])
add("akiu-craft","Miyagi","Akiu Traditional Craft Village",38.278,140.640,"exact",
"A cluster of makers of kokeshi, pottery, wood, washi, and dyed cloth. Some hands-on sessions.",
"1–2 hours.","Free to browse. Workshops extra.",
"Easy to combine with the Akiu valley. No Reel named this village in the search.",
[])
add("sakunami","Miyagi","Sakunami Onsen",38.318,140.648,"exact",
"An onsen area with rock baths and inns, by train and a short shuttle from Sendai.",
"Half a day or overnight. Yunohara Hotel says about 45 minutes by car from central Sendai, with a free shuttle from Sakunami Station.","Yunohara day bath, adult ¥1,000, or ¥1,500 on Saturday, Sunday, and holidays. 11:00–16:00. A room rate was not on that page.",
"The day bath is the 4th-floor view and open-air bath, for about an hour. An alternative to Akiu.",
["https://www.instagram.com/reel/Dd_i3Zyznr8/","https://www.instagram.com/reel/DV8IQDCj6qi/","https://www.instagram.com/reel/DL4oUt8zrDr/"])
add("nono-sendai","Miyagi","Onyado Nono Sendai",38.2605,140.8825,"exact",
"A central Sendai hotel with a large natural-spring bath and a more traditional room feel.",
"Overnight. About 12 minutes on foot from JR Sendai, or outside Hirose-dori subway east exit 2.","No room rate is printed on the hotel pages. If the rate is ¥6,000 or more per person before tax, Sendai adds a ¥300 lodging tax.",
"A practical mix of a city hotel and an onsen.",
[
"https://www.instagram.com/reel/DO5qgvWCVZG/",
"https://www.instagram.com/reel/DFtr8toT0v8/",
"https://www.instagram.com/reel/C1ULyrdP-Kv/"])

# Added from late-2026 top-list gaps. Costs are the figures supplied with that list.
# Kyoto
add("arashiyama","Kyoto","Arashiyama bamboo grove",35.0170,135.6719,"exact",
"The bamboo grove and the riverside paths. A first-timer walk that is on almost every Kyoto list.",
"1.5–3 hours.","The grove is not a ticketed garden. Tenryu-ji garden is ¥500 for high school and older, and ¥300 for elementary and middle school. Buildings add ¥300.",
"Arrive before 8:00. The bamboo is free. The temple gardens are paid.",
[
"https://www.instagram.com/reel/Df6mRJnz_I1/",
"https://www.instagram.com/reel/De7LpK4T2e6/",
"https://www.instagram.com/reel/Daxg1JSpJ8C/"])
add("fushimi-inari","Kyoto","Fushimi Inari",34.9671,135.7727,"exact",
"The shrine of the vermilion torii, and the paths that climb the hill behind it.",
"30 minutes to more than 2 hours.","Free.",
"Open 24 hours. Go at dawn. The lower gates are crowded by mid-morning.",
[
"https://www.instagram.com/reel/DgkH5R8RXZG/",
"https://www.instagram.com/reel/DZcgotSTHaj/",
"https://www.instagram.com/reel/DXPHXrhjIvP/"])
add("kinkakuji","Kyoto","Kinkaku-ji",35.0394,135.7292,"exact",
"The Golden Pavilion and its garden.",
"45–60 minutes.","Adult ¥500.",
"It is crowded. Go early. The garden is the visit.",
[
"https://www.instagram.com/reel/DXBTl4fRKW1/",
"https://www.instagram.com/reel/DNkRNJEuadB/",
"https://www.instagram.com/reel/DFFbM4Oz55R/"])
add("kiyomizu","Kyoto","Kiyomizu-dera",34.9948,135.7850,"exact",
"The hillside temple, reached through Sannenzaka and Ninenzaka.",
"60–90 minutes, plus the approach.","Adult ¥500. Child ¥200.",
"Opens at 6:00. Arrive at opening. Cash only. The two lanes are part of the visit.",
[
"https://www.instagram.com/reel/Df8pfqaDN-_/",
"https://www.instagram.com/reel/DetYk80y6zB/",
"https://www.instagram.com/reel/DdrS21vvfTh/"])
add("gion","Kyoto","Gion and Miyagawacho",35.0037,135.7758,"exact",
"An evening walk through the geisha district.",
"1–2 hours in the evening.","Free.",
"Best at dusk. These are residential streets. Do not follow people or take their photograph.",
[
"https://www.instagram.com/reel/Dg3wXGuh9eu/",
"https://www.instagram.com/reel/DgKX8FPPShj/",
"https://www.instagram.com/reel/DerASuZS7vb/"])
add("tea-ceremony","Kyoto","Tea ceremony",35.0036,135.7715,"example",
"A participatory tea ceremony. Most first-timer sessions are in Kyoto.",
"45–90 minutes.","A shared session is about ¥4,000–6,000 for 45–60 minutes. A kimono package is about ¥7,000–10,000 or more.",
"Book an English-guided session ahead. Wear socks. The pin is central Kyoto, not one school.",
[
"https://www.instagram.com/reel/DTkiQyNk8sO/",
"https://www.instagram.com/reel/DVO9bOPkwC9/",
"https://www.instagram.com/reel/DX9CvMvTW9H/"])
add("fushimi-sake","Kyoto","Fushimi sake tasting",34.9298,135.7614,"example",
"Brewery tasting in Fushimi, a working sake district.",
"1–2 hours.","Tastings run from free to about ¥1,000. A tour costs more, and the price depends on the brewery.",
"Easy from Kyoto Station. Many small breweries take walk-ins. The pin is Fushimi, not one brewery.",
[
"https://www.instagram.com/reel/DVskxGjCDis/",
"https://www.instagram.com/reel/DWDA35_kzAw/",
"https://www.instagram.com/reel/DQKvEiVDR1M/"])
add("nishiki","Kyoto","Nishiki Market",35.0050,135.7648,"exact",
"The covered food market, and the stalls for pickles, knives, and sweets.",
"45–90 minutes.","Free to enter. Snacks are about ¥200–800. Specialty goods vary.",
"Cash is preferred at many stalls. Buy, then step aside. Do not walk while eating. Quieter mid-morning or after 15:00.",
[
"https://www.instagram.com/reel/DYoyoaHJqFq/",
"https://www.instagram.com/reel/DTEYKcyk5IU/",
"https://www.instagram.com/reel/DFUCxSIybWJ/"])
add("kyoto-neighbourhoods","Kyoto","Quieter Kyoto neighbourhoods",35.0305,135.7730,"example",
"Residential streets away from the main temples.",
"Flexible.","Free.",
"Demachiyanagi, and the streets further west, are the quieter walk. The pin is Demachiyanagi, one example.",
[
"https://www.instagram.com/reel/DYWLRQKgq4X/",
"https://www.instagram.com/reel/DR4VBAuD_IL/"])
add("kaiseki","Kyoto","Kyoto kaiseki",35.0083,135.7708,"example",
"A traditional multi-course meal in a Kyoto setting.",
"1.5–2.5 hours.","About ¥10,000–30,000 or more.",
"Book well ahead. A lunch set costs less than dinner. The pin is Pontocho, one example street.",
[
"https://www.instagram.com/reel/DWi3CVdhcsK/",
"https://www.instagram.com/reel/DVGe19kEobU/",
"https://www.instagram.com/reel/DQwJ4CiEmpg/"])
add("kyoto-craft","Kyoto","Kyoto craft and textile shops",35.0260,135.7470,"example",
"Craft and textile shops off the main temple streets.",
"Flexible.","Purchases vary.",
"Nishijin and the side streets near Nishiki are a better start than the lanes below Kiyomizu. The pin is Nishijin, one example.",
[
"https://www.instagram.com/reel/DUv8mkKk0D0/",
"https://www.instagram.com/reel/DQqRO8CkmG8/",
"https://www.instagram.com/reel/DNNfLfeT-yQ/"])
# Nara
add("nara-deer","Nara","Nara deer",34.6851,135.8430,"exact",
"Free-roaming deer in Nara Park. They are used to people, and they are not a zoo.",
"1–2 hours in the park.","The park is free. Crackers are about ¥200.",
"Protect bags and keep some distance. Buy the official crackers only.",
[
"https://www.instagram.com/reel/DgKSmZGIQxo/",
"https://www.instagram.com/reel/DgFAxgNEjLv/",
"https://www.instagram.com/reel/DWQ-16aEWX5/"])
add("todaiji","Nara","Todai-ji Great Buddha",34.6889,135.8398,"exact",
"The Great Buddha hall.",
"45–60 minutes.","Adult ¥800 for the Great Buddha Hall.",
"Combine it with the deer park. The scale of the hall is the point.",
[
"https://www.instagram.com/reel/DbLOs-Fhmsg/",
"https://www.instagram.com/reel/Da7dE_aRs6l/",
"https://www.instagram.com/reel/DS88WEjCfaj/"])
# Fuji and Hakone
add("fuji-summit","Fuji","Mount Fuji summit climb",35.3606,138.7274,"exact",
"The overnight summit climb. This is separate from a day of looking at Fuji from the lakes.",
"A full overnight climb.","Climbing fee ¥4,000 per person, paid once. In 2026 the Shizuoka trails run to 10 September: Subashiri from 1 July, Fujinomiya and Gotemba from 10 July. The official page does not state a hut price.",
"The season is July to early September. Book the hut early. The climb is not possible in May.",
[
"https://www.instagram.com/reel/DRty82LE7xg/",
"https://www.instagram.com/reel/DMUwqR8vnUL/",
"https://www.instagram.com/reel/DMTSuFlTzfn/"])
add("hakone-nature","Fuji","Hakone nature loop",35.2434,139.0196,"exact",
"Owakudani and the shores of Lake Ashi.",
"A full day.","The adult Hakone Free Pass from Shinjuku is ¥7,100, valid for 2 days.",
"Clear days give Fuji views. The Romancecar is the comfortable ride from Shinjuku. Better with a ryokan night. The pin is Owakudani.",
[
"https://www.instagram.com/reel/DbnaLfOTzHR/",
"https://www.instagram.com/reel/DcYYhLixrAu/",
"https://www.instagram.com/reel/DRRa2hXEoN5/"])
add("hakone-loop","Fuji","Hakone ropeway, ship, and train",35.2040,139.0255,"exact",
"The scenic circuit: ropeway, pirate ship, and train.",
"A full day.","Included in the adult Hakone Free Pass from Shinjuku, ¥7,100 for 2 days.",
"Clockwise and counterclockwise both work. The pin is Lake Ashi at Moto-Hakone.",
[
"https://www.instagram.com/reel/DTWh3p9k5Uo/",
"https://www.instagram.com/reel/DcYYhLixrAu/",
"https://www.instagram.com/reel/DSv1BMdkxY8/"])
add("hakone-ryokan","Fuji","Hakone ryokan",35.2325,139.1067,"example",
"A ryokan night in Hakone with an onsen.",
"Overnight.","About ¥20,000–50,000 or more.",
"Book early. A room with a private onsen costs more. The pin is Hakone-Yumoto, one example.",
[
"https://www.instagram.com/reel/DghwfCPJcuN/",
"https://www.instagram.com/reel/DhHom6JRinh/"])
# Nikko and Mashiko
add("nikko-trails","Nikko","Nikko trails and waterfalls",36.7383,139.5017,"exact",
"Park trails and waterfalls, including Kegon Falls.",
"Half a day to a full day from Tokyo.","The park is free. Buses are extra. The Kegon Falls elevator is ¥600 round trip for adults and ¥400 for elementary students.",
"Easy to combine with Toshogu. The pin is Kegon Falls.",
[
"https://www.instagram.com/reel/DeLeuahjsZq/",
"https://www.instagram.com/reel/DVRsYzRk9pC/",
"https://www.instagram.com/reel/DQGrq3iExVk/"])
add("nikko-toshogu","Nikko","Nikko Toshogu",36.7581,139.5987,"exact",
"The Toshogu shrine complex.",
"1.5–2 hours.","Adult ¥1,600 for the shrine. A combination with the museum is ¥2,400.",
"From April through October the hours are 9:00–17:00. Cash. An audio guide is ¥500.",
[
"https://www.instagram.com/reel/DXjrpSSiSzB/",
"https://www.instagram.com/reel/DKZO7YIybIC/",
"https://www.instagram.com/reel/DXo-DVLkvrD/"])
add("mashiko","Tochigi","Mashiko pottery town",36.4665,140.0935,"exact",
"A pottery town where the kilns are open to visitors.",
"Half a day to a full day from Tokyo.","Free to visit. Purchases vary.",
"Many kilns welcome visitors. Go for the workshops, not a single shop.",
[
"https://www.instagram.com/reel/DejJzBIJmCl/",
"https://www.instagram.com/reel/DeJv3a_yPVm/",
"https://www.instagram.com/reel/Da7Wpfvhwpo/"])
# Kamakura
add("kamakura","Kamakura","Kamakura coastal and hillside walks",35.3167,139.5356,"exact",
"Coastal and hillside paths, with the Great Buddha and Hasedera nearby.",
"Half a day to a full day from Tokyo.","Most paths are free. Kotoku-in is ¥300 for a general ticket, ¥150 for elementary students, and ¥50 to go inside the Buddha. Preschool children are free.",
"The Enoden line is the scenic ride along the coast. The pin is the Great Buddha.",
[
"https://www.instagram.com/reel/DUWZfalk222/",
"https://www.instagram.com/reel/DSZpIr8Eg_D/",
"https://www.instagram.com/reel/DSjBad6E797/"])
add("kamakura-streets","Kamakura","Kamakura streets and shops",35.3194,139.5502,"exact",
"The smaller shops and streets of the coastal town.",
"Half a day.","Free.",
"Pair the streets with the temples instead of rushing both. The pin is Komachi-dori.",
[
"https://www.instagram.com/reel/DRD3nCcksDf/",
"https://www.instagram.com/reel/DLrrfnNTXj0/"])
# Other regions
add("shirakawa-go","Gifu","Shirakawa-go and Gokayama",36.2576,136.9062,"exact",
"The thatched-village landscape of Shirakawa-go, with Gokayama in the same valley.",
"2–3 hours.","Free to walk. The viewpoint shuttle is ¥300 one way for adults. Gassho houses are ¥300–400 a person, and the folk park is ¥800.",
"Best as a day trip from Takayama or Kanazawa. The viewpoint shuttle is ¥300 each way. The pin is Ogimachi.",
[
"https://www.instagram.com/reel/DYozlnStOG7/",
"https://www.instagram.com/reel/DUSDQUaEuvS/",
"https://www.instagram.com/reel/DTbsf5BEix_/"])
add("shima-onsen","Gunma","Shima Onsen",36.6864,138.7738,"exact",
"A retro mountain hot-spring town in Gunma, known for the historic Sekizenkan ryokan and its red bridge.",
"Overnight is best. From Tokyo, allow about 3 hours each way via Nakanojo Station and a local bus.","Walking the town is free. Sekizenkan day bath (Genroku-no-yu) adult ¥1,500.",
"The pin is Sekizenkan.",
[
"https://www.youtube.com/watch?v=nzhVyFZwVCk",
"https://www.youtube.com/watch?v=BGJKRYsUIfQ"])
add("kumano-kodo","Wakayama","Kumano Kodo",33.8404,135.7736,"exact",
"Pilgrimage trails on the Kii Peninsula. Nakahechi is the usual route, and shorter sections work as a day hike.",
"Half a day to several days.","The trail is free. Buses and lodgings vary.",
"Book buses and lodgings ahead. Shorter sections start from Kii-Tanabe or Hongu. The pin is Hongu Taisha.",
[
"https://www.instagram.com/reel/DZW_0n1zcg5/",
"https://www.instagram.com/reel/DXtbRQkTcBv/",
"https://www.instagram.com/reel/DTPkzgwkqw6/"])
add("koyasan","Wakayama","Mount Koya temple lodging",34.2136,135.5804,"exact",
"A night in a temple lodging on Mount Koya. This is separate from the Zenko-ji shukubo in Nagano.",
"Overnight.","About ¥10,000–20,000.",
"Meals are usually vegetarian. Book on the temple's own site. The pin is Danjogaran.",
[
"https://www.instagram.com/reel/DYPP5SOBaIM/",
"https://www.instagram.com/reel/DPTZIXHD5ZV/",
"https://www.instagram.com/reel/DQ5FZTMEs_1/"])
add("himeji","Hyogo","Himeji Castle",34.8394,134.6939,"exact",
"An original castle, and one of the best preserved in Japan.",
"2–3 hours.","General admission, 18 and older, is ¥2,500. Himeji residents pay ¥1,000. Under 18 is free. The castle and Kokoen combination is ¥2,600.",
"An easy stop on the train between Osaka and Hiroshima.",
[
"https://www.instagram.com/reel/DhZrTglSE7J/",
"https://www.instagram.com/reel/Df6AP9LvLdn/",
"https://www.instagram.com/reel/DVay9X0E0GK/"])
add("kobe-wagyu","Hyogo","Kobe wagyu",34.6951,135.1956,"example",
"A Kobe beef tasting.",
"1–1.5 hours.","About ¥5,000–15,000 or more.",
"Easy from Osaka. Many of the restaurants are near Sannomiya. The pin is Sannomiya, not one restaurant.",
[
"https://www.instagram.com/reel/DeHS-6JhsbI/",
"https://www.instagram.com/reel/DV3AXuCE5G0/",
"https://www.instagram.com/reel/DLg-kqKTbX6/"])
add("arima","Hyogo","Arima Onsen ryokan",34.7978,135.2478,"example",
"A night in a ryokan at Arima Onsen, above Kobe.",
"Overnight.","About ¥15,000–40,000 or more per person.",
"An easy onsen break from Osaka. The pin is the town, not one inn.",
[
"https://www.instagram.com/reel/De1FEiSD_dG/",
"https://www.instagram.com/reel/DeyF38kPlN6/",
"https://www.instagram.com/reel/DT4BTAHEnof/"])
add("naoshima","Naoshima","Naoshima and the art islands",34.4468,133.9953,"exact",
"Contemporary art and architecture on Naoshima, with Teshima and Inujima nearby.",
"A full day, or overnight.","Chichu is ¥2,800 at the door on a weekday and ¥3,000 on weekends and holidays. Online is ¥2,500 and ¥2,700 when that sale is open. Children 15 and under are free. The Uno–Miyanoura adult ferry is ¥370 one way.",
"Plan the ferries before the day. Chichu Museum is the highlight. The pin is Chichu.",
[
"https://www.instagram.com/reel/DWYaGynjGZg/",
"https://www.instagram.com/reel/DL2FiNHyY7o/",
"https://www.instagram.com/reel/DSJxeOHEZxd/"])
add("benesse","Naoshima","Benesse House",34.4475,133.9905,"exact",
"A night at Benesse House, where the hotel is part of the museum.",
"Overnight.","From about ¥50,000.",
"Book far ahead. The stay includes museum access.",
[
"https://www.instagram.com/reel/DMkcCyITRFh/"])
add("kerama","Okinawa","Kerama Islands snorkeling",26.2288,127.3032,"exact",
"Snorkeling and marine life in the Kerama Islands.",
"A full day from Naha.","Tours are about ¥8,000–15,000.",
"Book the boat from Naha. The water is the reason to go. The pin is Zamami.",
[
"https://www.instagram.com/reel/DdJACf3Tf16/",
"https://www.instagram.com/reel/DXxyOEeQLSe/",
"https://www.instagram.com/reel/DWNWyFnD7yx/"])
add("shiretoko","Hokkaido","Shiretoko wildlife",44.1240,145.0810,"exact",
"Bears, deer, and birding in Shiretoko National Park, not in a zoo.",
"Several days.","The elevated boardwalk is free. Outside bear season the ground-path lecture is ¥450 for ages 12 and older. From 10 May to 31 July a guided walk is required: ¥7,000 for the large loop or ¥4,000 for the small loop, same day, ages 12 and older.",
"Go with a guide. Bears are the safety reason. The pin is Shiretoko Five Lakes.",
[
"https://www.instagram.com/reel/DSwhcjEkiRk/",
"https://www.instagram.com/reel/DhU-JPIBGx1/",
"https://www.instagram.com/reel/DUgxpTrEXjo/"])
add("ramen","Fukuoka","Regional ramen",33.5902,130.4207,"example",
"A meal built around a regional ramen style.",
"30–60 minutes.","About ¥900–1,500 a bowl.",
"Tonkotsu is the Fukuoka style. Miso is the Sapporo style. The pin is Hakata, one example, not the only city.",
[
"https://www.instagram.com/reel/DS2RKDejFKC/",
"https://www.instagram.com/reel/DSuIrHJkaZa/",
"https://www.instagram.com/reel/DSHZ4gUAb2E/"])
add("cycling","Shiga","Cycling beyond Shimanami",35.0170,135.8680,"example",
"A day on a bike on a route other than the Shimanami Kaido.",
"Half a day to a full day.","Moriyama City’s Biwaichi rental at Misaki Park is ¥3,000 a day for residents and ¥4,000 for visitors. Other shops differ. The pin is Otsu, one example.",
"Confirm the shop still rents before you plan the day. The pin is Otsu, on the Lake Biwa route, one example.",
[
"https://www.instagram.com/reel/DYGk0D6Sx4n/",
"https://www.instagram.com/reel/DYJKVF-CLwK/",
"https://www.instagram.com/reel/DWG5B5JARCn/"])
# More Tokyo
add("yakatabune","Tokyo","Yakatabune dinner cruise",35.7118,139.7975,"example",
"Dinner on a covered boat on a Tokyo river.",
"About 2 hours.","Funayado Tsurishin in Asakusa prints ¥13,000 per adult, tax included, for its basic 2.5-hour shared cruise. Other boats differ.",
"It is seasonal. Book the evening. The pin is Asakusa, one boarding area.",
[
"https://www.instagram.com/reel/DWbq7J2E1m0/",
"https://www.instagram.com/reel/DTukWFSE3TZ/",
"https://www.instagram.com/reel/DOr_-Pukjrn/"])
add("depachika","Tokyo","Department-store food hall",35.6812,139.7671,"example",
"A department-store basement of prepared food, in any large city.",
"30–60 minutes.","A meal is often about ¥1,000–3,000.",
"Late afternoon is when some counters discount. The pin is Tokyo Station, one example.",
[
"https://www.instagram.com/reel/DhShlHYu3VP/",
"https://www.instagram.com/reel/De25zxUu4N8/",
"https://www.instagram.com/reel/DSwteexERvy/"])
add("capsule","Tokyo","Capsule hotel",35.6938,139.7034,"example",
"A night in a capsule hotel.",
"One night.","About ¥3,000–6,000.",
"Clean and simple, and a reasonable option if you are traveling alone. The pin is Shinjuku, one example.",
[
"https://www.instagram.com/reel/Deguf4gBAah/",
"https://www.instagram.com/reel/DWL5nYgBo_P/",
"https://www.instagram.com/reel/DVGvYigCUNP/"])
add("shinkansen","Tokyo","Shinkansen ride",35.6808,139.7685,"example",
"The bullet train treated as part of the trip, not only as transport.",
"Tokyo to Kyoto is about 2–2.5 hours.","A reserved seat is about ¥13,500–14,200.",
"Reserve on SmartEX. Hikari is covered by a JR Pass. Nozomi needs a surcharge. The pin is Tokyo Station, the usual start.",
[
"https://www.instagram.com/reel/DcFFeC5BTiB/",
"https://www.instagram.com/reel/DYN7k5ESCMw/",
"https://www.instagram.com/reel/DU4dlVGkioE/"])

ids = [item["id"] for item in P]
if len(ids) != len(set(ids)):
    raise SystemExit("duplicate ids")
missing = [item["id"] for item in P if item["id"] not in TAGS]
extra = sorted(set(TAGS) - set(ids))
if missing or extra:
    raise SystemExit(f"tag mismatch missing={missing} extra={extra}")
# Planner-depth enrichments. Text fields (headline, brief, time, cost, tips) can
# be overridden, and a hero photo or a reel removal can be set. Coordinates,
# pins, towns, and types always come from above.
# "reels" sets the final ordered list for a place (strict quality pass):
#   - an Instagram reel must already belong to that place in the source list,
#   - a YouTube video must be a verified replacement with a saved thumbnail
#     thumbs/yt-<id>.jpg.
# So reels can be removed or reordered, and only verified YouTube replacements added.
ENRICH_FIELDS = ("headline", "brief", "time", "cost", "tips", "spring_note", "spring_tag")
ENRICH_KEYS = ENRICH_FIELDS + ("hero", "reels_remove", "reels")
IG_REEL = re.compile(r"^https://www\.instagram\.com/reel/([A-Za-z0-9_-]+)/$")
YT_VIDEO = re.compile(r"^https://www\.youtube\.com/watch\?v=([A-Za-z0-9_-]{11})$")
# Late March – early April status pills. Keep this a small, fixed set.
SPRING_TAGS = {
    "Peak Sakura Window",
    "High Spring Crowds",
    "Closed / Limited",
    "Cool / Lingering Snow",
    "Great Spring Pick",
    "Warm / Early Spring",
}
enrich_path = Path(__file__).with_name("place_enrichments.json")
ENRICHMENTS = json.loads(enrich_path.read_text(encoding="utf-8")) if enrich_path.exists() else {}
unknown = sorted(set(ENRICHMENTS) - set(ids))
if unknown:
    raise SystemExit(f"enrichment ids not in places: {unknown}")
for item in P:
    for field, value in ENRICHMENTS.get(item["id"], {}).items():
        if field not in ENRICH_KEYS:
            raise SystemExit(f"bad enrichment for {item['id']}: {field}")
        if field == "reels":
            if not isinstance(value, list) or len(set(value)) != len(value):
                raise SystemExit(f"bad reels list for {item['id']}")
            for url in value:
                ig = IG_REEL.match(url) if isinstance(url, str) else None
                yt = YT_VIDEO.match(url) if isinstance(url, str) else None
                if ig:
                    if url not in item["reels"]:
                        raise SystemExit(f"reel not on {item['id']} originally: {url}")
                elif yt:
                    if not (Path(__file__).parent / "thumbs" / f"yt-{yt.group(1)}.jpg").exists():
                        raise SystemExit(f"YouTube thumbnail missing for {item['id']}: {url}")
                else:
                    raise SystemExit(f"bad reel url for {item['id']}: {url}")
            item["reels"] = list(value)
            continue
        if field == "reels_remove":
            missing_reels = [u for u in value if u not in item["reels"]]
            if missing_reels:
                raise SystemExit(f"reel to remove not found for {item['id']}: {missing_reels}")
            item["reels"] = [u for u in item["reels"] if u not in value]
            continue
        if not isinstance(value, str) or not value.strip():
            raise SystemExit(f"bad enrichment for {item['id']}: {field}")
        if field == "spring_tag" and value not in SPRING_TAGS:
            raise SystemExit(f"unknown spring_tag for {item['id']}: {value}")
        if field == "hero" and not (Path(__file__).parent / value).exists():
            raise SystemExit(f"hero image missing for {item['id']}: {value}")
        item[field] = value

no_spring = [item["id"] for item in P if not item.get("spring_note") or not item.get("spring_tag")]
if no_spring:
    raise SystemExit(f"missing spring_note/spring_tag: {no_spring}")

for item in P:
    town, kinds = TAGS[item["id"]]
    bad = [kind for kind in kinds if kind not in KINDS]
    if bad or not kinds:
        raise SystemExit(f"bad types for {item['id']}: {kinds}")
    item["town"] = town
    item["types"] = kinds
out = Path(__file__).with_name("places.js")
out.write_text("window.PLACES = " + json.dumps(P, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(len(P), "places")
