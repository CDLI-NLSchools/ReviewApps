/* Science 1206, Unit 1 (Weather): national analysis chart and satellite
   varsets, built December 15, 2026 for items 5 and 6 of the Weather
   Figure Parity Scope. The figures are real Environment and Climate
   Change Canada products (the "Canadian Weather at a Glance" jet stream
   analysis chart and the MSC/SMC GOES East infrared composite), each
   carrying its own printed legend and scale, with lettered areas A to D
   added. No figure is a chart the course assesses on: every chart was
   checked by printed valid date and by eye against the harvested
   assessed charts (March and April 2024) and none matches; the full
   acquisition, licensing and exclusion record is
   sci1206-national-varset-record-2026-12-15.md in the science goal's
   hidden_files. Licensing: ECCC Data Services End-use Licence v2.1.1;
   attribution line carried in every explanation below:
   Data Source: Environment and Climate Change Canada.
   Overlay rule (settled December 15, 2026): the guide-named families
   (fronts, jet stream, isobars, isotherms, pressure systems) are the
   core; this product draws pressure centres and jet stream arrows.
   Thunderstorm and freezing rain symbols are read only through the
   chart's own printed legend, which is all the questions ask.        */

// LEVELBASIS: sci-u1-jetchart-01-l2=two-part chart read in selected response: combine the temperature scale with the legend symbols, or identify the centre and apply its usual weather (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-03-l2=identify the marked centre and apply the weather a low pressure centre brings (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-04-l2=two-part chart read in selected response: temperature band from the scale plus absence of precipitation symbols near a high (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-05-l2=identify the marked centre and apply the weather a low pressure centre brings (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-06-l2=identify the marked centre and apply the weather a high pressure centre brings (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-07-l2=two-part chart read in selected response: combine the temperature scale with the legend symbols, or identify the centre and apply its usual weather (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-10-l2=two-part chart read in selected response: combine the temperature scale with the legend symbols, or identify the centre and apply its usual weather (SC10.6.5)

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: sci-u1-jetchart-01
// CONTEXT: sci-u1-jetchart-01-l2
// CONTEXT: sci-u1-jetchart-02
// CONTEXT: sci-u1-jetchart-03
// CONTEXT: sci-u1-jetchart-03-l2
// CONTEXT: sci-u1-jetchart-04
// CONTEXT: sci-u1-jetchart-04-l2
// CONTEXT: sci-u1-jetchart-05
// CONTEXT: sci-u1-jetchart-05-l2
// CONTEXT: sci-u1-jetchart-06
// CONTEXT: sci-u1-jetchart-06-l2
// CONTEXT: sci-u1-jetchart-07
// CONTEXT: sci-u1-jetchart-07-l2
// CONTEXT: sci-u1-jetchart-08
// CONTEXT: sci-u1-jetchart-09
// CONTEXT: sci-u1-jetchart-10
// CONTEXT: sci-u1-jetchart-10-l2
// CONTEXT: sci-u1-goes-01
// CONTEXT: sci-u1-goes-02
// CONTEXT: sci-u1-goes-03
// CONTEXT: sci-u1-goes-04
// CONTEXT: sci-u1-goes-05
E("sci-u1-jetchart-01", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for February 3, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B sits on the darkest blue shading along the mainland Arctic coast. On the temperature scale printed at the left of the chart, that colour is about -30 C or colder, colder than any other lettered area. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-02-03.jpg" alt="Environment and Climate Change Canada jet stream map valid for February 3, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for February 3, 2025?",
      "D",
      ["A", "B", "C"],
      "Area D, over the southern United States, sits on the pale tan shading, about 10 to 20 C on the chart scale. Every other lettered area is shaded blue, below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-02-03.jpg" alt="Environment and Climate Change Canada jet stream map valid for February 3, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the February 3, 2025 jet stream map?",
      "Snow",
      ["Rain", "Freezing rain", "Thunderstorms"],
      "Area C, over Quebec, is covered with cross symbols. The legend across the top of the chart shows that crosses mean snow. The diagonal lines that mean rain cover other areas, and no triangle or zigzag symbols appear at C. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-02-03.jpg" alt="Environment and Climate Change Canada jet stream map valid for February 3, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "Compare all four lettered areas before you choose."]);

E("sci-u1-jetchart-01-l2", 1, ["SC10.6.5"], 2, "var", varset([
  function () {
    return mcq("Which description best matches the weather at area C on the February 3, 2025 jet stream map?",
      "Cold, about -10 to -20 C, with snow",
      ["Cold, about -10 to -20 C, with rain", "Mild, about 0 to 10 C, with snow", "Very cold, below -30 C, with clear skies"],
      "Area C is shaded light blue, the -10 to -20 C band on the chart scale, and it is covered with cross symbols, which the legend shows mean snow. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-02-03.jpg" alt="Environment and Climate Change Canada jet stream map valid for February 3, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Area A sits beside a centre marked H 1056 on the February 3, 2025 jet stream map. What weather is the area near A most likely having?",
      "Fair and dry, under high pressure",
      ["Cloudy and wet, under high pressure", "Fair and dry, under low pressure", "Stormy and wet, under low pressure"],
      "The centre is marked H, a high pressure centre, and high pressure brings fair, dry weather as air sinks. The value 1056 is the centre's pressure in hectopascals. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-02-03.jpg" alt="Environment and Climate Change Canada jet stream map valid for February 3, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["A description has two parts: read the temperature from the scale, then the precipitation from the legend.", "H means high pressure and L means low pressure on this chart.", "High pressure usually means fair and dry; low pressure usually means cloudy and unsettled."]);

E("sci-u1-jetchart-02", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for March 7, 2025?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on dark blue shading, about -20 to -30 C on the chart scale, the coldest shading under any letter. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-03-07.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 7, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for March 7, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southeastern United States, sits on pale yellow shading, about 0 to 10 C on the chart scale. The other lettered areas are all shaded blue or cyan, at or below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-03-07.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 7, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the March 7, 2025 jet stream map?",
      "Rain",
      ["Snow", "Freezing rain", "Thunderstorms"],
      "Area C, on the British Columbia coast, is covered with diagonal lines. The legend across the top of the chart shows that diagonal lines mean rain. Snow crosses cover much of the country further east, but not C. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-03-07.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 7, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "Compare all four lettered areas before you choose."]);

E("sci-u1-jetchart-03", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for May 17, 2025?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on cyan shading, about 0 to -10 C on the chart scale. This is a mild spring chart, and A is the only lettered area at or below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-05-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for May 17, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for May 17, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southeastern United States, sits on orange and pink shading, about 20 to 30 C on the chart scale, the warmest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-05-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for May 17, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the May 17, 2025 jet stream map?",
      "Thunderstorms",
      ["Snow", "Rain", "Freezing rain"],
      "Area C, over the eastern United States, sits in a field of zigzag symbols. The legend across the top of the chart shows that the zigzag symbol means thunderstorms. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-05-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for May 17, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "Compare all four lettered areas before you choose."]);

E("sci-u1-jetchart-03-l2", 1, ["SC10.6.5"], 2, "gen", function () {
    return mcq("Area D sits beside a centre marked L 991 on the May 17, 2025 jet stream map. What weather is the area near D most likely having?",
      "Cloudy and unsettled, under low pressure",
      ["Fair and dry, under low pressure", "Cloudy and unsettled, under high pressure", "Fair and dry, under high pressure"],
      "The centre is marked L, a low pressure centre, and low pressure brings cloudy, unsettled weather as air rises and cools. The value 991 is the centre's pressure in hectopascals. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-05-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for May 17, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
}, ["H means high pressure and L means low pressure on this chart.", "Low pressure usually means cloudy and unsettled; high pressure usually means fair and dry.", "The number beside the letter is the pressure at the centre, in hectopascals."]);

E("sci-u1-jetchart-04", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for July 16, 2025?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on cyan shading, about 0 to -10 C on the chart scale. Everywhere else under a letter is warm July weather, well above freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-07-16.jpg" alt="Environment and Climate Change Canada jet stream map valid for July 16, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for July 16, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B, over the western United States, sits on red shading, about 30 to 40 C on the chart scale, the warmest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-07-16.jpg" alt="Environment and Climate Change Canada jet stream map valid for July 16, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the July 16, 2025 jet stream map?",
      "Rain",
      ["Snow", "Freezing rain", "Thunderstorms"],
      "Area C, near Atlantic Canada, is covered with diagonal lines, which the legend across the top of the chart shows mean rain. The zigzag thunderstorm symbols stay south of C, over the eastern United States. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-07-16.jpg" alt="Environment and Climate Change Canada jet stream map valid for July 16, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("The red jet stream arrows cross Quebec and Labrador on the July 16, 2025 map. They point mainly toward the",
      "northeast",
      ["southeast", "northwest", "southwest"],
      "The red arrows sweep from Manitoba across Quebec and Labrador and out over the Atlantic, each one pointing northeast. The jet stream on this chart flows from the southwest toward the northeast. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-07-16.jpg" alt="Environment and Climate Change Canada jet stream map valid for July 16, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "For the arrows, follow two or three of them in the same region and judge the direction they share."]);

E("sci-u1-jetchart-04-l2", 1, ["SC10.6.5"], 2, "gen", function () {
    return mcq("Which description best matches the weather at area D on the July 16, 2025 jet stream map?",
      "Warm, about 10 to 20 C, and fair, with no precipitation shown",
      ["Warm, about 10 to 20 C, with rain", "Hot, about 30 to 40 C, and fair", "Cool, about 0 to 10 C, with snow"],
      "Area D, over Labrador, is shaded tan, the 10 to 20 C band on the chart scale, and no precipitation symbols are drawn at D. It sits near a high pressure centre (H 1014), which fits fair weather. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-07-16.jpg" alt="Environment and Climate Change Canada jet stream map valid for July 16, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
}, ["A description has two parts: read the temperature from the scale, then check which precipitation symbols, if any, are drawn at the letter.", "No symbol at a letter means no precipitation is shown there.", "High pressure usually means fair and dry; low pressure usually means cloudy and unsettled."]);

E("sci-u1-jetchart-05", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for October 12, 2025?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on cyan shading, about 0 to -10 C on the chart scale, the only lettered area below freezing on this chart. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-10-12.jpg" alt="Environment and Climate Change Canada jet stream map valid for October 12, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for October 12, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B, over the south central United States, sits on pink shading, about 20 to 30 C on the chart scale, the warmest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-10-12.jpg" alt="Environment and Climate Change Canada jet stream map valid for October 12, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the October 12, 2025 jet stream map?",
      "Snow",
      ["Rain", "Freezing rain", "Thunderstorms"],
      "Area C, over Manitoba, sits in a field of cross symbols, which the legend across the top of the chart shows mean snow. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-10-12.jpg" alt="Environment and Climate Change Canada jet stream map valid for October 12, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Across the southern part of the October 12, 2025 map, the red jet stream arrows point mainly toward the",
      "east",
      ["west", "north", "south"],
      "The red arrows across the southern United States each point east, so the jet stream there flows from west to east. Other arrows on this chart curve in other directions, which is why the question fixes one region. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-10-12.jpg" alt="Environment and Climate Change Canada jet stream map valid for October 12, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "For the arrows, judge only the region the question names."]);

E("sci-u1-jetchart-05-l2", 1, ["SC10.6.5"], 2, "gen", function () {
    return mcq("Area D sits beside a centre marked L 983 on the October 12, 2025 jet stream map. What weather is the area near D most likely having?",
      "Cloudy and unsettled, under low pressure",
      ["Fair and dry, under low pressure", "Cloudy and unsettled, under high pressure", "Fair and dry, under high pressure"],
      "The centre is marked L, a low pressure centre, and low pressure brings cloudy, unsettled weather as air rises and cools. At 983 hPa this is a deep low. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-10-12.jpg" alt="Environment and Climate Change Canada jet stream map valid for October 12, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
}, ["H means high pressure and L means low pressure on this chart.", "Low pressure usually means cloudy and unsettled; high pressure usually means fair and dry.", "The number beside the letter is the pressure at the centre, in hectopascals."]);

E("sci-u1-jetchart-06", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for November 18, 2025?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on dark blue shading, about -20 to -30 C on the chart scale, the coldest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-11-18.jpg" alt="Environment and Climate Change Canada jet stream map valid for November 18, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for November 18, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southern United States, sits on pale yellow shading, about 0 to 10 C on the chart scale. The other lettered areas are shaded cyan or blue, below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-11-18.jpg" alt="Environment and Climate Change Canada jet stream map valid for November 18, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the November 18, 2025 jet stream map?",
      "Freezing rain",
      ["Snow", "Rain", "Thunderstorms"],
      "Area C, over California, sits in a cluster of triangle symbols. The legend across the top of the chart shows that triangles mean freezing rain. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-11-18.jpg" alt="Environment and Climate Change Canada jet stream map valid for November 18, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Along the Pacific coast on the November 18, 2025 map, the red jet stream arrows point mainly toward the",
      "south",
      ["north", "east", "west"],
      "The red arrows along the Pacific coast each point down the coast, toward the south, so the jet stream there flows from north to south. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-11-18.jpg" alt="Environment and Climate Change Canada jet stream map valid for November 18, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "For the arrows, judge only the region the question names."]);

E("sci-u1-jetchart-06-l2", 1, ["SC10.6.5"], 2, "gen", function () {
    return mcq("Area A sits beside a centre marked H 1062 on the November 18, 2025 jet stream map. What weather is the area near A most likely having?",
      "Fair and dry, under high pressure",
      ["Cloudy and wet, under high pressure", "Fair and dry, under low pressure", "Stormy and wet, under low pressure"],
      "The centre is marked H, a high pressure centre, and at 1062 hPa it is a very strong one. High pressure brings fair, dry weather as air sinks. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-11-18.jpg" alt="Environment and Climate Change Canada jet stream map valid for November 18, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
}, ["H means high pressure and L means low pressure on this chart.", "High pressure usually means fair and dry; low pressure usually means cloudy and unsettled.", "The number beside the letter is the pressure at the centre, in hectopascals."]);

E("sci-u1-jetchart-07", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for January 14, 2026?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on the darkest blue shading on the chart, about -30 to -40 C on the temperature scale, the coldest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-01-14.jpg" alt="Environment and Climate Change Canada jet stream map valid for January 14, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for January 14, 2026?",
      "B",
      ["A", "C", "D"],
      "Area B, over the eastern United States, sits on pale tan shading, about 10 to 20 C on the chart scale. The other lettered areas are all shaded blue, well below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-01-14.jpg" alt="Environment and Climate Change Canada jet stream map valid for January 14, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the January 14, 2026 jet stream map?",
      "Freezing rain",
      ["Snow", "Rain", "Thunderstorms"],
      "Area C, over the Prairies, sits in a band of triangle symbols. The legend across the top of the chart shows that triangles mean freezing rain. Snow crosses surround the band, but the symbols at C itself are triangles. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-01-14.jpg" alt="Environment and Climate Change Canada jet stream map valid for January 14, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "Compare all four lettered areas before you choose."]);

E("sci-u1-jetchart-07-l2", 1, ["SC10.6.5"], 2, "var", varset([
  function () {
    return mcq("Which description best matches the weather at area A on the January 14, 2026 jet stream map?",
      "Very cold, about -30 to -40 C, with snow",
      ["Very cold, about -30 to -40 C, with rain", "Cold, about -10 to -20 C, with snow", "Mild, about 0 to 10 C, with clear skies"],
      "Area A is shaded the darkest blue on the chart, the -30 to -40 C band on the temperature scale, and cross symbols around it mean snow, as the legend shows. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-01-14.jpg" alt="Environment and Climate Change Canada jet stream map valid for January 14, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Area D sits beside a centre marked H 1010 on the January 14, 2026 jet stream map. What weather is the area near D most likely having?",
      "Fair and dry, under high pressure",
      ["Cloudy and wet, under high pressure", "Fair and dry, under low pressure", "Stormy and wet, under low pressure"],
      "The centre is marked H, a high pressure centre, and high pressure brings fair, dry weather as air sinks. The value 1010 is the centre's pressure in hectopascals. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-01-14.jpg" alt="Environment and Climate Change Canada jet stream map valid for January 14, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["A description has two parts: read the temperature from the scale, then the precipitation from the legend.", "H means high pressure and L means low pressure on this chart.", "High pressure usually means fair and dry; low pressure usually means cloudy and unsettled."]);

E("sci-u1-jetchart-08", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for March 17, 2026?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on dark blue shading, about -20 to -30 C on the chart scale, the coldest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-03-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 17, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for March 17, 2026?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southwestern United States, sits on orange-tan shading, about 10 to 20 C on the chart scale, the warmest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-03-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 17, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the March 17, 2026 jet stream map?",
      "Rain",
      ["Snow", "Freezing rain", "Thunderstorms"],
      "Area C, on the British Columbia coast, is covered with diagonal lines, which the legend across the top of the chart shows mean rain. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-03-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 17, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Along the coast of Labrador on the March 17, 2026 map, the red jet stream arrows point mainly toward the",
      "north",
      ["south", "east", "west"],
      "The red arrows run up the coast of Quebec and Labrador, each one pointing north, so the jet stream there flows from south to north. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-03-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 17, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "For the arrows, judge only the region the question names."]);

E("sci-u1-jetchart-09", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for September 25, 2026?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on blue shading, about -10 to -20 C on the chart scale. This is a warm September chart, and A is the only lettered area below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-09-25.jpg" alt="Environment and Climate Change Canada jet stream map valid for September 25, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for September 25, 2026?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southern Prairies, sits on pink and tan shading, about 20 to 30 C on the chart scale, the warmest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-09-25.jpg" alt="Environment and Climate Change Canada jet stream map valid for September 25, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the September 25, 2026 jet stream map?",
      "Rain",
      ["Snow", "Freezing rain", "Thunderstorms"],
      "Area C, near Atlantic Canada, is covered with diagonal lines, which the legend across the top of the chart shows mean rain. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-09-25.jpg" alt="Environment and Climate Change Canada jet stream map valid for September 25, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Across Hudson Bay on the September 25, 2026 map, the red jet stream arrows point mainly toward the",
      "east",
      ["west", "north", "south"],
      "The red arrows cross Hudson Bay from its western shore to its eastern shore, each one pointing east, so the jet stream there flows from west to east. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-09-25.jpg" alt="Environment and Climate Change Canada jet stream map valid for September 25, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "For the arrows, judge only the region the question names."]);

E("sci-u1-jetchart-10", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for December 6, 2026?",
      "A",
      ["B", "C", "D"],
      "Area A sits on the dark blue pool over the Keewatin region, about -30 C or colder on the chart scale, the coldest shading under any letter on this chart. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-12-06.jpg" alt="Environment and Climate Change Canada jet stream map valid for December 6, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for December 6, 2026?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southern United States, sits on pale yellow shading, about 0 to 10 C on the chart scale. The other lettered areas are shaded cyan or blue, below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-12-06.jpg" alt="Environment and Climate Change Canada jet stream map valid for December 6, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the December 6, 2026 jet stream map?",
      "Freezing rain",
      ["Snow", "Rain", "Thunderstorms"],
      "Area C, over Alberta, sits in a cluster of triangle symbols. The legend across the top of the chart shows that triangles mean freezing rain. Snow crosses surround the cluster, but the symbols at C itself are triangles. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-12-06.jpg" alt="Environment and Climate Change Canada jet stream map valid for December 6, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "Compare all four lettered areas before you choose."]);

E("sci-u1-jetchart-10-l2", 1, ["SC10.6.5"], 2, "var", varset([
  function () {
    return mcq("Which description best matches the weather at area A on the December 6, 2026 jet stream map?",
      "Very cold, about -20 to -40 C, with snow",
      ["Very cold, about -20 to -40 C, with rain", "Cool, about 0 to -10 C, with snow", "Cold, about -10 to -20 C, and dry with clear skies"],
      "Area A sits on the dark blue pool over the Keewatin region, the coldest shading on the chart (the -20 to -40 C end of the scale), and cross symbols around it mean snow, as the legend shows. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-12-06.jpg" alt="Environment and Climate Change Canada jet stream map valid for December 6, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Area D sits beside a centre marked H 1029 on the December 6, 2026 jet stream map. What weather is the area near D most likely having?",
      "Fair and dry, under high pressure",
      ["Cloudy and wet, under high pressure", "Fair and dry, under low pressure", "Stormy and wet, under low pressure"],
      "The centre is marked H, a high pressure centre, and high pressure brings fair, dry weather as air sinks. The value 1029 is the centre's pressure in hectopascals. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-12-06.jpg" alt="Environment and Climate Change Canada jet stream map valid for December 6, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["A description has two parts: read the temperature from the scale, then the precipitation from the legend.", "H means high pressure and L means low pressure on this chart.", "High pressure usually means fair and dry; low pressure usually means cloudy and unsettled."]);

E("sci-u1-goes-01", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the clearest skies on this infrared satellite image (June 10, 2025)? The scale at the bottom of the image gives cloud top temperatures: green areas are warm ground with little cloud, white and grey are cloud, and orange, red and yellow mark the coldest, tallest storm cloud tops.",
      "B",
      ["A", "C", "D"],
      "Area B, over the central United States, is plain green, which means the warm ground shows through with little cloud. Areas A and D are covered with white and grey cloud, and area C sits at a storm cluster coloured orange and red. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2025-06-10.jpg" alt="GOES East infrared satellite image for June 10, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the tallest, thickest cloud on this infrared satellite image (June 10, 2025)? The scale at the bottom of the image gives cloud top temperatures: the colder the colour (orange, red, yellow), the taller and thicker the cloud.",
      "C",
      ["A", "B", "D"],
      "Area C sits at the storm cluster over Texas and the Gulf coast, coloured orange and red, the coldest cloud tops on the scale. Tall storm clouds have very cold tops because their tops reach high into the atmosphere. Area B is clear green and areas A and D have only white and grey cloud, whose tops are warmer and lower. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2025-06-10.jpg" alt="GOES East infrared satellite image for June 10, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Read the scale at the bottom of the image first: it is the key to every colour.", "Green means the warm ground is showing, so there is little cloud.", "Orange, red and yellow mean very cold cloud tops, which means tall storm cloud."]);

E("sci-u1-goes-02", 1, ["SC10.6.5"], 1, "gen", function () {
    return mcq("Which lettered area has the clearest skies on this infrared satellite image (July 19, 2025)? The scale at the bottom of the image gives cloud top temperatures: green areas are warm ground with little cloud, white and grey are cloud, and orange, red and yellow mark the coldest, tallest storm cloud tops.",
      "B",
      ["A", "C", "D"],
      "Area B, over the southeastern United States, is plain green, which means the warm ground shows through with little cloud. Area A is under grey cloud with a storm patch, area C sits in the large storm system over the central states, and area D has cloud swirls over the Atlantic. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2025-07-19.jpg" alt="GOES East infrared satellite image for July 19, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
}, ["Read the scale at the bottom of the image first: it is the key to every colour.", "Green means the warm ground is showing, so there is little cloud.", "Compare all four lettered areas before you choose."]);

E("sci-u1-goes-03", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the clearest skies on this infrared satellite image (January 9, 2026)? The scale at the bottom of the image gives cloud top temperatures: green areas are warm surface with little cloud, white and grey are cloud, and orange, red and yellow mark the coldest, tallest storm cloud tops.",
      "D",
      ["A", "B", "C"],
      "Area D, over the Atlantic Ocean, is plain green, which means little cloud and the warmer surface showing through. Area A sits in a large Pacific storm coloured yellow and orange, area B is under grey cloud, and area C sits in a storm band over Quebec coloured orange. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-01-09.jpg" alt="GOES East infrared satellite image for January 9, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the tallest, thickest cloud on this infrared satellite image (January 9, 2026)? The scale at the bottom of the image gives cloud top temperatures: the colder the colour (orange, red, yellow), the taller and thicker the cloud.",
      "A",
      ["B", "C", "D"],
      "Area A sits in the large storm off the British Columbia coast, coloured yellow, the coldest cloud tops on this image. Area C's storm band is orange, a step warmer on the scale, area B has only grey cloud, and area D is clear. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-01-09.jpg" alt="GOES East infrared satellite image for January 9, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Read the scale at the bottom of the image first: it is the key to every colour.", "Green means the warm surface is showing, so there is little cloud.", "Yellow is colder than orange on the scale, so yellow cloud tops are taller."]);

E("sci-u1-goes-04", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the clearest skies on this infrared satellite image (July 18, 2026)? The scale at the bottom of the image gives cloud top temperatures: green areas are warm ground with little cloud, white and grey are cloud, and orange, red and yellow mark the coldest, tallest storm cloud tops.",
      "B",
      ["A", "C", "D"],
      "Area B, over the central United States, is plain green, which means the warm ground shows through with little cloud. Area A sits at a storm patch over the northern Prairies, area C sits in the storm system over Quebec and Labrador, and area D is under grey cloud near Hudson Bay. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-07-18.jpg" alt="GOES East infrared satellite image for July 18, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the tallest, thickest cloud on this infrared satellite image (July 18, 2026)? The scale at the bottom of the image gives cloud top temperatures: the colder the colour (orange, red, yellow), the taller and thicker the cloud.",
      "C",
      ["A", "B", "D"],
      "Area C sits in the storm system over Quebec and Labrador, where the cloud tops are coloured yellow and orange, the coldest on this image. Area A's storm patch is only orange, area B is clear green, and area D has grey cloud with warmer tops. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-07-18.jpg" alt="GOES East infrared satellite image for July 18, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Read the scale at the bottom of the image first: it is the key to every colour.", "Green means the warm ground is showing, so there is little cloud.", "Orange, red and yellow mean very cold cloud tops, which means tall storm cloud."]);

E("sci-u1-goes-05", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the clearest skies on this infrared satellite image (December 15, 2026)? The scale at the bottom of the image gives cloud top temperatures: green areas are warm ground with little cloud, white and grey are cloud, and orange, red and yellow mark the coldest, tallest storm cloud tops.",
      "D",
      ["A", "B", "C"],
      "Area D, over the southwestern United States, is plain green, which means the warm ground shows through with little cloud. Area A sits in a Pacific storm, area B is under grey cloud beside a storm band, and area C sits in the large Atlantic storm. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-12-15.jpg" alt="GOES East infrared satellite image for December 15, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the tallest, thickest cloud on this infrared satellite image (December 15, 2026)? The scale at the bottom of the image gives cloud top temperatures: the colder the colour (orange, red, yellow), the taller and thicker the cloud.",
      "C",
      ["A", "B", "D"],
      "Area C sits in the large Atlantic storm, where the cloud tops reach the darkest red and black on the scale, the coldest tops on this image. Area A's Pacific storm reaches yellow and red, area B has an orange band beside grey cloud, and area D is clear. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-12-15.jpg" alt="GOES East infrared satellite image for December 15, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Read the scale at the bottom of the image first: it is the key to every colour.", "Green means the warm ground is showing, so there is little cloud.", "The darkest red and black on the scale are the coldest tops of all."]);
