/* Earth Systems 3209 bank module for the unified review app shell.
   Assembled by assemble-bank.py from banks/earth-3209/; edit the
   per-unit sources there, not this file. Entries register through
   the shell's E(id, unit, indicators, level, kind, gen). */

/* ----- bank-u1.js ----- */
// CRMARKS: es-u1-cr-q01=2
// CRMARKS: es-u1-cr-q02=2
// CRMARKS: es-u1-cr-q03=2
// CRMARKS: es-u1-cr-q04=2
// CRMARKS: es-u1-cr-q05=2
// CRMARKS: es-u1-cr-q06=2
// CRMARKS: es-u1-cr-q07=2
// CRMARKS: es-u1-cr-q08=2
// CRMARKS: es-u1-cr-q09=2
// CRMARKS: es-u1-cr-q10=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: es-u1-61-q01=2
// CRMARKS: es-u1-61-q02=2
// CRMARKS: es-u1-61-q03=2
// CRMARKS: es-u1-61-q04=2
// CRMARKS: es-u1-61-q05=2
// CRMARKS: es-u1-61-q06=2
// CRMARKS: es-u1-61-q08=2
// CRMARKS: es-u1-11-q01=2
// CRMARKS: es-u1-11-q02=2
// CRMARKS: es-u1-11-q03=2
// CRMARKS: es-u1-11-q04=3
// CRMARKS: es-u1-11-q05=2
// CRMARKS: es-u1-11-q06=3
// CRMARKS: es-u1-62-q01=2
// CRMARKS: es-u1-62-q02=2
// CRMARKS: es-u1-62-q03=2
// CRMARKS: es-u1-62-q04=2
// CRMARKS: es-u1-62-q05=2
// CRMARKS: es-u1-12-q01=2
// CRMARKS: es-u1-12-q02=2
// CRMARKS: es-u1-12-q03=2
// CRMARKS: es-u1-12-q04=2
// CRMARKS: es-u1-12-q05=4
// CRMARKS: es-u1-13-q01=2
// CRMARKS: es-u1-13-q02=2
// CRMARKS: es-u1-13-q03=2
// CRMARKS: es-u1-13-q04=2
// CRMARKS: es-u1-13-q05=2
// CRMARKS: es-u1-13-q07=2
// CRMARKS: es-u1-13-q08=2
// CRMARKS: es-u1-13-q09=2
// CRMARKS: es-u1-13-q10=2
// CRMARKS: es-u1-13-q11=2
// CRMARKS: es-u1-13-q12=2
// CRMARKS: es-u1-13-q13=2
// CRMARKS: es-u1-14-q01=2
// CRMARKS: es-u1-14-q03=2
// CRMARKS: es-u1-14-q04=2
// CRMARKS: es-u1-15-q01=2
// CRMARKS: es-u1-15-q02=2
// CRMARKS: es-u1-15-q03=2
// CRMARKS: es-u1-15-q04=2
// CRMARKS: es-u1-15-q05=2
// CRMARKS: es-u1-15-q06=2
// CRMARKS: es-u1-15-q07=2
// CRMARKS: es-u1-15-q08=2
// CRMARKS: es-u1-15-q09=2
// CRMARKS: es-u1-15-q10=2
// CRMARKS: es-u1-15-q11=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: es-u1-61-q01=a
// BIMODAL: es-u1-61-q02=a
// BIMODAL: es-u1-61-q03=a
// BIMODAL: es-u1-61-q04=a
// BIMODAL: es-u1-61-q05=a
// BIMODAL: es-u1-61-q06=a
// BIMODAL: es-u1-61-q08=a
// BIMODAL: es-u1-11-q01=a
// BIMODAL: es-u1-11-q02=a
// BIMODAL: es-u1-11-q03=a
// BIMODAL: es-u1-11-q04=a
// BIMODAL: es-u1-11-q05=a
// BIMODAL: es-u1-11-q06=b
// BIMODAL: es-u1-62-q01=a
// BIMODAL: es-u1-62-q02=a
// BIMODAL: es-u1-62-q03=a
// BIMODAL: es-u1-62-q04=a
// BIMODAL: es-u1-62-q05=a
// BIMODAL: es-u1-12-q01=a
// BIMODAL: es-u1-12-q02=a
// BIMODAL: es-u1-12-q03=a
// BIMODAL: es-u1-12-q04=a
// BIMODAL: es-u1-12-q05=b
// BIMODAL: es-u1-13-q01=a
// BIMODAL: es-u1-13-q02=a
// BIMODAL: es-u1-13-q03=a
// BIMODAL: es-u1-13-q04=a
// BIMODAL: es-u1-13-q05=a
// BIMODAL: es-u1-13-q07=a
// BIMODAL: es-u1-13-q08=a
// BIMODAL: es-u1-13-q09=a
// BIMODAL: es-u1-13-q10=a
// BIMODAL: es-u1-13-q11=a
// BIMODAL: es-u1-13-q12=a
// BIMODAL: es-u1-13-q13=a
// BIMODAL: es-u1-14-q01=a
// BIMODAL: es-u1-14-q03=a
// BIMODAL: es-u1-14-q04=a
// BIMODAL: es-u1-15-q01=a
// BIMODAL: es-u1-15-q02=a
// BIMODAL: es-u1-15-q03=a
// BIMODAL: es-u1-15-q04=a
// BIMODAL: es-u1-15-q05=a
// BIMODAL: es-u1-15-q06=a
// BIMODAL: es-u1-15-q07=a
// BIMODAL: es-u1-15-q08=a
// BIMODAL: es-u1-15-q09=a
// BIMODAL: es-u1-15-q10=a
// BIMODAL: es-u1-15-q11=a
// Earth Systems 3209, Unit 1: Introduction to Earth Science.
// Sources: NL public exams June/August 2006-2009 and the Dr Dean sample final
// (items carried verbatim, house fixes only); the Woodland workbook Unit 1
// (reviewed only to gauge the expected depth and range of treatment;
// all items written new for this app); fresh items authored to the
// curriculum guide
// elaborations for indicators the exams reach thinly (EA12.6.2, EA12.1.4) or
// not at all. Unit 1 is mid-course scope only: no postMid or preFinal flags.

// EA12.6.1 Describe at least two aspects of Earth science that make it different from other sciences
// Source: June 2007 public exam, item 1.
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: es-u1-15-q12
// CONTEXT: es-u1-cr-q07
E("es-u1-61-q01",1,["EA12.6.1"],1,"var",varset([function(){return mcq("Which branch of earth science studies the salinity of marine environments?","oceanography",["astronomy","geology","meteorology"],"Oceanography is the study of the oceans, including the composition and movements of sea water; salinity is a property of sea water.",{});}]),["Salinity is a property of ocean water."]);

// Source: June 2008 public exam, item 2.
E("es-u1-61-q02",1,["EA12.6.1"],1,"var",varset([function(){return mcq("Which branch of earth science involves the analysis of earthquake waves?","seismology",["hydrology","mineralogy","volcanology"],"Seismology is the study of earthquakes and the seismic waves they generate, so earthquake waves are analysed by seismologists.",{});}]),["The prefix comes from the Greek word for shaking."]);

// Source: June 2009 public exam, item 2.
E("es-u1-61-q03",1,["EA12.6.1"],1,"var",varset([function(){return mcq("Which branch of Earth Science studies the arrangement of atoms in minerals?","crystallography",["geomorphology","hydrology","petrology"],"Crystallography studies how atoms are arranged in minerals, which determines their crystal form and properties. It is one of the specialized fields listed in the curriculum guide for this indicator.",{});}]),["Think of the crystal structure of a mineral."]);

// Source: August 2006 public exam, item 1.
E("es-u1-61-q04",1,["EA12.6.1"],1,"var",varset([function(){return mcq("In which branch of Earth Science is ancient life studied?","paleontology",["climatology","meteorology","volcanology"],"Paleontology is the study of ancient life, chiefly through the fossil record; it links Earth science to biology.",{});}]),["Fossils are the main evidence used."]);

// Source: August 2007 public exam, item 1.
E("es-u1-61-q05",1,["EA12.6.1"],1,"var",varset([function(){return mcq("Which branch of Earth Science studies the composition of extrusive igneous rocks?","volcanology",["hydrology","oceanography","paleontology"],"Extrusive igneous rocks form from lava erupted at the surface, so their composition is studied within volcanology, the study of volcanic activity.",{});}]),["Extrusive rocks come from volcanoes."]);

// Source: August 2008 public exam, item 2.
E("es-u1-61-q06",1,["EA12.6.1"],1,"var",varset([function(){return mcq("Which branch of earth science is studied when a geologist and biologist work together?","paleontology",["astronomy","meteorology","mineralogy"],"Paleontology studies ancient life through fossils, so it sits where geology meets biology: the geologist supplies the rock record and the biologist the knowledge of living things. Earth science routinely draws on the other sciences in this way.",{});}]),["Which field deals with life in the rock record?"]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.6.1.
E("es-u1-61-q07",1,["EA12.6.1"],2,"var",varset([function(){return mcq("Which statement describes an aspect of Earth science that makes it different from the other sciences?","It draws on all of the other sciences to help explain Earth's environment.",["It relies only on direct observation of Earth's interior.","It is carried out entirely within a laboratory setting.","It explains present-day processes without reference to the past."],"Earth science is built from the other sciences: it uses physics, chemistry, biology, astronomy and mathematics together to understand Earth's environment, rather than standing apart from them.",{});}]),["Think about how many other sciences feed into the study of Earth."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.6.1.
E("es-u1-61-q08",1,["EA12.6.1"],1,"var",varset([function(){return mcq("Earth science differs from many other sciences in that its explanations must account for","events sequenced over vast amounts of geologic time",["the behaviour of materials at extremely high speeds","the interactions of subatomic particles in isolation","the growth of organisms over a single lifetime"],"Earth science requires consideration of vast amounts of time: events must be placed in sequence (chronology) and assigned ages across billions of years of Earth history, a demand few other sciences share.",{});}]),["Earth history runs to billions of years."]);

// EA12.1.1 Describe the four stages of the nebular hypothesis that led to the formation of our solar system
// Source: June 2006 public exam, item 2.
E("es-u1-11-q01",1,["EA12.1.1"],1,"var",varset([function(){return mcq("According to modern theory, approximately how many years ago did the solar nebula form?","5 billion",["20 billion","250 million","600 million"],"The solar nebula, the cloud of dust and gas from which the solar system formed, began to contract approximately 5 billion years ago.",{});}]),["The workbook dates stage 1 of the nebular hypothesis to about this long ago."]);

// Source: June 2007 public exam, item 2.
E("es-u1-11-q02",1,["EA12.1.1"],1,"var",varset([function(){return mcq("Which theory describes the origin of the solar system?","Nebular theory",["Big Bang theory","Catastrophism","Evolution"],"The Nebular theory describes the formation of the solar system from a rotating cloud of dust and gas. The Big Bang theory addresses the origin of the universe as a whole, a much larger question.",{});}]),["The name comes from the Latin word for cloud."]);

// Source: June 2009 public exam, item 6.
E("es-u1-11-q03",1,["EA12.1.1"],1,"var",varset([function(){return mcq("What refers to the process by which the solar system forms from dust and gases in space?","nebular hypothesis",["accretion","differentiation","segregation"],"The nebular hypothesis is the process by which the solar system formed from a cloud of dust and gases in space. Accretion is one step within it, when particles collided and stuck together to build the planets.",{});}]),["It is named for the cloud the solar system formed from."]);

// Source: Sample final exam, item 2.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The four panels are the Nebular Hypothesis in its taught order; reading the figure and recognizing the canonical sequence is the section's standard exercise.
// LEVELBASIS: es-u1-11-q04=reading the taught Nebular Hypothesis sequence off the panel figure
E("es-u1-11-q04",1,["EA12.1.1"],2,"var",varset([function(){var q=mcq("Which sequence of events produced the solar system according to the Nebular Hypothesis?","C, A, B, D",["A, B, D, C","A, D, C, B","C, B, D, A"],"Panel C shows the nebula contracting, with arrows pointing inward. In panel A the cloud is rotating and flattening, with material concentrating at the centre where the sun forms. Panels B and D then show the flattened disk, in which the remaining material collected and accreted into planets.",{});q.figure="<img src=\"banks/earth-3209/assets/u1-11-final-02.png\" alt=\"Four panels labelled A, B, C and D showing stages in the formation of the solar system: A is a bright rotating flattened cloud, B is a ringed disk seen at an angle, C is a cloud with arrows pointing inward, and D is a ringed disk seen from above with a bright centre.\">";return q;}]),["Start with the panel whose arrows point inward."]);

// Source: Authored for this bank from the four stages as set out in the Woodland workbook, Unit 1, Lesson 2.
E("es-u1-11-q05",1,["EA12.1.1"],2,"var",varset([function(){return mcq("According to the solar nebular hypothesis, what happens during the third stage of the solar system's formation?","Particles in the cooling disk collide and accrete to form the planets and moons",["The cloud of dust and gas begins to contract under its own gravity","Material concentrates at the centre of the disk and heats up to form the sun","Solar winds sweep the remaining debris out of the disk into space"],"In stage 1 the nebula contracts under gravity and rotates faster; in stage 2 material concentrates at the centre and forms the sun, leaving a flattened disk; in stage 3 the disk cools and its particles collide and accrete into planets and moons; in stage 4 solar winds clear the remaining debris.",{});}]),["Stage 3 is where the planets themselves are built."]);

// Source: Rewritten from the Woodland workbook, Unit 1, Lesson 2, Sample Problem 1, whose printed options were not recoverable.
E("es-u1-11-q06",1,["EA12.1.1"],2,"var",varset([function(){return mcq("Which sequence correctly orders the stages of the solar nebular hypothesis from first to last?","the nebula contracts and rotates; the disk flattens and the sun forms; particles accrete into planets; debris is swept away",["the disk flattens and the sun forms; the nebula contracts and rotates; particles accrete into planets; debris is swept away","the nebula contracts and rotates; particles accrete into planets; the disk flattens and the sun forms; debris is swept away","debris is swept away; the nebula contracts and rotates; the disk flattens and the sun forms; particles accrete into planets"],"The stages run in order: the nebula contracts under gravity and spins faster; rotation flattens it into a disk while material concentrated at the centre forms the sun; particles in the cooling disk collide and accrete into planets; finally, solar winds sweep away most of the remaining debris.",{});}]),["Nothing can be swept away until the planets exist."]);
// Source: Authored for this bank for EA12.1.1. Harvest item H-1 from the November 17, 2026 audit of the Earth Systems 2021 classroom folder; written new for this app, no source wording used.
E("es-u1-11-q07",1,["EA12.1.1"],1,"var",varset([function(){return mcq("Astronomers describe a planet orbiting a distant star. Its distance from the star is such that its surface temperature would allow water to remain liquid. Which conclusion about this planet is correct?","It is in the habitable zone, where a planet's surface can hold liquid water",["It is in the habitable zone, where a planet sits close enough to melt rock","It is in the accretion zone, where a planet's surface can hold liquid water","It is in the nebular zone, where planets first formed from dust and gas"],"The habitable zone is the range of distances from a star at which a planet's surface temperature allows liquid water to exist. This planet, at a distance where water can stay liquid, orbits within that zone: it is neither so close that its water would boil away nor so far out that its water would freeze.",{});}]),["The zone in question is defined by liquid water."]);
// Source: Authored for this bank for EA12.1.1. Harvest item H-2 from the November 17, 2026 audit of the Earth Systems 2021 classroom folder; written new for this app, no source wording used.
E("es-u1-11-q08",1,["EA12.1.1"],1,"var",varset([function(){return mcq("Which statement correctly distinguishes the Big Bang theory from the nebular hypothesis?","The Big Bang theory explains the origin of the universe; the nebular hypothesis explains the origin of the solar system",["The Big Bang theory explains the origin of the solar system; the nebular hypothesis explains the origin of the universe","The Big Bang theory explains the origin of planet Earth; the nebular hypothesis explains the origin of the universe","The Big Bang theory explains the origin of the universe; the nebular hypothesis explains the origin of Earth's layers"],"The two theories answer questions at different scales. The Big Bang theory addresses the origin of the universe as a whole, while the nebular hypothesis describes how our solar system formed from a contracting, spinning cloud of dust and gas.",{});}]),["One theory works at the scale of the universe; the other at the scale of a single solar system."]);

// EA12.6.2 Explain the roles of evidence, theories and paradigms in the development of scientific knowledge
// Source: June 2008 public exam, item 1.
E("es-u1-62-q01",1,["EA12.6.2"],1,"var",varset([function(){return mcq("Which refers to a well tested and widely accepted explanation of observed natural phenomena?","theory",["hypothesis","law","paradigm"],"A theory is an explanation of natural phenomena that has been well tested and is widely accepted. A hypothesis is still untested, and a law describes what happens rather than explaining it.",{});}]),["It has survived extensive testing."]);

// Source: June 2009 public exam, item 1.
E("es-u1-62-q02",1,["EA12.6.2"],1,"var",varset([function(){return mcq("What is an untested explanation of a naturally occurring phenomenon?","hypothesis",["fact","law","theory"],"A hypothesis is a preliminary, untested explanation proposed for an observed phenomenon; it must go through extensive testing before it can be accepted.",{});}]),["It comes before testing in the development of scientific knowledge."]);

// Source: August 2008 public exam, item 1.
E("es-u1-62-q03",1,["EA12.6.2"],1,"var",varset([function(){return mcq("Which is a formal statement in which a natural phenomena is described under given conditions?","law",["evidence","hypothesis","paradigm"],"A scientific law is a formal statement describing how nature behaves under given conditions, generalized from observations and experiments with no known deviation.",{});}]),["It describes behaviour rather than explaining it."]);

// Source: Rewritten from the Woodland workbook, Unit 1, Lesson 1, Sample Problem 5.
E("es-u1-62-q04",1,["EA12.6.2"],2,"var",varset([function(){return mcq("Which scientific concept has the highest degree of certainty?","law",["hypothesis","observation","theory"],"A law is a generalization about the behaviour of nature from which there has been no known deviation after numerous observations and experiments, so it carries the highest degree of certainty of the four. A theory, however well tested, remains an explanation that new evidence could revise.",{});}]),["Which one has never been observed to fail?"]);

// Source: Authored for this bank from the curriculum guide's STSE component for EA12.6.2, The Search for Other Solar Systems.
E("es-u1-62-q05",1,["EA12.6.2"],2,"var",varset([function(){return mcq("Astronomers once assumed that other solar systems would be arranged much like our own. Observations of newly discovered solar systems show arrangements the accepted explanation cannot account for. What is the most likely result?","The explanation is revised, or replaced as a new paradigm develops",["The new observations are set aside because the explanation is already accepted","The explanation immediately becomes a scientific law","The observations are repeated until they agree with the explanation"],"Evidence is the test of a theory. When observations accumulate that an accepted explanation cannot account for, scientists revise the explanation, and a sufficiently different replacement amounts to a new paradigm. This is the situation the search for other solar systems created for the nebular model.",{});}]),["Evidence outranks an accepted explanation."]);

// EA12.1.2 Describe the formation and segregation of Earth layers
// Source: June 2006 public exam, item 9.
E("es-u1-12-q01",1,["EA12.1.2"],2,"var",varset([function(){var q=mcq("Which factors contribute to the unique composition of D?","radioactive decay and gravitational forces",["geothermal energy and accretion","geothermal energy and gravitational forces","radioactive decay and accretion"],"Layer D is the inner core. Heat from radioactive decay helped melt the young Earth's interior, and gravitational forces then pulled the dense elements, nickel and iron, toward the centre, giving the inner core its unique composition.",{});q.figure="<img src=\"banks/earth-3209/assets/u1-13-jun06-08.png\" alt=\"Cross-section diagram of Earth's interior with four labelled regions: A in the upper mantle just below the crust, B the mantle, C the outer core and D the inner core at the centre.\">";return q;}]),["D is the layer at Earth's centre."]);

// Source: Sample final exam, item 3.
E("es-u1-12-q02",1,["EA12.1.2"],1,"var",varset([function(){return mcq("Which is an internal heat source that contributed to Earth's layered structure?","radioactive decay",["convection currents","hot spots","seismic waves"],"Radioactive decay inside the young Earth released heat that helped melt its interior; once molten, the material could segregate by density into layers. Convection currents and hot spots are results of the internal heat, not sources of it.",{});}]),["The layering required the interior to melt first."]);

// Source: Sample final exam, item 5.
E("es-u1-12-q03",1,["EA12.1.2"],2,"var",varset([function(){return mcq("Which processes are responsible for Earth's layers? 1. Heat from particle collisions 2. Regional metamorphism 3. Gravitational forces 4. Compaction and cementation","1 and 3",["1 and 2","3 and 2","3 and 4"],"Heat from particle collisions (with radioactive decay) melted the young Earth's interior, and gravitational forces then sorted the molten material by density: dense nickel and iron sank to the centre while lighter rock rose. Regional metamorphism and compaction and cementation act on rocks at or near the surface and did not create the layers.",{});}]),["One process supplied the heat; the other did the sorting."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.1.2.
E("es-u1-12-q04",1,["EA12.1.2"],1,"var",varset([function(){return mcq("What first had to happen to the young Earth before its materials could separate into layers?","Its interior had to melt from heat generated inside it",["Its surface had to cool into a solid crust of rock","Its oceans had to condense from water vapour in the air","Its atmosphere had to form from volcanic gases"],"Segregation is a sorting of material by density, and solid rock cannot sort itself. Heat from particle collisions and the decay of radioactive elements first melted the interior; only then could gravity pull dense material toward the centre and force lighter material upward.",{});}]),["Density sorting needs material that can move."]);

// Source: Authored for this bank, applying the segregation model of the August 2008 and sample final exams to a new case.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. A planet that never melted could not segregate: the key is the section's standard account of differentiation, and the other options fail on their face.
// LEVELBASIS: es-u1-12-q05=the taught differentiation account: no melting, no segregation
E("es-u1-12-q05",1,["EA12.1.2"],2,"var",varset([function(){return mcq("A newly discovered planet is found to have the same composition throughout its interior, with dense iron-rich material still present near its surface. Which statement best explains the planet's structure?","Its interior never melted, so segregation by density could not occur",["Its gravity is too weak to hold an atmosphere in place","Its core cooled and solidified before its mantle formed","Its layers were mixed together by the impact that formed it"],"Segregation requires a molten interior: heat melts the planet, gravity sinks the dense material and floats the light material, and layers result. A planet whose interior never melted keeps the unsorted composition it formed with, dense material near the surface included.",{});}]),["Work through what segregation needs in order to happen."]);

// EA12.1.3 Identify the various Earth layers
// Source: June 2006 public exam, item 7.
E("es-u1-13-q01",1,["EA12.1.3"],2,"var",varset([function(){return mcq("Which best explains the difference in density between the inner core and the lithosphere?","composition",["crystallization","porosity","thickness"],"The inner core is far denser than the lithosphere because of what each is made of: segregation concentrated dense nickel and iron at the centre, while the lithosphere is made of much lighter rock.",{});}]),["Think about what each layer is made of."]);

// Source: June 2006 public exam, item 8.
E("es-u1-13-q02",1,["EA12.1.3"],1,"var",varset([function(){var q=mcq("Which layer contains the asthenosphere?","A",["B","C","D"],"The asthenosphere is the weak, plastic upper part of the mantle, in the zone labelled A on the diagram, directly below the crust.",{});q.figure="<img src=\"banks/earth-3209/assets/u1-13-jun06-08.png\" alt=\"Cross-section diagram of Earth's interior with four labelled regions: A in the upper mantle just below the crust, B the mantle, C the outer core and D the inner core at the centre.\">";return q;}]),["The asthenosphere is part of the upper mantle."]);

// Source: June 2007 public exam, item 8.
E("es-u1-13-q03",1,["EA12.1.3"],1,"var",varset([function(){var q=mcq("In the diagram below, which layer represents Earth's outer core?","C",["A","B","D"],"Reading from the surface inward, the labels are A the crust, B the mantle, C the outer core and D the inner core, so the outer core is C.",{});q.figure="<img src=\"banks/earth-3209/assets/u1-13-jun07-08.png\" alt=\"Cross-section diagram of Earth's interior with four labelled regions: A the crust, B the mantle, C the outer core and D the inner core at the centre.\">";return q;}]),["The outer core is the ring immediately around the centre."]);

// Source: June 2008 public exam, item 8.
E("es-u1-13-q04",1,["EA12.1.3"],1,"var",varset([function(){return mcq("Which of Earth's layers is thinnest?","crust",["inner core","lithosphere","mantle"],"The crust is Earth's thinnest layer: about 5 km thick under the oceans and 30 to 40 km thick under the continents, a small fraction of the roughly 100 km lithosphere and of the mantle below it.",{});}]),["It is the layer we live on."]);

// Source: June 2008 public exam, item 34.
E("es-u1-13-q05",1,["EA12.1.3"],1,"var",varset([function(){return mcq("Which layer of Earth is composed of solid iron and nickel?","inner core",["crust","mantle","outer core"],"The inner core is composed of solid iron and nickel; the outer core has the same composition but is liquid, melted by the same heat and kept liquid at lower pressure.",{});}]),["Pressure at the centre keeps it solid despite the heat."]);

// Source: June 2009 public exam, item 12.
E("es-u1-13-q06",1,["EA12.1.3"],2,"var",varset([function(){return mcq("Which is the most accurate statement about Earth's interior?","pressure within the mantle increases with depth",["mantle is molten rock","outer core is under the greatest pressure","temperature decreases toward Earth's centre"],"Pressure, density and temperature all increase with depth inside Earth, so pressure within the mantle increases with depth. The mantle is solid (though it can flow slowly), the greatest pressure is at the centre in the inner core, and temperature rises toward the centre.",{});}]),["Consider how each property changes as depth increases."]);

// Source: June 2009 public exam, item 36.
E("es-u1-13-q07",1,["EA12.1.3"],1,"var",varset([function(){return mcq("What is the name of the boundary between the mantle and crust?","Mohorovicic Discontinuity",["Gutenberg Discontinuity","Lehman Discontinuity","Repetti Discontinuity"],"The boundary between the crust and the mantle is the Mohorovicic Discontinuity, or Moho, recognized by the sudden increase in seismic wave velocity where the denser mantle begins.",{});}]),["It is usually shortened to the Moho."]);

// Source: June 2009 public exam, item 42.
E("es-u1-13-q08",1,["EA12.1.3"],2,"var",varset([function(){return mcq("Seismic evidence supporting the idea that a portion of Earth's core is liquid, is the observation that which type of waves will not pass through the core?","secondary",["long","primary","tsunami"],"Secondary (S) waves cannot travel through liquid, and they do not pass through the core; their absence beyond the core is the evidence that the outer core is liquid. Primary (P) waves are slowed and bent there but do get through.",{});}]),["One wave type is stopped by liquid."]);

// Source: August 2006 public exam, item 9.
E("es-u1-13-q09",1,["EA12.1.3"],1,"var",varset([function(){return mcq("Which layer of Earth is relatively weak and flows like plastic?","asthenosphere",["crust","inner core","lower mantle"],"The asthenosphere, the upper part of the mantle, is relatively weak and flows like plastic over geologic time, which is what allows the rigid plates above it to move.",{});}]),["It is the layer the plates rest on."]);

// Source: August 2006 public exam, item 10.
E("es-u1-13-q10",1,["EA12.1.3"],1,"var",varset([function(){var q=mcq("Which layer of Earth's interior shown below consists of molten nickel and iron?","C",["A","B","D"],"On the diagram, A is the crust, B the mantle, C the outer core and D the inner core. The outer core, C, is the layer of molten (liquid) nickel and iron.",{});q.figure="<img src=\"banks/earth-3209/assets/u1-13-aug06-10.png\" alt=\"Quarter cross-section diagram of Earth's interior with four labelled bands: A the thin crust at the outside, B the mantle, C the outer core and D the inner core at the centre.\">";return q;}]),["Molten means liquid; only one core layer is liquid."]);

// Source: August 2007 public exam, item 7.
E("es-u1-13-q11",1,["EA12.1.3"],2,"var",varset([function(){var q=mcq("Which layers of Earth have fluid properties?","B and C",["A and C","A and D","B and D"],"B is the mantle, which is solid but flows slowly (its asthenosphere behaves like plastic), and C is the outer core, which is liquid; both have fluid properties. A, the crust, and D, the inner core, are rigid solids.",{});q.figure="<img src=\"banks/earth-3209/assets/u1-13-aug07-07.png\" alt=\"Cross-section diagram of Earth's interior with four labelled regions: A the crust, B the mantle, C the outer core and D the inner core at the centre.\">";return q;}]),["One is a true liquid; the other is a solid that can flow."]);

// Source: August 2008 public exam, item 7.
E("es-u1-13-q12",1,["EA12.1.3"],2,"var",varset([function(){return mcq("Which best describes continental crust?","35-40 kilometres thick; lower density than ocean crust",["7 kilometres thick; higher density than ocean crust","7 kilometres thick; lower density than ocean crust","35-40 kilometres thick; higher density than ocean crust"],"Continental crust is thick (about 35 to 40 km) but made of lower-density rock, while oceanic crust is thin (about 5 to 7 km) and denser. The thickness figures rule out the 7 km options, and the density comparison rules out the remaining one.",{});}]),["Compare both the thickness and the density."]);

// Source: August 2008 public exam, item 8.
E("es-u1-13-q13",1,["EA12.1.3"],1,"var",varset([function(){return mcq("Which is the correct sequence of Earth's layers from the surface to the center?","crust - mantle - outer core - inner core",["crust - inner core - outer core - mantle","mantle - crust - inner core - outer core","mantle - outer core - inner core - crust"],"From the surface to the center, Earth's layers are the crust, the mantle, the outer core and the inner core.",{});}]),["Start at the surface and work inward."]);

// EA12.1.4 Identify that Earth is a dynamic planet
// Source: June 2006 public exam, item 56.
E("es-u1-14-q01",1,["EA12.1.4"],2,"var",varset([function(){return mcq("Which best compares oxygen concentration in Earth's atmosphere over time?","low in the Precambrian and high in the Cenozoic",["high in the Precambrian and high in the Cenozoic","high in the Precambrian and low in the Cenozoic","low in the Precambrian and low in the Cenozoic"],"Earth's atmosphere has changed over geologic time: oxygen was scarce through the long Precambrian, then built up as photosynthetic life spread, reaching high levels by the Cenozoic. A planet whose air itself changes is a dynamic, evolving planet. (The paper's two-column table options are rendered here as text.)",{});}]),["Free oxygen only appeared after photosynthetic life evolved."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.1.4.
E("es-u1-14-q02",1,["EA12.1.4"],1,"var",varset([function(){return mcq("Which statement best describes Earth as a dynamic planet?","Earth is constantly changing, at times slowly and at other times very rapidly",["Earth's surface features have remained unchanged for billions of years","Earth changes only during rare catastrophic events","Earth's interior is completely solid and inactive"],"Earth is an evolving planet: many processes are at work in its evolution, changing it slowly over millions of years and at other times rapidly, through events such as earthquakes, volcanoes and landslides.",{});}]),["Dynamic means ever changing."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.1.4.
E("es-u1-14-q03",1,["EA12.1.4"],2,"var",varset([function(){return mcq("Which pair of changes best shows that Earth changes at very different rates?","a mountain range rising over millions of years; a landslide burying a road in minutes",["a volcano erupting in a single day; an earthquake striking without warning","continents drifting centimetres per year; a glacier advancing metres per year","sediment settling on a lake bottom; a delta growing at a river mouth"],"The first pair spans the full range of rates: mountain building driven by plate movement takes millions of years, while a landslide reshapes a slope in minutes. Each other pair groups two changes that happen at similar rates, both fast or both slow.",{});}]),["Look for one very slow change paired with one very fast one."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.1.4.
E("es-u1-14-q04",1,["EA12.1.4"],2,"var",varset([function(){return mcq("The slow movement of Earth's crustal plates is directly responsible for which set of changes?","earthquakes, volcanic eruptions and the building of mountain ranges",["the daily tides, ocean currents and the water cycle","the seasons, the phases of the moon and eclipses","weathering of rock, soil formation and erosion by rivers"],"Where crustal plates meet, their movement produces earthquakes and volcanic eruptions and crumples rock into mountain ranges; these plate-driven changes are the clearest evidence that Earth is a dynamic planet.",{});}]),["The guide connects plate movement to processes at plate boundaries."]);

// EA12.1.5 Recognize that Earth processes operate within spheres
// Source: June 2006 public exam, item 10.
E("es-u1-15-q01",1,["EA12.1.5"],1,"var",varset([function(){return mcq("Which explains the origin of the hydrosphere?","volcanic outgassing",["comet impact","glacial melting","meteorite impact"],"Water vapour was among the gases released from Earth's interior by volcanic outgassing; as Earth cooled, the vapour condensed and collected to form the hydrosphere.",{});}]),["The same process also produced the atmosphere."]);

// Source: June 2007 public exam, item 7.
E("es-u1-15-q02",1,["EA12.1.5"],1,"var",varset([function(){return mcq("Which sphere includes groundwater?","hydrosphere",["atmosphere","biosphere","lithosphere"],"The hydrosphere includes all of Earth's water, surface and subsurface, so groundwater stored in rock and soil below the surface belongs to it.",{});}]),["Groundwater is still water."]);

// Source: June 2008 public exam, item 9.
E("es-u1-15-q03",1,["EA12.1.5"],1,"var",varset([function(){return mcq("Which formed as a result of volcanic outgassing?","the atmosphere and hydrosphere",["the biosphere and hydrosphere","the biosphere and lithosphere","the lithosphere and atmosphere"],"Volcanic outgassing released the gases that became the atmosphere and the water vapour that condensed to become the hydrosphere; the lithosphere had already formed by segregation, and life (the biosphere) came much later.",{});}]),["Outgassing supplied gases and water vapour."]);

// Source: June 2009 public exam, item 7.
E("es-u1-15-q04",1,["EA12.1.5","EA12.5.6"],2,"var",varset([function(){return mcq("Which spheres are interacting when a green plant absorbs carbon dioxide for photosynthesis?","atmosphere and biosphere",["atmosphere and geosphere","biosphere and hydrosphere","geosphere and hydrosphere"],"The carbon dioxide comes from the atmosphere, and the plant is part of the biosphere, so photosynthesis is an interaction between the atmosphere and the biosphere.",{});}]),["Name the sphere the gas comes from and the sphere the plant belongs to."]);

// Source: June 2009 public exam, item 9.
E("es-u1-15-q05",1,["EA12.1.5"],1,"var",varset([function(){return mcq("Which is the largest reservoir of fresh water on Earth?","glaciers",["groundwater","oceans","rivers"],"Most of Earth's fresh water is locked up in glaciers and ice caps, more than in groundwater, lakes and rivers combined. The oceans hold far more water overall, but it is salt water.",{});}]),["The question asks about fresh water, not all water."]);

// Source: June 2009 public exam, item 57.
E("es-u1-15-q06",1,["EA12.1.5"],2,"var",varset([function(){return mcq("Which gas in our atmosphere increased as a result of the evolution of plant life on Earth?","oxygen",["argon","carbon dioxide","sulfur dioxide"],"Photosynthesis by plant life releases oxygen, and as plants spread, oxygen built up in the atmosphere over geologic time; the early atmosphere had contained almost none.",{});}]),["Photosynthesis takes in one gas and releases another."]);

// Source: August 2006 public exam, item 7.
E("es-u1-15-q07",1,["EA12.1.5"],1,"var",varset([function(){return mcq("Which sphere of Earth contains all life?","biosphere",["atmosphere","geosphere","hydrosphere"],"The biosphere is the sphere of life, extending through parts of the atmosphere, hydrosphere and geosphere wherever organisms live.",{});}]),["The prefix bio- means life."]);

// Source: August 2008 public exam, item 57.
E("es-u1-15-q08",1,["EA12.1.5","EA12.5.6"],2,"var",varset([function(){return mcq("Which process shows a direct link between the atmosphere and the geosphere?","volcanic outgassing",["ground water pollution","ozone depletion","photosynthesis"],"In volcanic outgassing, gases from the geosphere (Earth's interior and its volcanoes) pass directly into the atmosphere; it is the process that built the atmosphere in the first place.",{});}]),["One process moves material from solid Earth into the air."]);

// Source: August 2009 public exam, item 3.
E("es-u1-15-q09",1,["EA12.1.5"],2,"var",varset([function(){return mcq("Based on the Solar Nebular Hypothesis, which occurred first?","geosphere",["atmosphere","biosphere","hydrosphere"],"The spheres formed in order: the geosphere first, as the solid Earth accreted and segregated, then the atmosphere from outgassing, then the hydrosphere as water vapour condensed, and the biosphere last of all.",{});}]),["The solid Earth had to exist before it could release gases."]);

// Source: August 2009 public exam, item 7.
E("es-u1-15-q10",1,["EA12.1.5"],1,"var",varset([function(){return mcq("Which of Earth's spheres includes rocks and minerals?","geosphere",["atmosphere","biosphere","hydrosphere"],"The geosphere is the solid Earth, from the core to the surface, so rocks and minerals belong to it.",{});}]),["The prefix geo- refers to the solid Earth."]);

// Source: Sample final exam, item 4.
E("es-u1-15-q11",1,["EA12.1.5"],1,"var",varset([function(){return mcq("Which represents the entire Earth from the core to the surface?","geosphere",["asthenosphere","crust","mantle"],"The geosphere is the entire solid Earth from the core to the surface; the crust, mantle and asthenosphere are each only one part of it.",{});}]),["One option names the whole solid Earth, not a layer of it."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.1.5, which uses a volcanic eruption as its example of spheres interacting.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Every option is the same sentence with the spheres rotated; the item is decided by the one taught observation that the event begins in the geosphere.
// LEVELBASIS: es-u1-15-q12=one taught observation: the event originates in the geosphere
E("es-u1-15-q12",1,["EA12.1.5","EA12.5.6"],2,"var",varset([function(){return mcq("A volcanic eruption pours lava over farmland, releases gases and ash that dim sunlight for weeks, and sends ash-laden runoff into a nearby river. Which statement correctly identifies the interactions?","The geosphere interacts with the atmosphere, the biosphere and the hydrosphere.",["The hydrosphere interacts with the geosphere, the biosphere and the atmosphere.","The atmosphere interacts with the geosphere, the hydrosphere and the biosphere.","The biosphere interacts with the atmosphere, the geosphere and the hydrosphere."],"The eruption originates in the geosphere. Its gases and ash enter the atmosphere, its lava destroys living farmland in the biosphere, and its runoff enters the river in the hydrosphere, so one geosphere event interacts with all three other spheres.",{});}]),["Start from the sphere where the event begins."]);

// Constructed response. Official items carry their grading-standard schemes.
// EA12.1.1
// Source: June 2008 public exam, item 62(a), 2 marks; marking points from the official grading standards.
E("es-u1-cr-q01",1,["EA12.1.1"],2,"var",varset([function(){return textq("Briefly describe the evolution of our solar system according to the solar nebular hypothesis.",["a rotating cloud of gas and dust contracts under gravity","the material flattens into a disk as rotation speeds up","a protosun forms at the centre and proto-planets form in the disk","remaining dust and gases are swept away by solar winds"],"<b>Model answer:</b> A huge rotating cloud of dust and gases began to contract under gravity toward its centre. As the material contracted it rotated faster and faster, which flattened it into a disk shape. Material concentrated in the centre formed the protosun, which eventually became the sun, while the remaining material in the flattened disk accreted to form the planets. In time, most of the remaining debris was added to the planets or swept out into space by solar winds.<br><br><b>Marking points (2 marks):</b> 0.5 mark for the rotating mass of gases contracting under gravity; 0.5 mark for the material flattening into a disk; 0.5 mark for the protosun forming at the centre and proto-planets forming in the disk; 0.5 mark for the remaining dust and gases being swept away by solar winds.",{});}]),["Name the four stages in order."]);

// Source: August 2006 public exam, item 61(a), 2 marks; model answer from the official grading standards.
E("es-u1-cr-q02",1,["EA12.1.1"],2,"var",varset([function(){return textq("The Orion nebula is a cloud of dust and gas in space. Explain how this nebula could form a solar system similar to the one in which we live.",["the cloud contracts toward its centre and rotates faster","the material flattens into a disk with a protosun at its centre","the remaining material in the disk accretes to form planets"],"<b>Model answer:</b> The nebular hypothesis explains how such a cloud forms a solar system. The huge rotating cloud of dust and gases begins to contract toward its centre; as it contracts it rotates faster and faster, flattening into a disk. The material concentrated in the centre forms a protosun, which eventually becomes a sun. The remaining material within the flattened disk accretes to form planets, and in time most leftover debris is added to the planets or swept out into space by solar winds.<br><br><b>Marking points (2 marks):</b> award the 2 marks across that sequence, contraction and faster rotation, flattening into a disk, protosun at the centre, and accretion of the remaining material into planets.",{});}]),["Apply the nebular hypothesis stage by stage."]);

// EA12.6.2
// Source: Authored for this bank from the Woodland workbook, Unit 1, Lesson 1, definitions and the curriculum guide's STSE component for EA12.6.2.
E("es-u1-cr-q03",1,["EA12.6.2"],2,"var",varset([function(){return textq("Explain how a hypothesis can develop into a theory, and describe what could cause an accepted theory to be replaced by a new paradigm.",["a hypothesis that survives extensive testing, with competing hypotheses eliminated, becomes a theory","accumulated evidence that a theory cannot explain can force its replacement by a new paradigm"],"<b>Model answer:</b> A hypothesis is a preliminary, untested explanation of an observation. If it goes through extensive testing and scrutiny and the competing hypotheses are eliminated, it can be accepted as a scientific theory, an explanation that accounts for the observed facts. A theory is still tested against new evidence as it is gathered; if evidence accumulates that the theory cannot explain, scientists revise it, and when the replacement is fundamentally different the change is a new paradigm, as when plate tectonics replaced continental drift.<br><br><b>Marking points (2 marks):</b> 1 mark for the testing path from hypothesis to theory; 1 mark for replacement driven by evidence the accepted theory cannot explain.",{});}]),["Use the workbook definitions of hypothesis and theory."]);

// EA12.1.2
// Source: August 2007 public exam, item 62(b), 2 marks; model answer from the official grading standards.
E("es-u1-cr-q04",1,["EA12.1.2"],2,"var",varset([function(){return textq("Explain the importance of radioactive decay and gravitational forces in the segregation of Earth's interior.",["radioactive decay helped generate the heat that melted Earth's interior","gravitational forces separated the molten material by density"],"<b>Model answer:</b> Billions of years ago, the decay of radioactive elements, together with heat generated by colliding particles, caused Earth's interior to melt. Melting allowed the interior to segregate: gravitational forces separated the material based on density, so the denser elements, nickel and iron, sank toward the centre while the lighter rocky components (silicates) floated toward the surface. This segregation by density produced Earth's layered interior.<br><br><b>Marking points (2 marks):</b> award the 2 marks across the two roles, radioactive decay as a heat source that melted the interior, and gravity as the force that sorted the molten material by density.",{});}]),["One source supplied the heat; the other did the sorting."]);

// Source: August 2008 public exam, item 62(b), 2 marks; model answer from the official grading standards.
E("es-u1-cr-q05",1,["EA12.1.2"],2,"var",varset([function(){return textq("Describe the process that could lead to the segregation of layers within a newly-formed planet.",["impacts and radioactive decay heat the planet's interior until it melts","gravity then sorts the molten material by density into layers"],"<b>Model answer:</b> A newly-formed planet has a homogeneous solid interior, the same throughout. Impacts from meteoroids and asteroids make its particles collide and heat up through friction, and heat also builds as radioactive elements in the rock decay. The accumulated heat eventually melts the interior. Once molten, the heavier, denser elements move toward the centre and the lighter, less dense elements move toward the surface, and over an extended period the planet becomes segregated into layers according to density.<br><br><b>Marking points (2 marks):</b> award the 2 marks across the heating and melting of the interior and the density sorting by gravity that follows.",{});}]),["Start with a planet that is the same throughout."]);

// Source: June 2009 public exam, item 62(a), 2 marks; marking points from the official grading standards.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The model answer is the section's standard account produced: no melting, so no segregation, so no layers.
// LEVELBASIS: es-u1-cr-q06=the taught segregation account produced for an unmelted body
E("es-u1-cr-q06",1,["EA12.1.2"],2,"var",varset([function(){return textq("There is no evidence to suggest that Pluto ever melted. How would its interior structure differ from that of Earth?",["without melting, segregation (differentiation) could not occur","no distinct layers could form; the interior stays an unorganized solid mass"],"<b>Model answer:</b> Earth's layers exist because its interior melted (heated by radioactive decay, accretion and gravitational forces) and then segregated: high-density materials sank toward the centre and low-density materials rose toward the surface. With no melting on Pluto, segregation could not take place, so distinct layers could not form; Pluto's interior would remain a large, solid, unorganized mass of mixed elements and minerals rather than a layered structure.<br><br><b>Marking points (2 marks):</b> 1 mark for indicating that segregation was unable to occur because there was no melting (no sufficient sources of heat); 1 mark for indicating that distinct layers could not form without segregation.",{});}]),["No melting means no segregation."]);

// Source: Sample final exam, item 76, 2 marks; marking points from the official answer key.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The evidence pattern (dense minerals at the surface, light ones at depth) is read by the one inference the section teaches, and the remedy asked for is the same taught melting-and-segregation account.
// LEVELBASIS: es-u1-cr-q07=the taught segregation inference applied to the reversed density pattern
E("es-u1-cr-q07",1,["EA12.1.2"],2,"var",varset([function(){return textq("Based on the information below, answer the question that follows. A recently discovered planet in our solar system has been found to be a mass of entirely solid rock. Several large deposits of pure nickel and iron were found near the surface. Advanced seismic records showed that there are several large regions of silicate minerals at depth. How does this planet differ in structure from present day Earth? Explain a process that must occur for this planet to acquire Earth's structure.",["unlike Earth, the planet never underwent segregation","its interior would have to melt so that gravity could sort its materials by density"],"<b>Model answer:</b> Unlike Earth, this planet did not experience segregation. The evidence is the unsorted distribution of its materials: high-density nickel and iron sit near the surface and low-density silicate minerals lie at depth, the reverse of Earth, and the planet is one solid mass rather than Earth's structure of solid, liquid and plastic-like layers. For the planet to acquire Earth's structure, its interior would have to melt (through heat from impacts and radioactive decay) so that gravity could segregate the material by density, sinking the nickel and iron to form a core and floating the silicates upward.<br><br><b>Marking points (2 marks):</b> 1 mark for indicating that, unlike Earth, the planet did not experience segregation; 1 mark for the supporting evidence (dense materials near the surface, light materials at depth, no layered states) and the melting that segregation requires. (House fix: the sample final printed 'nickle'; the standard spelling is 'nickel'.)",{});}]),["Compare where the planet's materials sit with where Earth's sit."]);

// EA12.1.4
// Source: Authored for this bank from the curriculum guide's elaboration of EA12.1.4.
E("es-u1-cr-q08",1,["EA12.1.4"],2,"var",varset([function(){return textq("Earth is described as a dynamic planet. Describe one change to Earth's surface that happens very slowly and one change that happens rapidly, naming the process responsible for each.",["slow change: crustal plate movement raising a mountain range over millions of years","rapid change: an earthquake, volcanic eruption or landslide changing the surface in minutes to days"],"<b>Model answer:</b> Slow change: the movement of crustal plates crumples rock layers upward a few centimetres a year, raising a mountain range over millions of years. Rapid change: a volcanic eruption can bury a landscape under lava and ash in a single day (an earthquake or a landslide likewise changes the surface in minutes).<br><br><b>Marking points (2 marks):</b> 1 mark for a slow change with its process (plate movement, mountain building, continental drift or long-term erosion); 1 mark for a rapid change with its process (earthquake, volcanic eruption or landslide).",{});}]),["Think in millions of years, then in minutes."]);

// EA12.1.5
// Source: June 2006 public exam, item 62(a), 2 marks; marking points from the official grading standards.
E("es-u1-cr-q09",1,["EA12.1.5"],2,"var",varset([function(){return textq("If volcanic activity had never taken place on Earth, explain what effect this would have had in relation to the origin of the atmosphere and hydrosphere.",["no atmosphere would have been created","no hydrosphere would have been created"],"<b>Model answer:</b> Earth's atmosphere and hydrosphere originated from gases released through volcanic activity (outgassing) billions of years ago: the gases formed the atmosphere, and water vapour among them later condensed to form the oceans. If volcanic activity had never taken place, those gases would never have been released, so neither the atmosphere nor the hydrosphere would have formed.<br><br><b>Marking points (2 marks):</b> 1 mark for stating no atmosphere would have been created; 1 mark for stating no hydrosphere would have been created.",{});}]),["Where did the gases and the water vapour come from originally?"]);

// Source: August 2008 public exam, item 62(a), 2 marks; model answer from the official grading standards.
E("es-u1-cr-q10",1,["EA12.1.5","EA12.5.6"],2,"var",varset([function(){return textq("Explain how the interaction between the hydrosphere and lithosphere influences landscapes.",["moving water and ice weather and erode the lithosphere","this erosion shapes landscape features such as valleys, cirques and sea stacks"],"<b>Model answer:</b> The hydrosphere is Earth's water in both liquid and solid (ice) states, and the lithosphere is the solid upper 100 km of Earth. As ice (glaciers) and moving water (rivers, groundwater, waves) move over and through the lithosphere, they weather and erode it, and the erosive forces shape the surface into landscape features such as glacial valleys, cirques, eskers, river valleys and sea stacks.<br><br><b>Marking points (2 marks):</b> award the 2 marks across the erosive action of water and ice on the lithosphere and the landscape features that result, with credit for apt examples.",{});}]),["Which agent does the shaping, and what does it shape?"]);

/* ----- bank-u2.js ----- */
// CRMARKS: es-u2-cr-q01=2
// CRMARKS: es-u2-cr-q02=2
// CRMARKS: es-u2-cr-q03=3
// CRMARKS: es-u2-cr-q04=2
// CRMARKS: es-u2-cr-q05=2
// CRMARKS: es-u2-cr-q06=3
// CRMARKS: es-u2-cr-q07=2
// CRMARKS: es-u2-cr-q08=4
// CRMARKS: es-u2-cr-q09=4
// CRMARKS: es-u2-cr-q10=4
// CRMARKS: es-u2-cr-q11=2
// CRMARKS: es-u2-cr-q12=2
// CRMARKS: es-u2-cr-q13=4
// CRMARKS: es-u2-cr-q14=2
// CRMARKS: es-u2-cr-q15=2
// CRMARKS: es-u2-cr-q16=2
// CRMARKS: es-u2-cr-q17=2
// CRMARKS: es-u2-cr-q18=2
// CRMARKS: es-u2-cr-q19=2
// CRMARKS: es-u2-cr-q20=2
// CRMARKS: es-u2-cr-q21=2
// CRMARKS: es-u2-cr-q22=3
// CRMARKS: es-u2-cr-q23=2
// CRMARKS: es-u2-cr-q24=2
// CRMARKS: es-u2-cr-q25=2
// CRMARKS: es-u2-cr-q26=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: es-u2-23-q01=2
// CRMARKS: es-u2-23-q02=2
// CRMARKS: es-u2-23-q03=2
// CRMARKS: es-u2-23-q04=2
// CRMARKS: es-u2-23-q05=2
// CRMARKS: es-u2-23-q06=2
// CRMARKS: es-u2-23-q07=2
// CRMARKS: es-u2-23-q08=2
// CRMARKS: es-u2-23-q09=2
// CRMARKS: es-u2-23-q10=2
// CRMARKS: es-u2-23-q11=2
// CRMARKS: es-u2-24-q01=3
// CRMARKS: es-u2-24-q03=3
// CRMARKS: es-u2-24-q04=3
// CRMARKS: es-u2-24-q05=2
// CRMARKS: es-u2-24-q06=2
// CRMARKS: es-u2-25-q01=2
// CRMARKS: es-u2-26-q01=2
// CRMARKS: es-u2-26-q02=2
// CRMARKS: es-u2-26-q03=3
// CRMARKS: es-u2-26-q04=2
// CRMARKS: es-u2-27-q01=2
// CRMARKS: es-u2-27-q02=2
// CRMARKS: es-u2-27-q03=2
// CRMARKS: es-u2-27-q04=2
// CRMARKS: es-u2-27-q05=3
// CRMARKS: es-u2-27-q06=2
// CRMARKS: es-u2-27-q07=2
// CRMARKS: es-u2-27-q08=2
// CRMARKS: es-u2-115-q01=2
// CRMARKS: es-u2-115-q02=2
// CRMARKS: es-u2-115-q03=3
// CRMARKS: es-u2-73-q01=3
// CRMARKS: es-u2-28-q01=2
// CRMARKS: es-u2-28-q02=2
// CRMARKS: es-u2-28-q04=2
// CRMARKS: es-u2-29-q01=2
// CRMARKS: es-u2-210-q01=2
// CRMARKS: es-u2-210-q02=2
// CRMARKS: es-u2-210-q03=2
// CRMARKS: es-u2-211-q01=2
// CRMARKS: es-u2-211-q02=2
// CRMARKS: es-u2-211-q03=2
// CRMARKS: es-u2-211-q04=2
// CRMARKS: es-u2-211-q05=2
// CRMARKS: es-u2-211-q07=3
// CRMARKS: es-u2-212-q01=2
// CRMARKS: es-u2-212-q02=2
// CRMARKS: es-u2-212-q03=2
// CRMARKS: es-u2-213-q01=2
// CRMARKS: es-u2-213-q02=2
// CRMARKS: es-u2-214-q01=2
// CRMARKS: es-u2-214-q02=2
// CRMARKS: es-u2-215-q01=2
// CRMARKS: es-u2-216-q01=2
// CRMARKS: es-u2-216-q02=2
// CRMARKS: es-u2-216-q03=2
// CRMARKS: es-u2-217-q01=2
// CRMARKS: es-u2-217-q02=2
// CRMARKS: es-u2-217-q03=2
// CRMARKS: es-u2-217-q04=2
// CRMARKS: es-u2-217-q05=2
// CRMARKS: es-u2-217-q06=2
// CRMARKS: es-u2-218-q01=2
// CRMARKS: es-u2-218-q02=2
// CRMARKS: es-u2-218-q03=2
// CRMARKS: es-u2-218-q04=2
// CRMARKS: es-u2-218-q05=2
// CRMARKS: es-u2-218-q06=3
// CRMARKS: es-u2-219-q01=2
// CRMARKS: es-u2-219-q02=2
// CRMARKS: es-u2-219-q03=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: es-u2-23-q01=a
// BIMODAL: es-u2-23-q02=a
// BIMODAL: es-u2-23-q03=a
// BIMODAL: es-u2-23-q04=a
// BIMODAL: es-u2-23-q05=a
// BIMODAL: es-u2-23-q06=a
// BIMODAL: es-u2-23-q07=a
// BIMODAL: es-u2-23-q08=a
// BIMODAL: es-u2-23-q09=a
// BIMODAL: es-u2-23-q10=a
// BIMODAL: es-u2-23-q11=a
// BIMODAL: es-u2-24-q01=a
// BIMODAL: es-u2-24-q03=a
// BIMODAL: es-u2-24-q04=a
// BIMODAL: es-u2-24-q05=a
// BIMODAL: es-u2-24-q06=a
// BIMODAL: es-u2-25-q01=a
// BIMODAL: es-u2-26-q01=a
// BIMODAL: es-u2-26-q02=a
// BIMODAL: es-u2-26-q03=b
// BIMODAL: es-u2-26-q04=a
// BIMODAL: es-u2-27-q01=a
// BIMODAL: es-u2-27-q02=a
// BIMODAL: es-u2-27-q03=a
// BIMODAL: es-u2-27-q04=a
// BIMODAL: es-u2-27-q05=a
// BIMODAL: es-u2-27-q06=a
// BIMODAL: es-u2-27-q07=a
// BIMODAL: es-u2-27-q08=a
// BIMODAL: es-u2-115-q01=a
// BIMODAL: es-u2-115-q02=a
// BIMODAL: es-u2-115-q03=b
// BIMODAL: es-u2-73-q01=b
// BIMODAL: es-u2-28-q01=a
// BIMODAL: es-u2-28-q02=a
// BIMODAL: es-u2-28-q04=a
// BIMODAL: es-u2-29-q01=a
// BIMODAL: es-u2-210-q01=a
// BIMODAL: es-u2-210-q02=a
// BIMODAL: es-u2-210-q03=a
// BIMODAL: es-u2-211-q01=a
// BIMODAL: es-u2-211-q02=a
// BIMODAL: es-u2-211-q03=a
// BIMODAL: es-u2-211-q04=a
// BIMODAL: es-u2-211-q05=a
// BIMODAL: es-u2-211-q07=b
// BIMODAL: es-u2-212-q01=a
// BIMODAL: es-u2-212-q02=a
// BIMODAL: es-u2-212-q03=a
// BIMODAL: es-u2-213-q01=a
// BIMODAL: es-u2-213-q02=a
// BIMODAL: es-u2-214-q01=a
// BIMODAL: es-u2-214-q02=a
// BIMODAL: es-u2-215-q01=a
// BIMODAL: es-u2-216-q01=a
// BIMODAL: es-u2-216-q02=a
// BIMODAL: es-u2-216-q03=a
// BIMODAL: es-u2-217-q01=a
// BIMODAL: es-u2-217-q02=a
// BIMODAL: es-u2-217-q03=a
// BIMODAL: es-u2-217-q04=a
// BIMODAL: es-u2-217-q05=a
// BIMODAL: es-u2-217-q06=a
// BIMODAL: es-u2-218-q01=a
// BIMODAL: es-u2-218-q02=a
// BIMODAL: es-u2-218-q03=a
// BIMODAL: es-u2-218-q04=a
// BIMODAL: es-u2-218-q05=a
// BIMODAL: es-u2-218-q06=a
// BIMODAL: es-u2-219-q01=a
// BIMODAL: es-u2-219-q02=a
// BIMODAL: es-u2-219-q03=b
// Earth Systems 3209, Unit 2: Historical Geology.
// Sources: NL public exams June/August 2006-2009 and the Dr Dean sample final
// (items carried verbatim, house fixes only); Dr Dean Chapter 8 test and the
// Woodland workbook Unit 2b (reviewed only to gauge the expected depth
// and range of treatment; all items written new for this app); fresh
// items authored to the curriculum guide elaborations for indicators
// the exams do not reach.
// Every Unit 2 entry sits inside the mid-course scope, so no preset scope
// flags (postMid / preFinal) apply anywhere in this file.


/* ----- EA12.2.1: Define uniformitarianism ----- */
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: es-u2-23-q11
// CONTEXT: es-u2-27-q08
// CONTEXT: es-u2-73-q02
// CONTEXT: es-u2-211-q07
// CONTEXT: es-u2-212-q03
// CONTEXT: es-u2-216-q03
// CONTEXT: es-u2-cr-q18
// CONTEXT: es-u2-cr-q20
// CONTEXT: es-u2-cr-q22
// CONTEXT: es-u2-cr-q25
// CONTEXT: es-u2-cr-q26
E("es-u2-21-q01",2,["EA12.2.1"],1,"var",varset([function(){return mcq("Which statement best defines uniformitarianism?","The geologic processes that operate today also operated in the past, at broadly similar rates.",["Earth's surface features were shaped mainly by sudden, catastrophic events.","Sedimentary rock layers are always deposited in flat, horizontal layers.","A fossil is the preserved remains or traces of an organism that lived long ago."],"Uniformitarianism holds that the processes shaping Earth today, such as erosion, deposition and volcanism, are the same processes that shaped it in the past. The other statements define catastrophism, original horizontality and a fossil.",{});}]),["Think: the present is the key to the past."]);

/* ----- EA12.2.2: Distinguish between absolute and relative time ----- */
E("es-u2-22-q01",2,["EA12.2.2"],1,"var",varset([function(){return mcq("Which statement best represents how relative time is correctly used in Earth Science?","Dykes and sills are younger than surrounding rock.",["Dinosaurs became extinct 65 million years ago.","The rock is 500 million years old.","The rock unit above is older than the rock unit below."],"Relative time places events in order without giving a numerical age. A dyke or sill is younger than the rock it cuts, which is a relative statement; the other choices either give numerical ages or reverse the order.",{});}]),["Relative time orders events; it does not number them."]);
E("es-u2-22-q02",2,["EA12.2.2"],1,"var",varset([function(){return mcq("Which provides an example of relative time?","comparing positions of layers in a sedimentary sequence",["comparing ratios between parent and daughter isotopes","counting tree rings","counting varves"],"Comparing the positions of layers orders them as older or younger without a numerical age, which is relative time. Isotope ratios, tree rings and varves all yield numerical ages, which is absolute time.",{});}]),["Which method orders events instead of numbering them?"]);

/* ----- EA12.2.3: Principles and laws used to establish relative time ----- */
E("es-u2-23-q01",2,["EA12.2.3"],1,"var",varset([function(){return mcq("Which best illustrates the concept that sediment is deposited in flat layers?","horizontality",["correlation","superposition","uniformitarianism"],"Sediment settles out in flat, horizontal layers, the principle of original horizontality. Tilted or folded layers must have been disturbed after they were deposited.",{});}]),["The principle is named for the way the layers start out."]);
E("es-u2-23-q02",2,["EA12.2.3"],1,"var",varset([function(){return mcq("Which geologic principle states that in an undisturbed sedimentary sequence, the bottom layer is oldest?","superposition",["correlation","horizontality","uniformitarianism"],"The principle of superposition: in an undisturbed sequence, each layer is older than the one above it and younger than the one below it.",{});}]),["It is the layer-ordering principle."]);
E("es-u2-23-q03",2,["EA12.2.3"],2,"var",varset([function(){return mcq("A geologist found four sedimentary beds, conglomerate, sandstone, siltstone, and shale, laid down one on top of the other (conglomerate on bottom, shale on top). The geologist concluded that the conglomerate bed was oldest since it was found on the bottom. Which geological principle was used to arrive at this conclusion?","superposition",["cross-cutting relationships","fossil correlation","uniformitarianism"],"The conclusion rests on layer position alone: in an undisturbed sequence the bottom layer is the oldest, which is the principle of superposition.",{});}]),["The reasoning uses nothing but the order of the beds."]);
E("es-u2-23-q04",2,["EA12.2.3"],2,"var",varset([function(){var q=mcq("What principle tells us that the fossil brachiopod is older than the fossil gastropod in the rock section below?","superposition",["catastrophism","correlation","uniformitarianism"],"The brachiopod layer lies below the gastropod layer in an undisturbed section, so by superposition it was deposited first and is older.",{});q.figure='<img src="banks/earth-3209/assets/u2-23-jun09-04.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Compare the depths of the two fossil layers."]);
E("es-u2-23-q05",2,["EA12.2.3"],2,"var",varset([function(){var q=mcq("Which geological principle is used to determine that layer X is older than layer W?","relative dating",["absolute time","cross cutting relationships","fossil succession"],"Layer X lies below layer W, so superposition places it first. Relative dating is the method that orders events in sequence without assigning numerical ages. No feature cuts across the layers, and no fossils are shown.",{});q.figure='<img src="banks/earth-3209/assets/u2-23-jun08-06.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["X sits below W in the sequence."]);
E("es-u2-23-q06",2,["EA12.2.3"],2,"var",varset([function(){var q=mcq("Which letter in the diagram indicates cross-cutting?","C",["A","B","D"],"The leader line from C points to the dyke that slices across the folded layers of the block. A feature that cuts across other rocks is younger than everything it cuts.",{});q.figure='<img src="banks/earth-3209/assets/u2-23-jun07-48.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Follow each leader line to the feature it touches."]);
E("es-u2-23-q07",2,["EA12.2.3"],2,"var",varset([function(){var q=mcq("Which geologic structure is indicated by the arrow below?","angular unconformity",["conformity","disconformity","nonconformity"],"The arrow points to the erosion surface where flat-lying beds rest on tilted beds below. An erosion surface between tilted older strata and flat younger strata is an angular unconformity.",{});q.figure='<img src="banks/earth-3209/assets/u2-23-jun06-48.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Compare the tilt of the beds above and below the arrow."]);
E("es-u2-23-q08",2,["EA12.2.3"],2,"var",varset([function(){var q=mcq("Which unconformity is identified by X in the diagram below?","angular",["disconformity","inclusions","nonconformity"],"X marks the bold erosion surface: the strata beneath it are tilted, while the beds above it lie flat. That angular relationship makes it an angular unconformity.",{});q.figure='<img src="banks/earth-3209/assets/u2-23-aug07-41.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Look at the angle between the rocks below X and the beds above it."]);
E("es-u2-23-q09",2,["EA12.2.3"],2,"var",varset([function(){var q=mcq("What type of boundary exists at Z in the diagram below?","angular unconformity",["bedding plane","intrusion","nonconformity"],"Z points to the wavy erosion surface at the top of the tilted layers, with flat-lying beds above it. Tilted strata truncated by erosion and buried by flat strata mark an angular unconformity.",{});q.figure='<img src="banks/earth-3209/assets/u2-23-aug08-45.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["The surface at Z separates tilted rock below from flat rock above."]);
E("es-u2-23-q10",2,["EA12.2.3"],1,"var",varset([function(){var q=mcq("Which feature is shown in the diagram below?","unconformity",["correlation","inclusions","metamorphism"],"The diagram shows an erosion surface (the heavy wavy line) between tilted older layers below and younger layers above: a break in the rock record, which is an unconformity.",{});q.figure='<img src="banks/earth-3209/assets/u2-23-final-08.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["The heavy wavy line is a gap in the record."]);
E("es-u2-23-q11",2,["EA12.2.3"],2,"var",varset([function(){return mcq("Cliffs on opposite sides of a harbour expose the same distinctive sequence: a coal seam lying below a sandstone bed that contains the same fossil fern. A geologist concludes that the two cliffs expose the same rock units. Which method has the geologist used?","correlation, matching rock units between separate locations",["superposition, ordering rock units within a single location","cross-cutting, ordering features that cut across rock units","uniformitarianism, applying present-day processes to the past"],"Matching the same rock units from one place to another, using rock type and fossil content, is correlation. Superposition and cross-cutting both order units or features within a single section; neither one matches units between separate locations.",{});}]),["The method matches units between two places, not within one cliff."]);

/* ----- EA12.2.4: Construct and interpret cross-sectional diagrams ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Ordering a cross-section by superposition, cross-cutting and unconformities is the named performance of EA12.2.4, the unit's drilled routine, however many units the section holds.
// LEVELBASIS: es-u2-24-q01=the taught relative-dating routine applied to the cross-section
E("es-u2-24-q01",2,["EA12.2.4"],2,"var",varset([function(){var q=mcq("Which sequence, from oldest to youngest, is correct for the geologic cross-section below?","C, F, B, Z, X, E, D, Y",["C, F, B, X, Z, E, D, Y","Y, D, E, X, Z, B, F, C","Y, E, D, Z, X, B, F, C"],"By superposition the lower tilted units (C, then F, then B) are oldest. The fault Z cuts them, the erosion surface X truncates both, E was deposited on X, the dyke D cuts everything below the top surface, and the surface deposit Y is youngest. (House fix: the sample final printed the first option with a missing comma before Y.)",{});q.figure='<img src="banks/earth-3209/assets/u2-24-final-07.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Build the order from the bottom up, then place the fault, the erosion surface and the dyke."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The dyke cuts every other unit, so one application of the cross-cutting principle settles it: the taught relative-dating routine at its shortest.
// LEVELBASIS: es-u2-24-q02=cross-cutting applied once: the dyke that cuts everything is youngest
E("es-u2-24-q02",2,["EA12.2.4"],2,"var",varset([function(){var q=mcq("Which is correct regarding the cross-section below?","B is the youngest rock in the cross-section",["C has folding at its base","E was faulted after the formation of A","D is the result of tensional forces"],"The dyke B cuts across every other unit in the section, including the uppermost beds, so by cross-cutting relationships it is the youngest rock present. The base of C is the erosion surface A, not a fold, and the fault is truncated by A, so faulting came before A formed.",{});q.figure='<img src="banks/earth-3209/assets/u2-24-jun07-49.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Test each statement against superposition and cross-cutting."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The event order that builds an angular unconformity (folding, uplift, erosion, deposition) is the taught sequence for this named figure type.
// LEVELBASIS: es-u2-24-q03=the taught event sequence for an angular unconformity
E("es-u2-24-q03",2,["EA12.2.4"],2,"var",varset([function(){var q=mcq("If letters A through G represent rock layers in the diagram below, which sequence of geological events caused the unconformity indicated by letter H?","folding, uplift, erosion, deposition",["deposition, uplift, erosion, folding","erosion, folding, deposition, intrusion","intrusion, erosion, folding, uplift"],"The layers below H were deposited flat, then folded, then uplifted and eroded to produce the wavy surface H; flat layers F and G were deposited on that surface afterward. The event order that built the unconformity is folding, uplift, erosion, then renewed deposition.",{});q.figure='<img src="banks/earth-3209/assets/u2-24-aug09-42.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Work out what had to happen to the lower layers before the flat layers could rest on them."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Superposition, the truncating erosion surface and the dyke that cuts everything: the taught relative-dating routine in its standard form.
// LEVELBASIS: es-u2-24-q04=the taught relative-dating routine applied to the cross-section
E("es-u2-24-q04",2,["EA12.2.4"],2,"var",varset([function(){var q=mcq("Which sequence of events, from oldest to youngest, is correct for the cross-section below?","deposition of the tilted layers, faulting, erosion (surface A), deposition of layer C, intrusion of dyke B",["deposition of the tilted layers, erosion (surface A), faulting, deposition of layer C, intrusion of dyke B","intrusion of dyke B, deposition of the tilted layers, faulting, erosion (surface A), deposition of layer C","deposition of the tilted layers, faulting, deposition of layer C, erosion (surface A), intrusion of dyke B"],"The tilted layers were deposited first, then faulted. The erosion surface A truncates both the tilted layers and the fault, so erosion followed faulting. Layer C and the beds above it were deposited on A, and the dyke B cuts every unit, so it came last.",{});q.figure='<img src="banks/earth-3209/assets/u2-24-jun07-49.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["The erosion surface A cuts the fault off; the dyke cuts everything."]);
E("es-u2-24-q05",2,["EA12.2.4"],1,"var",varset([function(){var q=mcq("Which feature is indicated by X in the cross-section below?","normal fault",["dyke","fold","unconformity"],"X marks the fracture along which the rock layers have been displaced: the same three layers sit lower on the right side of the break than on the left, which is the offset produced by faulting, with the upper (hanging-wall) side moved down. The layers are not bent, as a fold would bend them; no igneous band cuts across them, as a dyke would; and no erosion surface separates two sets of layers, as an unconformity would.",{});q.figure='<img src="banks/earth-3209/assets/u2-24-harvest-q05.png" alt="Cross-section diagram showing three horizontal rock layers whose boundaries step down along a diagonal break labelled X, so the layers on the right sit lower than the same layers on the left" style="max-width:100%;height:auto">';return q;}]),["Follow one layer across X and compare its height on the two sides."]);
E("es-u2-24-q06",2,["EA12.2.4"],2,"var",varset([function(){var q=mcq("Which sequence, from oldest to youngest, is correct for the cross-section below?","A, C, B, D",["A, B, C, D","D, B, C, A","B, C, A, D"],"By the principle of superposition, the lowest layer, A, is the oldest, followed by C above it and then B at the top. The dyke D cuts across all three layers, so by cross-cutting relationships it must have formed after every layer it cuts, making it the youngest unit in the section.",{});q.figure='<img src="banks/earth-3209/assets/u2-24-harvest-q06.png" alt="Cross-section diagram showing three horizontal rock layers labelled A at the bottom, C in the middle and B at the top, cut through by a narrow vertical band labelled D" style="max-width:100%;height:auto">';return q;}]),["Order the layers from the bottom up, then place the feature that cuts them."]);

/* ----- EA12.2.5: Theories and limits of our understanding of Earth's internal structure ----- */
E("es-u2-25-q01",2,["EA12.2.5"],1,"var",varset([function(){return mcq("Which scientific device provided data to support the outer core being a liquid?","seismograph",["magnetometer","microscope","telescope"],"A seismograph records earthquake waves. S-waves cannot travel through liquid and are stopped at the outer core, while P-waves are refracted there, which is the evidence that the outer core is liquid.",{});}]),["It records earthquake waves."]);
E("es-u2-25-q02",2,["EA12.2.5"],2,"var",varset([function(){return mcq("Which statement best describes a limit on our understanding of Earth's internal structure?","No borehole has penetrated beyond the crust, so the mantle and core can be studied only through indirect evidence such as seismic waves.",["Seismic waves are completely blocked by Earth's interior, so nothing is known below the crust.","The liquid outer core has been sampled directly by the deepest drill holes on Earth.","Earth's interior is fully understood because each layer has been observed in place."],"Even the deepest boreholes reach only a fraction of the crust. Everything known about the mantle and core comes from indirect evidence, mainly the behaviour of seismic waves, which is a real limit on the theories built from it.",{});}]),["Think about how far direct sampling actually reaches."]);

/* ----- EA12.2.6: Processes and features used to establish absolute time ----- */
E("es-u2-26-q01",2,["EA12.2.6"],2,"var",varset([function(){return mcq("A geologist discovered that a lake bed had 240 alternating light and dark layers. If each couplet represents a year of deposition, how long did it take for the entire lake bed to form?","120 years",["60 years","240 years","480 years"],"Each year adds one couplet, a light layer plus a dark layer, so 240 layers make 240 / 2 = 120 couplets, or 120 years. Layers laid down in this yearly pattern are called varves.",{});}]),["Count the light-and-dark pairs, not the single layers."]);
E("es-u2-26-q02",2,["EA12.2.6"],1,"var",varset([function(){return mcq("Which technique would be used to perform absolute dating of a tree that died 50 years ago?","counting growth rings",["comparing soil profiles","cross-cutting","superposition"],"A tree adds one growth ring per year, so counting rings gives a numerical age, which is absolute dating. Cross-cutting and superposition give relative order only.",{});}]),["Which method produces a number of years?"]);
E("es-u2-26-q03",2,["EA12.2.6"],2,"var",varset([function(){return mcq("Why can tree-ring patterns be used to determine the age of wooden beams in historic buildings?","Ring-width patterns from trees with overlapping lifespans can be matched against a master chronology extending back thousands of years.",["Counting the rings in a beam gives the year the building was built, because beams are always used the year they are cut.","The rings contain carbon-14, and its decay dates the wood directly without any pattern matching.","Ring patterns are identical in every tree, so a single ring can be matched to any calendar year."],"Trees in a region record the same pattern of wide and narrow rings in wet and dry years. Matching a beam's pattern against overlapping patterns from older and older wood (cross-dating) ties it to an exact span of calendar years.",{});}]),["The method matches patterns, not just counts."]);
E("es-u2-26-q04",2,["EA12.2.6"],1,"var",varset([function(){return mcq("A core taken from the bottom of a northern lake shows hundreds of thin, alternating light and dark sediment layers. The light layers are coarse-grained and the dark layers are fine-grained. What are these layered deposits called?","varves, paired lake layers laid down one pair per year",["growth rings, formed as one ring per year inside a tree","index fossils, the shells of widespread marine animals","ripple marks, the ridges left on sand by moving water"],"The alternating layers are varves. In a glacial lake, coarse light sediment settles during the spring and summer meltwater season, and fine dark sediment settles in the fall and winter, so each light-dark pair is one year's deposit. Counting the pairs counts the years.",{});}]),["Each light-and-dark pair represents one year."]);

/* ----- EA12.2.7: Explain how half-lives are used in estimating ages ----- */
E("es-u2-27-q01",2,["EA12.2.7"],1,"var",varset([function(){return mcq("The process by which atomic nuclei spontaneously break apart (decay) is termed","radioactivity",["fusion","ionization","reduction"],"Radioactive decay is the spontaneous breakdown of an unstable parent nucleus into a daughter product. Radiometric dating works because this breakdown happens at a constant, measurable rate.",{});}]),["It is the process behind radiometric dating."]);
E("es-u2-27-q02",2,["EA12.2.7"],2,"var",varset([function(){return mcq("A sample of a fossil is found to contain 1/8 the amount of carbon-14 that it originally contained. How old is this fossil? [Half-life = 5 730 years]","17 190 years",["716 years","5730 years","34 380 years"],"One-eighth remaining means 1/2 x 1/2 x 1/2, so 3 half-lives have passed. Age = 3 x 5,730 = 17,190 years.",{});}]),["1/8 = (1/2) cubed. How many halvings is that?"]);
E("es-u2-27-q03",2,["EA12.2.7"],2,"var",varset([function(){return mcq("If a mineral contained 100% C14, and the sample now contains 25% C14, how old is the sample? (C14 half-life = 5730 yrs)","11,460 years",["716 years","5,730 years","17,190 years"],"Falling from 100% to 25% is two halvings (100 to 50 to 25), so 2 half-lives have passed. Age = 2 x 5,730 = 11,460 years.",{});}]),["Count the halvings from 100% down to 25%."]);
E("es-u2-27-q04",2,["EA12.2.7"],2,"var",varset([function(){return mcq("If the half-life of potassium-40 is 1.3 billion years, how old is a rock in which only 1/8 of the original potassium-40 remains?","3.9 billion years",["1.3 billion years","2.6 billion years","5.2 billion years"],"One-eighth remaining means 3 half-lives have passed. Age = 3 x 1.3 billion = 3.9 billion years.",{});}]),["1/8 remaining means three halvings."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Rebuild the original amount, count the halvings, multiply by the half-life: the section's standard chain, with the distractors as its intermediate counts.
// LEVELBASIS: es-u2-27-q05=the taught half-life chain: rebuild, count halvings, multiply
E("es-u2-27-q05",2,["EA12.2.7"],2,"var",varset([function(){return mcq("A rock was analyzed using U-235 which has a half-life of 713 million years. There is 25 g of the parent isotope and 175 g of the daughter product, lead-207, in the rock. How old is the sample?","2139 million years",["713 million years","1426 million years","2852 million years"],"The rock started with 25 + 175 = 200 g of parent. Halving: 200 to 100 to 50 to 25 g, so 3 half-lives have passed. Age = 3 x 713 million = 2139 million years.",{});}]),["Rebuild the original amount first: parent plus daughter."]);
E("es-u2-27-q06",2,["EA12.2.7"],2,"var",varset([function(){return mcq("A sample has 1/16 of its original radioactive parent isotope remaining. If the half-life of the isotope is 47,000 years, how old is the sample?","188,000 years",["47,000 years","94,000 years","141,000 years"],"One-sixteenth remaining means 4 half-lives have passed (1/2, 1/4, 1/8, 1/16). Age = 4 x 47,000 = 188,000 years. (Converted from a workbook Unit 2b question.)",{});}]),["Keep halving: 1/2, 1/4, 1/8, then 1/16."]);
E("es-u2-27-q07",2,["EA12.2.7"],2,"var",varset([function(){return mcq("During radioactive decay, what will be the parent/daughter ratio after three half-lives?","1:7",["1:3","1:5","1:6"],"After three half-lives the parent is 1/8 of the original amount and the daughter is 7/8, so the parent/daughter ratio is 1:7. (Converted from the Dr Dean Chapter 8 test.)",{});}]),["After three halvings, what fraction is still parent?"]);
E("es-u2-27-q08",2,["EA12.2.7"],2,"var",varset([function(){return mcq("A frozen mammoth carcass is recovered from permafrost, and researchers estimate that it died a few thousand years ago. Which dating approach is most appropriate for determining its age?","carbon-14, whose short half-life suits once-living material only a few thousand years old",["potassium-40, whose long half-life suits once-living material only a few thousand years old","uranium-238, whose long half-life suits once-living material only a few thousand years old","carbon-14, whose short half-life suits ancient igneous rock billions of years old"],"Carbon-14 dating applies to once-living material, and its half-life of about 5,730 years matches an age of a few thousand years: enough carbon-14 remains in the carcass to measure. The long-lived systems, potassium-40 and uranium-238, are used on ancient rocks; over a few thousand years they decay far too little to give a measurable difference.",{});}]),["Match the isotope to the material and to the size of the age."]);

/* ----- EA12.11.5: Evaluate the sources of error and limitations in estimating radiometric age ----- */
E("es-u2-115-q01",2,["EA12.11.5"],2,"var",varset([function(){return mcq("A sample of igneous rock is dated using radioactive decay. During metamorphism, the daughter isotope, which is a gas, is lost from the rock. Which problem will this cause in determining the age of the rock?","The calculated age will be younger than the actual age of the rock.",["The calculated age will be older than the actual age of the rock.","There will be no way to determine if the rock is young or old.","This will have no effect on the calculated age."],"Losing daughter product lowers the measured daughter-to-parent ratio, so fewer half-lives appear to have passed and the calculated age comes out younger than the true age.",{});}]),["Less daughter product looks like less decay has happened."]);
E("es-u2-115-q02",2,["EA12.11.5"],1,"var",varset([function(){return mcq("Which pair is correctly matched with regards to radioactive dating?","mummified human bones: carbon-14",["granite rock: carbon-14","Precambrian shield: potassium-argon","trilobite: uranium-lead"],"A mummy is young, once-living material, well inside carbon-14's useful range. Granite and Precambrian rocks are far too old for carbon-14, and trilobite fossils are dated by the rocks around them rather than by uranium-lead on the fossil itself.",{});}]),["Match the isotope's range to the material's age."]);
E("es-u2-115-q03",2,["EA12.11.5"],2,"var",varset([function(){return mcq("Why does radiometric dating rarely give the true depositional age of a sedimentary rock?","Its grains were weathered from older rocks, so the radioactive clocks record the age of the source rocks, not of the deposit.",["Sedimentary rocks contain no radioactive isotopes of any kind.","Radioactive isotopes decay much faster in sedimentary rocks than in igneous rocks.","Sedimentary rocks are all too young to hold measurable amounts of daughter isotope."],"The mineral grains in a sedimentary rock formed in older igneous or metamorphic source rocks, and their decay clocks started then. Dating the grains dates the source, so sedimentary layers are usually dated indirectly, using igneous intrusions and flows around them.",{});}]),["Ask when the grains' clocks actually started."]);

/* ----- EA12.7.3: Importance of communicating the results of a scientific endeavour ----- */
E("es-u2-73-q01",2,["EA12.7.3"],1,"var",varset([function(){return mcq("A student writes up the radiometric dating results for a zircon sample. Which practice best follows the conventions for communicating scientific results?","Reporting the parent and daughter isotopes measured, the calculated age with its units, and the method used.",["Describing the sample as very old so the result is easy for anyone to understand.","Omitting the measurement uncertainty so the reported age appears exact.","Reporting only the final age, rounded to the nearest single year."],"Communicating results properly means another scientist could evaluate or repeat the work: the isotopes, the method, the age with units, and the uncertainty all belong in the report.",{});}]),["Could another scientist check this result from the write-up alone?"]);
E("es-u2-73-q02",2,["EA12.7.3"],2,"var",varset([function(){return mcq("Zircon crystals from Labrador have been dated at about 3.9 billion years using uranium-lead dating. Which statement communicates this result with appropriate scientific language and conventions?","Uranium-238 in the zircons decays to lead-206 with a half-life of 4.5 billion years, and the measured parent-to-daughter ratio gives an age of about 3.9 billion years.",["Scientists feel the zircons formed 3.9 billion years ago, give or take a few years.","The zircons are 3.9 billion years old because they look extremely ancient.","The zircons are exactly 3,900,000,000 years old, the oldest age ever measured."],"The keyed statement names the parent and daughter isotopes, states the half-life, ties the age to the measured ratio, and keeps the word 'about', which respects the measurement's uncertainty. The distractors rely on appearance or opinion, or claim an exactness no measurement can support.",{});}]),["Look for isotopes, a half-life, and an honest 'about'."]);

/* ----- EA12.2.8: Describe how fossils are used to distinguish geologic time ----- */
E("es-u2-28-q01",2,["EA12.2.8"],2,"var",varset([function(){return mcq("Which process is best used to date a rock in one location so it can be compared to a rock in another location?","correlation",["carbonization","permineralization","replacement"],"Correlation matches rock units of the same age in different places, using fossils and rock characteristics. Carbonization, permineralization and replacement are ways fossils form, not ways of comparing locations.",{});}]),["It is the matching of same-aged rocks between places."]);
E("es-u2-28-q02",2,["EA12.2.8"],2,"var",varset([function(){var q=mcq("Which method was used to conclude that Units I and II represent the same time interval?","fossil correlation",["fossil displacement","fossil equilibrium","fossil succession"],"The two units contain matching sequences of the same fossil assemblages (A through F), so they are correlated as the same time interval by their fossils, which is fossil correlation.",{});q.figure='<img src="banks/earth-3209/assets/u2-28-jun09-52.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["The same fossil assemblages appear in both units."]);
E("es-u2-28-q03",2,["EA12.2.8"],2,"var",varset([function(){var q=mcq("In which diagram is the correct evolutionary sequence present?","B",["A","C","D"],"In column B the fossils appear in the accepted evolutionary order from bottom (oldest) to top (youngest): shell (invertebrate), trilobite, fish, frog (amphibian), then mammal. The other columns place at least one group out of order.",{});q.figure='<img src="banks/earth-3209/assets/u2-28-jun08-53.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Read each column from oldest (bottom) to youngest (top)."]);
E("es-u2-28-q04",2,["EA12.2.8"],1,"var",varset([function(){return mcq("Fossils that are widespread geographically and are limited to a short span of geologic time are referred to as which type of fossils?","index",["key","relative","succeeding"],"An index fossil comes from an organism that lived over a wide area but for only a short time, which pins its rock layer to a narrow time interval and makes it ideal for correlation. (Converted from the Dr Dean Chapter 8 test.)",{});}]),["Wide area, short time span."]);

/* ----- EA12.2.9: Define fossil ----- */
E("es-u2-29-q01",2,["EA12.2.9"],1,"var",varset([function(){return mcq("The remains or traces of prehistoric life are known as","fossils",["fissures","indicators","replicas"],"A fossil is the remains or traces of prehistoric (ancient) life preserved in rock. (Converted from the Dr Dean Chapter 8 test.)",{});}]),["Remains or traces, preserved from the distant past."]);
E("es-u2-29-q02",2,["EA12.2.9"],1,"var",varset([function(){return mcq("Which is a fossil?","The preserved shell of a marine animal in a limestone bed",["A footprint pressed into fresh snow yesterday","A quartz crystal that grew inside a granite","A seashell collected from a modern beach"],"A fossil is evidence of past life preserved from prehistoric time. A shell collected today, a fresh footprint and a crystal are not preserved remains or traces of prehistoric life.",{});}]),["It must be preserved evidence of prehistoric life."]);

/* ----- EA12.2.10: Describe three conditions necessary for fossilization ----- */
E("es-u2-210-q01",2,["EA12.2.10"],1,"var",varset([function(){return mcq("What factor contributes to an increased chance of fossilization for an organism?","presence of hard body parts",["absence of hard body parts","endothermic reactions","warm water currents"],"Hard parts such as shells, bones and teeth resist decay and scavenging long enough to be buried and preserved. Soft-bodied organisms fossilize only in exceptional conditions.",{});}]),["What survives long enough to be buried?"]);
E("es-u2-210-q02",2,["EA12.2.10"],1,"var",varset([function(){return mcq("Which factor contributes most to the fossilization of an animal?","Rapid burial of the remains.",["Bacteria present in the soil.","Exposure to wind and water.","Predatory animals nearby."],"Rapid burial seals the remains away from scavengers, bacteria and the weather, which is the single biggest factor in whether an animal is fossilized.",{});}]),["What protects the remains from decay and scavengers?"]);
E("es-u2-210-q03",2,["EA12.2.10"],2,"var",varset([function(){return mcq("A paleontologist searched for fossils in a rock unit. Which organism would most likely be found preserved in the rock unit?","bird",["flower","jellyfish","worms"],"The bird has hard parts (bones, beak) that resist decay, giving it the best chance of fossilization. The flower, jellyfish and worms are soft-bodied and decay quickly unless conditions are exceptional.",{});}]),["Which organism has preservable hard parts?"]);

/* ----- EA12.2.11: Describe the formation of various types of fossils ----- */
E("es-u2-211-q01",2,["EA12.2.11"],1,"var",varset([function(){return mcq("Which method of fossilization involves the replacement of the internal and external structures of hard parts by minerals, allowing for preservation of great detail?","replacement",["carbonization","distillation","pseudomorphism"],"In replacement, mineral matter substitutes for the original hard-part material cell by cell, preserving fine internal and external detail.",{});}]),["The original material is swapped for minerals."]);
E("es-u2-211-q02",2,["EA12.2.11"],1,"var",varset([function(){return mcq("Which would produce a trace fossil?","footprints and burrows",["body of an organism","foot bones","shell impressions"],"A trace fossil records an organism's activity rather than its body: footprints, burrows, trails and coprolites. Bones and shells are body fossils.",{});}]),["Trace fossils record behaviour, not body parts."]);
E("es-u2-211-q03",2,["EA12.2.11"],1,"var",varset([function(){var q=mcq("What type of fossil is illustrated in the diagram below?","trace",["body","carbon","cast"],"The diagram shows a footprint: evidence of an animal's activity, not a part of its body. Fossils of activity (footprints, burrows, trails) are trace fossils.",{});q.figure='<img src="banks/earth-3209/assets/u2-211-jun07-52.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Is it the animal itself, or something the animal did?"]);
E("es-u2-211-q04",2,["EA12.2.11"],1,"var",varset([function(){return mcq("Which process produces a fossil in which the pore spaces of an organic material are filled with minerals?","petrification",["carbonization","distillation","freezing"],"Petrification (permineralization) fills the pore spaces of wood or bone with mineral matter, turning the remains to stone while keeping their structure.",{});}]),["The spaces inside the material fill with minerals."]);
E("es-u2-211-q05",2,["EA12.2.11"],2,"var",varset([function(){return mcq("Which fossil is correctly matched with its method of formation? Fossil Method of Formation","foot prints: trace",["bones: mold and cast","coprolites: carbonization","frozen remains: petrification"],"Footprints are the classic trace fossil, the record of an animal's activity. Fossil excrement (coprolites) is also a trace fossil, not carbonization, and frozen remains are preserved whole, not petrified. (House fix: the source printed 'petrifaction'; the standard term is 'petrification'.)",{});}]),["One of these is a record of activity rather than a body part."]);
E("es-u2-211-q06",2,["EA12.2.11"],2,"var",varset([function(){return mcq("Which statement is correct about the fossil of a Miocene worm found in northern Canada?","No part of the worm is preserved.",["It consists of the remains of a hard body part.","The animal burrowed into a tar pit.","The burrow contains insect remains."],"A worm has no hard body parts, so nothing of the worm itself survives; what is preserved is its burrow, a trace fossil. The statement that no part of the worm is preserved is the correct one.",{});}]),["A worm is soft-bodied: what could actually be preserved?"]);
E("es-u2-211-q07",2,["EA12.2.11"],2,"var",varset([function(){return mcq("A bedding plane exposes a trail of three-toed footprints. The prints are evenly spaced, all point in the same direction, and none of them overlap. What can most directly be inferred from this trackway?","The animal moved steadily in one direction, and its stride length can be measured",["The animal's body was preserved in the sediment soon after the tracks were made","The animal's exact species and age can be determined from the spacing of the tracks","The animal lived in deep ocean water, where steady currents spaced out the tracks"],"A trackway is a trace fossil: it records an animal's activity rather than its body. The direction the prints point gives the direction of travel, and the even spacing between prints gives a stride length, showing steady movement. Nothing of the animal's body is preserved, and a trackway alone cannot fix an exact species or age.",{});}]),["A trackway records behaviour: spacing and direction are the data it holds."]);

/* ----- EA12.2.12: Geological evidence that life, climate, continental positions and the crust have changed ----- */
E("es-u2-212-q01",2,["EA12.2.12"],2,"var",varset([function(){var q=mcq("Which factor most likely contributed to the position change of fossils in the diagram below?","the environment changed from a forest area to a freshwater lake",["the environment changed from a forest area to a marine environment","the environment changed from an ice-covered area to a marine environment","the environment became drier and more severe over time"],"Reading the column upward, plant fossils (fern, then leaves) give way to freshwater forms (shell, then fish): the area changed from forest to a freshwater lake environment over time.",{});q.figure='<img src="banks/earth-3209/assets/u2-212-jun06-54.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Read the fossils from the bottom (oldest) to the top (youngest)."]);
E("es-u2-212-q02",2,["EA12.2.12"],2,"var",varset([function(){return mcq("What evidence tells geologists that the supercontinent broke apart?","Fossils of Glossopteris are found on many continents.",["Boulders are found at the base of large mountains.","Cephalopods are found on both the Atlantic and Pacific coasts.","Fossil ivy leaves are found in Antarctica."],"Glossopteris was a land plant whose heavy seeds could not cross oceans, yet its fossils occur on South America, Africa, India, Australia and Antarctica. The continents must once have been joined, and have since broken apart and drifted.",{});}]),["The same land plant turns up on continents now separated by oceans."]);
E("es-u2-212-q03",2,["EA12.2.12"],2,"var",varset([function(){return mcq("Coal deposits, formed from lush tropical vegetation, are found in Antarctica. What does this evidence most directly suggest?","Antarctica's climate was once much warmer than it is today.",["Coal can form in any climate, including beneath polar ice caps.","The coal was carried to Antarctica by ocean currents.","Tropical plants are able to grow underneath Antarctic ice."],"Coal forms from dense vegetation in warm, swampy climates. Finding it in Antarctica means that land once supported a tropical climate, direct evidence that climate has changed over geologic time.",{});}]),["What climate does coal formation require?"]);

/* ----- EA12.2.13: The geologic time scale is divided into eons, eras, periods, and epochs ----- */
E("es-u2-213-q01",2,["EA12.2.13"],1,"var",varset([function(){return mcq("Which is the shortest span of geologic time?","epoch",["eon","era","period"],"From longest to shortest, the divisions are eon, era, period, epoch, so the epoch is the shortest span.",{});}]),["Order the four divisions by size."]);
E("es-u2-213-q02",2,["EA12.2.13"],1,"var",varset([function(){return mcq("Which list gives the divisions of the geologic time scale in order from largest to smallest?","eon, era, period, epoch",["epoch, period, era, eon","era, eon, epoch, period","period, epoch, eon, era"],"Eons are divided into eras, eras into periods, and periods into epochs, so the largest-to-smallest order is eon, era, period, epoch.",{});}]),["Each division is split into the next one down."]);

/* ----- EA12.2.14: Precambrian time represents the greatest part of Earth history ----- */
E("es-u2-214-q01",2,["EA12.2.14"],1,"var",varset([function(){return mcq("What is the largest division of time in Earth's history?","Precambrian",["Cenozoic","Mesozoic","Paleozoic"],"Precambrian time runs from Earth's formation to about 541 million years ago, roughly 88 percent of all Earth history, far longer than the three Phanerozoic eras combined.",{});}]),["It covers everything before the Cambrian."]);
E("es-u2-214-q02",2,["EA12.2.14"],2,"var",varset([function(){return mcq("Earth is about 4.6 billion years old, and the Phanerozoic eon began about 541 million years ago. Approximately what percentage of Earth's history does Precambrian time represent?","about 88 percent",["about 12 percent","about 50 percent","about 65 percent"],"Precambrian time spans 4.6 billion minus 0.541 billion, about 4.06 billion years. 4.06 / 4.6 is about 0.88, so Precambrian time is about 88 percent of Earth history. The 12 percent figure is the Phanerozoic share.",{});}]),["Subtract, then divide by Earth's total age."]);

/* ----- EA12.2.15: The Phanerozoic eon represents the emergence of complex life forms ----- */
E("es-u2-215-q01",2,["EA12.2.15"],1,"var",varset([function(){return mcq("The name Phanerozoic means 'visible life'. Why is it an appropriate name for the current eon?","Its rocks preserve abundant fossils of large, complex life forms.",["It is the only eon in which living things existed on Earth.","Life became visible because eyes first evolved during the eon.","The eon's fossils are visible because they are all large dinosaurs."],"Phanerozoic rocks are full of obvious fossils of complex, multicellular organisms with shells, bones and other hard parts. Life existed long before, in the Precambrian, but it was mostly simple and microscopic, so it left a sparse fossil record.",{});}]),["Think about what shows up in the eon's rocks."]);
E("es-u2-215-q02",2,["EA12.2.15"],2,"var",varset([function(){return mcq("Which statement best distinguishes Phanerozoic time from Precambrian time?","Complex multicellular life emerges and diversifies through the Phanerozoic, while Precambrian life was dominated by simple, mostly single-celled organisms.",["Rocks of Phanerozoic age contain no fossils of any kind, because hard body parts had not yet evolved.","Precambrian time lasted only a few million years before complex life appeared at its end.","The Phanerozoic is another name for the Paleozoic era, the first era of complex life."],"The Phanerozoic is the eon of visible, complex life; the Precambrian, which came before it, was dominated by simple organisms. Watch the common mix-up: the Phanerozoic is an eon and contains the Paleozoic, Mesozoic and Cenozoic eras; it is not itself an era.",{});}]),["Eon versus era matters in one of these options."]);

/* ----- EA12.2.16: Distinguish Precambrian time from the Paleozoic, Mesozoic, and Cenozoic eras ----- */
E("es-u2-216-q01",2,["EA12.2.16"],1,"var",varset([function(){return mcq("Which represents the correct chronological order of geologic time?","Precambrian, Paleozoic, Mesozoic, Cenozoic",["Cenozoic, Mesozoic, Paleozoic, Precambrian","Mesozoic, Cenozoic, Paleozoic, Precambrian","Precambrian, Mesozoic, Paleozoic, Cenozoic"],"Precambrian time comes first, followed by the Paleozoic (ancient life), Mesozoic (middle life) and Cenozoic (recent life) eras. (The source prints the sequences with arrows; they are given here as comma lists.)",{});}]),["Ancient, middle, then recent life, after the long Precambrian."]);
E("es-u2-216-q02",2,["EA12.2.16"],1,"var",varset([function(){return mcq("To which geologic era does the Cambrian belong?","Paleozoic",["Cenozoic","Mesozoic","Precambrian"],"The Cambrian is the first period of the Paleozoic era, famous for the rapid diversification of complex life. (The source stem reads 'To which geoloic era'; corrected as a house fix.)",{});}]),["The Cambrian opens the era of ancient life."]);
E("es-u2-216-q03",2,["EA12.2.16"],2,"var",varset([function(){return mcq("The Ediacaran fossils at Mistaken Point in Newfoundland date back 600 million years which places these organisms in which interval of time?","Precambrian",["Cambrian","Mesozoic","Paleozoic"],"600 million years ago is before the Paleozoic era and the Cambrian period begin (about 541 million years ago), so these famous Newfoundland fossils are Precambrian in age.",{});}]),["Compare 600 million years with the start of the Paleozoic."]);

/* ----- EA12.2.17: List the dominant life forms present at each era ----- */
E("es-u2-217-q01",2,["EA12.2.17"],1,"var",varset([function(){return mcq("During which period did the first organisms with shells appear?","Paleozoic",["Cenozoic","Mesozoic","Precambrian"],"Shelled organisms appear in the Cambrian, at the start of the Paleozoic era, when complex life diversified rapidly. Precambrian life was soft-bodied and mostly microscopic.",{});}]),["Shells arrive with the Cambrian diversification."]);
E("es-u2-217-q02",2,["EA12.2.17"],1,"var",varset([function(){return mcq("During which geologic era did the first land plants appear?","Paleozoic",["Cenozoic","Mesozoic","Precambrian"],"The first land plants appear in the Paleozoic era, and by its later periods great coal forests covered the land.",{});}]),["Land plants predate the dinosaurs by a wide margin."]);
E("es-u2-217-q03",2,["EA12.2.17"],1,"var",varset([function(){return mcq("During which era were dinosaurs the dominant life form on land?","Mesozoic",["Cenozoic","Paleozoic","Precambrian"],"Dinosaurs dominated the land through the Mesozoic era, the age of reptiles, from about 252 to 66 million years ago.",{});}]),["The Mesozoic is the age of reptiles."]);
E("es-u2-217-q04",2,["EA12.2.17"],1,"var",varset([function(){var q=mcq("To which geologic era does the trilobites below belong?","Paleozoic",["Cenozoic","Mesozoic","Precambrian"],"Trilobites are marine arthropods that appear in the Cambrian and thrive through the Paleozoic era, disappearing in the end-Permian extinction.",{});q.figure='<img src="banks/earth-3209/assets/u2-217-aug09-53.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Trilobites are an index fossil group for one whole era."]);
E("es-u2-217-q05",2,["EA12.2.17"],2,"var",varset([function(){return mcq("Which geologic time frame is correctly matched with its dominate life form? Age Dominant Life Form","Paleozoic: amphibians",["Cenozoic: fish","Mesozoic: mammals","Precambrian: reptiles"],"Amphibians were a dominant land group of the later Paleozoic era. Fish arose earlier (Paleozoic) and still thrive; mammals dominate the Cenozoic, not the Mesozoic; reptiles appear in the Paleozoic, long after the Precambrian.",{});}]),["Fish, amphibians, reptiles, mammals: place each group's heyday."]);
E("es-u2-217-q06",2,["EA12.2.17"],2,"var",varset([function(){var q=mcq("Which groups are extinct on the graph below?","trilobites, ammonites, dinosaurs",["ammonites, clams","ammonites, dinosaurs","trilobites, clams"],"On the graph, the range bars for trilobites, ammonites and dinosaurs all end before the present, so all three groups are extinct. Clams range through to the Cenozoic and survive today.",{});q.figure='<img src="banks/earth-3209/assets/u2-217-aug07-58.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["A group is extinct if its bar stops before the present."]);

/* ----- EA12.2.18: List the time frame that correlates with the dominant life form ----- */
E("es-u2-218-q01",2,["EA12.2.18"],1,"var",varset([function(){return mcq("In which time period did trilobites become extinct?","late Paleozoic",["early Cenozoic","late Mesozoic","late Precambrian"],"Trilobites survived the whole Paleozoic era but disappeared in the end-Permian mass extinction, at the end of the late Paleozoic.",{});}]),["Trilobites vanish in the greatest mass extinction, ending their era."]);
E("es-u2-218-q02",2,["EA12.2.18"],1,"var",varset([function(){return mcq("When did dinosaurs become extinct?","end of Mesozoic",["beginning of Paleozoic","end of Paleozoic","middle of Cenozoic"],"Dinosaurs (other than birds) became extinct 66 million years ago, at the end of the Mesozoic era, the boundary with the Cenozoic.",{});}]),["Their extinction closes the era they dominated."]);
E("es-u2-218-q03",2,["EA12.2.18"],2,"var",varset([function(){return mcq("Which correctly shows the evolution of life on Earth?","fish, amphibian, reptiles, mammals",["amphibian, reptiles, mammals, fish","mammals, reptiles, amphibian, fish","reptiles, mammals, fish, amphibian"],"Life moved from water to land in this order: fish first, then amphibians, then reptiles, then mammals. (The source prints the sequences with arrows; they are given here as comma lists.)",{});}]),["The sequence follows the move from water to land."]);
E("es-u2-218-q04",2,["EA12.2.18"],2,"var",varset([function(){return mcq("Which represents the correct order in which organisms appeared on Earth?","trilobites, amphibians, reptiles, mammals",["amphibians, trilobites, mammals, reptiles","mammals, reptiles, amphibians, trilobites","trilobites, reptiles, amphibians, mammals"],"Trilobites appear in the Cambrian seas, amphibians in the later Paleozoic, reptiles after them, and mammals last. (The source prints the sequences with arrows; they are given here as comma lists.)",{});}]),["Trilobites are Cambrian; mammals come last."]);
E("es-u2-218-q05",2,["EA12.2.18"],2,"var",varset([function(){return mcq("Which is the correct pairing of the geological boundary and the extinction of major life forms? Geological Boundary Extinction of Life Forms","Paleozoic/Mesozoic: Marine Invertebrates",["Mesozoic/Cenozoic: Mammals","Precambrian/Paleozoic: Land Plants","Precambrian/Paleozoic: Reptiles"],"The end-Permian extinction at the Paleozoic/Mesozoic boundary wiped out the great majority of marine invertebrate species. Mammals were not extinguished at the Mesozoic/Cenozoic boundary (they rose after it), and neither land plants nor reptiles existed at the Precambrian/Paleozoic boundary to become extinct.",{});}]),["One boundary hosts the largest extinction of all."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The item is decided by recalling the one taught definition, that the Paleozoic begins with abundant shelled life, and applying it to the stated age.
// LEVELBASIS: es-u2-218-q06=the taught definition of the Paleozoic base applied to a hypothetical find
E("es-u2-218-q06",2,["EA12.2.18"],2,"var",varset([function(){return mcq("If fossils of animals with shells were found in rock that existed 800 million years ago, how would this change the geologic time scale?","Paleozoic boundary would begin at 800 million years.",["Dinosaurs would appear in the early Paleozoic","Mesozoic would include the last 800 million years","Trilobites would move to the Cretaceous"],"The Paleozoic is defined by the appearance of abundant shelled, complex life. Finding shelled animals at 800 million years would push the base of the Paleozoic (and the Phanerozoic) back to that age.",{});}]),["What event currently defines the base of the Paleozoic?"]);

/* ----- EA12.2.19: Recognize that life forms, climate, continental positions, and Earth's crust have changed over time ----- */
E("es-u2-219-q01",2,["EA12.2.19"],2,"var",varset([function(){return mcq("Which environment did the trilobite live in?","shallow marine and low energy",["deep ocean marine and high energy","freshwater and high energy","freshwater and low energy"],"Trilobites were bottom-dwelling marine animals. Their flat, segmented bodies and delicate appendages suit quiet, shallow marine water, and their fossils occur in shallow-marine rocks.",{});}]),["Trilobites are marine, and their build suits calm water."]);
E("es-u2-219-q02",2,["EA12.2.19"],2,"var",varset([function(){return mcq("Which best compares oxygen concentration in Earth's atmosphere over time? Precambrian Cenozoic","Precambrian: low; Cenozoic: high",["Precambrian: high; Cenozoic: high","Precambrian: high; Cenozoic: low","Precambrian: low; Cenozoic: low"],"Early Earth had almost no free oxygen; oxygen built up through the Precambrian as photosynthetic organisms released it, reaching high levels by the Cenozoic.",{});}]),["Free oxygen is a product of early life."]);
E("es-u2-219-q03",2,["EA12.2.19"],1,"var",varset([function(){return mcq("Which observation is evidence that life on Earth has changed over time?","Fossil species common in older rock layers are absent from younger layers and from the living world.",["Rivers carry sediment from the land and deposit it in the sea.","Rock layers in a cliff face are stacked one on top of another.","The same species of fish is found in oceans around the world today."],"Species that vanish from the fossil record and are not alive today show that the set of living things has changed over geologic time. The other observations describe present-day processes or rock order, not change in life.",{});}]),["Look for something that used to live but no longer does."]);

/* ----- Constructed-Response Practice ----- */
// Source: August 2008 public exam, item 61(b).
E("es-u2-cr-q01",2,["EA12.2.1"],2,"var",varset([function(){return textq("Two hikers are looking at a valley that was formed by a river. Describe the different ways the hikers would describe the formation of the valley if one hiker had a uniformitarian view and the other had a catastrophist view.",["Uniformitarian view: the valley was carved gradually, over millions of years, by river erosion and weathering that still operate today. Catastrophist view: the valley formed rapidly, over a short time, by a sudden catastrophic event."],"<b>Model answer:</b> The uniformitarian hiker would say the valley formed over an extremely long period of time (perhaps millions of years) through physical processes such as erosion and weathering, which have shaped Earth throughout its history and still act today. The catastrophist hiker would say the valley formed over a relatively short period of time through some sudden, catastrophic event, such as an earthquake.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: the uniformitarian explanation (gradual processes over a very long time).<br>- 1 mark: the catastrophist explanation (a sudden event over a short time).<br><br>",{});}]),["One view is gradual and one is sudden; name the process in each."]);

/* ----- Constructed-Response Practice ----- */
// Source: August 2006 public exam, item 61(b).
E("es-u2-cr-q02",2,["EA12.2.1","EA12.2.19"],2,"var",varset([function(){return textq("Using the concept of uniformitarianism, predict the effect that this concept would have on future mass extinctions.",["Processes that caused past extinctions (plate tectonics, meteorite impacts) still operate today, so mass extinctions are likely to occur again in the future."],"<b>Model answer:</b> Uniformitarianism says the processes operating today also operated in the past and will continue into the future. Mass extinctions in the past were driven by processes such as plate tectonics and meteorite impacts, and because those same processes continue, mass extinctions may occur again in the future.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: identifying a process that caused past extinctions and still operates (plate tectonics, meteorite impact).<br>- 1 mark: concluding that mass extinctions may therefore happen again.<br><br>",{});}]),["Past causes, still operating, applied to the future."]);

/* ----- Constructed-Response Practice ----- */
// Source: Dr Dean sample final, item 77(b).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The quotation is a standard illustration of the unit's named principle; identifying uniformitarianism and stating its textbook explanation is recognition plus the taught account.
// LEVELBASIS: es-u2-cr-q03=recognition of uniformitarianism and its standard explanation
E("es-u2-cr-q03",2,["EA12.2.1","EA12.2.12"],2,"var",varset([function(){return textq("Based on the information below, answer the question that follows. 'The Earth has been covered by giant combinations of continents, called supercontinents, many times in its past, and it will be again one day in the distant future. The next predicted supercontinent ... may form when the Americas and Asia both drift northward to merge, closing off the Arctic Ocean ....' (Charles Q. Choi, Our Amazing Planet) Identify and explain a concept that scientists could use to support the idea suggested in the above quotation.",["Uniformitarianism: the processes that formed and broke up past supercontinents still operate today, so they will keep operating and can build another supercontinent."],"<b>Model answer:</b> The concept is uniformitarianism. It holds that the same geologic processes that operated in the past are still operating today and will continue to operate in the future. Earth has formed and destroyed supercontinents before through plate movement; since those same processes continue, another supercontinent can form again.<br><br><b>Marking points (3 marks):</b><br>- 1 mark: identifying the concept as uniformitarianism.<br>- 1 mark: explaining the concept (past processes still operate today and will continue).<br>- 1 mark: relating it to past and future supercontinents.<br><br>",{});}]),["Which concept links Earth's past behaviour to its future?"]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2008 public exam, item 61(a).
E("es-u2-cr-q04",2,["EA12.2.3"],2,"var",varset([function(){return textq("Explain how superposition and cross-cutting relationships are used in relative dating.",["Superposition orders undisturbed layers (bottom oldest); a feature that cuts across rocks is younger than the rocks it cuts."],"<b>Model answer:</b> Superposition: in an undisturbed sedimentary sequence, each layer is older than the one above it, so the relative order of layers can be read from the bottom up. Cross-cutting relationships: any feature that cuts across a rock (a dyke, sill or fault) must be younger than the rock it cuts, because the rock had to exist first. Together the two principles let geologists place rock units and events in chronological order without knowing their numerical ages.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: superposition correctly explained.<br>- 1 mark: cross-cutting relationships correctly explained.<br><br>The scheme lists a third point (using the principles to arrange events chronologically); the item carries 2 marks, so two full points earn full credit.",{});}]),["One principle uses position; the other uses what cuts what."]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2009 public exam, item 63(f).
E("es-u2-cr-q05",2,["EA12.2.3"],2,"var",varset([function(){return textq("Angular unconformities are more commonly found in mountain-building regions of Earth than disconformities. Explain why this is so.",["Mountain building folds and tilts layers; erosion then bevels them and new flat layers are deposited on top, producing an angular unconformity. A disconformity is only an erosion surface between parallel layers, needing no tilting."],"<b>Model answer:</b> In mountain-building regions, compression during orogenesis folds and tilts the rock layers. When the tilted layers are uplifted and eroded, and deposition later resumes with flat-lying layers on top, the result is an angular unconformity. A disconformity, by contrast, is simply an erosional surface between parallel layers, so it requires no tilting and is not tied to mountain building.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: tilting or folding by compression during mountain building, followed by erosion and renewed deposition.<br>- 1 mark: the contrast with a disconformity (parallel layers, erosion surface only).<br><br>The original item supplied a figure naming the two unconformity types; the comparison is stated in words here.",{});}]),["What does mountain building do to layers before erosion acts?"]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2008 public exam, item 63(a)(i).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Arranging a listed set of events is the taught relative-dating routine in list form; each placement is one of its standard rules.
// LEVELBASIS: es-u2-cr-q06=the taught relative-dating routine applied to a listed event set
E("es-u2-cr-q06",2,["EA12.2.4"],2,"var",varset([function(){return textq("Use the list of events below to answer the question that follows. A: deposition of shale. B: folding of pre-existing limestone. C: intrusion of granite. D: deposition of limestone. E: erosion of present-day surface. F: intrusion of basalt. G: deposition of sandstone. Arrange the events in chronological order from oldest to youngest.",["D, B, G, C, A, F, E"],"<b>Model answer:</b> D, B, G, C, A, F, E. The limestone (D) must be deposited before it can be folded (B). Sandstone (G) lies on the folded limestone. The granite (C) cuts the sandstone, the shale (A) is deposited over the granite, the basalt (F) cuts the shale, and the present-day erosion surface (E) truncates everything, so it is last.<br><br><b>Marking points (3 marks):</b><br>- 0.5 mark per letter placed in the correct position, to a maximum of 3 marks.<br><br>",{});}]),["The limestone exists before it can fold; the erosion surface truncates everything."]);

/* ----- Constructed-Response Practice ----- */
// Source: August 2008 public exam, item 63(g).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The stem lists every event in order; the drawing executes the listed sequence, which is the taught construction for this indicator.
// LEVELBASIS: es-u2-cr-q07=executing the stem's listed event sequence as a drawing
E("es-u2-cr-q07",2,["EA12.2.4"],2,"var",varset([function(){return textq("Draw a cross-section showing the following sequence of events: (i) sandstone, shale, and conglomerate are deposited in horizontal layers; (ii) the layers are folded into a syncline and an anticline; (iii) an erosion event (E) occurs; (iv) a limestone unit (L) is deposited on top of the sequence; (v) magma (M) intrudes the entire sequence but does not reach the surface; (vi) contact metamorphism (X) occurs along the sides of the intrusion. Use the legend: SS = sandstone, S = shale, C = conglomerate, LS = limestone, E = erosion, M = magma, X = contact metamorphism.",["Horizontal SS, S, C layers folded into a syncline and anticline, cut by erosion surface E, flat limestone on top, intrusion M crossing all units without reaching the surface, X symbols along both margins of M."],"<b>Model answer:</b> Draw the three sedimentary units as horizontal layers in the order deposited, fold the whole stack into one anticline and one syncline, and truncate the folds with the erosion surface E. Lay the limestone flat across the top of E. Draw the magma body M cutting up through every unit, including the limestone, but stopping below the surface, with X marked along both contacts where the magma baked the surrounding rock.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: correct event order in the drawing (deposition, folding, erosion, limestone).<br>- 1 mark: intrusion M cutting the whole sequence without reaching the surface, with contact metamorphism X along its margins, all units labelled from the legend.<br><br>",{});}]),["Build the drawing event by event, in order."]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2007 public exam, item 63(g).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Ordering the section, naming the angular unconformity and picking the older intrusion by cross-cutting are the taught moves of EA12.2.4 chained.
// LEVELBASIS: es-u2-cr-q08=the taught relative-dating routine plus the cross-cutting comparison of two intrusions
E("es-u2-cr-q08",2,["EA12.2.4"],2,"var",varset([function(){var q=textq("Use the diagram below to answer the following questions. (i) List the rock units in order from oldest to youngest. (ii) Identify the feature labelled K. (iii) Identify the oldest igneous rock unit in the diagram, and explain your choice.",["(i) J, I, H, F, D, E, K, C, B, A, G. (ii) K is an angular unconformity. (iii) E is the oldest igneous unit, because G cuts E and contact-metamorphoses it."],"<b>Model answer:</b> (i) Oldest to youngest: J, I, H, F, D, E, K, C, B, A, G. The tilted set (J up to D) was deposited first, then the granite E intruded; K is the erosion surface cut across them; the flat set C, B, A was deposited on K; the dyke G cuts everything, so it is youngest. (ii) K is an angular unconformity. (iii) E is the oldest igneous unit: the dyke G cuts across E (cross-cutting relationships), and contact metamorphism from G affected E, so E existed first.<br><br><b>Marking points (4 marks):</b><br>- 1 mark: the J-I-H-F-D-E block in the correct order in part (i).<br>- 1 mark: the K-C-B-A-G block in the correct order in part (i).<br>- 1 mark: K identified as an angular unconformity.<br>- 1 mark: E identified as the oldest igneous unit, with the cross-cutting or contact-metamorphism reasoning.<br><br>Diagram key: A conglomerate, B sandstone, C shale, D limestone, F sandstone, H conglomerate, I coal, J sandstone, E granite, G basalt.",{});q.figure='<img src="banks/earth-3209/assets/u2-24-jun07-63g.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Work the tilted set first, then the surface K, then the flat set and the dyke."]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2009 public exam, item 63(g).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Ordering by superposition, then the contact-metamorphism test for whether a unit is intrusive: both are the section's taught moves.
// LEVELBASIS: es-u2-cr-q09=the taught relative-dating routine plus the contact-metamorphism test
E("es-u2-cr-q09",2,["EA12.2.4"],2,"var",varset([function(){var q=textq("Use the diagram below to answer the following questions. (i) List the rock units in order from oldest to youngest. (ii) Is rock unit A sedimentary or intrusive? Give a reason for your answer.",["(i) B, C, H, G, F, D, E, J, I, A. (ii) A is intrusive: contact metamorphism (the X symbols) appears in the layers both below and above it."],"<b>Model answer:</b> (i) Oldest to youngest: B, C, H, G, F, D, E, J, I, A. The sedimentary units were deposited in superposition order, and A cuts across the top of the sequence, so A is youngest. (ii) A is an intrusive igneous unit. The X symbols (contact metamorphism) appear in layer J below it and in layer I above it; only a hot intrusion baking the rock on both sides explains metamorphism both below and above.<br><br><b>Marking points (4 marks):</b><br>- 0.5 mark each for the blocks B-C, H-G-F, D-E and J-I-A in the correct order in part (i) (2 marks).<br>- 1 mark: A identified as intrusive.<br>- 1 mark: the reason (contact metamorphism on both sides of A).<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u2-24-jun09-63g.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["For part (ii), look at where the X symbols sit relative to A."]);

/* ----- Constructed-Response Practice ----- */
// Source: August 2007 public exam, item 63(j).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Ordering by superposition and intrusion, then the principle of inclusions and its standard formation story: the taught routine and the taught explanation.
// LEVELBASIS: es-u2-cr-q10=the taught relative-dating routine plus the principle of inclusions
E("es-u2-cr-q10",2,["EA12.2.4"],2,"var",varset([function(){var q=textq("Use the diagram below to answer the following questions. (i) List the rock units in order from oldest to youngest. (ii) Identify the feature found in rock unit M. (iii) Explain how the feature in rock unit M was formed.",["(i) Q, O, N, L, M, P, H, I, J, K. (ii) Inclusions (included fragments of older rock). (iii) When M intruded, pieces of the surrounding units N and L broke off and were enclosed in M as it solidified."],"<b>Model answer:</b> (i) Oldest to youngest: Q, O, N, L, M, P, H, I, J, K. The sedimentary units were deposited in order; M intrudes L and N; P, H, I and J were deposited above; K is the youngest intrusion. (ii) The feature in M is inclusions: fragments of other rock enclosed within it. (iii) As the magma of M forced its way through units N and L, fragments of those rocks were broken off and incorporated into M, where they were trapped as the magma solidified. The inclusions must be older than the rock that contains them.<br><br><b>Marking points (4 marks):</b><br>- 2 marks: the sequence in part (i) in the correct order.<br>- 1 mark: the feature in M identified as inclusions.<br>- 1 mark: the explanation (fragments of N and L broken off and enclosed during the intrusion of M).<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u2-24-aug07-63j.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Fragments inside a rock are older than the rock around them."]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2006 public exam, item 63(d).
E("es-u2-cr-q11",2,["EA12.2.4"],2,"var",varset([function(){var q=textq("The diagram below shows a granite (A) overlain by a shale (B). Describe two features that would indicate the contact between the two rock units is an erosion surface.",["Any two of: inclusions of granite A contained in shale B; no contact metamorphism at the base of the shale; the top of A is a weathered (exfoliation) surface; the surface of A is irregular."],"<b>Model answer:</b> Any two of the following indicate an erosion surface rather than an intrusive contact: (1) the shale B contains inclusions (fragments) of the granite A, showing the granite existed and was being eroded before the shale was deposited; (2) there is no contact metamorphism at the base of the shale, which an intruding hot granite would have produced; (3) the top of the granite is a weathered surface (exfoliation); (4) the surface of the granite is irregular, as an eroded land surface would be.<br><br><b>Marking points (2 marks):</b><br>- 1 mark for each of two valid features.<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u2-24-jun06-63d.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Think about what an intrusion would do to the shale, and what erosion would leave behind."]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2006 public exam, item 61(a).
E("es-u2-cr-q12",2,["EA12.2.7"],2,"var",varset([function(){return textq("An organism dies with 28 kg of carbon-14 in its body. Given that the half-life of carbon-14 is 5,730 years, calculate the mass of carbon-14 remaining if the fossil of this organism is 22,920 years old. Show your workings.",["22,920 / 5,730 = 4 half-lives; 28 to 14 to 7 to 3.5 to 1.75 kg remaining."],"<b>Model answer:</b> Number of half-lives = 22,920 / 5,730 = 4. Halving the mass four times: 28 kg, 14 kg, 7 kg, 3.5 kg, 1.75 kg. So 1.75 kg of carbon-14 remains.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: determining that 4 half-lives have passed.<br>- 1 mark: the remaining mass, 1.75 kg.<br><br>The scheme's worked lines contain unit typos from the source document (a gram chain and two values belonging to other items); the banked calculation follows the item's own data.",{});}]),["Divide the age by the half-life first."]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2007 public exam, item 61.
E("es-u2-cr-q13",2,["EA12.2.7"],2,"var",varset([function(){return textq("Use the data in the table below to answer the questions that follow. Sample A: half-life 2.5 million years, fraction of parent isotope remaining 1/128. Sample B: half-life 4.3 million years, fraction of parent isotope remaining 1/16. (i) Determine the number of half-lives experienced by each sample. (ii) Which sample is older? Justify your answer.",["(i) A: 7 half-lives; B: 4 half-lives. (ii) Sample A is older: A = 7 x 2.5 = 17.5 million years; B = 4 x 4.3 = 17.2 million years."],"<b>Model answer:</b> (i) Sample A: 1/128 remaining is (1/2) to the seventh power, so 7 half-lives. Sample B: 1/16 remaining is (1/2) to the fourth power, so 4 half-lives. (ii) Sample A is older. Age of A = 7 x 2.5 million = 17.5 million years. Age of B = 4 x 4.3 million = 17.2 million years. More half-lives does not automatically mean older; the half-life length must be multiplied in.<br><br><b>Marking points (4 marks):</b><br>- 1 mark: 7 half-lives for Sample A.<br>- 1 mark: 4 half-lives for Sample B.<br>- 1 mark: the two calculated ages (17.5 and 17.2 million years).<br>- 1 mark: Sample A identified as older, justified by the ages.<br><br>",{});}]),["Convert each fraction to a count of halvings, then multiply by each half-life."]);

/* ----- Constructed-Response Practice ----- */
// Source: August 2007 public exam, item 61(a).
E("es-u2-cr-q14",2,["EA12.2.7"],2,"var",varset([function(){var q=textq("The diagram below shows the pattern of radioactive decay in a mineral sample. Use it to calculate the age of the sample. [ A = undecayed atoms, B = decayed atoms. In the diagram's key, an open circle is an undecayed atom and a solid circle is a decayed atom. The half-life for the radioactive sample is 2.3 million years. ]",["8 of 32 atoms remain undecayed, so 1/4 remains: 2 half-lives; age = 2 x 2.3 million = 4.6 million years."],"<b>Model answer:</b> Count the atoms in the grid: 8 of the 32 original atoms are still undecayed, so the fraction remaining is 8/32 = 1/4, which is 2 half-lives. Age = 2 x 2.3 million years = 4.6 million years.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: the fraction remaining (1/4) converted to 2 half-lives.<br>- 1 mark: the age, 4.6 million years.<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u2-27-aug07-61a.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Count undecayed atoms out of the total first."]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2008 public exam, item 61(b).
E("es-u2-cr-q15",2,["EA12.2.7"],2,"var",varset([function(){return textq("Radioactive element X has a half-life of 200,000 years. Given that there was originally 256 grams of element X in a rock, how much element X would be left if the rock is 1 million years old?",["1,000,000 / 200,000 = 5 half-lives; 256 to 128 to 64 to 32 to 16 to 8 g; 8 g remains."],"<b>Model answer:</b> Number of half-lives = 1,000,000 / 200,000 = 5. Halving 256 g five times: 128, 64, 32, 16, 8. So 8 g of element X remains.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: determining that 5 half-lives have passed.<br>- 1 mark: the remaining mass, 8 g.<br><br>",{});}]),["Divide the rock's age by the half-life, then halve the mass that many times."]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2009 public exam, item 61(a).
E("es-u2-cr-q16",2,["EA12.2.7"],2,"var",varset([function(){return textq("Calculate the age of a mummified human if there is 6.25 percent of its original carbon-14 remaining. [Half-life of carbon-14 = 5,730 years]. Show all calculations.",["6.25% = 1/16 remaining, so 4 half-lives; age = 4 x 5,730 = 22,920 years."],"<b>Model answer:</b> Halving from 100 percent: 50, 25, 12.5, 6.25. Reaching 6.25 percent takes 4 half-lives. Age = 4 x 5,730 = 22,920 years.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: determining that 4 half-lives have passed.<br>- 1 mark: the age, 22,920 years.<br><br>",{});}]),["Halve 100 percent until you reach 6.25 percent, and count the steps."]);

/* ----- Constructed-Response Practice ----- */
// Source: Dr Dean sample final, item 77(a).
E("es-u2-cr-q17",2,["EA12.2.7"],2,"var",varset([function(){return textq("A sample was radioactively dated to be 2139 million years old. If the half-life of the radioactive isotope used is 713 million years and the rock originally contained 260 grams of parent isotope, what is the amount of parent isotope presently in the rock? (Show calculations below)",["2139 / 713 = 3 half-lives; 260 to 130 to 65 to 32.5 g; 32.5 g remains."],"<b>Model answer:</b> Number of half-lives = 2139 / 713 = 3. Halving 260 g three times: 130, 65, 32.5. So 32.5 g of the parent isotope remains.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: determining that 3 half-lives have passed (2139 divided by 713).<br>- 1 mark: the remaining mass, 32.5 g.<br><br>",{});}]),["This one runs the usual calculation in reverse: age first, then mass."]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2009 public exam, item 61(b).
// Level 3 audit Nov 29, 2026: Held at Level 3. The flaw is not shown: only the wrong outcome (an age 700 million years too old) is given, and the student must reason backwards through the parent-daughter ratio to name the error, contamination by the daughter isotope, and explain why it inflates the calculated age. Judgement test.
// LEVELBASIS: es-u2-cr-q18=error diagnosis: reasoning from an inflated age back to daughter contamination
E("es-u2-cr-q18",2,["EA12.11.5"],3,"var",varset([function(){return textq("In the 1950's, scientists determined the age of Earth to be 4.5 billion years old based on uranium/lead dating of meteorites. Canadian scientists at the Geological Survey of Canada initially determined an age of 3.5 billion years old for a rock sample. This age was later found to be incorrect and the rock was actually 2.8 billion years old. Which error most likely occurred during the dating of this rock sample to cause the age to be 3.5 billion years old, and why did this error cause an overestimation of age?",["Lead from the seals of the sample containers contaminated the sample, adding extra daughter isotope; more daughter makes more half-lives appear to have passed, so the calculated age was too old."],"<b>Model answer:</b> The error was contamination by the daughter isotope: lead from the seals of the sample containers entered the sample, raising the measured amount of lead (daughter product). A higher daughter-to-parent ratio makes it appear that more half-lives have passed than actually have, so the calculated age (3.5 billion years) overestimated the true age (2.8 billion years).<br><br><b>Marking points (2 marks):</b><br>- 1 mark: the error (extra lead from the container seals added to the sample).<br>- 1 mark: the mechanism (added daughter isotope inflates the ratio and the calculated number of half-lives, so the age comes out too old).<br><br>",{});}]),["The date came out too old: which isotope measurement was inflated, and how?"]);

/* ----- Constructed-Response Practice ----- */
// Source: August 2009 public exam, item 61(b).
E("es-u2-cr-q19",2,["EA12.11.5","EA12.2.7"],2,"var",varset([function(){return textq("Using the data below, explain which pair of isotopes could most accurately be used to date an early Precambrian rock sample. Uranium-238 and Lead-206: half-life 4.5 billion years. Uranium-235 and Lead-207: half-life 713 million years. Carbon-14 and Nitrogen-14: half-life 5,730 years.",["Uranium-235 and Lead-207: an early Precambrian rock is about 4.4 billion years old, about 6 half-lives of U-235, leaving measurable parent; C-14's half-life is far too short and U-238's is too long (less than one half-life)."],"<b>Model answer:</b> An early Precambrian rock is approximately 4.4 billion years old. The most accurate pair is uranium-235 and lead-207: dividing 4.4 billion years by the 713-million-year half-life gives about 6 half-lives, leaving a significant, measurable amount of parent isotope. Carbon-14 and nitrogen-14 would not work: the 5,730-year half-life means roughly 767,000 half-lives would have passed, leaving an insignificant amount of carbon-14 to measure. Uranium-238 and lead-206 would also be inaccurate: with a 4.5-billion-year half-life, less than one half-life has passed, so the small amount of decay carries a large error.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: choosing uranium-235 and lead-207.<br>- 1 mark: the explanation, including why at least one other pair fails (C-14 far too short, or U-238 too long for even one half-life).<br><br>Note the official answer rejects the longest half-life: less than one half-life of decay is too little to measure accurately.",{});}]),["A good pair leaves a measurable amount of parent after the rock's whole lifetime."]);

/* ----- Constructed-Response Practice ----- */
// Source: Authored for this bank from the curriculum guide's Labrador zircons STSE elaboration for EA12.7.3.
E("es-u2-cr-q20",2,["EA12.7.3"],2,"var",varset([function(){return textq("Zircon crystals from Labrador are among the oldest materials dated on Earth. In your own words, explain how scientists use radioactive decay in such zircons to establish an absolute age, using appropriate scientific language and conventions.",["Uranium-238 in the zircon decays to lead-206 at a constant half-life of 4.5 billion years; measuring the parent-to-daughter ratio gives the number of half-lives since crystallization, and multiplying gives the age in years."],"<b>Model answer:</b> When a zircon crystallizes, it incorporates uranium but excludes lead, so its clock starts at zero daughter product. The parent isotope uranium-238 then decays to the daughter isotope lead-206 at a constant rate, with a half-life of 4.5 billion years. Measuring the parent-to-daughter ratio in the zircon gives the number of half-lives that have passed since crystallization; multiplying that number by 4.5 billion years gives the absolute age of the zircon.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: decay at a constant, known half-life, with parent and daughter isotopes named correctly.<br>- 1 mark: the ratio converted to a number of half-lives and then to an age stated with units.",{});}]),["Name the parent, the daughter, the half-life, and the step from ratio to age."]);

/* ----- Constructed-Response Practice ----- */
// Source: August 2007 public exam, item 64(a).
E("es-u2-cr-q21",2,["EA12.2.10"],2,"var",varset([function(){return textq("Give reasons why an earthworm is not likely to be preserved as a fossil in the fossil record.",["No hard body parts; soft tissue decays quickly; lives in soil exposed to bacteria and predators."],"<b>Model answer:</b> An earthworm has no hard body parts such as shell or bone, so there is nothing resistant to preserve. It lives in soil, where it is exposed to predators and decay organisms, and its soft body decomposes quickly after death, long before burial could protect it.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: no hard body parts.<br>- 1 mark: rapid decay of the soft body before burial (soil habitat, predation or decomposition).<br><br>",{});}]),["Run the fossilization conditions and check the earthworm against each."]);

/* ----- Constructed-Response Practice ----- */
// Source: June 2009 public exam, item 64(a).
E("es-u2-cr-q22",2,["EA12.2.10"],2,"var",varset([function(){return textq("Remains of dinosaurs have been found in the Badlands of Alberta. (i) What type of fossils most likely exist in the rock to show proof that dinosaurs once lived in that area? Explain how this type of fossil formed. (ii) Jellyfish have been found in the fossil record. What is one main condition that is necessary for the Jellyfish to become fossilized?",["(i) Trace fossils: indirect evidence such as footprints, gastroliths and coprolites, formed when activity marks or stomach stones were buried and preserved. (ii) Rapid burial."],"<b>Model answer:</b> (i) Trace fossils. They are indirect evidence of the dinosaurs rather than body parts: footprints left in sediment that was later buried and lithified, gastroliths (polished stones swallowed to grind food), and coprolites (fossilized dung) all record dinosaur activity in the area. (ii) A jellyfish is soft-bodied and decays within days, so the one essential condition is rapid burial, sealing the body away from scavengers and decay before it breaks down.<br><br><b>Marking points (3 marks):</b><br>- 1 mark: trace fossils identified as indirect evidence.<br>- 1 mark: a valid example with how it formed (footprints, gastroliths or coprolites).<br>- 1 mark: rapid burial as the condition for the jellyfish.<br><br>",{});}]),["Part (i) asks about evidence of activity, not body parts."]);

/* ----- Constructed-Response Practice ----- */
// Source: August 2007 public exam, item 64(b).
E("es-u2-cr-q23",2,["EA12.2.11"],2,"var",varset([function(){return textq("Describe how a beetle could be preserved as a fossil.",["Its hard chitin shell resists decay: it can form a mold and cast, be carbonized, or be trapped in amber."],"<b>Model answer:</b> A beetle has a hard outer shell of chitin, which resists decay long enough for fossilization. If the shell is buried and later dissolves, it leaves a mold that can fill with sediment or minerals to form a cast. Compression can carbonize the shell, leaving a thin carbon film. A beetle can also be trapped in tree resin, which hardens into amber and preserves the whole insect.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: the hard chitin shell as the feature that allows preservation.<br>- 1 mark: a correctly described process (mold and cast, carbonization, or preservation in amber).<br><br>",{});}]),["Start from the body part that makes preservation possible."]);

/* ----- Constructed-Response Practice ----- */
// Source: August 2008 public exam, item 64(a).
E("es-u2-cr-q24",2,["EA12.2.11"],2,"var",varset([function(){return textq("Explain how a carbonization fossil of a leaf can form.",["The leaf is buried between sediment layers; compression and time drive off its water and gases, leaving a thin dark film of carbon that keeps the leaf's outline."],"<b>Model answer:</b> A leaf that settles into quiet water is buried between layers of fine sediment. As more sediment accumulates, pressure and time drive off the leaf's volatile compounds (its water and gases), leaving behind a thin, dark film of nearly pure carbon that preserves the leaf's shape and outline as an impression.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: burial between sediment layers and compression.<br>- 1 mark: loss of volatile compounds leaving a thin carbon film impression.<br><br>",{});}]),["What is driven off, and what is left behind?"]);

/* ----- Constructed-Response Practice ----- */
// Source: August 2006 public exam, item 63(d)(ii).
E("es-u2-cr-q25",2,["EA12.2.12"],2,"var",varset([function(){return textq("Marine fossils are found high in the Himalayan Mountains. Explain how these fossils were able to form at such high elevations.",["The fossils formed in sea-floor sediments long before the mountains existed; the sediments were later squeezed and uplifted when India collided with Asia."],"<b>Model answer:</b> The marine organisms lived and were fossilized in sediments deposited in an ancient sea, long before the Himalayas existed. When the Indian plate collided with the Asian plate (a continent-continent collision), those sea-floor sedimentary rocks were squeezed, folded and uplifted thousands of metres, carrying the marine fossils to their present high elevations.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: the fossils formed in a marine environment before the mountains formed.<br>- 1 mark: uplift of the sea-floor rocks during the India-Asia collision.<br><br>This is the second part of a 4-mark item whose first part (Himalaya formation) belongs to Unit 4; the split is disclosed here, as in the build report.",{});}]),["The fossils are older than the mountains: what moved them up?"]);

/* ----- Constructed-Response Practice ----- */
// Source: Authored for this bank from the curriculum guide's elaboration of EA12.2.6. Harvest item H-5 from the November 17, 2026 audit of the Earth Systems 2021 classroom folder; written new for this app, no source wording used.
E("es-u2-cr-q26",2,["EA12.2.6"],2,"var",varset([function(){return textq("A sediment core taken from a glacial lake contains 412 light layers and 412 dark layers arranged as alternating pairs. (i) Explain how these paired layers can be used to establish an absolute age for the lake sediments. (ii) State how many years of deposition the core represents.",["Each light-dark pair is a varve, deposited in a single year: the coarse light layer settles during the spring and summer meltwater season and the fine dark layer settles in the fall and winter.","412 pairs = 412 varves, so the core represents 412 years of deposition."],"<b>Model answer:</b> (i) In a glacial lake, melting ice delivers abundant coarse sediment in the spring and summer, which settles as a light, coarse-grained layer. In the fall and winter, when the lake is frozen and little sediment arrives, fine material settles as a dark, fine-grained layer. One light-dark pair, a varve, is therefore deposited in exactly one year, so counting the pairs in a core counts the years and gives an absolute age for the sediments. (ii) The core holds 412 pairs, that is, 412 varves, so it represents 412 years of deposition.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: one light-dark pair (a varve) forms in one year, coarse in the melt season and fine in the frozen season, so counting pairs counts years.<br>- 1 mark: 412 pairs = 412 years of deposition.<br><br>",{});}]),["One pair of layers is one varve, and one varve is one year."]);

/* ----- bank-u3.js ----- */
// CRMARKS: es-u3-cr-q01=2
// CRMARKS: es-u3-cr-q02=3
// CRMARKS: es-u3-cr-q03=2
// CRMARKS: es-u3-cr-q04=2
// CRMARKS: es-u3-cr-q05=2
// CRMARKS: es-u3-cr-q06=2
// CRMARKS: es-u3-cr-q07=2
// CRMARKS: es-u3-cr-q08=3
// CRMARKS: es-u3-cr-q09=3
// CRMARKS: es-u3-cr-q10=3
// CRMARKS: es-u3-cr-q11=2
// CRMARKS: es-u3-cr-q12=2
// CRMARKS: es-u3-cr-q13=2
// CRMARKS: es-u3-cr-q14=2
// CRMARKS: es-u3-cr-q15=2
// CRMARKS: es-u3-cr-q16=3
// CRMARKS: es-u3-cr-q17=2
// CRMARKS: es-u3-cr-q18=3
// CRMARKS: es-u3-cr-q19=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: es-u3-31-q01=2
// CRMARKS: es-u3-31-q02=2
// CRMARKS: es-u3-31-q03=2
// CRMARKS: es-u3-32-q01=2
// CRMARKS: es-u3-32-q02=2
// CRMARKS: es-u3-32-q03=2
// CRMARKS: es-u3-33-q01=2
// CRMARKS: es-u3-33-q02=2
// CRMARKS: es-u3-33-q03=2
// CRMARKS: es-u3-34-q02=2
// CRMARKS: es-u3-35-q01=3
// CRMARKS: es-u3-35-q02=2
// CRMARKS: es-u3-36-q02=2
// CRMARKS: es-u3-36-q03=2
// CRMARKS: es-u3-36-q04=2
// CRMARKS: es-u3-37-q01=2
// CRMARKS: es-u3-37-q02=2
// CRMARKS: es-u3-38-q01=2
// CRMARKS: es-u3-38-q02=2
// CRMARKS: es-u3-38-q03=2
// CRMARKS: es-u3-39-q01=2
// CRMARKS: es-u3-39-q02=2
// CRMARKS: es-u3-39-q03=2
// CRMARKS: es-u3-39-q04=2
// CRMARKS: es-u3-39-q05=2
// CRMARKS: es-u3-39-q06=3
// CRMARKS: es-u3-39-q07=2
// CRMARKS: es-u3-39-q08=2
// CRMARKS: es-u3-39-q09=2
// CRMARKS: es-u3-39-q10=2
// CRMARKS: es-u3-310-q01=2
// CRMARKS: es-u3-310-q02=2
// CRMARKS: es-u3-310-q03=3
// CRMARKS: es-u3-310-q04=3
// CRMARKS: es-u3-81-q01=2
// CRMARKS: es-u3-81-q02=2
// CRMARKS: es-u3-311-q02=2
// CRMARKS: es-u3-82-q01=2
// CRMARKS: es-u3-82-q03=3
// CRMARKS: es-u3-82-q04=2
// CRMARKS: es-u3-312-q01=2
// CRMARKS: es-u3-312-q02=2
// CRMARKS: es-u3-312-q03=2
// CRMARKS: es-u3-313-q01=3
// CRMARKS: es-u3-313-q02=2
// CRMARKS: es-u3-313-q03=2
// CRMARKS: es-u3-313-q04=2
// CRMARKS: es-u3-314-q01=2
// CRMARKS: es-u3-314-q02=3
// CRMARKS: es-u3-315-q01=2
// CRMARKS: es-u3-315-q02=2
// CRMARKS: es-u3-315-q03=2
// CRMARKS: es-u3-316-q01=2
// CRMARKS: es-u3-316-q02=2
// CRMARKS: es-u3-316-q03=2
// CRMARKS: es-u3-316-q04=2
// CRMARKS: es-u3-317-q01=2
// CRMARKS: es-u3-317-q02=2
// CRMARKS: es-u3-317-q03=2
// CRMARKS: es-u3-317-q04=4
// CRMARKS: es-u3-318-q01=2
// CRMARKS: es-u3-318-q02=2
// CRMARKS: es-u3-318-q03=3
// CRMARKS: es-u3-319-q01=2
// CRMARKS: es-u3-319-q02=2
// CRMARKS: es-u3-319-q03=3
// CRMARKS: es-u3-320-q01=2
// CRMARKS: es-u3-320-q02=2
// CRMARKS: es-u3-320-q03=2
// CRMARKS: es-u3-320-q04=2
// CRMARKS: es-u3-321-q01=2
// CRMARKS: es-u3-321-q02=2
// CRMARKS: es-u3-321-q03=2
// CRMARKS: es-u3-322-q02=2
// CRMARKS: es-u3-323-q01=2
// CRMARKS: es-u3-323-q03=2
// CRMARKS: es-u3-323-q04=4
// CRMARKS: es-u3-324-q01=2
// CRMARKS: es-u3-324-q02=2
// CRMARKS: es-u3-325-q01=2
// CRMARKS: es-u3-325-q02=2
// CRMARKS: es-u3-325-q03=2
// CRMARKS: es-u3-326-q02=2
// CRMARKS: es-u3-327-q01=2
// CRMARKS: es-u3-327-q02=2
// CRMARKS: es-u3-328-q01=2
// CRMARKS: es-u3-328-q03=2
// CRMARKS: es-u3-329-q01=2
// CRMARKS: es-u3-329-q02=2
// CRMARKS: es-u3-329-q03=2
// CRMARKS: es-u3-330-q01=2
// CRMARKS: es-u3-330-q02=3
// CRMARKS: es-u3-331-q01=2
// CRMARKS: es-u3-331-q02=2
// CRMARKS: es-u3-332-q01=2
// CRMARKS: es-u3-332-q02=2
// CRMARKS: es-u3-333-q01=2
// CRMARKS: es-u3-333-q02=3
// CRMARKS: es-u3-334-q01=2
// CRMARKS: es-u3-334-q02=3
// CRMARKS: es-u3-334-q03=2
// CRMARKS: es-u3-334-q04=4
// CRMARKS: es-u3-335-q01=2
// CRMARKS: es-u3-335-q02=2
// CRMARKS: es-u3-335-q03=2
// CRMARKS: es-u3-336-q01=2
// CRMARKS: es-u3-336-q02=2
// CRMARKS: es-u3-337-q01=3
// CRMARKS: es-u3-337-q02=2
// CRMARKS: es-u3-338-q01=2
// CRMARKS: es-u3-338-q02=2
// CRMARKS: es-u3-339-q01=2
// CRMARKS: es-u3-339-q02=2
// CRMARKS: es-u3-339-q03=2
// CRMARKS: es-u3-88-q01=2
// CRMARKS: es-u3-88-q02=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: es-u3-31-q01=a
// BIMODAL: es-u3-31-q02=a
// BIMODAL: es-u3-31-q03=a
// BIMODAL: es-u3-32-q01=a
// BIMODAL: es-u3-32-q02=a
// BIMODAL: es-u3-32-q03=a
// BIMODAL: es-u3-33-q01=a
// BIMODAL: es-u3-33-q02=a
// BIMODAL: es-u3-33-q03=a
// BIMODAL: es-u3-34-q02=a
// BIMODAL: es-u3-35-q01=b
// BIMODAL: es-u3-35-q02=a
// BIMODAL: es-u3-36-q02=a
// BIMODAL: es-u3-36-q03=a
// BIMODAL: es-u3-36-q04=a
// BIMODAL: es-u3-37-q01=a
// BIMODAL: es-u3-37-q02=a
// BIMODAL: es-u3-38-q01=a
// BIMODAL: es-u3-38-q02=a
// BIMODAL: es-u3-38-q03=a
// BIMODAL: es-u3-39-q01=a
// BIMODAL: es-u3-39-q02=a
// BIMODAL: es-u3-39-q03=a
// BIMODAL: es-u3-39-q04=a
// BIMODAL: es-u3-39-q05=a
// BIMODAL: es-u3-39-q06=a
// BIMODAL: es-u3-39-q07=a
// BIMODAL: es-u3-39-q08=a
// BIMODAL: es-u3-39-q09=a
// BIMODAL: es-u3-39-q10=a
// BIMODAL: es-u3-310-q01=a
// BIMODAL: es-u3-310-q02=a
// BIMODAL: es-u3-310-q03=a
// BIMODAL: es-u3-310-q04=a
// BIMODAL: es-u3-81-q01=a
// BIMODAL: es-u3-81-q02=a
// BIMODAL: es-u3-311-q02=a
// BIMODAL: es-u3-82-q01=a
// BIMODAL: es-u3-82-q03=a
// BIMODAL: es-u3-82-q04=a
// BIMODAL: es-u3-312-q01=a
// BIMODAL: es-u3-312-q02=a
// BIMODAL: es-u3-312-q03=a
// BIMODAL: es-u3-313-q01=a
// BIMODAL: es-u3-313-q02=a
// BIMODAL: es-u3-313-q03=a
// BIMODAL: es-u3-313-q04=a
// BIMODAL: es-u3-314-q01=a
// BIMODAL: es-u3-314-q02=a
// BIMODAL: es-u3-315-q01=a
// BIMODAL: es-u3-315-q02=a
// BIMODAL: es-u3-315-q03=a
// BIMODAL: es-u3-316-q01=a
// BIMODAL: es-u3-316-q02=a
// BIMODAL: es-u3-316-q03=a
// BIMODAL: es-u3-316-q04=a
// BIMODAL: es-u3-317-q01=a
// BIMODAL: es-u3-317-q02=a
// BIMODAL: es-u3-317-q03=a
// BIMODAL: es-u3-317-q04=b
// BIMODAL: es-u3-318-q01=a
// BIMODAL: es-u3-318-q02=a
// BIMODAL: es-u3-318-q03=a
// BIMODAL: es-u3-319-q01=a
// BIMODAL: es-u3-319-q02=a
// BIMODAL: es-u3-319-q03=b
// BIMODAL: es-u3-320-q01=a
// BIMODAL: es-u3-320-q02=a
// BIMODAL: es-u3-320-q03=a
// BIMODAL: es-u3-320-q04=a
// BIMODAL: es-u3-321-q01=a
// BIMODAL: es-u3-321-q02=a
// BIMODAL: es-u3-321-q03=a
// BIMODAL: es-u3-322-q02=a
// BIMODAL: es-u3-323-q01=a
// BIMODAL: es-u3-323-q03=a
// BIMODAL: es-u3-323-q04=b
// BIMODAL: es-u3-324-q01=a
// BIMODAL: es-u3-324-q02=a
// BIMODAL: es-u3-325-q01=a
// BIMODAL: es-u3-325-q02=a
// BIMODAL: es-u3-325-q03=a
// BIMODAL: es-u3-326-q02=a
// BIMODAL: es-u3-327-q01=a
// BIMODAL: es-u3-327-q02=a
// BIMODAL: es-u3-328-q01=a
// BIMODAL: es-u3-328-q03=a
// BIMODAL: es-u3-329-q01=a
// BIMODAL: es-u3-329-q02=a
// BIMODAL: es-u3-329-q03=a
// BIMODAL: es-u3-330-q01=a
// BIMODAL: es-u3-330-q02=b
// BIMODAL: es-u3-331-q01=a
// BIMODAL: es-u3-331-q02=a
// BIMODAL: es-u3-332-q01=a
// BIMODAL: es-u3-332-q02=a
// BIMODAL: es-u3-333-q01=a
// BIMODAL: es-u3-333-q02=a
// BIMODAL: es-u3-334-q01=a
// BIMODAL: es-u3-334-q02=a
// BIMODAL: es-u3-334-q03=a
// BIMODAL: es-u3-334-q04=b
// BIMODAL: es-u3-335-q01=a
// BIMODAL: es-u3-335-q02=a
// BIMODAL: es-u3-335-q03=a
// BIMODAL: es-u3-336-q01=a
// BIMODAL: es-u3-336-q02=a
// BIMODAL: es-u3-337-q01=b
// BIMODAL: es-u3-337-q02=a
// BIMODAL: es-u3-338-q01=a
// BIMODAL: es-u3-338-q02=a
// BIMODAL: es-u3-339-q01=a
// BIMODAL: es-u3-339-q02=a
// BIMODAL: es-u3-339-q03=a
// BIMODAL: es-u3-88-q01=a
// BIMODAL: es-u3-88-q02=a
// Earth Systems 3209, Unit 3: Earth Materials.
// Sources: NL public exams June/August 2006-2009 and the Dr Dean sample final
// (items carried verbatim, house fixes only); Dr Dean chapter tests
// (reviewed only to gauge the expected depth and range of treatment;
// all items written new for this app); fresh top-ups authored to the
// curriculum guide elaborations.


/* ----- EA12.3.1: Define mineral chemistry terms ----- */
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: es-u3-327-q02
E("es-u3-31-q01",3,["EA12.3.1"],1,"var",varset([function(){return mcq("Which is negatively charged?","electron",["isotope","neutron","proton"],"Electrons carry a negative charge. Protons are positive and neutrons have no charge; an isotope is a form of an element, not a particle charge.",{});}]),["Recall the charges on the three subatomic particles."]);
E("es-u3-31-q02",3,["EA12.3.1"],1,"var",varset([function(){return mcq("Which always consists of only one type of atom?","element",["compound","molecule","hydrate"],"An element consists of only one type of atom. Compounds and molecules combine two or more elements, and a hydrate also contains water.",{});}]),["Think of the simplest possible pure substance."]);
E("es-u3-31-q03",3,["EA12.3.1"],1,"var",varset([function(){return mcq("What are atoms of the same element that contain different numbers of neutrons called?","Isotopes",["Compounds","Ions","Protons"],"Atoms of the same element with different neutron counts, and therefore different masses, are isotopes. The proton count, which defines the element, stays the same.",{});}]),["Same protons, different neutrons."]);

/* ----- EA12.3.2: Describe how atoms combine to form compounds ----- */
E("es-u3-32-q01",3,["EA12.3.2"],1,"var",varset([function(){return mcq("What is formed when chemical bonding joins two or more elements together in definite proportions?","compound",["atom","isotope","molecule"],"When bonding joins two or more elements in definite proportions, the result is a compound.",{});}]),["The key phrase is definite proportions."]);
E("es-u3-32-q02",3,["EA12.3.2"],1,"var",varset([function(){return mcq("Which describes the covalent bonding that occurs between atoms in a water molecule ?","sharing of electrons",["sharing of protons","transfer of electrons","transfer of protons"],"In covalent bonding, atoms share electrons. Water forms when hydrogen and oxygen share electrons in this way.",{});}]),["Covalent and ionic bonding differ in what happens to the electrons."]);
E("es-u3-32-q03",3,["EA12.3.2"],1,"var",varset([function(){return mcq("Which consists of at least two elements?","compounds",["atoms","electrons","protons"],"A compound consists of at least two elements chemically combined. Atoms, electrons and protons are single particles or single elements.",{});}]),["Only one of the choices names something made of more than one element."]);

/* ----- EA12.3.3: Outline the abundance of the elements that comprise Earth’s crust ----- */
E("es-u3-33-q01",3,["EA12.3.3"],1,"var",varset([function(){return mcq("What is the most abundant element in Earth’s crust?","oxygen",["iron","nickel","silicon"],"Oxygen is the single most abundant element in Earth's crust, at roughly 47 percent by weight.",{});}]),["It is not a metal, and it is not silicon."]);
E("es-u3-33-q02",3,["EA12.3.3"],1,"var",varset([function(){return mcq("Which elements are most abundant in Earth’s crust?","silicon and oxygen",["aluminum and carbon","aluminum and oxygen","silicon and carbon"],"Oxygen and silicon together make up about three quarters of the crust by weight, so silicon and oxygen are the most abundant pair.",{});}]),["Two elements dominate the crust, and both are in the key."]);
E("es-u3-33-q03",3,["EA12.3.3"],1,"var",varset([function(){return mcq("What are the two most common elements in Earth’s crust?","oxygen and silicon",["iron and aluminum","iron and silicon","oxygen and aluminum"],"Oxygen (about 47 percent) and silicon (about 28 percent) are the two most common elements in Earth's crust.",{});}]),["Together they account for about three quarters of the crust."]);
E("es-u3-33-q04",3,["EA12.3.3"],2,"var",varset([function(){return mcq("Which element is NOT one of the eight most abundant elements in Earth's continental crust?","Hydrogen",["Aluminum","Calcium","Iron"],"The eight most abundant elements in the continental crust are oxygen, silicon, aluminum, iron, calcium, sodium, potassium and magnesium. Hydrogen is not among them.",{});}]),["The crust's top eight are mostly rock-forming metals plus oxygen and silicon."]);

/* ----- EA12.3.4: Define a mineral ----- */
E("es-u3-34-q01",3,["EA12.3.4"],1,"var",varset([function(){return mcq("Which is a mineral?","gypsum",["coal","oil","sandstone"],"Gypsum is a naturally occurring, inorganic, solid substance with a definite composition, so it is a mineral. Coal and oil are organic, and sandstone is a rock.",{});}]),["Apply all five parts of the mineral definition."]);
E("es-u3-34-q02",3,["EA12.3.4"],1,"var",varset([function(){return mcq("Which is a substance that is solid, inorganic, occurs naturally, and exhibits a definite chemical composition and molecular structure?","mineral",["electron","isotope","rock"],"The description lists the defining traits of a mineral: solid, inorganic, naturally occurring, with definite chemical composition and molecular structure.",{});}]),["Match the description to the term it defines."]);
E("es-u3-34-q03",3,["EA12.3.4"],1,"var",varset([function(){return mcq("Which is true regarding a mineral?","It is naturally occurring.",["It is a gas.","It is an organic compound.","It is impure."],"A mineral must be naturally occurring. It is a solid, not a gas, and it is inorganic rather than an organic compound.",{});}]),["Check each statement against the mineral definition."]);
E("es-u3-34-q04",3,["EA12.3.4"],2,"var",varset([function(){return mcq("Which statement about minerals is NOT true?","Minerals are organic.",["Minerals are formed of atoms.","Minerals are naturally occurring.","Minerals have a definite chemical structure."],"Minerals are inorganic by definition, so the organic statement is the false one. The rest are all part of the definition of a mineral.",{});}]),["One statement contradicts the mineral definition directly."]);

/* ----- EA12.3.5: Recognize the relationship between the abundance of the elements that comprise Earth’s crust and the mineral groups ----- */
E("es-u3-35-q01",3,["EA12.3.5"],2,"var",varset([function(){return mcq("Oxygen and silicon together make up about 75 percent of Earth's crust. What does this explain about the minerals of the crust?","Silicate minerals, built from oxygen and silicon, are the most common minerals in the crust.",["Carbonate minerals dominate the crust because carbon dioxide is in the air.","Most crustal minerals are native elements found in their pure form.","Sulfide minerals are the most common minerals in the crust."],"Mineral abundance follows element abundance: because the crust is mostly oxygen and silicon, the minerals built from those two elements, the silicates, dominate the crust.",{});}]),["Match the most abundant elements to the mineral group built from them."]);
E("es-u3-35-q02",3,["EA12.3.5"],1,"var",varset([function(){return mcq("Which mineral group is the most abundant in Earth's crust, matching the crust's most abundant elements?","The silicates",["The carbonates","The oxides","The sulfates"],"Silicates are the most abundant mineral group because the crust itself is mostly oxygen and silicon, the two elements every silicate contains.",{});}]),["The group's name contains the crust's second most abundant element."]);

/* ----- EA12.3.6: Name and differentiate between the major mineral groups ----- */
E("es-u3-36-q01",3,["EA12.3.6"],1,"var",varset([function(){return mcq("Which is a native element in Earth’s crust?","gold",["aluminum","magnesium","sodium"],"Gold occurs in its pure form in nature, so it is a native element. Aluminum, magnesium and sodium occur combined in compounds.",{});}]),["A native element is found uncombined in nature."]);
E("es-u3-36-q02",3,["EA12.3.6"],1,"var",varset([function(){return mcq("In which mineral group does olivine (Mg2SiO4) belong?","silicate",["carbonate","halide","sulfate"],"Olivine's formula contains silicon and oxygen (SiO4), which makes it a silicate, the largest mineral group.",{});}]),["Look for silicon and oxygen in the formula."]);
E("es-u3-36-q03",3,["EA12.3.6"],1,"var",varset([function(){return mcq("In which mineral group does pyrite (FeS2) belong?","sulfides",["halides","oxides","sulfates"],"Pyrite contains sulfur combined with a metal and no oxygen, which places it in the sulfide group. (House fix: the sample final printed pyrite's formula as FeS; pyrite is FeS2.)",{});}]),["The sulfur in the formula is the clue."]);
E("es-u3-36-q04",3,["EA12.3.6"],1,"var",varset([function(){return mcq("Which mineral group is a nonsilicate group?","Carbonates",["Feldspars","Micas","Quartz"],"Carbonates, built on the carbonate ion (CO3), are a nonsilicate group. Feldspars, micas and quartz are all silicates, built on silicon and oxygen.",{});}]),["Three of the groups are built on the silicon-oxygen tetrahedron."]);

/* ----- EA12.3.7: Identify mineral groups based on mineral formulas ----- */
E("es-u3-37-q01",3,["EA12.3.7"],2,"var",varset([function(){return mcq("Which chemical formula is matched with its mineral group? Chemical Formula Mineral Group","Fe2O3: oxides",["Al2O3: halides","CaSO4: sulfides","ZnS: sulfates"],"Fe2O3 contains a metal combined with oxygen only, so it is an oxide. The other pairings mismatch the anion in each formula.",{});}]),["Identify the anion in each formula first."]);
E("es-u3-37-q02",3,["EA12.3.7"],1,"var",varset([function(){return mcq("Which formula is matched to the correct mineral group?","BaSO4: sulfate",["CaCO3: oxide","Fe3O4: carbonate","ZnS: halide"],"BaSO4 contains the sulfate ion (SO4), so it is a sulfate. CaCO3 is a carbonate, Fe3O4 is an oxide, and ZnS is a sulfide.",{});}]),["Match each formula to its anion group."]);
E("es-u3-37-q03",3,["EA12.3.7"],1,"var",varset([function(){return mcq("Which is a sulfate mineral?","CaSO4·2H2O",["CaMg(CO3)2","KCl","ZnS"],"Gypsum, CaSO4·2H2O, contains the sulfate ion, so it is a sulfate mineral.",{});}]),["One formula contains SO4."]);

/* ----- EA12.3.8: Describe the arrangement of silicon and oxygen within a tetrahedron ----- */
E("es-u3-38-q01",3,["EA12.3.8"],1,"var",varset([function(){return mcq("What does the basic building block of the silicate minerals contain?","1 silicon atom and 4 oxygen atoms",["1 oxygen atom and 4 silicon atoms","2 iron atoms for each silicon atom","4 silicon atoms and 4 oxygen atoms"],"The silicon-oxygen tetrahedron, the building block of every silicate mineral, holds one silicon atom bonded to four oxygen atoms.",{});}]),["The block is named for silicon and oxygen, in that order."]);
E("es-u3-38-q02",3,["EA12.3.8"],1,"var",varset([function(){return mcq("How are the atoms arranged in a silicon-oxygen tetrahedron?","One silicon atom sits at the centre, bonded to four oxygen atoms at the corners.",["Four silicon atoms surround one oxygen atom at the centre.","Silicon and oxygen atoms alternate in a flat square.","The atoms form a cube with silicon at every corner."],"A tetrahedron is a four-sided pyramid: the small silicon atom sits in the middle and an oxygen atom occupies each of the four corners.",{});}]),["Tetra means four: count the oxygen atoms at the corners."]);
E("es-u3-38-q03",3,["EA12.3.8"],2,"var",varset([function(){return mcq("In quartz, every oxygen atom in the tetrahedra is shared between two tetrahedra, locking them into a continuous three-dimensional framework. What property of quartz does this explain?","Quartz is hard and has no cleavage, breaking with conchoidal fracture instead.",["Quartz is soft and splits easily into flat sheets along one perfect cleavage.","Quartz dissolves readily in weak acids and fizzes when acid is dropped on it.","Quartz has a low specific gravity and breaks into blocky fragments with ease."],"Because the bonding is equally strong in every direction, quartz has no weak planes to split along. It is hard (7 on Moh's scale) and breaks with conchoidal fracture rather than cleaving.",{});}]),["Cleavage needs planes of weak bonding; a full framework has none."]);

/* ----- EA12.3.9: Describe the mineral properties that are used for identifying minerals ----- */
E("es-u3-39-q01",3,["EA12.3.9"],2,"var",varset([function(){return mcq("A sample of galena has a mass of 160 g and displaces 20 mL of water. What is its specific gravity?","8",["4","16","160"],"Specific gravity equals density here: 160 g / 20 mL = 8 g/mL, so the specific gravity is 8.",{});}]),["Divide the mass by the volume of water displaced."]);
E("es-u3-39-q02",3,["EA12.3.9"],2,"var",varset([function(){return mcq("Given the information below, what is the order of minerals from softest to hardest? • Corundum scratches quartz. • Quartz scratches calcite. • Calcite scratches talc. softest hardest","talc → calcite → quartz → corundum",["corundum → quartz → calcite → talc","corundum → quartz → talc → calcite","talc → calcite → corundum → quartz"],"Reverse the scratch results: corundum scratches quartz, quartz scratches calcite, and calcite scratches talc, so from softest to hardest the order is talc, calcite, quartz, corundum.",{});}]),["Whatever is scratched is the softer mineral."]);
E("es-u3-39-q03",3,["EA12.3.9"],2,"var",varset([function(){return mcq("A prospector is trying to determine the name of a mineral by measuring hardness. The mineral can be scratched by an iron nail and glass but cannot be scratched by a copper penny or fingernail. What is the mineral? (Moh's scale: talc 1, gypsum 2, calcite 3, fluorite 4, apatite 5, feldspar 6, quartz 7, topaz 8, corundum 9, diamond 10. Common objects: fingernail 2.5, copper penny 3.5, iron nail 4.5, glass 5.5, steel file 6.5.)","Fluorite",["Apatite","Calcite","Quartz"],"The mineral's hardness lies between the copper penny (3.5) and the iron nail (4.5): it is scratched by the nail but not by the penny. Fluorite, at hardness 4, is the only listed mineral in that range.",{});}]),["Bracket the hardness between the softest object that scratches it and the hardest that cannot."]);
E("es-u3-39-q04",3,["EA12.3.9"],2,"var",varset([function(){var q=mcq("Which mineral exhibits the cleavage pattern shown below?","mica",["calcite","feldspar","halite"],"The diagram shows thin, flexible sheets peeling apart, the one-directional cleavage of mica.",{});q.figure='<img src="banks/earth-3209/assets/u3-39-jun08-17.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Which mineral splits into thin sheets?"]);
E("es-u3-39-q05",3,["EA12.3.9"],1,"var",varset([function(){return mcq("What is the fracture shown by minerals, such as quartz, that break into smooth, curved surfaces like broken glass?","Conchoidal fracture",["Earthy fracture","Fibrous fracture","Uneven fracture"],"Smooth, curved breakage surfaces like those in broken glass are conchoidal fracture, typical of quartz and glass, which have no cleavage planes.",{});}]),["The name comes from the shell-like curve of the surface."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Matching a measured property set to a mineral is the section's standard identification exercise; each distractor fails on one listed property.
// LEVELBASIS: es-u3-39-q06=the taught property-matching identification exercise
E("es-u3-39-q06",3,["EA12.3.9","EA12.3.10"],2,"var",varset([function(){return mcq("A mineral sample is glassy, has a hardness of about 6, shows no cleavage, and has a specific gravity of 2.65. Which mineral is it?","Quartz",["Calcite","Fluorite","Orthoclase feldspar"],"The data set fits quartz: hardness 6 to 7, specific gravity 2.65, glassy lustre and no cleavage. Calcite is softer (3) and reacts with acid, fluorite is softer (4) with perfect cleavage, and orthoclase shows two cleavage directions.",{});}]),["Test each candidate against all four measurements, not just one."]);
E("es-u3-39-q07",3,["EA12.3.9"],1,"var",varset([function(){return mcq("A student rubs a mineral sample across an unglazed porcelain plate and examines the colour of the powder left behind. Which mineral property is the student testing?","streak",["cleavage","hardness","lustre"],"The colour of a mineral's powder, produced by rubbing the mineral on unglazed porcelain, is its streak. Streak is a standard identification test because it is usually more consistent than the colour of the mineral sample itself, which can vary with weathering and impurities.",{});}]),["The powder's colour is the property being observed."]);
E("es-u3-39-q08",3,["EA12.3.9"],1,"var",varset([function(){return mcq("A dark, metallic-looking mineral sample leaves a red-brown powder when it is rubbed on a porcelain plate. Which mineral is it?","hematite",["galena","magnetite","pyrite"],"A red-brown streak is the diagnostic sign of hematite, the iron oxide whose name comes from the Greek word for blood. The sample's dark, metallic appearance is misleading; the streak gives it away. Galena leaves a grey streak, magnetite a black one, and pyrite a greenish-black one.",{});}]),["The streak colour, not the sample's appearance, names this mineral."]);
E("es-u3-39-q09",3,["EA12.3.9"],1,"var",varset([function(){return mcq("Under an ultraviolet lamp, a sample of fluorite glows bright purple, although it looks pale and colourless in ordinary light. Which mineral property is the sample displaying?","fluorescence",["double refraction","magnetism","radioactivity"],"Glowing under ultraviolet light is fluorescence, the property named after fluorite, the mineral in which the effect was first described. The glow appears while the ultraviolet light shines on the sample and stops when the light is removed.",{});}]),["The property is named after the mineral fluorite itself."]);
E("es-u3-39-q10",3,["EA12.3.9"],1,"var",varset([function(){return mcq("Which mineral is correctly matched with its special property? Mineral : Special Property","halite : salty taste",["sulphur : soapy feel","talc : rotten-egg smell","fluorite : magnetic attraction"],"Halite is rock salt, and its salty taste is a standard identification test. The other pairings swap the special properties around: sulphur is the mineral with the rotten-egg smell, talc is the one with the soapy, greasy feel, and fluorite's special property is fluorescence under ultraviolet light, not magnetism.",{});}]),["One of these minerals is literally table salt."]);

/* ----- EA12.3.10: Identify minerals based on their mineral properties and explain why minerals exhibit different mineral properties ----- */
E("es-u3-310-q01",3,["EA12.3.10"],2,"var",varset([function(){return mcq("Which best explains why diamond is much harder than graphite?","atomic arrangement",["cleavage","impurities","specific gravity"],"Diamond and graphite have the same composition (carbon) but different atomic arrangements. Diamond's tightly bonded three-dimensional network makes it much harder than graphite's loosely bonded sheets.",{});}]),["Same atoms, different structure."]);
E("es-u3-310-q02",3,["EA12.3.10"],2,"var",varset([function(){return mcq("Which is the least reliable indicator of a mineral’s identity?","colour",["cleavage","hardness","streak"],"Colour is the least reliable indicator because a single mineral can occur in many colours and many minerals share the same colour. Cleavage, hardness and streak are far more consistent.",{});}]),["Think of quartz, which occurs in many colours."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. One division to get the specific gravity, then a chart match: the section's two-step routine.
// LEVELBASIS: es-u3-310-q03=compute specific gravity, then match the chart
E("es-u3-310-q03",3,["EA12.3.10"],2,"var",varset([function(){return mcq("The specific gravity of four white-coloured minerals is listed in the chart below. A geologist has discovered a mineral sample that has a mass of 85 grams and a volume of 19.1 milliliters. What is the name of the sample? Mineral Specific Gravity","barite (specific gravity 4.45)",["calcite (specific gravity 2.71)","fluorite (specific gravity 3.18)","quartz (specific gravity 2.65)"],"Specific gravity = 85 g / 19.1 mL = 4.45, which matches barite in the chart.",{});}]),["Compute the specific gravity, then match it to the chart."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Rhombohedral shape, double refraction and fizzing in acid are the taught diagnostic set for calcite; recognizing the mineral from it is the section's standard identification.
// LEVELBASIS: es-u3-310-q04=the taught diagnostic property set for calcite
E("es-u3-310-q04",3,["EA12.3.10"],2,"var",varset([function(){return mcq("Based on the description below, which type of mineral does the geologist have? A geologist has a sample that looks like quartz. It has a rhombohedral shape and demonstrates double refraction. She places a drop of acid on it and notices bubbles forming.","calcite",["chalcopyrite","diamond","fluorite"],"Rhombohedral shape, double refraction and fizzing in acid are diagnostic of calcite, even though the sample resembles quartz. Quartz does not react with acid and has no cleavage.",{});}]),["The acid test result decides this one."]);

/* ----- EA12.8.1: Identify careers that relate to mineral chemistry ----- */
E("es-u3-81-q01",3,["EA12.8.1"],1,"var",varset([function(){return mcq("Which career works most directly with mineral chemistry, testing ore samples to determine their metal content before a mine makes production decisions?","An assayer in a geochemistry laboratory",["A cartographer drawing topographic maps","A meteorologist forecasting weather","A seismologist monitoring earthquakes"],"Assayers and geochemists analyse the chemical composition of mineral and ore samples, the direct workplace use of mineral chemistry.",{});}]),["The job is analysing what minerals are made of."]);
E("es-u3-81-q02",3,["EA12.8.1"],2,"var",varset([function(){return mcq("A mining company must decide whether a drill core contains enough copper minerals to be worth processing. Which specialist's knowledge of mineral chemistry is most directly needed?","A mineralogist, who identifies the copper minerals and grades their composition",["A gemologist, who grades the colour and cut of finished gemstones","A paleontologist, who identifies fossils in the core samples","A volcanologist, who monitors gases at active volcanoes"],"Identifying which copper minerals are present, and in what proportions, is mineralogy applied to an economic decision, the core of mineral chemistry in the mining industry.",{});}]),["The decision turns on which minerals are in the rock and how much metal they hold."]);

/* ----- EA12.3.11: Differentiate between rocks and minerals ----- */
E("es-u3-311-q01",3,["EA12.3.11"],1,"var",varset([function(){return mcq("Which is a mineral?","quartz",["basalt","gabbro","rhyolite"],"Quartz is a single mineral. Basalt, gabbro and rhyolite are rocks, each made of several minerals.",{});}]),["Three of the choices are rocks named elsewhere in this unit."]);
E("es-u3-311-q02",3,["EA12.3.11"],2,"var",varset([function(){return mcq("A rock sample is made almost entirely of the single mineral calcite. Which rock is it most likely to be?","Limestone",["Granite","Sandstone","Shale"],"Limestone is a monomineralic rock, made almost entirely of calcite. Granite, sandstone and shale each contain several minerals or mineral fragments.",{});}]),["One of these rocks is named for a single mineral's chemistry."]);

/* ----- EA12.8.2: Analyse the rock cycle as a natural system and explain its structure and dynamics ----- */
E("es-u3-82-q01",3,["EA12.8.2"],2,"var",varset([function(){var q=mcq("Which rock type will form at location Z in the diagram below?","intrusive igneous",["chemical sedimentary","clastic sedimentary","extrusive igneous"],"Location Z marks magma bodies cooling inside the continental crust. Rock that crystallizes from magma below the surface is intrusive igneous rock.",{});q.figure='<img src="banks/earth-3209/assets/u3-82-jun08-39.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Find what is happening at Z: magma cooling underground."]);
E("es-u3-82-q02",3,["EA12.8.2"],2,"var",varset([function(){return mcq("Which statement is true about the rock cycle?","sedimentary rocks may contain igneous and metamorphic rocks",["magma cools and crystallizes to form metamorphic rocks","metamorphic rocks lithify to form sediments","weathering affects only igneous rocks"],"Sedimentary rocks form from fragments of any older rock, so they may contain pieces of igneous and metamorphic rocks. Magma crystallizes into igneous rock, metamorphic rocks weather into sediments rather than lithifying into them, and weathering affects all rock types.",{});}]),["Test each statement against the rock cycle diagram."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Each rock type is checked against the formation conditions the unit teaches; the hardest step, that sedimentary rock needs surface water and air, is the section's named point. (The entry also carries a defect, recorded in the audit table.)
// LEVELBASIS: es-u3-82-q03=checking each rock type against its taught formation conditions
E("es-u3-82-q03",3,["EA12.8.2"],2,"var",varset([function(){return mcq("Based on the information below, which rock type(s) would a geologist expect to find? The discovery of a planet reveals no atmosphere or liquid water and plate tectonic activity has been occurring.","igneous and metamorphic",["igneous only","metamorphic only","sedimentary and metamorphic"],"With no atmosphere or liquid water there is no weathering, erosion or deposition, so sedimentary rock cannot form. Plate tectonics still melts and deforms rock, so igneous rock forms and can be changed into metamorphic rock.",{});}]),["Work through which rock types need surface water and air."]);
E("es-u3-82-q04",3,["EA12.8.2"],1,"var",varset([function(){return mcq("Which rock type makes up the great majority of the rocks exposed at Earth's surface?","Sedimentary rocks",["Igneous rocks","Metamorphic rocks","Volcanic rocks"],"Sedimentary rocks cover most of the surface as a thin veneer, even though igneous and metamorphic rocks make up most of the crust's volume below.",{});}]),["Surface exposure and total volume give different answers; this asks about exposure."]);

/* ----- EA12.3.12: Recognize that igneous rocks are classified according to their mineral composition and texture ----- */
E("es-u3-312-q01",3,["EA12.3.12"],1,"var",varset([function(){return mcq("Which forms from the crystallization of magma?","igneous",["clastic","evaporite","metamorphic"],"Igneous rock forms from the crystallization of magma (or lava). Clastic and evaporite are sedimentary classes, and metamorphic rock forms from altered pre-existing rock.",{});}]),["Crystallization of molten rock defines one rock family."]);
E("es-u3-312-q02",3,["EA12.3.12"],1,"var",varset([function(){return mcq("What is molten rock material found beneath Earth's surface called?","Magma",["Lava","Mineraloid","Plasma"],"Molten rock below the surface is magma. It is called lava only once it reaches the surface.",{});}]),["The name changes when it erupts."]);
E("es-u3-312-q03",3,["EA12.3.12"],2,"var",varset([function(){return mcq("Why can two igneous rocks contain the same minerals yet have different names?","They have different textures.",["Igneous rock names are arbitrary.","They were found in different places.","They have different colours."],"Igneous rocks are named by texture as well as composition: granite and rhyolite hold the same minerals, but granite's coarse texture records slow cooling underground and rhyolite's fine texture records rapid cooling at the surface.",{});}]),["Composition is only half of igneous classification."]);

/* ----- EA12.3.13: Describe how mafic igneous rocks differ from felsic igneous rocks based on chemical composition. ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Reading the pyroxene band at the two ends of the classification chart is the taught reading of the unit's canonical figure.
// LEVELBASIS: es-u3-313-q01=reading the classification chart at its felsic and mafic ends
E("es-u3-313-q01",3,["EA12.3.13"],2,"var",varset([function(){var q=mcq("From the graph below, which best describes the concentration of pyroxene in felsic and mafic rocks? Felsic Mafic","Felsic: low; Mafic: high",["Felsic: high; Mafic: high","Felsic: high; Mafic: low","Felsic: low; Mafic: low"],"On the chart, pyroxene makes up almost none of the felsic (granite) band but a large share of mafic rocks such as gabbro, so its concentration is low in felsic rocks and high in mafic rocks.",{});q.figure='<img src="banks/earth-3209/assets/u3-313-aug06-24.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Read the pyroxene band at the granite end and at the gabbro end."]);
E("es-u3-313-q02",3,["EA12.3.13"],2,"var",varset([function(){return mcq("Which best explains the difference in density between continental and oceanic crust?","composition",["crystallization","porosity","state"],"Oceanic crust is denser because of its mafic composition, rich in iron and magnesium, while continental crust is less dense felsic material. The difference is composition, not porosity or state.",{});}]),["Density differences between the two crusts come from what they are made of."]);
E("es-u3-313-q03",3,["EA12.3.13"],2,"var",varset([function(){return mcq("What is the correct match for magma composition and environment? Magma Composition Environment","Mafic magma: ridge",["Felsic magma: divergent boundary","Felsic magma: hot spots","Mafic magma: transform boundary"],"Mafic magma is the basaltic magma erupted at ocean ridges, where plates diverge and new oceanic crust forms.",{});}]),["Ocean ridges are built from one magma type."]);
E("es-u3-313-q04",3,["EA12.3.13"],2,"var",varset([function(){return mcq("To what is a magma's viscosity most directly related?","Its silica content",["Its age","Its colour","Its depth"],"Silica content controls viscosity: silica-rich felsic magma is thick and resistant to flow, while silica-poor mafic magma is runny.",{});}]),["It is a property of the magma's chemistry."]);

/* ----- EA12.3.14: Identify igneous rocks that have similar chemical compositions ----- */
E("es-u3-314-q01",3,["EA12.3.14"],1,"var",varset([function(){return mcq("Which pair of rocks have the same mineral composition?","gabbro and basalt",["andesite and basalt","andesite and rhyolite","gabbro and rhyolite"],"Gabbro and basalt share the same mafic mineral composition; gabbro is the coarse-grained intrusive form and basalt its fine-grained extrusive equivalent.",{});}]),["Look for an intrusive and extrusive pair with the same composition."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Plot the percentages in the chart, take the column, then name the volcanic equivalent: the taught chart routine.
// LEVELBASIS: es-u3-314-q02=the taught classification-chart routine plus the volcanic equivalent
// Fix Dec 1, 2026 (problem reports Nov 30, 2026; Jason approved): the stem says "Using the diagram below" but no figure was attached. Wired in the bank's own igneous classification chart asset u3-314-jun09-20.png, which the worked solution reads; boot gate figure count updated 93 to 94 in the same pass.
E("es-u3-314-q02",3,["EA12.3.14"],2,"var",varset([function(){var q=mcq("Using the diagram below, what is the volcanic equivalent of a rock that has 55% plagioclase feldspar, 25% hornblende and 20% pyroxene?","andesite",["basalt","komatiite","rhyolite"],"The percentages plot in the Diorite/Andesite column of the chart: plagioclase is dominant with hornblende and pyroxene. The volcanic (extrusive) equivalent of diorite is andesite.",{});q.figure='<img src="banks/earth-3209/assets/u3-314-jun09-20.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Find which column the three percentages fit, then take its volcanic rock name."]);

/* ----- EA12.3.15: Identify igneous rocks based on texture ----- */
E("es-u3-315-q01",3,["EA12.3.15"],2,"var",varset([function(){var q=mcq("In the diagram below, where would you most likely find a rock with a vesicular texture?","A",["B","C","D"],"Vesicular texture forms where gas bubbles are trapped in lava that solidifies at the surface, which is location A, the top of the surface flow.",{});q.figure='<img src="banks/earth-3209/assets/u3-315-aug06-25.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Vesicles need lava exposed to the air as it hardens."]);
E("es-u3-315-q02",3,["EA12.3.15"],2,"var",varset([function(){return mcq("Which best describes a similarity between pumice and obsidian?","composed of volcanic glass",["coarse grained textures","formed from felsic magma","formed from mafic magma"],"Pumice and obsidian are both composed of volcanic glass, formed when lava cools too quickly for crystals to grow.",{});}]),["One is frothy and one is solid, but both are glass."]);
E("es-u3-315-q03",3,["EA12.3.15"],2,"var",varset([function(){var q=mcq("At which location will the finest grained igneous rocks be found?","D",["A","B","C"],"The finest grains form where lava cools fastest, at the surface flow, location D. The dike at C cools more slowly underground, and A is a deep intrusive body.",{});q.figure='<img src="banks/earth-3209/assets/u3-315-aug07-27.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Fastest cooling gives the smallest crystals."]);

/* ----- EA12.3.16: Describe igneous rock textures ----- */
E("es-u3-316-q01",3,["EA12.3.16"],1,"var",varset([function(){var q=mcq("The igneous rock below shows a texture consisting of large crystals surrounded by a matrix of smaller crystals. What is the texture of this rock?","porphyritic",["coarse grained","fine grained","pegmatitic"],"Large crystals set in a finer matrix is a porphyritic texture, the record of two cooling stages: slow growth underground, then a faster finish.",{});q.figure='<img src="banks/earth-3209/assets/u3-316-aug07-28.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Two crystal sizes means two cooling rates."]);
E("es-u3-316-q02",3,["EA12.3.16"],2,"var",varset([function(){return mcq("Which rock-forming process will result in a glassy texture?","rapid cooling of lava at Earth’s surface",["alignment of minerals as a result of stress","cementing together of large, angular crystals","recrystallization of a rock during metamorphism"],"A glassy texture results from rapid cooling of lava at Earth's surface, so fast that no crystals form at all, as in obsidian.",{});}]),["Glassy means crystals never had time to form."]);
E("es-u3-316-q03",3,["EA12.3.16"],2,"var",varset([function(){return mcq("What is the origin of fine-grained igneous rock?","lava that cooled quickly on Earth’s surface",["lava that cooled slowly on Earth’s surface","silt that settled quickly in ocean water","silt that settled slowly in ocean water"],"Fine-grained igneous rock is lava that cooled quickly on Earth's surface, leaving only small crystals.",{});}]),["Fine grains point to lava, not magma."]);
E("es-u3-316-q04",3,["EA12.3.16"],2,"var",varset([function(){var q=mcq("Based on the diagram below of an igneous rock, which rate of cooling matches its texture? Crystals","rapid and fine grained",["rapid and coarse grained","slow and coarse grained","slow and fine grained"],"The diagram shows small, fine crystals, which form when lava cools rapidly at the surface, so the match is rapid cooling and fine grained.",{});q.figure='<img src="banks/earth-3209/assets/u3-316-aug09-20.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Small crystals mean the melt had little time to grow them."]);

/* ----- EA12.3.17: Describe how cooling rate and mineral composition determine rock types based on Bowen’s reaction series ----- */
E("es-u3-317-q01",3,["EA12.3.17"],2,"var",varset([function(){return mcq("Which mineral is found in a greater percentage in andesite than in rhyolite?","plagioclase",["biotite","orthoclase","quartz"],"Moving from rhyolite to andesite, the melt becomes more mafic and plagioclase feldspar increases, while quartz, orthoclase and biotite decrease.",{});}]),["Compare the two rocks on the composition chart."]);
E("es-u3-317-q02",3,["EA12.3.17"],1,"var",varset([function(){var q=mcq("Based on the diagram below, which mineral is found in most igneous rocks?","plagioclase feldspar",["biotite","olivine","potassium feldspar"],"Plagioclase feldspar spans the widest band on the composition chart, appearing in nearly every igneous rock type from granite to peridotite.",{});q.figure='<img src="banks/earth-3209/assets/u3-317-aug08-21.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Find the mineral whose band crosses the most rock columns."]);
E("es-u3-317-q03",3,["EA12.3.17"],2,"var",varset([function(){return mcq("According to Bowen's reaction series, igneous rocks made mainly of feldspar and quartz, the last minerals to crystallize from a cooling magma, have which composition?","Granitic (felsic)",["Basaltic (mafic)","Intermediate","Ultramafic"],"Quartz and feldspar crystallize last, at the lowest temperatures in Bowen's series, and rocks built from them have a granitic, or felsic, composition.",{});}]),["The last minerals to form are the light-coloured, silica-rich ones."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The first crystals and the silica enrichment of the remaining melt are the two taught statements of Bowen's series and fractional crystallization.
// LEVELBASIS: es-u3-317-q04=the taught Bowen's series order and its taught consequence for the melt
E("es-u3-317-q04",3,["EA12.3.17"],2,"var",varset([function(){return mcq("A basaltic magma begins to crystallize. Using Bowen's reaction series, which minerals crystallize first, and what happens to the composition of the magma that remains?","Olivine and calcium-rich plagioclase crystallize first, leaving the remaining magma richer in silica.",["Quartz and potassium feldspar crystallize first, leaving the remaining magma richer in iron.","Olivine and calcium-rich plagioclase crystallize first, leaving the remaining magma richer in iron and magnesium.","Quartz and potassium feldspar crystallize first, leaving the remaining magma richer in silica."],"Bowen's series starts at the highest temperatures with olivine and calcium-rich plagioclase. Removing those iron, magnesium and calcium-rich crystals leaves the leftover melt progressively richer in silica, which is how one parent magma can produce a range of rock types.",{});}]),["The first crystals are the high-temperature, mafic ones; removing them changes what is left behind."]);

/* ----- EA12.3.18: Identify igneous rocks based on mineral composition and texture ----- */
E("es-u3-318-q01",3,["EA12.3.18"],2,"var",varset([function(){return mcq("Which rock type is matched to the correct characteristics? Rock Type Silica Content Crystal Content","Granite: high silica, large crystals",["Basalt: high silica, large crystals","Gabbro: low silica, small crystals","Rhyolite: low silica, small crystals"],"Granite is a high-silica rock with large, coarse crystals from slow cooling underground. Basalt is low silica, gabbro has small crystals only in its extrusive pair, and rhyolite is high silica.",{});}]),["Check both columns for each row."]);
E("es-u3-318-q02",3,["EA12.3.18"],1,"var",varset([function(){return mcq("Which igneous rock is matched with its correct texture? Rock Texture","Granite: coarse",["Basalt: glassy","Obsidian: fine","Rhyolite: porphyritic"],"Granite is coarse grained from slow cooling at depth. Basalt is fine grained rather than glassy, obsidian is glassy rather than fine, and rhyolite is fine grained unless it carries phenocrysts.",{});}]),["Match each rock to the texture its cooling history produces."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Composition gives mafic, grain size gives intrusive, the chart gives gabbro: the taught classification routine.
// LEVELBASIS: es-u3-318-q03=the taught composition-plus-grain-size classification routine
E("es-u3-318-q03",3,["EA12.3.18"],2,"var",varset([function(){var q=mcq("Using the description and diagram below, which is the rock’s classification and type? • coarse-grained • 20 % olivine • 50 % pyroxene • 30 % calcium-rich plagioclase feldspar","mafic and gabbro",["felsic and granite","felsic and rhyolite","mafic and basalt"],"Olivine, pyroxene and calcium-rich plagioclase are the mafic minerals, and the coarse grain size means the rock cooled slowly underground. The mafic intrusive rock is gabbro.",{});q.figure='<img src="banks/earth-3209/assets/u3-318-aug09-21.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Composition first (mafic), then grain size (intrusive)."]);

/* ----- EA12.3.19: Describe the formation of kimberlite and its relationship with diamond deposits ----- */
E("es-u3-319-q01",3,["EA12.3.19"],2,"var",varset([function(){return mcq("Based on the statement below, which is the correct match between mineral and rock type? Beneath a circular lake is a carrot-shaped deposit of ultramafic composition. Mineral Rock Type","diamond kimberlite",["diamond gabbro","gold gabbro","gold kimberlite"],"A carrot-shaped ultramafic pipe beneath a circular lake (a kimberlite pipe) is the host rock for diamonds, so the match is diamond and kimberlite.",{});}]),["The carrot-shaped pipe is the signature of one rock type."]);
E("es-u3-319-q02",3,["EA12.3.19"],1,"var",varset([function(){return mcq("Which description best fits a kimberlite pipe?","A carrot-shaped volcanic pipe that narrows with depth",["A horizontal sheet that spreads between rock layers","A large dome of granite crystallized at depth","A wide crater filled with layered ash"],"Kimberlite reaches the surface in carrot-shaped pipes: wide near the surface crater and narrowing downward toward the deep source.",{});}]),["Picture the shape of the deposit beneath a circular kimberlite lake."]);
E("es-u3-319-q03",3,["EA12.3.19"],2,"var",varset([function(){return mcq("Why are diamonds found in kimberlite rather than in ordinary volcanic rocks?","Kimberlite magma rises so quickly from deep in the mantle that the diamonds it carries survive the trip to the surface.",["Kimberlite lava is cooler than other lavas, so diamonds crystallize in it as it flows.","Kimberlite pipes form inside diamond-bearing sedimentary rocks near the surface.","Diamonds are washed into kimberlite pipes by rivers after the eruptions end."],"Diamonds form only under the extreme pressure found deep in the mantle. Kimberlite magma originates at those depths and erupts so rapidly that the diamond crystals are carried up before they can change into graphite.",{});}]),["Think about where diamonds can form and what a slow trip upward would do to them."]);

/* ----- EA12.3.20: Describe the origin and process of formation of sedimentary rocks ----- */
E("es-u3-320-q01",3,["EA12.3.20"],2,"var",varset([function(){var q=mcq("Which sedimentary feature is shown below?","graded bedding",["cross bedding","mud cracks","ripple marks"],"The diagram shows graded bedding: coarse grains settled at the bottom of the layer and progressively finer grains toward the top, the record of a slowing current.",{});q.figure='<img src="banks/earth-3209/assets/u3-320-jun07-28.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Look at how grain size changes from bottom to top."]);
E("es-u3-320-q02",3,["EA12.3.20"],2,"var",varset([function(){return mcq("What can be used to determine current direction?","cross bedding",["fossils","mud cracks","varves"],"Cross bedding forms as currents shift sediment, and the inclined layers lean in the direction the current was moving, so cross bedding reveals current direction.",{});}]),["One of these features is built by moving water or wind."]);
E("es-u3-320-q03",3,["EA12.3.20"],2,"var",varset([function(){return mcq("Which is the correct sequence in the formation of sedimentary rock?","weathering → erosion → deposition → compaction → cementation",["compaction → deposition → weathering → cementation → erosion","deposition → erosion → cementation → weathering → compaction","erosion → weathering → deposition → cementation → compaction"],"Sedimentary rock forms in order: weathering breaks rock down, erosion moves the sediment, deposition lays it down, then compaction and cementation turn it to rock.",{});}]),["Start with the breakdown of the source rock."]);
E("es-u3-320-q04",3,["EA12.3.20"],2,"var",varset([function(){return mcq("Quartz sandstone is held together with a cement that causes the rock to appear red. Which is the chemical composition of the cement?","Fe2O3",["CaCO3","MnO","SiO2"],"The red colour of the cement comes from iron oxide, Fe2O3, which coats and binds the quartz grains. Hematite cement is a common cause of red sandstone.",{});}]),["Red rock points to one element in the cement."]);
E("es-u3-320-q05",3,["EA12.3.20"],2,"var",varset([function(){return mcq("Which is NOT a common cement in sedimentary rocks?","Gypsum",["Calcite","Iron oxide","Silica"],"The common cements that bind sediment grains are silica, calcite and iron oxide. Gypsum forms evaporite beds of its own rather than serving as a cement.",{});}]),["Three of these precipitate in the pore spaces between grains."]);

/* ----- EA12.3.21: Describe the classes of sedimentary rocks ----- */
E("es-u3-321-q01",3,["EA12.3.21"],1,"var",varset([function(){return mcq("Which rock is properly matched with its classification? Rock Classification","Halite: chemical",["Gypsum: clastic","Limestone: clastic","Sandstone: chemical"],"Halite (rock salt) precipitates from evaporating water, so it is a chemical sedimentary rock. Gypsum is also chemical, limestone is biochemical or chemical, and sandstone is clastic.",{});}]),["Which rock forms by precipitation rather than from fragments?"]);
E("es-u3-321-q02",3,["EA12.3.21"],2,"var",varset([function(){return mcq("Which rock type matches its method of classification? Rock Type Method of Classification","Clastic sedimentary: particle size and shape",["Chemical sedimentary: crystal size and composition","Extrusive igneous: biochemical and inorganic","Intrusive igneous: density and recrystallization"],"Clastic sedimentary rocks are classified by particle size and shape. Chemical sedimentary rocks are classified by composition, igneous rocks by crystal size and composition, and density plays no part in igneous classification.",{});}]),["Clastic rocks are the fragmental ones."]);
E("es-u3-321-q03",3,["EA12.3.21"],2,"var",varset([function(){var q=mcq("Which table below correctly classifies the rocks?","Clastic: A, B, C, D; Biochemical: E; Evaporite: F",["Clastic: A, B, C; Biochemical: D; Evaporite: E, F","Clastic: A, C; Biochemical: B, E; Evaporite: D, F","Clastic: A, B, F; Biochemical: E; Evaporite: C, D"],"Conglomerate, breccia, sandstone and shale (A to D) are all clastic; limestone (E) is biochemical; rock salt (F) is an evaporite, a chemical rock. Only the first table sorts them that way.",{});q.figure='<img src="banks/earth-3209/assets/u3-321-aug09-51.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Sort the six rocks first, then find the matching table."]);
E("es-u3-321-q04",3,["EA12.3.21"],1,"var",varset([function(){return mcq("Which rock is NOT a detrital (clastic) sedimentary rock?","Limestone",["Conglomerate","Sandstone","Shale"],"Limestone forms from dissolved material and the remains of organisms, not from transported fragments. Conglomerate, sandstone, shale and siltstone are all detrital.",{});}]),["Detrital rocks are built from fragments of older rock."]);

/* ----- EA12.3.22: Identify clastic sedimentary rocks ----- */
E("es-u3-322-q01",3,["EA12.3.22"],1,"var",varset([function(){return mcq("Which is a clastic sedimentary rock?","breccia",["gypsum","rock salt","travertine"],"Breccia is a clastic sedimentary rock, built from cemented fragments. Gypsum and rock salt are chemical rocks, and travertine is a chemical limestone.",{});}]),["Clastic means made of fragments of older rock."]);
E("es-u3-322-q02",3,["EA12.3.22"],2,"var",varset([function(){return mcq("Which rock type consists of angular particles formed from gravel deposited close to the source of weathering?","breccia",["conglomerate","sandstone","shale"],"Angular particles of gravel size, deposited close to their source, form breccia. Conglomerate's particles are rounded by longer transport.",{});}]),["Angular versus rounded is the deciding detail."]);

/* ----- EA12.3.23: Relate sediment sorting to clastic sedimentary rocks ----- */
E("es-u3-323-q01",3,["EA12.3.23"],2,"var",varset([function(){var q=mcq("What would a geologist determine from the section of sedimentary rock below?","Feldspar grains have traveled a shorter distance than other types of grains.",["Feldspar grains are harder than other types of grains.","Quartz grains are softer than other types of grains.","Quartz grains have traveled a shorter distance than other types of grains."],"In the section, the feldspar grains are still angular while the quartz grains are rounded. Feldspar is softer and weathers quickly, so angular feldspar grains cannot have travelled far; they were deposited a shorter distance from their source.",{});q.figure='<img src="banks/earth-3209/assets/u3-323-jun08-24.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Angular grains have not been transported far, and feldspar does not survive long trips."]);
E("es-u3-323-q02",3,["EA12.3.23"],1,"var",varset([function(){var q=mcq("Which diagram shows a well-sorted sediment?","Diagram A",["Diagram B","Diagram C","Diagram D"],"Diagram A shows grains that are all about the same size, which is what well sorted means. The other diagrams mix large and small grains.",{});q.figure='<img src="banks/earth-3209/assets/u3-323-jun08-26.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Well sorted means a narrow size range."]);
E("es-u3-323-q03",3,["EA12.3.23"],2,"var",varset([function(){return mcq("Which property best distinguishes sediment deposited by a river from sediment deposited by a glacier?","amount of sediment sorting",["age of fossils found in the sediment","mineral composition of the sediment","thickness of sediment layers"],"River sediment is sorted by flowing water, while a glacier deposits its load unsorted, so the amount of sorting best distinguishes the two.",{});}]),["Think about what moving water does that ice does not."]);
// Level 3 audit Nov 29, 2026: Held at Level 3. The two pieces of evidence point different ways: rounding records long transport while the wide size range records no sorting. Each distractor fails on a different one of the two, so the key is reached only by weighing both against every option. Judgement test.
// LEVELBASIS: es-u3-323-q04=judgement: reconciling rounding against sorting to choose the transporting agent
E("es-u3-323-q04",3,["EA12.3.23"],3,"var",varset([function(){return mcq("A sandstone contains grains that are well rounded but range widely in size from fine sand to pebbles. What does this combination indicate about the sediment's history?","The grains were transported far enough to be rounded, but were deposited by an agent, such as a glacier or debris flow, that did not sort them by size.",["The grains were deposited close to their source, where a fast, turbulent river rounded them quickly but had no time to sort them by size.","The grains were transported a long distance by a steady river that rounded them by abrasion and sorted them thoroughly on the way.","The grains formed in place where the bedrock weathered, so no transporting agent ever moved, rounded or arranged them."],"Rounding records a long transport history, but the wide size range shows poor sorting. Running water rounds and sorts together, so the mismatch points to an agent like ice or a debris flow, which carries all sizes and drops them together.",{});}]),["Treat rounding and sorting as two separate pieces of evidence."]);

/* ----- EA12.3.24: Relate particle size to current velocity ----- */
E("es-u3-324-q01",3,["EA12.3.24"],2,"var",varset([function(){var q=mcq("At which point below would the coarsest sediment be located?","A",["B","C","D"],"The coarsest sediment settles where the water is fastest and shallowest, at point A near the shore; finer sediment travels farther out onto the shelf.",{});q.figure='<img src="banks/earth-3209/assets/u3-324-jun07-31.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Coarse grains drop first as water slows."]);
E("es-u3-324-q02",3,["EA12.3.24"],1,"var",varset([function(){return mcq("Which sediment type is found in a very low velocity environment?","mud",["gravel with angular fragments","gravel with rounded fragments","sand"],"Only mud-sized particles settle out in a very low velocity environment; gravel and sand need faster water to move and drop out sooner as water slows.",{});}]),["The slowest water can carry only the finest material."]);

/* ----- EA12.3.25: Describe the environments and rock types that relate to clastic sedimentary rocks ----- */
E("es-u3-325-q01",3,["EA12.3.25"],2,"var",varset([function(){return mcq("Which rock type would be formed furthest from the mouth of a river?","shale",["breccia","conglomerate","sandstone"],"As a river reaches the sea and slows, it drops coarse load first and carries the finest particles farthest, so shale, from mud, forms furthest from the river's mouth.",{});}]),["The finest sediment travels farthest."]);
E("es-u3-325-q02",3,["EA12.3.25"],2,"var",varset([function(){var q=mcq("Which type of depositional environment is illustrated in the diagram below?","desert",["river","marine","shoreline"],"The crescent-shaped barchan dunes in the diagram are built by wind in a desert environment.",{});q.figure='<img src="banks/earth-3209/assets/u3-325-aug07-29.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Crescent dunes form where sand is moved by wind."]);
E("es-u3-325-q03",3,["EA12.3.25"],2,"var",varset([function(){return mcq("Which is the most abundant type of deposit associated with deep-sea fans?","turbidite",["basalt","granite","tillite"],"Deep-sea fans are built mainly of turbidite deposits, laid down by turbidity currents flowing off the continental shelf.",{});}]),["The deposit is named for the current that carries it."]);

/* ----- EA12.3.26: Identify chemical sedimentary rocks ----- */
E("es-u3-326-q01",3,["EA12.3.26"],1,"var",varset([function(){return mcq("Which is a chemical sedimentary rock?","limestone",["conglomerate","sandstone","shale"],"In this course's classification, limestone is a chemical sedimentary rock, precipitated or accumulated from solution. Conglomerate, sandstone and shale are clastic.",{});}]),["Three of the choices are fragmental rocks."]);
E("es-u3-326-q02",3,["EA12.3.26"],1,"var",varset([function(){var q=mcq("Which sedimentary feature is illustrated in the diagram below?","stalactites",["arêtes","horns","stalagmites"],"The icicle-like features hanging from the cave roof in the diagram are stalactites, deposited by dripping mineral water.",{});q.figure='<img src="banks/earth-3209/assets/u3-326-aug08-27.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Stalactites hold tight to the ceiling."]);
E("es-u3-326-q03",3,["EA12.3.26"],1,"var",varset([function(){return mcq("Which is an evaporite?","gypsum",["breccia","conglomerate","sandstone"],"Gypsum is an evaporite, precipitated when mineral-rich water evaporates. Breccia, conglomerate and sandstone are clastic rocks.",{});}]),["An evaporite forms from evaporating water."]);

/* ----- EA12.3.27: Describe the environments and rock types that relate to chemical sedimentary rocks ----- */
E("es-u3-327-q01",3,["EA12.3.27"],2,"var",varset([function(){return mcq("Which mineral forms in a hot, shallow marine environment?","gypsum",["feldspar","olivine","quartz"],"Gypsum precipitates in hot, shallow marine water as evaporation concentrates the dissolved minerals past saturation.",{});}]),["Evaporite minerals form where seawater evaporates."]);
E("es-u3-327-q02",3,["EA12.3.27"],2,"var",varset([function(){return mcq("Thick beds of rock salt and gypsum are found in a region that is now dry land. What environment do these chemical sedimentary rocks record?","A restricted sea or salt lake in an arid climate, where evaporation exceeded inflow",["A deep ocean basin far from land, where fine mud settles slowly out of the water","A glacial valley filled with meltwater from a melting ice sheet each spring","A river delta in a wet tropical climate, where heavy rain flushes sediment to the sea"],"Rock salt and gypsum are evaporites: they precipitate only where evaporation concentrates brine faster than fresh water can dilute it, as in restricted seas and salt lakes under arid skies.",{});}]),["These minerals need water to disappear, not to flow."]);

/* ----- EA12.3.28: Identify biochemical sedimentary rocks ----- */
E("es-u3-328-q01",3,["EA12.3.28"],1,"var",varset([function(){return mcq("Which best describes coal?","organic plant remains",["chemical precipitate","glassy texture, volcanic","low density, mafic"],"Coal is formed from organic plant remains buried and compacted in swamps, which is why it burns.",{});}]),["Coal's fuel value comes from its source material."]);
E("es-u3-328-q02",3,["EA12.3.28"],1,"var",varset([function(){return mcq("Which is an organic sedimentary rock?","lignite",["andesite","gneiss","shale"],"Lignite is an organic sedimentary rock, the first coal formed from buried plant matter. Shale is clastic, and andesite and gneiss are not sedimentary.",{});}]),["Organic sedimentary rocks come from living material."]);
E("es-u3-328-q03",3,["EA12.3.28"],1,"var",varset([function(){return mcq("Which rock contains the remains of shelled organisms?","coquina",["gypsum","halite","travertine"],"Coquina is a limestone made almost entirely of broken shell fragments from shelled organisms.",{});}]),["The rock's name comes from the Spanish word for shell."]);

/* ----- EA12.3.29: Describe the sequence of formation of coal ----- */
E("es-u3-329-q01",3,["EA12.3.29"],1,"var",varset([function(){return mcq("Which is a hard, black coal which generates high energy when burned?","anthracite",["bituminous","lignite","peat"],"Anthracite is the hard, black, highest-rank coal and generates the most energy when burned; it forms under the greatest heat and pressure of the coals listed.",{});}]),["Rank the coals by hardness and carbon content."]);
E("es-u3-329-q02",3,["EA12.3.29"],1,"var",varset([function(){return mcq("Which is the correct sequence for the formation of coal?","peat → lignite → bituminous → anthracite",["anthracite → peat → bituminous → lignite","anthracite → bituminous → lignite → peat","peat → anthracite → lignite → bituminous"],"Coal forms in the sequence peat, lignite, bituminous coal, anthracite, as burial adds heat and pressure and drives off water and gases.",{});}]),["Start with the spongy plant material in the swamp."]);
E("es-u3-329-q03",3,["EA12.3.29"],1,"var",varset([function(){return mcq("Which is associated with the process of metamorphism?","anthracite",["bituminous","lignite","peat"],"Anthracite forms when bituminous coal is further changed by the heat and pressure of metamorphism, so it is the coal associated with metamorphism.",{});}]),["One coal forms only with extra heat and pressure."]);

/* ----- EA12.3.30: Describe the environments and rock types that relate to biochemical sedimentary rocks ----- */
E("es-u3-330-q01",3,["EA12.3.30"],1,"var",varset([function(){return mcq("In which environment does limestone, a biochemical sedimentary rock, most commonly form?","Warm, shallow marine water where organisms with shells and skeletons thrive",["In fast-flowing mountain streams carrying gravel and sand down from high ground","In hot springs on land, where mineral-rich water rises and cools at the surface","On the deep floors of cold oceans, far below the reach of sunlight and waves"],"Most limestone accumulates in warm, shallow seas, where shell-bearing organisms are abundant and their calcite remains pile up after death.",{});}]),["Biochemical rocks need abundant life to supply the material."]);
E("es-u3-330-q02",3,["EA12.3.30"],2,"var",varset([function(){return mcq("Why are swamps the characteristic environment for the biochemical rock coal?","Swamp water is stagnant and low in oxygen, so dead plant material accumulates instead of decaying completely.",["Swamp water is rich in dissolved calcium carbonate that precipitates around plants.","Swamps are flooded by seawater that preserves the plants in salt.","Swamp plants contain silica that turns directly into coal."],"In an oxygen-poor swamp, plant debris is buried faster than decay can destroy it. That accumulation is the first step in forming coal, a biochemical (organic) sedimentary rock.",{});}]),["The key is what does not happen to the dead plants."]);

/* ----- EA12.3.31: Identify sedimentary rocks ----- */
E("es-u3-331-q01",3,["EA12.3.31"],1,"var",varset([function(){return mcq("Which is a common feature of sedimentary rocks?","stratification",["crystals","foliation","vesicles"],"Stratification, visible layering, is the common feature of sedimentary rocks. Foliation belongs to metamorphic rocks, vesicles to volcanic rocks.",{});}]),["Sediment is laid down layer by layer."]);
E("es-u3-331-q02",3,["EA12.3.31"],1,"var",varset([function(){return mcq("What is the single most characteristic feature of sedimentary rocks?","Strata (layering)",["Crystals","Mud cracks","Ripple marks"],"Strata, the layered beds laid down one on another, are the most characteristic feature of sedimentary rocks. Mud cracks and ripple marks occur only in some beds.",{});}]),["It is the feature that comes from deposition itself."]);

/* ----- EA12.3.32: Describe the process of metamorphism ----- */
E("es-u3-332-q01",3,["EA12.3.32"],1,"var",varset([function(){return mcq("Which most likely forms due to high temperature and pressure?","gneiss",["conglomerate","sandstone","shale"],"Gneiss is a metamorphic rock, formed when high temperature and pressure alter a pre-existing rock. Conglomerate, sandstone and shale are sedimentary.",{});}]),["Heat and pressure acting on existing rock define one process."]);
E("es-u3-332-q02",3,["EA12.3.32"],1,"var",varset([function(){return mcq("What rock forms when a pre-existing rock is altered as a result of heat and pressure?","metamorphic",["igneous","sandstone","sedimentary"],"A pre-existing rock altered by heat and pressure becomes a metamorphic rock.",{});}]),["The question restates the definition of one rock family."]);
E("es-u3-332-q03",3,["EA12.3.32"],1,"var",varset([function(){return mcq("Which is NOT an agent of metamorphism?","Lithification",["Chemically active fluids","Heat","Pressure"],"Metamorphism is driven by heat, pressure and chemically active fluids. Lithification, the compaction and cementing of sediment, makes sedimentary rock instead.",{});}]),["One choice belongs to sedimentary rock formation."]);

/* ----- EA12.3.33: Describe possible changes that result from metamorphism ----- */
E("es-u3-333-q01",3,["EA12.3.33"],1,"var",varset([function(){return mcq("Which metamorphic rock has undergone the highest grade of change?","gneiss",["phyllite","schist","slate"],"Of the shale family listed, gneiss has undergone the highest grade of metamorphic change, through slate, phyllite and schist as grade increases.",{});}]),["Order the four rocks from low grade to high grade."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 1. The sequence slate, phyllite, schist, gneiss is reproduced from memory; the key is the same on every deal and the options are its permutations. One recalled list decides it, with no procedure. (The options also carry an encoding defect, recorded in the audit table.)
// LEVELBASIS: es-u3-333-q02=recall of the taught shale metamorphic sequence
E("es-u3-333-q02",3,["EA12.3.33"],1,"var",varset([function(){return mcq("Which is the correct sequence in the metamorphism of shale?","slate → phyllite → schist → gneiss",["phyllite → gneiss → slate → schist","phyllite → slate → gneiss → schist","slate → schist → phyllite → gneiss"],"With increasing grade, shale changes to slate, then phyllite, then schist, and finally gneiss.",{});}]),["Follow the shale family from low grade to high grade."]);

/* ----- EA12.3.34: Describe the result of selected rocks being metamorphosed ----- */
E("es-u3-334-q01",3,["EA12.3.34"],2,"var",varset([function(){var q=mcq("What type of rock will form from the contact metamorphism at Y in the diagram below?","quartzite",["marble","schist","slate"],"At Y the intrusion's heat acts on sandstone, which recrystallizes into quartzite, a nonfoliated metamorphic rock. Marble forms from limestone, and schist and slate are foliated products of shale.",{});q.figure='<img src="banks/earth-3209/assets/u3-334-jun08-23.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Name the parent rock at Y first, then its metamorphic product."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Granite recrystallizes to gneiss and granitic magma erupts as rhyolite: two taught identifications read off the diagram.
// LEVELBASIS: es-u3-334-q02=two taught identifications: granite to gneiss, granitic magma to rhyolite
E("es-u3-334-q02",3,["EA12.3.34"],2,"var",varset([function(){var q=mcq("If the magma chamber in the diagram below is granitic and the continental crust at “X” is granite, which type of metamorphic rock would be found at “Y” and which extrusive igneous rock would form during an eruption occurring at “Z”? Metamorphic Rock at Extrusive Igneous Rock “Y” at “Z”","Metamorphic rock at Y: gneiss; Extrusive igneous rock at Z: rhyolite",["Metamorphic rock at Y: gneiss; Extrusive igneous rock at Z: basalt","Metamorphic rock at Y: marble; Extrusive igneous rock at Z: basalt","Metamorphic rock at Y: marble; Extrusive igneous rock at Z: rhyolite"],"Granite metamorphosed by the heat of the magma chamber becomes gneiss at Y, and the granitic (felsic) magma erupting at Z cools as rhyolite, its extrusive equivalent.",{});q.figure='<img src="banks/earth-3209/assets/u3-334-final-27.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Y takes the parent rock (granite) plus heat; Z takes the magma type (granitic) to the surface."]);
E("es-u3-334-q03",3,["EA12.3.34"],2,"var",varset([function(){return mcq("Which is the correct match between parent rock and metamorphic rock? Parent Rock Metamorphic Rock","Black shale: schist",["Granite: marble","Limestone: quartzite","Quartz sandstone: gneiss"],"Black shale metamorphoses into schist at higher grades. Granite forms gneiss, limestone forms marble, and quartz sandstone forms quartzite, so the other pairings are crossed.",{});}]),["Check each parent against its known product."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Limestone to marble, confined to where the heat reached, is the section's standard account of contact metamorphism.
// LEVELBASIS: es-u3-334-q04=the taught contact-metamorphism account: limestone to marble beside the intrusion
E("es-u3-334-q04",3,["EA12.3.34"],2,"var",varset([function(){return mcq("A layer of limestone is caught beside a large granite intrusion and is strongly heated, while a nearby layer of the same limestone farther from the intrusion is unchanged. Which rock forms in the heated layer, and why only there?","Marble forms there, because the limestone recrystallized where the intrusion's heat reached it.",["Quartzite forms there, because the limestone recrystallized where the intrusion's heat reached it.","Marble forms there, because the limestone melted and cooled as a new igneous rock.","Slate forms there, because the limestone was squeezed by the intrusion's weight."],"Limestone recrystallizes into marble under the heat of contact metamorphism. The change is confined to the rock right beside the intrusion, where its heat reached, which is why the same limestone farther away is unchanged. Marble forms by recrystallization, not melting.",{});}]),["Name the metamorphic product of limestone, then match the process."]);

/* ----- EA12.3.35: Contrast the two types of metamorphism ----- */
E("es-u3-335-q01",3,["EA12.3.35"],1,"var",varset([function(){return mcq("Which occurs at the boundary of an igneous intrusion and existing rock?","contact metamorphism",["cross bedding","pillow basalts","regional metamorphism"],"Where an igneous intrusion meets existing rock, the heat bakes the rock at the boundary: contact metamorphism.",{});}]),["Intrusion boundaries are the classic setting for one type."]);
E("es-u3-335-q02",3,["EA12.3.35"],2,"var",varset([function(){return mcq("Which is the main factor causing contact metamorphism?","heat",["chemical fluids","original rock","pressure"],"Heat is the main factor in contact metamorphism, supplied by the nearby magma body; pressure plays a minor role.",{});}]),["Contact metamorphism happens next to something hot."]);
E("es-u3-335-q03",3,["EA12.3.35"],2,"var",varset([function(){return mcq("Which causes a pre-existing rock to experience change when exposed to high heat, chemically-active fluids and low pressure?","contact metamorphism",["cementation","folding","regional metamorphism"],"High heat with chemically active fluids and low pressure describes contact metamorphism, which occurs around igneous intrusions. Regional metamorphism involves high pressure over large areas.",{});}]),["Low pressure rules out the regional type."]);

/* ----- EA12.3.36: Describe the locations where contact metamorphism occurs ----- */
E("es-u3-336-q01",3,["EA12.3.36"],2,"var",varset([function(){return mcq("Where does contact metamorphism take place?","In the rock immediately surrounding a magma body, in the zone its heat bakes",["Across whole continental regions squeezed and heated during plate collisions","Deep within subduction zones, where pressure is extreme but temperatures stay low","In thick sediment layers buried at the bottoms of deep ocean basins over time"],"Contact metamorphism is local: it bakes the rock in a zone around an intrusion or beneath a thick lava flow. The other settings describe regional metamorphism or burial.",{});}]),["The word contact points to touching the heat source."]);
E("es-u3-336-q02",3,["EA12.3.36"],1,"var",varset([function(){return mcq("A hornfels, a rock changed only by heat, is found as a thin band along the edge of a granite pluton. Which setting produced it?","The contact zone at the pluton's margin",["The centre of a folded mountain belt","The floor of a deep ocean trench","The interior of the pluton itself"],"A thin baked band at an intrusion's edge is the classic location of contact metamorphism; the pluton's own interior is igneous rock, not metamorphosed country rock.",{});}]),["Look for the margin, where hot rock touched cooler rock."]);

/* ----- EA12.3.37: Describe how contact metamorphism can be used to distinguish between a buried lava flow and an intrusion of magma ----- */
E("es-u3-337-q01",3,["EA12.3.37"],2,"var",varset([function(){return mcq("A tabular igneous body is found between sedimentary layers, and the rock both above and below it has been baked by heat. What does the baking pattern show?","The body is an intrusive sill: magma forced its way between the layers and heated the rock on both sides.",["The body is a buried lava flow: lava ran over the lower layer and was later covered by sediment.","The body is a fault block that was heated by friction as it moved.","The body is a metamorphic layer that formed during regional metamorphism."],"An intrusive sill bakes the rock above and below it, because hot magma was injected between existing layers. A buried lava flow can only bake the rock beneath it; the sediment above was deposited later, after the lava cooled.",{});}]),["Compare which side, or sides, of the body show heat effects."]);
E("es-u3-337-q02",3,["EA12.3.37"],1,"var",varset([function(){return mcq("Only the rock underneath a tabular igneous layer shows heat alteration, and the layer's top is weathered. What is the layer most likely to be?","A buried lava flow",["An intrusive sill","A granite batholith","A dike"],"A lava flow bakes only the ground it ran over, and its exposed top weathers before sediment buries it. A sill, injected between layers, would bake the rock above it too.",{});}]),["One-sided baking is the giveaway."]);

/* ----- EA12.3.38: Describe the locations where regional metamorphism occurs ----- */
E("es-u3-338-q01",3,["EA12.3.38"],2,"var",varset([function(){return mcq("Which has the least impact during regional metamorphism?","faulting",["fluids","pressure","temperature"],"Regional metamorphism is driven by temperature, pressure and fluids deep in mountain belts; faulting, a surface and near-surface process, has the least impact on it.",{});}]),["Three of the choices are the recognized agents of metamorphism."]);
E("es-u3-338-q02",3,["EA12.3.38"],1,"var",varset([function(){return mcq("Which type of metamorphism produces the greatest volume of metamorphic rock?","Regional metamorphism",["Burial metamorphism","Contact metamorphism","Shock metamorphism"],"Regional metamorphism acts over the huge volumes of rock caught in mountain building, so it produces far more metamorphic rock than the small zones around intrusions.",{});}]),["Think about the size of the area each type affects."]);

/* ----- EA12.3.39: Identify metamorphic rocks ----- */
E("es-u3-339-q01",3,["EA12.3.39"],1,"var",varset([function(){var q=mcq("What texture is evident in the rock sample below?","foliated",["glassy","porphyritic","pyroclastic"],"The rock sample shows foliation, the wavy banding produced when minerals align under directed pressure during metamorphism.",{});q.figure='<img src="banks/earth-3209/assets/u3-339-aug08-32.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Look for aligned, wavy bands in the sample."]);
E("es-u3-339-q02",3,["EA12.3.39"],1,"var",varset([function(){var q=mcq("Which feature identifies the metamorphic rock below?","foliation",["bedding","striation","varves"],"The banding visible in the rock is foliation, the feature that identifies it as a foliated metamorphic rock (gneiss).",{});q.figure='<img src="banks/earth-3209/assets/u3-339-aug09-29.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["The visible feature is a texture of aligned layers."]);
E("es-u3-339-q03",3,["EA12.3.39"],1,"var",varset([function(){var q=mcq("Which texture is shown in the metamorphic rock below?","foliated",["aphanitic","phaneritic","vesicular"],"The folded, wavy bands in the photograph are foliation, the defining texture of this metamorphic rock.",{});q.figure='<img src="banks/earth-3209/assets/u3-339-final-40.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Name the texture, not the rock."]);

/* ----- EA12.8.8: Identify careers that relate to the study of rocks ----- */
E("es-u3-88-q01",3,["EA12.8.8"],1,"var",varset([function(){return mcq("Which career studies the origin, composition and classification of rocks in the field and laboratory?","A petrologist",["A hydrologist","A meteorologist","An astronomer"],"Petrology is the study of rocks themselves: their mineral makeup, textures and origins. A petrologist is the rocks specialist among the careers listed.",{});}]),["The career name is built from the Greek word for rock."]);
E("es-u3-88-q02",3,["EA12.8.8"],2,"var",varset([function(){return mcq("A geological survey is mapping bedrock to decide where a new quarry could supply crushed rock for road construction. Which specialist leads the rock side of that work?","A bedrock geologist who maps and tests the rock units",["A geophysicist who surveys the area with seismic instruments only","A hydrogeologist who tests the groundwater chemistry only","A soil scientist who classifies the surface soils only"],"Quarry siting depends on the identity, extent and quality of the bedrock units, which is the work of a geologist who studies and maps rocks. The other specialists contribute supporting data but do not lead the rock assessment.",{});}]),["The decision is about the rock units themselves."]);

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q01",3,["EA12.3.4"],2,"var",varset([function(){return textq("Based on the definition of a mineral, ice would be considered a mineral and coal would not. Explain why this is true.",["ice meets all five mineral criteria but coal is organic"],"<b>Model answer:</b> A mineral must (1) occur naturally, (2) be inorganic, (3) be solid, (4) have a definite chemical composition, and (5) have a definite (crystalline) molecular structure. Ice satisfies all five conditions. Coal fails the test because it is composed of carbon that originated from living, organic material.<br><br><b>Marking points (2 marks):</b> 1 mark for stating the mineral criteria (or the relevant ones); 1 mark for applying them: ice meets all five, coal is organic in origin.",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q02",3,["EA12.3.7","EA12.3.6"],2,"var",varset([function(){return textq("Place each chemical formula in the correct mineral group: CaCO3, Fe2SiO4, Fe3O4, SiO2, Al2O3, CaMg(CO3)2. Groups: Silicate, Carbonate, Oxide.",["silicate: fe2sio4, sio2; carbonate: caco3, camg(co3)2; oxide: fe3o4, al2o3"],"<b>Model answer:</b> Silicate: Fe2SiO4, SiO2. Carbonate: CaCO3, CaMg(CO3)2. Oxide: Fe3O4, Al2O3.<br><br><b>Marking points (3 marks):</b> 0.5 marks for each correctly placed formula, to a total of 3 marks (official scheme).",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q03",3,["EA12.3.9"],2,"var",varset([function(){return textq("A mineral sample was studied and the following data obtained. Using the data, determine the mineral's specific gravity. Mass of mineral sample: 129.6 g. Volume of water displaced: 18.0 cm3.",["7.2"],"<b>Model answer:</b> Specific gravity equals the mineral's density relative to water: SG = mass / volume = 129.6 g / 18.0 cm3 = 7.2. The mineral's specific gravity is 7.2 (no units).<br><br><b>Marking points (2 marks):</b> 1 mark for the correct relationship (SG = mass/volume); 1 mark for the correct value, 7.2.",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q04",3,["EA12.3.10"],2,"var",varset([function(){return textq("Two mineral samples that look similar are known to be quartz and calcite. Explain two ways how you can distinguish quartz from calcite.",["hardness test and acid test","quartz is harder and does not fizz in acid"],"<b>Model answer:</b> Any two of: (1) Hardness: quartz (7) is much harder than calcite (3); a steel file scratches calcite but not quartz. (2) Cleavage: calcite has perfect cleavage in three directions, while quartz has no cleavage and shows conchoidal fracture. (3) Acid test: calcite fizzes (effervesces) in dilute acid; quartz does not react. (4) Crystal form: calcite is rhombohedral, quartz is hexagonal.<br><br><b>Marking points (2 marks):</b> 1 mark for each valid distinguishing test correctly explained (maximum 2 marks), following the official scheme.",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q05",3,["EA12.3.10"],2,"var",varset([function(){return textq("Explain why specific gravity is a better property for identifying an unknown mineral rather than lustre.",["specific gravity is constant for a mineral while many minerals share the same lustre"],"<b>Model answer:</b> Specific gravity is consistent for each mineral regardless of the size and shape of the sample or where it was found, so it can pinpoint an individual mineral (for example, pyrite at 5.2 versus chalcopyrite at 4.2). Lustre sorts minerals only into broad groups, because many different minerals share the same lustre (metallic, non-metallic, earthy, pearly, dull).<br><br><b>Marking points (2 marks):</b> 1 mark for specific gravity being a constant, measurable value for a given mineral; 1 mark for lustre being shared by many minerals, so it groups rather than identifies.",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q06",3,["EA12.3.11"],2,"var",varset([function(){return textq("Explain the difference between a rock and a mineral. Provide an example of each.",["a mineral is a single naturally occurring inorganic solid with definite composition and structure; a rock is a consolidated mixture of minerals"],"<b>Model answer:</b> A mineral is a single substance that is solid, inorganic, naturally occurring, and has a definite chemical composition and a definite crystalline structure (for example, quartz). A rock is a solid, consolidated mixture of one or more minerals (for example, granite, a mixture of quartz, feldspar and mica).<br><br><b>Marking points (2 marks):</b> 1 mark for the mineral definition applied; 1 mark for a rock as a mixture (aggregate) of minerals, with a valid example of each.",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q07",3,["EA12.3.12"],2,"var",varset([function(){return textq("Explain the difference between igneous rocks that are extrusive and those that are intrusive. Provide an example of each.",["extrusive rocks cool quickly at the surface and are fine grained; intrusive rocks cool slowly underground and are coarse grained"],"<b>Model answer:</b> Extrusive igneous rocks form from lava cooling quickly at the surface, so they are fine grained (aphanitic), for example rhyolite, andesite or basalt. Intrusive igneous rocks form from magma cooling slowly beneath the surface, so they are coarse grained (phaneritic), for example granite, diorite or gabbro. The most noticeable difference is texture, which records the cooling rate.<br><br><b>Marking points (2 marks):</b> 1 mark for the extrusive description with an example; 1 mark for the intrusive description with an example.",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q08",3,["EA12.3.16"],2,"var",varset([function(){return textq("Describe two things that can be determined by examining the crystal size of minerals in igneous rocks.",["the environment of cooling (intrusive or extrusive) and the cooling rate"],"<b>Model answer:</b> (1) The environment in which the molten rock cooled: large crystals indicate an intrusive (plutonic) environment underground, and small crystals an extrusive (volcanic) environment at the surface. (2) The cooling rate or history of the melt: large crystals record slow cooling, and small crystals record fast cooling.<br><br><b>Marking points (3 marks):</b> 1.5 marks for the environment determination with the crystal size matched to each environment; 1.5 marks for the cooling rate determination with the crystal size matched to each rate (official scheme).",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q09",3,["EA12.3.18"],2,"var",varset([function(){return textq("Briefly describe how a geologist would use texture and mineral composition to determine the type of igneous rock.",["texture records the cooling environment and rate; composition groups the rock as felsic, intermediate, mafic or ultramafic"],"<b>Model answer:</b> Texture (the size, shape and arrangement of the crystals) records the cooling environment and rate: fast cooling gives a glassy or fine (aphanitic) texture, and slow cooling gives a coarse (phaneritic) texture. Mineral composition records the melt's chemistry: the proportions of quartz, feldspars, pyroxene, amphibole and olivine place the rock in the felsic, intermediate, mafic or ultramafic family. Texture and composition together name the rock (for example, coarse grained and felsic is granite).<br><br><b>Marking points (3 marks):</b> 1.5 marks for texture correctly explained and tied to cooling; 1.5 marks for composition correctly explained and tied to rock families.",{});}]));

/* ----- Constructed-Response Practice ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The kimberlite account (deep ultramafic magma, rapid pipe ascent, diamonds carried up as passengers) is the section's set piece, produced as taught.
// LEVELBASIS: es-u3-cr-q10=the taught kimberlite and diamond account produced
E("es-u3-cr-q10",3,["EA12.3.19"],2,"var",varset([function(){return textq("Describe the formation of kimberlite and explain its relationship with diamond deposits.",["kimberlite is an ultramafic magma from deep in the mantle that erupts rapidly through carrot-shaped pipes, carrying diamonds formed at depth to the surface"],"<b>Model answer:</b> Kimberlite is an ultramafic magma that originates deep in the mantle, at depths where the pressure is high enough for diamond, rather than graphite, to be the stable form of carbon. Gas-charged kimberlite magma rises extremely rapidly and erupts through narrow, carrot-shaped pipes. Diamond crystals that formed at depth are picked up and carried to the surface as foreign fragments (xenocrysts) before they can convert to graphite, which is why kimberlite pipes are mined as the world's primary source of natural diamonds.<br><br><b>Marking points (3 marks):</b> 1 mark for the deep mantle (ultramafic) origin; 1 mark for rapid ascent through pipes; 1 mark for diamonds forming at depth and being carried up as passengers, not crystallizing from the kimberlite itself.",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q11",3,["EA12.3.20"],2,"var",varset([function(){return textq("In relation to the rock cycle, explain two processes responsible for the formation of sedimentary rocks.",["compaction and cementation"],"<b>Model answer:</b> Sediment becomes rock by lithification (diagenesis), in two stages. (1) Compaction: as more sediment piles on top, its weight squeezes the grains closer together, reducing pore space and driving out water. (2) Cementation: mineral matter such as silica or calcite, carried in the remaining pore water, precipitates in the spaces between grains and binds them into solid rock.<br><br><b>Marking points (2 marks):</b> 1 mark for each process correctly explained (compaction, cementation), following the official scheme.",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q12",3,["EA12.3.29"],2,"var",varset([function(){return textq("Give two reasons why swamps provide a suitable environment for coal formation.",["abundant organic material and an oxygen-deficient environment"],"<b>Model answer:</b> Swamps supply (1) abundant organic material from lush plant growth and (2) a low-oxygen (anaerobic) environment in stagnant water, with a lack of decay bacteria, so plant matter accumulates instead of rotting away. Burial then adds the moisture, temperature and compaction conditions that convert the accumulation toward coal.<br><br><b>Marking points (2 marks):</b> 1 mark for any two of: low-oxygen environment, abundant organic material, lack of decay bacteria (official scheme).",{});}]));

/* ----- Constructed-Response Practice ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The way-up criteria are the section's taught list; stating two of them in their inverted form is the standard exercise for this indicator.
// LEVELBASIS: es-u3-cr-q13=the taught way-up criteria stated in inverted form
E("es-u3-cr-q13",3,["EA12.3.31"],2,"var",varset([function(){return textq("Describe two sedimentary features that can be used to determine if a sedimentary bed has been inverted (i.e., overturned).",["graded bedding with coarse grains at the top, or mud cracks opening downward"],"<b>Model answer:</b> Any two of: (1) Graded bedding: in an overturned bed the coarser sediment is at the top and the finer at the bottom, the reverse of normal settling. (2) Mud cracks: the V-shaped cracks open downward, or the crack edges curl downward, instead of opening upward. (3) Fossils: shells are found with their open (concave) side up. (4) Cross bedding or ripple marks: the truncated and curved surfaces appear reversed from their normal orientation.<br><br><b>Marking points (2 marks):</b> 1 mark for each feature correctly described in its inverted form (maximum 2 marks), following the official scheme.",{});}]));

/* ----- Constructed-Response Practice ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Destruction over time and recycling through the rock cycle are the taught reasons; the item asks for the standard explanation.
// LEVELBASIS: es-u3-cr-q14=the taught rock-cycle explanation for the youth of sedimentary rock
E("es-u3-cr-q14",3,["EA12.3.31"],2,"var",varset([function(){return textq("With reference to the rock cycle, describe two reasons that account for over 40 percent of the sedimentary rocks on Earth's surface being younger than 100 million years.",["older sedimentary rocks have had more time to be weathered and eroded away, or to be recycled by melting and subduction"],"<b>Model answer:</b> Any two of: (1) Time for destruction: older sedimentary rocks have been exposed to weathering and erosion for longer, so a smaller share of them survives. (2) Recycling: with time, sedimentary rocks are increasingly likely to have been buried, melted back into magma (returning as igneous rock), metamorphosed, or subducted, removing them from the sedimentary record. Younger rocks have simply had less opportunity to be destroyed or recycled.<br><br><b>Marking points (2 marks):</b> 1 mark for each valid rock-cycle reason (maximum 2 marks), following the sample answer key.",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q15",3,["EA12.3.32"],2,"var",varset([function(){return textq("Explain how sedimentary rocks may eventually form metamorphic rocks.",["sedimentary rocks buried and exposed to heat, pressure and chemically active fluids recrystallize into metamorphic rocks"],"<b>Model answer:</b> Sedimentary rocks become metamorphic rocks when burial or tectonics exposes them to high heat, high pressure, or chemically active fluids. Heat bakes the rock and can grow new minerals; pressure compacts and aligns minerals (producing foliation); fluids change the chemistry. The rock recrystallizes in the solid state: for example, shale becomes slate, then phyllite, schist and gneiss as the grade increases.<br><br><b>Marking points (2 marks):</b> 1 mark for naming the metamorphic conditions (heat, pressure, fluids); 1 mark for explaining the change as recrystallization in the solid state, ideally with an example.",{});}]));

/* ----- Constructed-Response Practice ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The shale sequence with its grade descriptions is the section's set piece, produced in order.
// LEVELBASIS: es-u3-cr-q16=the taught shale metamorphic sequence produced with its descriptions
E("es-u3-cr-q16",3,["EA12.3.33"],2,"var",varset([function(){return textq("Explain the sequence of changes that will occur in shale as it is buried deeper and deeper within the folded mountains at a continent-to-continent plate collision.",["shale becomes slate, then phyllite, then schist, then gneiss as grade increases"],"<b>Model answer:</b> As shale is buried deeper, heat and pressure increase and the grade of metamorphism rises in a predictable sequence. Low grade: shale recrystallizes into slate, a hard rock that splits along flat cleavage. Increasing grade: slate becomes phyllite, with a slight sheen from growing mica. Higher grade: phyllite becomes schist, with visible mica crystals and strong foliation. Highest grade: schist becomes gneiss, with minerals segregated into light and dark bands.<br><br><b>Marking points (3 marks):</b> 1 mark for the driving conditions (rising heat and pressure with burial); 2 marks for the correct sequence (slate, phyllite, schist, gneiss) with at least two correct descriptions of the changes.",{});}]));

/* ----- Constructed-Response Practice ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. One taught inference, that anthracite and slate are both metamorphic products of similar conditions, carries the whole item.
// LEVELBASIS: es-u3-cr-q17=one taught inference: both are metamorphic products
E("es-u3-cr-q17",3,["EA12.3.34","EA12.3.29"],2,"var",varset([function(){return textq("Why is anthracite often found in association with slate rather than shale or sandstone?",["anthracite and slate are both metamorphic products formed under similar heat and pressure, while shale and sandstone are unmetamorphosed sedimentary rocks"],"<b>Model answer:</b> Anthracite is the highest grade of coal and slate is a low-grade metamorphic rock; both are metamorphic in origin and form under similar conditions of heat and pressure, so they occur together in deformed, metamorphosed terrain. Shale and sandstone are sedimentary rocks that have not undergone those conditions.<br><br><b>Marking points (2 marks):</b> 1 mark for recognizing anthracite and slate as metamorphic products of similar conditions; 1 mark for recognizing shale and sandstone as sedimentary (official scheme).",{});}]));

/* ----- Constructed-Response Practice ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The regional-versus-contact contrast is the section's standard comparison, produced with its standard diagram.
// LEVELBASIS: es-u3-cr-q18=the taught regional-versus-contact contrast produced
E("es-u3-cr-q18",3,["EA12.3.35"],2,"var",varset([function(){return textq("Explain the difference between regional metamorphism and contact metamorphism within a mountain environment. Include a labelled diagram with your answer.",["regional metamorphism changes rock over a large area under heat and directed pressure; contact metamorphism bakes rock locally around an intrusion with heat alone"],"<b>Model answer:</b> Regional metamorphism: both heat and directed pressure act together over a large area, as in the deep interior of a mountain belt, producing foliated rocks such as schist and gneiss. Contact metamorphism: heat from a nearby magma body alone bakes the surrounding rock over a small area right around the magma body, producing nonfoliated rocks such as hornfels or marble. A labelled diagram should show a magma body with a narrow baked zone around it, set within a much larger region of folded, foliated rock.<br><br><b>Marking points (3 marks):</b> 1 mark for regional (heat plus pressure, large area); 1 mark for contact (heat only, small area around an intrusion); 1 mark for a labelled diagram showing both settings.",{});}]));

/* ----- Constructed-Response Practice ----- */
E("es-u3-cr-q19",3,["EA12.3.35"],2,"var",varset([function(){return textq("Explain the relationship between subduction and the formation of both types of metamorphic rocks.",["subduction supplies the heat and pressure for regional metamorphism and the magma whose heat causes contact metamorphism"],"<b>Model answer:</b> At a subduction zone, the sinking plate carries rock to depths of high heat and pressure, and the compression of the collision drives regional metamorphism over a wide area. The subducting plate also generates magma, which rises into the crust; rock baked around those magma bodies undergoes contact metamorphism. Subduction therefore drives both types.<br><br><b>Marking points (2 marks):</b> 1 mark for subduction producing the heat and pressure of regional metamorphism; 1 mark for subduction-generated magma producing contact metamorphism (sample answer key).",{});}]));

/* Preset scope flags (mirror of Biology 3201 bank-u2.js): entries from
   EA12.3.20 onward are held out of the mid-course preset (postMid); entries
   through EA12.3.19, plus EA12.8.1 and EA12.8.2, are held out of the final
   preset (preFinal). */
BANK.forEach(function(e){if(["es-u3-320-q01", "es-u3-320-q02", "es-u3-320-q03", "es-u3-320-q04", "es-u3-320-q05", "es-u3-321-q01", "es-u3-321-q02", "es-u3-321-q03", "es-u3-321-q04", "es-u3-322-q01", "es-u3-322-q02", "es-u3-323-q01", "es-u3-323-q02", "es-u3-323-q03", "es-u3-323-q04", "es-u3-324-q01", "es-u3-324-q02", "es-u3-325-q01", "es-u3-325-q02", "es-u3-325-q03", "es-u3-326-q01", "es-u3-326-q02", "es-u3-326-q03", "es-u3-327-q01", "es-u3-327-q02", "es-u3-328-q01", "es-u3-328-q02", "es-u3-328-q03", "es-u3-329-q01", "es-u3-329-q02", "es-u3-329-q03", "es-u3-330-q01", "es-u3-330-q02", "es-u3-331-q01", "es-u3-331-q02", "es-u3-332-q01", "es-u3-332-q02", "es-u3-332-q03", "es-u3-333-q01", "es-u3-333-q02", "es-u3-334-q01", "es-u3-334-q02", "es-u3-334-q03", "es-u3-334-q04", "es-u3-335-q01", "es-u3-335-q02", "es-u3-335-q03", "es-u3-336-q01", "es-u3-336-q02", "es-u3-337-q01", "es-u3-337-q02", "es-u3-338-q01", "es-u3-338-q02", "es-u3-339-q01", "es-u3-339-q02", "es-u3-339-q03", "es-u3-88-q01", "es-u3-88-q02", "es-u3-cr-q11", "es-u3-cr-q12", "es-u3-cr-q13", "es-u3-cr-q14", "es-u3-cr-q15", "es-u3-cr-q16", "es-u3-cr-q17", "es-u3-cr-q18", "es-u3-cr-q19"].indexOf(e.id)>=0)e.postMid=true;});
BANK.forEach(function(e){if(e.unit===3&&e.indicators.some(function(c){return ["EA12.3.1","EA12.3.10","EA12.3.11","EA12.3.12","EA12.3.13","EA12.3.14","EA12.3.15","EA12.3.16","EA12.3.17","EA12.3.18","EA12.3.19","EA12.3.2","EA12.3.3","EA12.3.4","EA12.3.5","EA12.3.6","EA12.3.7","EA12.3.8","EA12.3.9","EA12.8.1","EA12.8.2"].indexOf(c)>=0;}))e.preFinal=true;});

/* ----- bank-u4.js ----- */
// CRMARKS: es-u4-cr-q01=2
// CRMARKS: es-u4-cr-q02=3
// CRMARKS: es-u4-cr-q03=2
// CRMARKS: es-u4-cr-q04=2
// CRMARKS: es-u4-cr-q05=2
// CRMARKS: es-u4-cr-q06=3
// CRMARKS: es-u4-cr-q07=3
// CRMARKS: es-u4-cr-q08=2
// CRMARKS: es-u4-cr-q09=3
// CRMARKS: es-u4-cr-q10=3
// CRMARKS: es-u4-cr-q11=3
// CRMARKS: es-u4-cr-q12=3
// CRMARKS: es-u4-cr-q13=3
// CRMARKS: es-u4-cr-q14=4
// CRMARKS: es-u4-cr-q15=2
// CRMARKS: es-u4-cr-q16=3
// CRMARKS: es-u4-cr-q17=3
// CRMARKS: es-u4-cr-q18=4
// CRMARKS: es-u4-cr-q19=4
// CRMARKS: es-u4-cr-q20=2
// CRMARKS: es-u4-cr-q21=2
// CRMARKS: es-u4-cr-q22=2
// CRMARKS: es-u4-cr-q23=3
// CRMARKS: es-u4-cr-q24=2
// CRMARKS: es-u4-cr-q25=2
// CRMARKS: es-u4-cr-q26=2
// CRMARKS: es-u4-cr-q27=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: es-u4-91-q01=2
// CRMARKS: es-u4-91-q02=3
// CRMARKS: es-u4-92-q01=2
// CRMARKS: es-u4-92-q02=2
// CRMARKS: es-u4-92-q03=2
// CRMARKS: es-u4-93-q01=2
// CRMARKS: es-u4-93-q02=2
// CRMARKS: es-u4-93-q03=2
// CRMARKS: es-u4-93-q04=2
// CRMARKS: es-u4-94-q01=2
// CRMARKS: es-u4-94-q02=3
// CRMARKS: es-u4-95-q01=2
// CRMARKS: es-u4-95-q02=2
// CRMARKS: es-u4-96-q01=2
// CRMARKS: es-u4-41-q01=2
// CRMARKS: es-u4-41-q02=2
// CRMARKS: es-u4-41-q03=2
// CRMARKS: es-u4-41-q04=2
// CRMARKS: es-u4-42-q01=2
// CRMARKS: es-u4-42-q02=2
// CRMARKS: es-u4-42-q03=2
// CRMARKS: es-u4-42-q04=2
// CRMARKS: es-u4-42-q05=2
// CRMARKS: es-u4-42-q06=2
// CRMARKS: es-u4-42-q07=2
// CRMARKS: es-u4-42-q08=2
// CRMARKS: es-u4-43-q01=2
// CRMARKS: es-u4-43-q02=2
// CRMARKS: es-u4-43-q03=3
// CRMARKS: es-u4-44-q01=2
// CRMARKS: es-u4-44-q02=2
// CRMARKS: es-u4-44-q03=2
// CRMARKS: es-u4-44-q04=2
// CRMARKS: es-u4-44-q05=2
// CRMARKS: es-u4-45-q01=2
// CRMARKS: es-u4-45-q02=2
// CRMARKS: es-u4-45-q03=2
// CRMARKS: es-u4-45-q04=2
// CRMARKS: es-u4-46-q01=2
// CRMARKS: es-u4-46-q02=2
// CRMARKS: es-u4-47-q01=2
// CRMARKS: es-u4-47-q02=2
// CRMARKS: es-u4-47-q03=2
// CRMARKS: es-u4-48-q01=2
// CRMARKS: es-u4-48-q02=2
// CRMARKS: es-u4-49-q01=2
// CRMARKS: es-u4-49-q02=2
// CRMARKS: es-u4-410-q01=2
// CRMARKS: es-u4-410-q02=3
// CRMARKS: es-u4-411-q01=2
// CRMARKS: es-u4-411-q02=2
// CRMARKS: es-u4-411-q03=2
// CRMARKS: es-u4-411-q04=2
// CRMARKS: es-u4-411-q05=2
// CRMARKS: es-u4-411-q06=2
// CRMARKS: es-u4-411-q07=2
// CRMARKS: es-u4-411-q08=2
// CRMARKS: es-u4-411-q09=2
// CRMARKS: es-u4-411-q10=2
// CRMARKS: es-u4-412-q01=2
// CRMARKS: es-u4-412-q02=2
// CRMARKS: es-u4-412-q03=2
// CRMARKS: es-u4-413-q01=2
// CRMARKS: es-u4-413-q02=2
// CRMARKS: es-u4-413-q03=2
// CRMARKS: es-u4-413-q04=2
// CRMARKS: es-u4-414-q01=2
// CRMARKS: es-u4-414-q02=2
// CRMARKS: es-u4-415-q01=2
// CRMARKS: es-u4-415-q02=2
// CRMARKS: es-u4-415-q03=2
// CRMARKS: es-u4-415-q04=2
// CRMARKS: es-u4-415-q05=2
// CRMARKS: es-u4-416-q01=2
// CRMARKS: es-u4-416-q02=2
// CRMARKS: es-u4-416-q03=2
// CRMARKS: es-u4-417-q01=2
// CRMARKS: es-u4-417-q02=2
// CRMARKS: es-u4-417-q03=2
// CRMARKS: es-u4-417-q04=2
// CRMARKS: es-u4-417-q05=3
// CRMARKS: es-u4-418-q01=2
// CRMARKS: es-u4-418-q02=2
// CRMARKS: es-u4-418-q03=2
// CRMARKS: es-u4-418-q04=2
// CRMARKS: es-u4-419-q01=2
// CRMARKS: es-u4-419-q02=2
// CRMARKS: es-u4-419-q03=2
// CRMARKS: es-u4-420-q01=2
// CRMARKS: es-u4-420-q02=2
// CRMARKS: es-u4-420-q03=2
// CRMARKS: es-u4-421-q01=2
// CRMARKS: es-u4-421-q02=2
// CRMARKS: es-u4-421-q03=2
// CRMARKS: es-u4-421-q04=2
// CRMARKS: es-u4-422-q01=2
// CRMARKS: es-u4-422-q02=2
// CRMARKS: es-u4-423-q01=2
// CRMARKS: es-u4-423-q03=3
// CRMARKS: es-u4-424-q01=3
// CRMARKS: es-u4-424-q02=3
// CRMARKS: es-u4-97-q01=2
// CRMARKS: es-u4-97-q02=2
// CRMARKS: es-u4-97-q03=2
// CRMARKS: es-u4-415-q06=3
// CRMARKS: es-u4-418-q05=3
// CRMARKS: es-u4-95-q03=3
// CRMARKS: es-u4-420-q04=4
// CRMARKS: es-u4-42-q09=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: es-u4-91-q01=a
// BIMODAL: es-u4-91-q02=b
// BIMODAL: es-u4-92-q01=a
// BIMODAL: es-u4-92-q02=a
// BIMODAL: es-u4-92-q03=a
// BIMODAL: es-u4-93-q01=a
// BIMODAL: es-u4-93-q02=a
// BIMODAL: es-u4-93-q03=a
// BIMODAL: es-u4-93-q04=a
// BIMODAL: es-u4-94-q01=a
// BIMODAL: es-u4-94-q02=b
// BIMODAL: es-u4-95-q01=a
// BIMODAL: es-u4-95-q02=a
// BIMODAL: es-u4-96-q01=a
// BIMODAL: es-u4-41-q01=a
// BIMODAL: es-u4-41-q02=a
// BIMODAL: es-u4-41-q03=a
// BIMODAL: es-u4-41-q04=a
// BIMODAL: es-u4-42-q01=a
// BIMODAL: es-u4-42-q02=a
// BIMODAL: es-u4-42-q03=a
// BIMODAL: es-u4-42-q04=a
// BIMODAL: es-u4-42-q05=a
// BIMODAL: es-u4-42-q06=a
// BIMODAL: es-u4-42-q07=a
// BIMODAL: es-u4-42-q08=a
// BIMODAL: es-u4-43-q01=a
// BIMODAL: es-u4-43-q02=a
// BIMODAL: es-u4-43-q03=b
// BIMODAL: es-u4-44-q01=a
// BIMODAL: es-u4-44-q02=a
// BIMODAL: es-u4-44-q03=a
// BIMODAL: es-u4-44-q04=a
// BIMODAL: es-u4-44-q05=a
// BIMODAL: es-u4-45-q01=a
// BIMODAL: es-u4-45-q02=a
// BIMODAL: es-u4-45-q03=a
// BIMODAL: es-u4-45-q04=a
// BIMODAL: es-u4-46-q01=a
// BIMODAL: es-u4-46-q02=a
// BIMODAL: es-u4-47-q01=a
// BIMODAL: es-u4-47-q02=a
// BIMODAL: es-u4-47-q03=a
// BIMODAL: es-u4-48-q01=a
// BIMODAL: es-u4-48-q02=a
// BIMODAL: es-u4-49-q01=a
// BIMODAL: es-u4-49-q02=a
// BIMODAL: es-u4-410-q01=a
// BIMODAL: es-u4-410-q02=a
// BIMODAL: es-u4-411-q01=a
// BIMODAL: es-u4-411-q02=a
// BIMODAL: es-u4-411-q03=a
// BIMODAL: es-u4-411-q04=a
// BIMODAL: es-u4-411-q05=a
// BIMODAL: es-u4-411-q06=a
// BIMODAL: es-u4-411-q07=a
// BIMODAL: es-u4-411-q08=a
// BIMODAL: es-u4-411-q09=a
// BIMODAL: es-u4-411-q10=a
// BIMODAL: es-u4-412-q01=a
// BIMODAL: es-u4-412-q02=a
// BIMODAL: es-u4-412-q03=a
// BIMODAL: es-u4-413-q01=a
// BIMODAL: es-u4-413-q02=a
// BIMODAL: es-u4-413-q03=a
// BIMODAL: es-u4-413-q04=a
// BIMODAL: es-u4-414-q01=a
// BIMODAL: es-u4-414-q02=a
// BIMODAL: es-u4-415-q01=a
// BIMODAL: es-u4-415-q02=a
// BIMODAL: es-u4-415-q03=a
// BIMODAL: es-u4-415-q04=a
// BIMODAL: es-u4-415-q05=a
// BIMODAL: es-u4-416-q01=a
// BIMODAL: es-u4-416-q02=a
// BIMODAL: es-u4-416-q03=a
// BIMODAL: es-u4-417-q01=a
// BIMODAL: es-u4-417-q02=a
// BIMODAL: es-u4-417-q03=a
// BIMODAL: es-u4-417-q04=a
// BIMODAL: es-u4-417-q05=a
// BIMODAL: es-u4-418-q01=a
// BIMODAL: es-u4-418-q02=a
// BIMODAL: es-u4-418-q03=a
// BIMODAL: es-u4-418-q04=a
// BIMODAL: es-u4-419-q01=a
// BIMODAL: es-u4-419-q02=a
// BIMODAL: es-u4-419-q03=a
// BIMODAL: es-u4-420-q01=a
// BIMODAL: es-u4-420-q02=a
// BIMODAL: es-u4-420-q03=a
// BIMODAL: es-u4-421-q01=a
// BIMODAL: es-u4-421-q02=a
// BIMODAL: es-u4-421-q03=a
// BIMODAL: es-u4-421-q04=a
// BIMODAL: es-u4-422-q01=a
// BIMODAL: es-u4-422-q02=a
// BIMODAL: es-u4-423-q01=a
// BIMODAL: es-u4-423-q03=a
// BIMODAL: es-u4-424-q01=b
// BIMODAL: es-u4-424-q02=b
// BIMODAL: es-u4-97-q01=a
// BIMODAL: es-u4-97-q02=a
// BIMODAL: es-u4-97-q03=a
// BIMODAL: es-u4-415-q06=a
// BIMODAL: es-u4-418-q05=a
// BIMODAL: es-u4-95-q03=a
// BIMODAL: es-u4-420-q04=b
// BIMODAL: es-u4-42-q09=b
// Earth Systems 3209, Unit 4: The Forces within Earth.
// Sources: NL public exams June/August 2006-2009, the Dr Dean sample final and
// sample midterm (items carried verbatim, house fixes only); Dr Dean Chapter
// 15 and 16 tests and the Woodland workbook Unit 4 material (reviewed
// only to gauge the expected depth and range of treatment; all items
// written new for this app); fresh items authored to the curriculum
// guide elaborations for
// indicators the exams do not reach (EA12.9.4, EA12.4.10, EA12.4.13,
// EA12.4.21, EA12.4.22 and support items for other thin indicators).
// Unit 4 is final-exam scope only, so no preset scope flags (postMid /
// preFinal) apply anywhere in this file.

/* ----- EA12.9.1: Outline the evidence used to support the theory of continental drift ----- */
// Source: Dr Dean sample final, item 79(c).
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: es-u4-cr-q06
// CONTEXT: es-u4-cr-q10
// CONTEXT: es-u4-cr-q11
// CONTEXT: es-u4-cr-q12
// CONTEXT: es-u4-cr-q23
// CONTEXT: es-u4-91-q02
// CONTEXT: es-u4-94-q02
// CONTEXT: es-u4-95-q02
// CONTEXT: es-u4-41-q04
// CONTEXT: es-u4-43-q03
// CONTEXT: es-u4-45-q01
// CONTEXT: es-u4-45-q02
// CONTEXT: es-u4-45-q03
// CONTEXT: es-u4-45-q04
E("es-u4-cr-q01",4,["EA12.9.1"],2,"var",varset([function(){return textq("State two pieces of evidence that were used to support the theory of continental drift.",["Any two of: the jigsaw fit of the continents; fossil correlation between continents; folded mountain ranges and shield rocks lining up when the continents are reassembled; paleoclimatic evidence such as coal deposits and glacial deposits."],"<b>Model answer:</b> Any two of the following: (1) The continents fit together like pieces of a jigsaw puzzle, such as South America and Africa. (2) Identical fossils are found on continents now separated by oceans. (3) Folded mountain ranges and ancient shield rocks line up across the Atlantic when the continents are put back together. (4) Paleoclimatic evidence: coal deposits (formed in warm, wet climates) and glacial deposits are found in places whose present climates do not match them.<br><br><b>Marking points (2 marks):</b><br>- 1 mark for each of two valid pieces of evidence.<br><br>",{});}]),["Drift was argued from fit and from matching records, not from a mechanism."]);
// Source: August 2009 public exam, item 64(a).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The drift-versus-tectonics contrast (evidence without a mechanism against a mechanism with added evidence) is the unit's standard comparison, produced as taught.
// LEVELBASIS: es-u4-cr-q02=the taught drift-versus-tectonics comparison produced
E("es-u4-cr-q02",4,["EA12.9.1"],2,"var",varset([function(){return textq("Contrast the theory of continental drift with the theory of plate tectonics.",["Continental drift was supported by the fit of the continents, matching rocks and fossils, and paleoclimate evidence, but proposed no mechanism. Plate tectonics explains the movement: convection in the asthenosphere drives the plates, supported by seafloor spreading, magnetic reversals, ocean floor age, hotspots, Wadati-Benioff zones and polar wandering."],"<b>Model answer:</b> Continental drift held that the continents moved, based on evidence such as the fit of the continents, matching rock types and fossils, and paleoclimatic evidence (coal and glacial deposits), but it offered no mechanism for the movement. Plate tectonics supplies the mechanism and much more evidence: convection currents in the asthenosphere carry the plates, and the theory is supported by seafloor spreading, magnetic reversals, the age of the ocean floor, hotspots, Wadati-Benioff zones and polar wandering.<br><br><b>Marking points (3 marks):</b><br>- 1 mark: the evidence base of continental drift (fit, rocks, fossils, paleoclimate).<br>- 1 mark: noting that drift proposed no mechanism.<br>- 1 mark: the plate tectonic mechanism and its added evidence (convection, seafloor spreading, magnetic reversals, ocean floor age, hotspots, Wadati-Benioff zones, polar wandering).<br><br>",{});}]),["Same moving continents; what did the newer theory add?"]);

/* ----- EA12.9.3: Explain the roles of Wegener and Holmes ----- */
// Source: August 2007 public exam, item 63(e).
E("es-u4-cr-q03",4,["EA12.9.3"],2,"var",varset([function(){return textq("Arthur Holmes proposed that convection currents in the mantle could move the continents. Explain how convection currents could do this.",["Mantle material heated from below rises and spreads out beneath the crust, dragging the plates with it; where currents descend at subduction zones the plates are pulled down and recycled."],"<b>Model answer:</b> In Holmes's model, convection currents circulate in the asthenosphere. Hot material rises beneath the plates and spreads sideways, carrying the plates (and the continents embedded in them) along. Where the currents sink, at subduction zones, plate material is pulled down and recycled into the mantle.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: convection in the asthenosphere carries the plates as the currents rise and spread.<br>- 1 mark: material sinks and is recycled at subduction zones.<br><br>",{});}]),["Holmes supplied the engine Wegener lacked."]);

/* ----- EA12.9.6: Science and technology in daily life ----- */
// Source: June 2008 public exam, item 64(c).
E("es-u4-cr-q04",4,["EA12.9.6"],2,"var",varset([function(){return textq("Describe two ways in which modern science and technology have improved our understanding of Earth's moving plates.",["Any two of: GPS measures plate motion accurately; satellite imagery and computer mapping produce better geologic and ocean-floor maps; monitoring technology gives early warning of tsunamis, earthquakes and volcanic eruptions."],"<b>Model answer:</b> Any two of the following: (1) Global positioning systems (GPS) measure the movement of plates directly and accurately. (2) Satellite imagery and computer mapping produce far better maps of the land surface and the ocean floor, including its magnetic stripes and ridges. (3) Monitoring networks give early warning of tsunamis, earthquakes and volcanic eruptions.<br><br><b>Marking points (2 marks):</b><br>- 1 mark for each of two valid technology applications.<br><br>",{});}]),["Think measurement: GPS, satellites, warning systems."]);

/* ----- EA12.4.1: Divergent plate boundaries ----- */
// Source: June 2006 public exam, item 63(c).
E("es-u4-cr-q05",4,["EA12.4.1"],2,"var",varset([function(){return textq("The diagram in the June 2006 exam showed the boundary between the Australian plate and the Antarctic plate, where the plates are spreading apart. Suppose this boundary were reversed, so the two plates moved toward each other instead. Describe two changes that would result.",["Any two of: the boundary becomes a convergent boundary; a trench forms; one plate subducts beneath the other; volcanic island arcs form; an accretionary wedge builds up; earthquakes occur; folded mountains form; compressional forces act on the crust."],"<b>Model answer:</b> Reversing the motion makes the boundary convergent. Any two of the following changes: a deep-ocean trench forms where the plates meet; one plate subducts beneath the other; volcanic island arcs develop above the subduction zone; an accretionary wedge of scraped-off sediment builds up; earthquakes occur along the boundary; folded mountains form; and the crust is acted on by compressional forces rather than tensional forces. The changes must be described or related to the boundary, not merely listed.<br><br><b>Marking points (2 marks):</b><br>- 1 mark for each of two correctly described changes.<br><br>",{});}]),["Spreading reversed is collision: name what collision builds."]);

/* ----- EA12.4.2: Convergent plate boundaries ----- */
// Source: August 2006 public exam, item 64(a).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Each feature is matched to convergence by the link the unit teaches for it; the conclusion is the named situation the feature set is taught to indicate.
// LEVELBASIS: es-u4-cr-q06=matching each taught feature of a subduction boundary
E("es-u4-cr-q06",4,["EA12.4.2"],2,"var",varset([function(){return textq("A newly discovered planet has volcanic chains, metamorphic rocks, rhyolite and granite, and extensive reverse faulting. Explain why this planet most likely has a convergent (subduction) plate boundary.",["The features point to compression and subduction: compressional forces, plate collision, subduction, trench formation, volcanic eruptions, new rock types forming, and melting of plates and sediment."],"<b>Model answer:</b> Each feature is a product of convergence. Reverse faulting requires compressional forces, which occur where plates collide. Subduction of one plate beneath the other forms trenches and melts plate material and sediment, producing volcanic chains and new igneous rocks such as rhyolite and granite. The heat and pressure of collision also produce metamorphic rocks. Together, the features indicate a convergent subduction environment.<br><br><b>Marking points (3 marks):</b><br>- 1 mark for each of three correctly explained convergent features (compressional forces, plate collision, subduction, trench formation, volcanic eruptions, new rock types, melting of plates or sediment).<br><br>",{});}]),["Work feature by feature: what force and process makes each one?"]);
// Source: August 2008 public exam, item 63(f).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The deepening-foci pattern and the collision type are the taught reading of the canonical subduction section.
// LEVELBASIS: es-u4-cr-q07=the taught reading of the subduction cross-section figure
E("es-u4-cr-q07",4,["EA12.4.2"],2,"var",varset([function(){var q=textq("Use the diagram below to answer the following. (i) Describe the pattern of earthquake foci and volcanic activity across the section from west to east. (ii) Name the type of plate collision shown.",["(i) A trench lies at the west; earthquake foci deepen from shallow in the west to intermediate and deep toward the east along the descending slab; volcanoes sit on the overriding plate above where the slab reaches melting depth. (ii) An ocean-continent plate collision, with the oceanic plate subducting beneath the continental plate."],"<b>Model answer:</b> (i) At the west is an ocean trench where the oceanic plate begins to descend. Earthquake foci are shallow near the trench and become progressively deeper, intermediate then deep, toward the east, tracing the slab as it sinks. Volcanoes occur on the overriding continental plate, above the depth at which the descending slab begins to melt. (ii) This is an ocean-continent plate collision: the denser oceanic plate subducts beneath the continental plate.<br><br><b>Marking points (3 marks):</b><br>- 1 mark: the west-to-east pattern of foci (shallow, then intermediate, then deep along the slab).<br>- 1 mark: volcanoes positioned above the melting depth of the slab.<br>- 1 mark: naming the collision as ocean-continent, oceanic plate subducting.<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u4-42-aug08-63f.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Follow the slab down: the foci trace it."]);
// Source: June 2006 public exam, item 64(a).
E("es-u4-cr-q08",4,["EA12.4.2","EA12.4.21"],2,"var",varset([function(){return textq("Describe one similarity and one difference between the rocks formed at convergent plate boundaries and the rocks formed at transform plate boundaries.",["Similarity: metamorphic rocks form at both boundary types. Difference: igneous rocks form at convergent boundaries but not at transform boundaries."],"<b>Model answer:</b> Similarity: metamorphic rocks form at both convergent and transform boundaries, because both subject rock to great pressure (and, at convergent boundaries, heat). Difference: igneous rocks form at convergent boundaries, where subduction and melting produce magma, but igneous rocks do not form at transform boundaries, where plates slide past each other without subduction or melting.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: the similarity (metamorphic rocks at both).<br>- 1 mark: the difference (igneous rocks at convergent boundaries only).<br><br>",{});}]),["One rock family is shared; one needs melting."]);

/* ----- EA12.4.3: Transform boundaries and rift valleys ----- */
// Source: June 2009 public exam, item 63(c).
E("es-u4-cr-q09",4,["EA12.4.3","EA12.9.3"],2,"var",varset([function(){return textq("The diagram in the June 2009 exam showed two continents separating at a mid-ocean ridge. (i) Describe the cross-section. (ii) Explain what causes the continents to move apart. (iii) Explain how new crust is created at the boundary.",["(i) Oceanic crust with a mid-oceanic ridge between the separating continents. (ii) Convection currents in the asthenosphere carry the plates apart. (iii) Mantle material upwells at the divergent ridge and solidifies as new crust: seafloor spreading."],"<b>Model answer:</b> (i) The cross-section shows oceanic crust with a mid-oceanic ridge between the two continents. (ii) Convection currents in the asthenosphere move the plates, and the continents riding on them, apart. (iii) At the divergent boundary, hot mantle material upwells to fill the gap, cools and solidifies as new oceanic crust; this is seafloor spreading.<br><br><b>Marking points (3 marks):</b><br>- 1 mark: describing the cross-section (oceanic crust, 0.5; mid-oceanic ridge, 0.5).<br>- 1 mark: convection currents in the asthenosphere move the continents.<br>- 1 mark: upwelling at the ridge creates new crust (seafloor spreading).<br><br>",{});}]),["Name the ridge, the engine, and the new-crust process."]);

/* ----- EA12.4.5: Geology of Newfoundland and Labrador ----- */
// Source: June 2007 public exam, item 64(b).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The three zones and the Iapetus story are the province's canonical taught account, produced as taught.
// LEVELBASIS: es-u4-cr-q10=the taught Newfoundland zones account produced
E("es-u4-cr-q10",4,["EA12.4.5"],2,"var",varset([function(){return textq("Explain the origin of the three geologic zones of Newfoundland in terms of plate tectonics.",["The western zone is part of the ancient North American continent; the central zone is made of ocean-floor volcanic rocks from the Iapetus Ocean; the eastern zone is part of the ancient African continent. The zones were joined when the African plate collided with the North American plate, and part of the African plate was left behind when Pangaea broke apart."],"<b>Model answer:</b> Newfoundland's three zones record the opening and closing of the Iapetus Ocean. The western zone was part of the ancient North American plate. The central zone consists of ocean-floor volcanic rocks formed in the Iapetus Ocean. The eastern zone was part of the ancient African plate. As the plates converged, Africa collided with North America and the zones were squeezed together; when Pangaea later broke apart, a piece of the African plate remained attached, forming eastern Newfoundland.<br><br><b>Marking points (3 marks):</b><br>- 1 mark: the African plate collided with the North American plate.<br>- 1 mark: ocean-floor volcanic rocks form the central region.<br>- 1 mark: the three regions are related to plate tectonics, with part of the African plate left behind when Pangaea split.<br><br>",{});}]),["West is North America, east is Africa; what lies between?"]);
// Source: June 2009 public exam, item 64(b).
E("es-u4-cr-q11",4,["EA12.4.5"],2,"var",varset([function(){var q=textq("Using the map of Newfoundland below, describe the plate tectonic origin of each of the island's three geologic zones.",["Western (Humber) Zone: ancient Laurentia, the North American continent. Central (Dunnage and Gander) Zones: crust of the Iapetus Ocean, including island arc volcanoes, with metamorphism from the collision. Eastern (Avalon) Zone: ancient Gondwanaland, the African continent."],"<b>Model answer:</b> From west to east: the Western (Humber) Zone is the margin of ancient Laurentia, the North American continent. The Central (Dunnage and Gander) Zones are remnants of the Iapetus Ocean: its crust, island arc volcanoes and sediments, metamorphosed as the ocean closed. The Eastern (Avalon) Zone is a fragment of ancient Gondwanaland, the African side of the collision, left attached to North America when the Atlantic opened.<br><br><b>Marking points (3 marks):</b><br>- 1.5 marks: correctly identifying the three zones west to east.<br>- 1.5 marks: correctly giving the origin of each zone.<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u4-45-jun09-64b.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Read the island west to east: two continents and an ocean between."]);
// Source: August 2009 public exam, item 64(b).
E("es-u4-cr-q12",4,["EA12.4.5"],2,"var",varset([function(){return textq("Explain how the three geologic zones of Newfoundland were formed.",["The Western Zone formed from the North American plate and the Eastern Zone from the African plate when the two collided; the Central Zone formed from the uplifted floor of the Iapetus Ocean and associated volcanism; the zones remained together as Pangaea broke apart."],"<b>Model answer:</b> The zones formed as the Iapetus Ocean closed. The Western Zone is the edge of the North American plate and the Eastern Zone is a piece of the African plate; the two continents collided, and the Central Zone formed from the uplifted floor of the Iapetus Ocean and its volcanic rocks caught between them. When Pangaea later broke apart, the three zones stayed together as part of North America.<br><br><b>Marking points (3 marks):</b><br>- 1 mark: the collision of the North American (Western) and African (Eastern) plates.<br>- 1 mark: the Central Zone from the uplifted Iapetus ocean floor and volcanism.<br>- 1 mark: the zones remained together as Pangaea broke apart.<br><br>",{});}]),["An ocean closed, two continents met, and the seam stayed."]);

/* ----- EA12.4.11: Faulting ----- */
// Source: June 2007 public exam, item 63(d).
E("es-u4-cr-q13",4,["EA12.4.11"],2,"var",varset([function(){return textq("For each of a normal fault, a reverse fault and a transform fault, state the direction of the forces that produce it and the relative motion of the rock on either side.",["Normal: tensional forces pull the crust apart and the hanging wall moves down. Reverse: compressional forces push the crust together and the hanging wall moves up. Transform: shear forces slide the blocks horizontally past each other."],"<b>Model answer:</b> Normal fault: tensional forces pull the blocks apart, and the hanging wall moves down relative to the footwall. Reverse fault: compressional forces push the blocks together, and the hanging wall moves up relative to the footwall. Transform fault: shear forces act horizontally, and the blocks slide sideways past each other with no vertical motion.<br><br><b>Marking points (3 marks):</b><br>- 0.5 marks per fault for the correct force direction (1.5 total).<br>- 0.5 marks per fault for the correct relative motion (1.5 total).<br><br>",{});}]),["Three faults: pull apart, push together, slide past."]);
// Source: August 2007 public exam, item 63(g).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Both fault types are defined in the unit and differ in the one taught feature, the angle of the fault plane.
// LEVELBASIS: es-u4-cr-q14=the taught fault definitions contrasted on fault-plane angle
E("es-u4-cr-q14",4,["EA12.4.11"],2,"var",varset([function(){return textq("Reverse faults and thrust faults both form at convergent plate boundaries. Describe each fault type and explain how they differ.",["Both are compressional faults in which the hanging wall moves up. A reverse fault has a steep fault plane; a thrust fault is a reverse fault with a low-angle (nearly horizontal) fault plane."],"<b>Model answer:</b> At a convergent boundary, compressional forces squeeze the crust until it fractures. In both reverse and thrust faults the hanging wall is pushed up over the footwall. They differ in the angle of the fault plane: a reverse fault has a steep angle, while a thrust fault is a low-angle reverse fault, with a nearly horizontal plane along which the hanging wall is pushed a long distance over the footwall.<br><br><b>Marking points (4 marks):</b><br>- 2 marks: the reverse fault (compression fractures the plate; hanging wall moves up; steep angle).<br>- 2 marks: the thrust fault (compression fractures the plate; hanging wall moves up; low angle).<br><br>",{});}]),["Same motion, different angle."]);

// Source: Dr Dean sample final, item 79(a).
E("es-u4-cr-q15",4,["EA12.4.11"],2,"var",varset([function(){return textq("The diagram in the sample final showed a low-angle fault with arrows indicating compression, the hanging wall pushed up and over the footwall. Name this type of fault and describe the boundary conditions under which it forms.",["A thrust fault: a low-angle reverse fault in which the hanging wall moves up relative to the footwall. Thrust faults form at convergent plate boundaries under compressional forces."],"<b>Model answer:</b> The fault is a thrust fault, a reverse fault with a low angle of dip. The hanging wall has been pushed up and over the footwall along the nearly horizontal fault plane. Thrust faults form at convergent plate boundaries, where compressional forces squeeze the crust.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: describing the thrust fault (low-angle reverse fault; hanging wall up, footwall down; compression arrows).<br>- 1 mark: thrust faults occur at convergent boundaries under compressional forces.<br><br>",{});}]),["Low angle plus hanging wall up is the signature."]);

/* ----- EA12.4.14: Earthquake locations and depths ----- */
// Source: August 2006 public exam, item 63(e).
E("es-u4-cr-q16",4,["EA12.4.14"],2,"var",varset([function(){var q=textq("The map below shows two regions of Canada labelled A and B. Which region is most likely, and which is least likely, to experience an earthquake? Explain your choices.",["Most likely B (western Canada): it lies on the active Pacific plate margin, where the Pacific plate is subducting beneath the North American plate under compressional forces. Least likely A (eastern Canada): it lies in the interior of the North American plate, on a passive margin far from active plate boundaries."],"<b>Model answer:</b> Region B, on Canada's west coast, is most likely to experience earthquakes: it sits on the active Pacific plate margin, where the Pacific plate is subducting beneath North America and compressional forces build up along the boundary. Region A, in eastern Canada, is least likely: it lies within the interior of the North American plate, on a passive margin far from any active plate boundary, so few earthquakes occur.<br><br><b>Marking points (3 marks):</b><br>- 1.5 marks: B most likely, with the active-margin subduction explanation.<br>- 1.5 marks: A least likely, with the plate-interior passive-margin explanation.<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u4-414-aug06-63e.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Earthquakes follow plate margins; check which region sits on one."]);

/* ----- EA12.4.15: Seismic waves ----- */
// Source: June 2006 public exam, item 63(i).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Each station is settled by the taught propagation rules (S waves stopped by the liquid outer core, P waves refracted and transmitted) applied to its path.
// LEVELBASIS: es-u4-cr-q17=the taught P and S propagation rules applied station by station
E("es-u4-cr-q17",4,["EA12.4.15"],2,"var",varset([function(){var q=textq("The diagram below shows seismic waves from an earthquake reaching stations A, B, C, D and E around Earth. Explain which waves arrive at each station and why.",["A and B receive both P and S waves through the solid crust and mantle. C is in the shadow zone: S waves are stopped and P waves refracted by the liquid outer core. D and E receive only P waves, which pass through the outer core and the solid inner core."],"<b>Model answer:</b> Stations A and B receive both P waves and S waves, because their paths pass only through the solid crust and mantle. Station C lies in the shadow zone: S waves are terminated because they cannot travel through the liquid outer core, and P waves are refracted (bent) by the outer core away from this region. Stations D and E receive only P waves, which can travel through the liquid outer core and the solid inner core.<br><br><b>Marking points (3 marks):</b><br>- 1 mark: A and B receive P and S (paths through solid crust and mantle only).<br>- 1 mark: C is in the shadow zone (S terminated, P refracted by the liquid outer core).<br>- 1 mark: only P waves reach D and E, through the outer and inner core.<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u4-415-jun06-63i.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Track each path: does it cross the liquid outer core?"]);

/* ----- EA12.4.18: Locating an epicentre ----- */
// Source: June 2007 public exam, item 63(f).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Reading arrivals and converting the gap on the travel-time graph is the unit's standard epicentre procedure; part (iv) reruns it for a second station.
// LEVELBASIS: es-u4-cr-q18=the taught seismogram and travel-time graph procedure
E("es-u4-cr-q18",4,["EA12.4.18"],2,"var",varset([function(){var q=textq("Use the seismogram and the travel-time graph below. (i) At what time did the P waves arrive at the station? (ii) What is the time difference between the P and S wave arrivals? (iii) How far is the station from the epicentre? (iv) A second station is 3500 km from the epicentre and its P waves arrived at 10:05. At approximately what time did its S waves arrive?",["(i) P waves arrived 2 minutes after the earthquake. (ii) The difference is 4 minutes (6 - 2). (iii) About 2250 to 2750 km. (iv) About 10:11."],"<b>Model answer:</b> (i) On the seismogram, the first disturbance (P waves) arrives at 2 minutes. (ii) The S waves arrive at 6 minutes, so the arrival time difference is 6 - 2 = 4 minutes. (iii) On the travel-time graph, a 4-minute difference between the P and S curves corresponds to a distance of about 2250 to 2750 km. (iv) At 3500 km the S-P difference is about 6 minutes, so with P arriving at 10:05 the S waves arrive at about 10:11.<br><br><b>Marking points (4 marks):</b><br>- 1 mark: P arrival at 2 minutes, read from the seismogram.<br>- 1 mark: the arrival difference of 4 minutes.<br>- 1 mark: the distance, 2250 to 2750 km, from the travel-time graph.<br>- 1 mark: S arrival at about 10:11 for the 3500 km station.<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u4-418-jun07-63f.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Read arrivals off the seismogram, then convert the gap with the graph."]);
// Source: June 2008 public exam, item 63(g).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The travel-time graph procedure in its standard form, with the one taught reason for the gap.
// LEVELBASIS: es-u4-cr-q19=the taught travel-time graph procedure
E("es-u4-cr-q19",4,["EA12.4.18"],2,"var",varset([function(){var q=textq("Use the travel-time graph below. (i) What is the time difference between the P and S wave arrivals at a station 3000 km from the epicentre? (ii) Why does this difference exist? (iii) At a station 750 km away, the P waves arrived at 8:42:00 a.m. At what time did the S waves arrive?",["(i) 4.5 minutes. (ii) P waves travel faster than S waves. (iii) 8:43:30 a.m."],"<b>Model answer:</b> (i) At 3000 km, the travel-time graph gives an S-P arrival difference of 4.5 minutes. (ii) The difference exists because P waves travel faster than S waves through the same material, so the gap between them grows with distance. (iii) At 750 km the difference is 1.5 minutes, so the S waves arrived at 8:42:00 + 1:30 = 8:43:30 a.m.<br><br><b>Marking points (4 marks):</b><br>- 1 mark: the 4.5-minute difference at 3000 km.<br>- 1 mark: P waves travel faster than S waves.<br>- 2 marks: the S arrival time of 8:43:30 a.m. for the 750 km station.<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u4-418-jun08-63g.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["The graph turns an arrival gap into a distance."]);
// Source: August 2006 public exam, item 63(f).
E("es-u4-cr-q20",4,["EA12.4.18"],2,"var",varset([function(){var q=textq("Station B recorded S waves arriving 11.5 minutes after an earthquake, and the station is 3500 km from the epicentre. Use the travel-time graph below to determine the P wave arrival time and the time difference between the P and S arrivals at Station B.",["P waves arrived at 6.25 minutes; the time difference is 11.5 - 6.25 = 5.25 minutes."],"<b>Model answer:</b> At a distance of 3500 km, the travel-time graph gives a P wave travel time of 6.25 minutes, so the P waves arrived 6.25 minutes after the earthquake. The S waves arrived at 11.5 minutes, so the time difference between the arrivals is 11.5 - 6.25 = 5.25 minutes.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: the P arrival time of 6.25 minutes from the graph.<br>- 1 mark: the arrival difference of 5.25 minutes.<br><br>",{});q.figure='<img src="banks/earth-3209/assets/u4-418-aug06-63f.png" alt="Diagram for this question" style="max-width:100%;height:auto">';return q;}]),["Distance first, then read the P curve at that distance."]);

/* ----- EA12.4.19: Volcanoes ----- */
// Source: August 2007 public exam, item 63(h).
E("es-u4-cr-q21",4,["EA12.4.19"],2,"var",varset([function(){return textq("A volcano's deposits alternate between slow-moving lava flows and explosive falls of ash and pyroclastic material, with rare catastrophic eruptions that blast away part of the cone. Name the type of volcano and describe how it forms.",["A composite (strato) volcano, built of alternating layers of lava and pyroclastic material at a convergent boundary, where subduction supplies magma of intermediate composition."],"<b>Model answer:</b> The volcano is a composite volcano (stratovolcano). It forms at a convergent plate boundary, where subduction generates magma of intermediate composition. Eruptions alternate: quieter lava flows spread over the cone, then explosive eruptions deposit layers of ash and pyroclastic material. The alternating layers build the tall, steep-sided cone, and occasional catastrophic eruptions can blast away part of it.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: naming the composite (strato) volcano.<br>- 1 mark: describing its formation (alternating lava flows and pyroclastic deposits at a convergent boundary).<br><br>",{});}]),["Alternating layers are the fingerprint of one volcano type."]);

/* ----- EA12.4.23: Hotspots ----- */
// Source: June 2007 public exam, item 63(e).
E("es-u4-cr-q22",4,["EA12.4.23"],2,"var",varset([function(){return textq("Explain how hot spots provide evidence that supports the theory of plate tectonics.",["A stationary hotspot produces a chain of volcanic islands as the plate moves over it; the chain shows the direction of plate motion, and island age increases with distance from the hotspot."],"<b>Model answer:</b> A hotspot is a stationary plume of magma rising from the mantle. As a plate moves over it, the hotspot punches through to form a volcano; the plate carries the older volcano away and a new one forms over the hotspot, producing a chain of volcanic islands. The chain records the direction of plate motion, and the islands get older with distance from the active hotspot, exactly as plate tectonics predicts.<br><br><b>Marking points (2 marks):</b><br>- 0.5 marks: a chain of volcanic islands forms.<br>- 0.5 marks: the chain shows the direction of plate motion.<br>- 0.5 marks: the hotspot is stationary while the plate moves over it.<br>- 0.5 marks: island age increases with distance from the hotspot.<br><br>",{});}]),["A fixed plume plus a moving plate leaves a dated trail."]);
// Source: June 2009 public exam, item 63(d).
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Mid-plate position points to a hotspot and a hotspot to a basaltic shield volcano: the unit's taught inference chain.
// LEVELBASIS: es-u4-cr-q23=the taught hotspot inference chain: mid-plate, hotspot, shield
E("es-u4-cr-q23",4,["EA12.4.23"],2,"var",varset([function(){return textq("A volcano is discovered in the middle of the Australian-Indian Plate, far from any plate boundary. Explain how this volcano most likely formed and describe its shape and lava.",["A shield volcano formed over a stationary hotspot: molten rock upwelling from the mantle melts through the plate, and its low-viscosity basaltic lava flows easily, building a broad volcano with gentle slopes."],"<b>Model answer:</b> Away from any boundary, the volcano most likely formed over a hotspot. A stationary plume of molten rock rising from the mantle melts and burns through the plate above it. The magma is basaltic, with low viscosity, so the lava flows long distances before solidifying. The result is a shield volcano: very broad, with gentle slopes built from many fluid lava flows.<br><br><b>Marking points (3 marks):</b><br>- 1 mark: identifying a shield volcano formed at a hotspot.<br>- 1 mark: the stationary upwelling melting or burning through the plate.<br>- 1 mark: low-viscosity basaltic lava producing the broad, low shape.<br><br>",{});}]),["Mid-plate volcanism points to a hotspot, not a boundary."]);

/* ----- EA12.4.25: Volcanic interactions with the spheres ----- */
// Source: June 2006 public exam, item 64(b).
E("es-u4-cr-q24",4,["EA12.4.25"],2,"var",varset([function(){return textq("Describe two ways in which volcanic eruptions affect Earth's atmosphere.",["Any two of: eruptions add gases such as SO2, CO2 and water vapour to the atmosphere; the original atmosphere formed partly by outgassing from volcanoes; ash and dust cool the climate by blocking sunlight; blocked sunlight interrupts photosynthesis."],"<b>Model answer:</b> Any two of the following: (1) Eruptions release gases such as sulphur dioxide, carbon dioxide and water vapour into the atmosphere; over geologic time, outgassing from volcanoes helped form the atmosphere itself. (2) Ash and dust ejected into the upper atmosphere block incoming sunlight, cooling the climate. (3) By blocking sunlight, large eruptions can also interrupt photosynthesis.<br><br><b>Marking points (2 marks):</b><br>- 1 mark for each of two valid effects.<br><br>",{});}]),["Gases go up; sunlight comes down less."]);
// Source: June 2009 public exam, item 63(e).
E("es-u4-cr-q25",4,["EA12.4.25"],2,"var",varset([function(){return textq("Explain how volcanic activity can both cool Earth's climate in the short term and warm it in the long term.",["Cooling: material ejected into the atmosphere reflects incoming solar radiation. Warming: eruptions release greenhouse gases, carbon dioxide and water vapour, which trap outgoing radiation."],"<b>Model answer:</b> Cooling: ash, dust and sulphur gases ejected high into the atmosphere reflect incoming solar radiation back to space, lowering surface temperatures for months to years. Warming: eruptions also release greenhouse gases, carbon dioxide and water vapour, which absorb outgoing radiation and trap heat; sustained volcanism over geologic time adds these gases and warms the climate.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: the cooling mechanism (ejected material reflects solar radiation).<br>- 1 mark: the warming mechanism (greenhouse gases trap radiation).<br><br>",{});}]),["One effect reflects sunlight; the other traps heat."]);
// Source: August 2008 public exam, item 64(c).
E("es-u4-cr-q26",4,["EA12.4.25"],2,"var",varset([function(){return textq("Explain two ways in which prolonged volcanic activity could harm the biosphere.",["Any two of: ash and gases pollute water supplies; crops and plants are destroyed, disrupting food webs; ash in the atmosphere blocks sunlight for years, reducing photosynthesis."],"<b>Model answer:</b> Any two of the following: (1) Ash and volcanic gases pollute water supplies, harming aquatic and land organisms that depend on them. (2) Crops and vegetation are buried or destroyed, and the food webs that depend on them are affected. (3) Ash suspended in the atmosphere can block sunlight for years, cutting photosynthesis and the food supply built on it.<br><br><b>Marking points (2 marks):</b><br>- 1 mark for each of two valid harms.<br><br>",{});}]),["Follow the ash: into water, onto crops, across the sky."]);

/* ----- EA12.4.4: Evidence for plate tectonics ----- */
// Source: August 2008 public exam, item 63(k).
E("es-u4-cr-q27",4,["EA12.4.4"],2,"var",varset([function(){return textq("Explain how paleomagnetism provides evidence for the theory of plate tectonics.",["Apparent polar wandering paths for different continents coincide when the continents are reassembled, and magnetic reversals are recorded as symmetric stripes in the ocean crust on both sides of mid-ocean ridges, a tape recording of seafloor spreading (Vine and Matthews)."],"<b>Model answer:</b> Paleomagnetism gives two lines of evidence. First, the apparent polar wandering paths recorded in rocks of different continents do not agree while the continents are apart, but the paths coincide when the continents are reassembled, showing the continents moved. Second, Earth's magnetic field has reversed many times, and the reversals are recorded in the ocean crust as stripes of normal and reversed polarity, symmetric about mid-ocean ridges: the ocean floor is a tape recording of seafloor spreading, as Vine and Matthews proposed.<br><br><b>Marking points (2 marks):</b><br>- 1 mark: polar wandering paths coinciding when continents are rejoined.<br>- 1 mark: magnetic reversal stripes symmetric about ridges recording seafloor spreading.<br><br>",{});}]),["Rocks remember the field; the stripes remember the spreading."]);

/* ----- EA12.9.1: Evidence for continental drift ----- */
E("es-u4-91-q01",4,["EA12.9.1"],1,"var",varset([function(){return mcq("Which evidence was used by Alfred Wegener to support the Continental Drift theory?","jigsaw fit of the continents",["movement along faults","sea stacks along shorelines","shallow-focus earthquakes at ridges"],"Wegener's case rested on how well the continents fit together, along with matching fossils, rock types and ancient climates across oceans. Fault movement, sea stacks and ridge earthquakes belong to the later plate tectonic evidence.",{});}]),["Wegener argued from how the continents match."]);
E("es-u4-91-q02",4,["EA12.9.1"],1,"var",varset([function(){return mcq("Identical fossils of the freshwater reptile Mesosaurus are found only in Brazil and in South Africa. Why did Wegener treat this as evidence for continental drift?","The two continents were once joined, so the reptile lived on a single landmass.",["The reptile swam across the Atlantic Ocean from one continent to the other.","Ocean currents carried the reptile's remains from one continent to the other.","The fossils formed independently in the same way on both continents by chance."],"Mesosaurus was a freshwater animal that could not have crossed an ocean. Finding its fossils on two continents separated by the Atlantic makes sense only if South America and Africa were once joined in one landmass.",{});}]),["Could a freshwater reptile cross an ocean?"]);

/* ----- EA12.9.2: Development of the plate tectonic theory ----- */
E("es-u4-92-q01",4,["EA12.9.2"],1,"var",varset([function(){return mcq("Who proposed the theory of continental drift?","Alfred Wegener",["Arthur Holmes","James Hutton","Tuzo Wilson"],"Alfred Wegener proposed continental drift in 1915, arguing that the continents had once formed a single supercontinent. Holmes later proposed a mechanism, Hutton worked a century earlier on geologic time, and Wilson contributed to plate tectonics in the 1960s.",{});}]),["The drift theory has one name attached to it."]);
E("es-u4-92-q02",4,["EA12.9.2"],1,"var",varset([function(){return mcq("Which occurred before Pangaea?","Rodinia",["Eurasia","Gondwanaland","Laurasia"],"Rodinia was an earlier supercontinent that broke apart long before Pangaea assembled. Gondwanaland and Laurasia were the two halves Pangaea split into, and Eurasia is a modern landmass.",{});}]),["Supercontinents formed more than once."]);
E("es-u4-92-q03",4,["EA12.9.2"],1,"var",varset([function(){return mcq("Which is the most recent supercontinent to have existed on Earth?","Pangaea",["the Appalachian Mountains","the Iapetus Ocean","Rodinia"],"Pangaea, the supercontinent Wegener proposed, existed about 200 million years ago and is the most recent one. Rodinia is far older, the Iapetus Ocean closed as Pangaea formed, and the Appalachians are a mountain range built during its assembly.",{});}]),["Wegener's supercontinent is the recent one."]);

/* ----- EA12.9.3: Wegener and Holmes ----- */
E("es-u4-93-q01",4,["EA12.9.3"],1,"var",varset([function(){return mcq("Why was the Theory of Continental Drift initially rejected by most scientists?","It did not propose a mechanism for how the continents moved.",["It claimed the continents were fixed permanently in their present positions.","It provided too much fossil evidence for scientists of the time to evaluate.","It relied entirely on computer models that had not yet been tested at sea."],"Wegener's evidence was strong, but he could not explain what force could move continents; his suggestion of tidal forces from the Moon was far too weak. Without a mechanism, the theory was rejected until Holmes proposed mantle convection and seafloor spreading was discovered.",{});}]),["The evidence convinced few without an engine."]);
E("es-u4-93-q02",4,["EA12.9.3"],1,"var",varset([function(){return mcq("Which scientist proposed mantle convection to support the theory of continental drift?","Arthur Holmes",["Alfred Wegener","James Hutton","Tuzo Wilson"],"Arthur Holmes proposed in the 1950s that convection currents in the mantle could carry the continents, supplying the mechanism Wegener's theory lacked.",{});}]),["One scientist supplied the missing mechanism."]);
E("es-u4-93-q03",4,["EA12.9.3"],2,"var",varset([function(){return mcq("Which best represents the statement below? \"Plate tectonics, instead of continental drift, is accepted by scientists to explain the origins of mountains, earthquakes and volcanic activity through the movement of crustal plates.\"","paradigm",["evidence","hypothesis","law"],"A paradigm is the accepted framework through which scientists explain a whole field of observations. Plate tectonics replaced continental drift as that framework for geology.",{});}]),["A whole framework replaced an older one."]);
E("es-u4-93-q04",4,["EA12.9.3"],1,"var",varset([function(){return mcq("Which sequence represents the logical progression of scientific thought in Earth science?","Continental Drift → Plate Tectonics",["Catastrophism → Uniformitarianism","Plate Tectonics → Continental Drift","Uniformitarianism → Continental Drift"],"Continental drift came first (1915) and was later replaced by the more complete theory of plate tectonics once a mechanism and seafloor evidence were found. The other sequences reverse the order or mix in unrelated ideas.",{});}]),["Which theory came first, and which replaced it?"]);

/* ----- EA12.9.4: Canadian contributions to science and technology ----- */
E("es-u4-94-q01",4,["EA12.9.4"],1,"var",varset([function(){return mcq("Canadian geophysicist J. Tuzo Wilson made a major contribution to plate tectonic theory in 1965 by proposing the existence of which feature?","transform faults",["hot spots in the mantle","magnetic reversal stripes","subduction zones"],"In 1965 Wilson proposed transform faults: a new class of fault that offsets mid-ocean ridges and connects segments of plate boundaries. The proposal, from a Canadian scientist, was a key test that plate tectonics passed.",{});}]),["Wilson's 1965 idea concerned a new kind of fault."]);
E("es-u4-94-q02",4,["EA12.9.4"],1,"var",varset([function(){return mcq("J. Tuzo Wilson explained the Hawaiian island chain as the record of a plate moving over a stationary hot spot. Why is this considered a Canadian contribution to science?","Wilson, a Canadian, supplied the explanation that linked island chains to plate motion.",["The Hawaiian Islands lie within Canadian territorial waters in the Pacific Ocean.","The research vessels that surveyed the islands were built and crewed in Canada.","The hot spot itself was first detected by a satellite launched from Canada."],"The contribution is the idea, not the location: Canadian geophysicist J. Tuzo Wilson proposed that a fixed hot spot under a moving plate produces a chain of volcanoes that age in the direction of motion.",{});}]),["The contribution is the scientist and his idea."]);

/* ----- EA12.9.5: Canadian contributions to plate tectonics ----- */
E("es-u4-95-q01",4,["EA12.9.5"],1,"var",varset([function(){return mcq("Which scientist contributed to plate tectonic theory by suggesting that hot spots in the mantle create volcanic islands within plates?","Tuzo Wilson",["Alfred Wegener","Harry Hess","John McKenzie"],"J. Tuzo Wilson proposed that stationary hot spots in the mantle punch through moving plates to build volcanic island chains inside plates, away from boundaries.",{});}]),["The hot spot idea has one name attached."]);
E("es-u4-95-q02",4,["EA12.9.5"],2,"var",varset([function(){return mcq("Along a hot spot island chain, the islands become older in one direction and only the youngest island is volcanically active. What did Wilson conclude from this pattern?","The plate is moving over a hot spot that stays fixed in the mantle.",["The hot spot is migrating through the mantle toward the youngest island.","The whole chain was formed at the same time by a single large eruption.","The islands are sinking because the plate beneath them is being subducted."],"A fixed hot spot burns a track into a moving plate: each volcano is carried away from the plume, goes extinct, and ages with distance, while a new volcano grows over the plume. The age progression is the record of the plate's motion.",{});}]),["Ages increase steadily along the chain; what is moving?"]);

/* ----- EA12.9.6: Science and technology in daily life ----- */
E("es-u4-96-q01",4,["EA12.9.6"],1,"var",varset([function(){return mcq("GPS stations anchored to bedrock on opposite sides of the Atlantic Ocean measure the distance between North America and Europe increasing by about 2.5 cm each year. What does this measurement demonstrate directly?","The plates carrying the continents are moving apart today.",["The Atlantic Ocean is becoming shallower as sediment fills it in.","Sea level is falling equally on both sides of the ocean basin.","The continents are shrinking as their edges erode into the sea."],"GPS measures present-day plate motion directly: the Atlantic is widening because the North American and Eurasian plates are moving apart at the Mid-Atlantic Ridge, at roughly the rate fingernails grow.",{});}]),["The same satellite system that gives directions also tracks plates."]);

/* ----- EA12.4.1: Divergent plate boundaries ----- */
E("es-u4-41-q01",4,["EA12.4.1"],2,"var",varset([function(){var q=mcq("Which type of plate boundary is present at points A and B in the diagram below?","A: transform, B: divergent",["A: divergent, B: divergent","A: divergent, B: transform","A: transform, B: transform"],"At point A the ridge segments are offset and the plates slide past each other, a transform boundary. At point B new crust is forming as the plates separate, a divergent boundary.",{});q.figure='<img src="banks/earth-3209/assets/u4-41-jun06-35.png" alt="Block diagram of a mid-ocean ridge offset by a fault, with points A and B marked" style="max-width:100%;height:auto">';return q;}]),["One point is on a ridge; the other offsets it."]);
E("es-u4-41-q02",4,["EA12.4.1"],1,"var",varset([function(){var q=mcq("What type of plate boundary is shown in the diagram below?","divergent boundary",["convergent boundary","subduction zone","transform boundary"],"The cross-section shows two plates moving apart with magma rising between them, the signature of a divergent boundary where new crust forms.",{});q.figure='<img src="banks/earth-3209/assets/u4-41-jun07-37.png" alt="Cross-section of two plates moving apart with magma rising between them" style="max-width:100%;height:auto">';return q;}]),["Plates separating with magma between them."]);
E("es-u4-41-q03",4,["EA12.4.1"],1,"var",varset([function(){return mcq("Which occurs at a transform plate boundary?","sliding of plates along each other",["collision of plates","formation of crust","subduction"],"At a transform boundary, plates slide horizontally past each other. Crust is neither created, as at divergent boundaries, nor destroyed by subduction, as at convergent boundaries.",{});}]),["Transform means sideways."]);
E("es-u4-41-q04",4,["EA12.4.1"],1,"var",varset([function(){return mcq("The San Andreas Fault in California is an example of which type of plate boundary?","transform",["convergent","divergent","subduction"],"Along the San Andreas Fault, the Pacific plate slides past the North American plate horizontally, making it a transform boundary.",{});}]),["Two plates grind sideways past each other in California."]);

/* ----- EA12.4.2: Convergent plate boundaries ----- */
E("es-u4-42-q01",4,["EA12.4.2"],1,"var",varset([function(){return mcq("At which plate boundary are island arcs found?","oceanic - oceanic",["oceanic - continental","divergent","transform"],"Island arcs form where one oceanic plate subducts beneath another oceanic plate; melting above the subducting slab builds a curved chain of volcanic islands.",{});}]),["An arc of volcanic islands needs one ocean plate diving under another."]);
E("es-u4-42-q02",4,["EA12.4.2"],2,"var",varset([function(){var q=mcq("Which best describes plates A and B below?","A: continental, B: oceanic",["A: continental, B: continental","A: oceanic, B: continental","A: oceanic, B: oceanic"],"Plate A carries thick, light continental crust, while plate B is the thinner, denser oceanic plate that is descending beneath it.",{});q.figure='<img src="banks/earth-3209/assets/u4-42-jun06-34.png" alt="Cross-section of two plates labelled A and B, with B descending beneath A" style="max-width:100%;height:auto">';return q;}]),["Which plate is sinking? That one is oceanic."]);
E("es-u4-42-q03",4,["EA12.4.2"],1,"var",varset([function(){return mcq("Which mountain range was formed by the collision of two continental plates?","Himalayan Mountains",["Aleutian Islands","Hawaiian Islands","Rocky Mountains"],"The Himalayas are still rising where the Indian plate collides with the Eurasian plate, continent against continent. The Aleutians are an island arc, Hawaii is a hot spot chain, and the Rockies formed at an ocean-continent margin.",{});}]),["Continent meets continent: neither can subduct easily."]);
E("es-u4-42-q04",4,["EA12.4.2"],2,"var",varset([function(){var q=mcq("Which type of plate collision is shown in the diagram below?","continent - continent",["continent - ocean","ocean - ocean","transform"],"The block diagram shows the Indian plate driving into Asia, crumpling both continental margins upward into the Himalayas: a continent-continent collision.",{});q.figure='<img src="banks/earth-3209/assets/u4-42-jun07-36.png" alt="Block diagram of the Indian plate colliding with Asia to form the Himalayas" style="max-width:100%;height:auto">';return q;}]),["Look at what kind of crust is on both sides."]);
E("es-u4-42-q05",4,["EA12.4.2"],1,"var",varset([function(){return mcq("Why does oceanic crust sink below continental crust at a convergent boundary?","Oceanic crust is more dense than continental crust.",["Oceanic crust is much older than continental crust.","Oceanic crust is thicker than continental crust.","Oceanic crust is warmer than continental crust."],"Oceanic crust is made of denser rock (basalt and gabbro) than continental crust (granite), so at a collision the oceanic plate sinks into the mantle in subduction. Oceanic crust is actually younger and thinner.",{});}]),["Subduction is decided by density."]);
E("es-u4-42-q06",4,["EA12.4.2"],1,"var",varset([function(){return mcq("At which location is oceanic crust consumed?","convergent boundary",["divergent boundary","hotspot","ridge"],"Oceanic crust is consumed at convergent boundaries, where it subducts into the mantle and is recycled. At ridges and other divergent boundaries new crust is created instead.",{});}]),["Consumed means destroyed: where does crust dive down?"]);
E("es-u4-42-q07",4,["EA12.4.2"],2,"var",varset([function(){return mcq("A region is found to contain folding and areas with abundant outcrops of silica-rich rocks. Which best describes what happened to create the geology of this region?","ocean closed",["hot spot activity","ocean opened","transform movement"],"Folding records compression, and silica-rich rocks are continental-type rocks. Together they describe two continents colliding as the ocean between them closed, crumpling the margin into folded mountains.",{});}]),["Folding means squeezing; silica-rich means continental."]);
E("es-u4-42-q08",4,["EA12.4.2"],1,"var",varset([function(){var q=mcq("Which type of plate boundary and force is illustrated in the diagram below?","convergent - compressional",["convergent - tensional","divergent - compressional","divergent - tensional"],"The plates in the diagram are moving toward each other, so the boundary is convergent and the force squeezing the crust is compressional.",{});q.figure='<img src="banks/earth-3209/assets/u4-41-aug08-43.png" alt="Block diagram of two plates moving toward each other" style="max-width:100%;height:auto">';return q;}]),["Arrows pointing together mean one force type."]);

/* ----- EA12.4.3: Rift valleys ----- */
E("es-u4-43-q01",4,["EA12.4.3"],1,"var",varset([function(){var q=mcq("Which geologic feature is formed in the cross-section below?","rift valley",["mid-ocean ridge","transform fault","trench"],"The cross-section shows a block of crust dropped down between normal faults where the crust is being pulled apart, forming a rift valley.",{});q.figure='<img src="banks/earth-3209/assets/u4-41-jun06-33.png" alt="Cross-section of a dropped crustal block between faults, with a key" style="max-width:100%;height:auto">';return q;}]),["A dropped block between faults, on land."]);
E("es-u4-43-q02",4,["EA12.4.3"],2,"var",varset([function(){var q=mcq("The four diagrams below show stages in the development of a divergent boundary on a continent. Which sequence shows the correct order of development?","4, 2, 3, 1",["1, 2, 3, 4","2, 4, 1, 3","4, 3, 2, 1"],"Development begins with the crust doming and cracking (4), then a rift valley forms as blocks drop (2), the sea floods the rift (3), and finally a new ocean basin with a mid-ocean ridge opens (1).",{});q.figure='<img src="banks/earth-3209/assets/u4-43-final-52.png" alt="Four panels showing stages of a continent splitting apart" style="max-width:100%;height:auto">';return q;}]),["Start with cracking crust; end with a new ocean."]);
E("es-u4-43-q03",4,["EA12.4.3"],1,"var",varset([function(){return mcq("The East African Rift is a long valley where the African plate is slowly splitting into two plates. Which processes are forming the rift valley?","Tensional forces stretch and thin the crust, which faults and drops down between normal faults.",["Compressional forces squeeze the crust, which folds upward into a high mountain valley.","Shear forces slide the crust sideways, which grinds a straight valley along a fault.","Cooling of the crust makes it contract and wrinkle, which sags into a broad valley."],"A rift valley is the surface expression of divergence on land: tension stretches and thins the crust until blocks drop down along normal faults, as in East Africa today.",{});}]),["East Africa is divergence happening on a continent."]);

/* ----- EA12.4.4: Evidence for plate tectonics ----- */
E("es-u4-44-q01",4,["EA12.4.4"],2,"var",varset([function(){return mcq("Which is evidence for plates sinking back into Earth's interior as rigid slabs?","deep focus earthquakes",["hot-spot volcanoes","rifting at mid-ocean ridges","transform faults"],"Deep focus earthquakes occur hundreds of kilometres down along inclined zones (Wadati-Benioff zones) that trace a cold, rigid slab of plate descending into the mantle. The other features occur at or near the surface.",{});}]),["Which evidence comes from far below the surface?"]);
E("es-u4-44-q02",4,["EA12.4.4"],2,"var",varset([function(){return mcq("Which best explains why region 1 of the mid-Atlantic ridge has wider magnetic stripes than those found nearby in region 2?","In region 1, sea floor spreading was at a greater rate.",["In region 1, sea floor spreading was at a slower rate.","There is less rhyolite in region 1.","There is less rhyolite in region 2."],"Magnetic stripes record time intervals between reversals. If spreading is faster, more crust forms during one polarity interval, so the stripe is wider. Stripe width therefore measures spreading rate.",{});}]),["A stripe's width is rate multiplied by time."]);
E("es-u4-44-q03",4,["EA12.4.4"],2,"var",varset([function(){var q=mcq("The diagram below represents a sea floor at a mid-ocean ridge. What does the pattern of magnetic stripes on either side of the ridge show?","The ocean floor records Earth's magnetic reversals as it spreads away from the ridge.",["The ocean floor is the same age everywhere because it formed in a single event.","The stripes are layers of sediment deposited in alternating coarse and fine bands.","The pattern shows that iron-rich lava flows alternate with iron-poor lava flows."],"As new crust solidifies at the ridge it locks in the current magnetic polarity. Reversals since then are recorded as matching stripes on both sides, the tape recording of seafloor spreading.",{});q.figure='<img src="banks/earth-3209/assets/u4-44-aug06-41.png" alt="Sea floor at a mid-ocean ridge with a striped magnetic pattern" style="max-width:100%;height:auto">';return q;}]),["The stripes match on both sides of the ridge."]);
E("es-u4-44-q04",4,["EA12.4.4"],1,"var",varset([function(){return mcq("Which supports the concept of sea floor spreading based on evidence collected in the 1960's?","age of oceanic crust increases away from mid-oceanic ridge",["glaciation in South America and Africa","jigsaw fit of the continents","similar fossils found on both sides of the Atlantic Ocean"],"Deep-ocean drilling in the 1960s dated the ocean floor and found the crust gets older with distance from the ridge, exactly as seafloor spreading predicts. The other choices are Wegener's older continental drift evidence.",{});}]),["Drilling dated the floor; what pattern did the ages show?"]);
E("es-u4-44-q05",4,["EA12.4.4"],2,"var",varset([function(){var q=mcq("What do the labelled stripes in the diagram below represent?","magnetic reversals recorded in the oceanic crust",["bands of sediment of different ages deposited on the sea floor","layers of basalt and gabbro alternating in the oceanic crust","paths of wandering taken by the magnetic pole over time"],"The stripes are bands of oceanic crust magnetized in normal and reversed polarity. Their symmetry about the ridge records both the reversal history and the spreading of the sea floor.",{});q.figure='<img src="banks/earth-3209/assets/u4-44-aug08-44.png" alt="Oceanic crust with stripes labelled normal and reverse polarity" style="max-width:100%;height:auto">';return q;}]),["The labels name the two polarities."]);

/* ----- EA12.4.5: Geology of Newfoundland and Labrador ----- */
E("es-u4-45-q01",4,["EA12.4.5"],1,"var",varset([function(){return mcq("What type of plate boundary is associated with volcanic island arcs in central Newfoundland?","convergent",["divergent","normal","transform"],"Central Newfoundland's island arc rocks formed above a subduction zone as the Iapetus Ocean closed, so the boundary was convergent.",{});}]),["Island arcs grow above subduction zones."]);
E("es-u4-45-q02",4,["EA12.4.5"],1,"var",varset([function(){return mcq("Which is the best area on the island of Newfoundland to collect rocks formed by island arcs?","central",["eastern","northern","western"],"The island arc volcanoes of the ancient Iapetus Ocean were caught in the middle when the ocean closed, so their rocks are found in central Newfoundland, between the western (North American) and eastern (African) zones.",{});}]),["The arcs were in the ocean that closed: the middle zone."]);
E("es-u4-45-q03",4,["EA12.4.5"],1,"var",varset([function(){return mcq("At Gros Morne in western Newfoundland, an ophiolite sequence exposes ancient oceanic crust and mantle resting on land. These rocks are remnants of the floor of which ancient ocean?","the Iapetus Ocean",["the Atlantic Ocean","the Pacific Ocean","the Tethys Ocean"],"The ophiolites of western Newfoundland are slices of the floor of the Iapetus Ocean, the ancient ocean that lay between North America and Africa. As Iapetus closed, pieces of its floor were thrust up onto the edge of North America, where they are now exposed at places such as Gros Morne. The Atlantic is the much younger ocean that opened when Pangaea later broke apart.",{});}]),["The ocean that closed to assemble Newfoundland's zones came before the Atlantic."]);
E("es-u4-45-q04",4,["EA12.4.5"],1,"var",varset([function(){return mcq("The rocks of the Avalon Peninsula in eastern Newfoundland are unlike those of the rest of the island. Before the Atlantic Ocean opened, this eastern zone was attached to which continent?","Africa",["Asia","Australia","South America"],"The eastern (Avalon) zone is a fragment of the African side of the ancient collision, part of Gondwanaland. When Pangaea broke apart and the Atlantic Ocean opened, this piece stayed attached to North America rather than travelling away with Africa, which is why its rocks match Africa's and differ from the rest of the island.",{});}]),["The guide pairs the zones: west is North America, centre is ocean crust, east is one more continent."]);

/* ----- EA12.4.6: Deformation, force and stress ----- */
E("es-u4-46-q01",4,["EA12.4.6"],1,"var",varset([function(){return mcq("In geology, what is stress?","the force applied per unit area of a rock",["the total force exerted on a rock regardless of its size","the permanent change in a rock's shape after it is squeezed","the distance a fault block moves during an earthquake"],"Stress is force divided by the area it acts on. The same force produces greater stress on a smaller area, which is why stress, not force alone, decides how a rock deforms.",{});}]),["Stress includes the area the force acts on."]);
E("es-u4-46-q02",4,["EA12.4.6"],1,"var",varset([function(){return mcq("What does deformation mean in geology?","a change in the shape or volume of rock in response to stress",["the breaking of rock into fragments during an earthquake","the cooling and contraction of magma beneath the surface","the wearing away of rock at Earth's surface by erosion"],"Deformation is any change in a rock's original shape or volume caused by stress. It includes elastic stretching, permanent folding (ductile deformation) and fracturing (brittle deformation). Most deformation happens at plate margins, where stresses are greatest.",{});}]),["Deformation is about shape change under stress."]);

/* ----- EA12.4.7: Types of stress ----- */
E("es-u4-47-q01",4,["EA12.4.7"],2,"var",varset([function(){var q=mcq("Which best indicates how two plates moved to form the structures below?","Direction: away from each other; Force: tensional",["Direction: away from each other; Force: compressional","Direction: towards each other; Force: compressional","Direction: towards each other; Force: tensional"],"The structures are fault blocks that dropped as the crust was pulled apart: the plates moved away from each other under tensional forces.",{});q.figure='<img src="banks/earth-3209/assets/u4-47-jun06-37.png" alt="Profile of fault blocks dropped between faults" style="max-width:100%;height:auto">';return q;}]),["Dropped blocks mean the crust was pulled apart."]);
E("es-u4-47-q02",4,["EA12.4.7"],2,"var",varset([function(){var q=mcq("Which type of force produced the feature in the diagram below?","tension",["compression","fracture","shear"],"The feature formed as the crust was pulled apart, which is tension. Compression pushes together, and shear slides sideways.",{});q.figure='<img src="banks/earth-3209/assets/u4-47-jun07-42.png" alt="Block diagram with arrows pulling the crust in opposite directions" style="max-width:100%;height:auto">';return q;}]),["The arrows pull in opposite directions."]);
E("es-u4-47-q03",4,["EA12.4.7"],1,"var",varset([function(){return mcq("Which type of fault results from shear stress?","strike-slip",["normal","reverse","thrust"],"Shear stress acts parallel to a surface, sliding the two sides past each other horizontally, which produces a strike-slip fault. Compression produces reverse and thrust faults; tension produces normal faults.",{});}]),["Shear means sliding sideways."]);

/* ----- EA12.4.8: Types of deformation ----- */
E("es-u4-48-q01",4,["EA12.4.8"],1,"var",varset([function(){return mcq("A rock is squeezed by a small stress and springs back to its original shape when the stress is removed. Which type of deformation is this?","elastic deformation",["brittle deformation","ductile deformation","permanent deformation"],"Elastic deformation is recoverable: like a stretched elastic band, the rock returns to its original shape when the stress is removed, as long as its elastic limit is not passed.",{});}]),["The key word is springs back."]);
E("es-u4-48-q02",4,["EA12.4.8"],2,"var",varset([function(){return mcq("Deep in the crust, hot rock under high confining pressure is slowly compressed and bends into folds without breaking. Which type of deformation is this?","ductile deformation",["brittle deformation","elastic deformation","faulting"],"Ductile deformation is permanent bending or flowing in the solid state, without fracture. It happens deep in the crust, where high temperature and confining pressure let rock flow slowly instead of breaking.",{});}]),["Hot, deep and slow means flow, not fracture."]);

/* ----- EA12.4.9: Factors affecting deformation ----- */
E("es-u4-49-q01",4,["EA12.4.9"],1,"var",varset([function(){return mcq("Which rock type is most easily deformed?","sedimentary",["basalt","gabbro","granite"],"Sedimentary rocks, especially layered types such as shale, deform more easily than hard, crystalline igneous rocks such as granite, gabbro and basalt.",{});}]),["Layered rocks bend more readily than crystalline ones."]);
E("es-u4-49-q02",4,["EA12.4.9"],2,"var",varset([function(){return mcq("A cold rock near Earth's surface is struck by a sudden, rapid stress. How is it most likely to deform?","It will fracture in brittle deformation.",["It will bend into folds in ductile deformation.","It will stretch and then recover its original shape.","It will flow slowly in the solid state without breaking."],"Cold rock near the surface, stressed quickly, passes its elastic limit and breaks: brittle deformation. Warm temperatures, high confining pressure and slow stress favour ductile flow instead; the rate and conditions decide which occurs.",{});}]),["Cold, shallow and fast points one way."]);

/* ----- EA12.4.10: Faulting ----- */
E("es-u4-410-q01",4,["EA12.4.10"],1,"var",varset([function(){return mcq("What is faulting?","the breaking of rock along a fracture, with movement of the rock on either side",["the bending of rock layers into arches and troughs without breaking","the slow flowing of rock in the solid state under heat and pressure","the elastic stretching of rock that recovers when stress is removed"],"Faulting occurs when stress exceeds the rock's strength and it fractures, and the blocks on either side of the fracture (the fault) move relative to each other. Bending without breaking is folding.",{});}]),["A fault needs a break and movement."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Shallow and rapid breaks, deep and slow bends: the taught brittle-versus-ductile account decides both halves.
// LEVELBASIS: es-u4-410-q02=the taught brittle-versus-ductile response account
E("es-u4-410-q02",4,["EA12.4.10"],2,"var",varset([function(){return mcq("Continual compression is applied to rock in two places: rapidly, at shallow depth, and slowly, deep in the crust. What is the most likely result in each place?","Faulting at shallow depth; folding deep in the crust.",["Folding at shallow depth; faulting deep in the crust.","Faulting in both places, because compression always breaks rock.","Folding in both places, because compression always bends rock."],"Shallow rock is cold and brittle, so rapid compression breaks it: faulting. Deep rock is hot and under confining pressure, so slow compression bends it: folding. Depth, temperature and rate decide which response compression produces.",{});}]),["Same force, different depth and rate."]);

/* ----- EA12.4.11: Faulting ----- */
E("es-u4-411-q01",4,["EA12.4.11"],1,"var",varset([function(){return mcq("What is a low angle (less than 45 degrees) compressional fault called?","thrust",["graben","horst","normal"],"A thrust fault is a low-angle reverse fault: compression pushes the hanging wall up and over the footwall along a gently dipping plane. A graben is a dropped fault block and a horst a raised one; both are tensional features, and a normal fault dips steeply.",{});}]),["Low angle plus compression is the definition."]);
E("es-u4-411-q02",4,["EA12.4.11"],2,"var",varset([function(){var q=mcq("What type of fault is shown in the diagram below?","reverse fault",["normal fault","strike-slip fault","transform fault"],"The hanging wall has moved up relative to the footwall along the fault plane, which is a reverse fault, produced by compression.",{});q.figure='<img src="banks/earth-3209/assets/u4-411-jun08-36.png" alt="Cross-section of a fault with the hanging wall raised" style="max-width:100%;height:auto">';return q;}]),["Hanging wall up means one fault type."]);
E("es-u4-411-q03",4,["EA12.4.11"],2,"var",varset([function(){var q=mcq("Which pairing correctly identifies the stress at point X and the fault at point Y in the diagram below?","X: shear (transform), Y: tensional (normal)",["X: compressional (reverse), Y: shear (transform)","X: tensional (normal), Y: compressional (reverse)","X: shear (transform), Y: compressional (reverse)"],"At X the blocks slide sideways, shear stress at a transform fault. At Y the hanging wall has dropped as the crust pulled apart, tensional stress at a normal fault.",{});q.figure='<img src="banks/earth-3209/assets/u4-411-jun08-38.png" alt="Block diagram with points X and Y on different faults" style="max-width:100%;height:auto">';return q;}]),["One point slides sideways; the other dropped down."]);
E("es-u4-411-q04",4,["EA12.4.11"],2,"var",varset([function(){var q=mcq("Which force and fault is shown in the diagram below?","Force: tension; Fault: normal",["Force: compression; Fault: normal","Force: compression; Fault: reverse","Force: tension; Fault: reverse"],"The hanging wall has dropped down as the crust was pulled apart: tension producing a normal fault.",{});q.figure='<img src="banks/earth-3209/assets/u4-411-jun09-39.png" alt="Cross-section of a fault with the hanging wall dropped down" style="max-width:100%;height:auto">';return q;}]),["Hanging wall down pairs with one force."]);
E("es-u4-411-q05",4,["EA12.4.11"],2,"var",varset([function(){var q=mcq("Which fault is shown in the cross-section below?","reverse",["normal","thrust","transform"],"The hanging wall has been pushed up relative to the footwall along a steeply dipping fault plane, which is a reverse fault. A thrust fault is also compressional but has a low-angle plane.",{});q.figure='<img src="banks/earth-3209/assets/u4-411-aug07-39.png" alt="Cross-section of a fault with the hanging wall pushed up" style="max-width:100%;height:auto">';return q;}]),["Check the angle as well as the motion."]);
E("es-u4-411-q06",4,["EA12.4.11"],1,"var",varset([function(){return mcq("Which type of fault is formed by tension?","normal",["reversal","thrust","transform"],"Tension pulls the crust apart and the hanging wall drops, forming a normal fault. Thrust faults come from compression, and transform faults from shear.",{});}]),["Tension pulls apart; which fault drops a block?"]);
E("es-u4-411-q07",4,["EA12.4.11"],2,"var",varset([function(){var q=mcq("Which type of fault is illustrated below?","strike-slip",["dip-slip","reverse","thrust"],"The two blocks have moved horizontally past each other with no vertical offset, which is a strike-slip fault. Dip-slip faults (normal and reverse) move blocks up or down along the dip of the plane.",{});q.figure='<img src="banks/earth-3209/assets/u4-411-aug09-41.png" alt="Two blocks offset horizontally along a fault" style="max-width:100%;height:auto">';return q;}]),["All the motion here is sideways."]);
E("es-u4-411-q08",4,["EA12.4.11"],2,"var",varset([function(){var q=mcq("The diagram below shows a fault at a convergent plate boundary. Which pairing of stress and faulting is correct?","Stress: compression; Faulting: reverse",["Stress: shear; Faulting: normal","Stress: tension; Faulting: normal","Stress: tension; Faulting: reverse"],"At a convergent boundary the plates push together, so the stress is compression, and compression drives the hanging wall up: reverse faulting, as the diagram shows.",{});q.figure='<img src="banks/earth-3209/assets/u4-411-final-57.png" alt="Block diagram of a reverse fault with compression arrows" style="max-width:100%;height:auto">';return q;}]),["Convergent boundaries squeeze; the wall went up."]);
E("es-u4-411-q09",4,["EA12.4.11"],1,"var",varset([function(){return mcq("In a strike-slip fault, how do the blocks move relative to each other?","They slide horizontally past each other along the fault.",["The hanging wall moves down along the dip of the fault plane.","The hanging wall moves up along the dip of the fault plane.","They rotate away from each other around a vertical axis."],"Strike-slip faults are dominated by horizontal motion: shear stress slides the blocks sideways, as along the San Andreas Fault. Up-or-down motion along the dip defines dip-slip faults instead.",{});}]),["Strike-slip is named for movement along the strike."]);
E("es-u4-411-q10",4,["EA12.4.11"],1,"var",varset([function(){return mcq("What kind of movement defines a dip-slip fault?","vertical movement of blocks along the dip of the fault plane",["horizontal movement of blocks along the strike of the fault plane","rotational movement of blocks around the fault's midpoint","no movement at all until an earthquake releases the stress"],"Dip-slip faults move blocks up or down the slope (dip) of the fault plane: normal faults (hanging wall down) and reverse faults (hanging wall up) are both dip-slip. Horizontal movement along the strike is strike-slip.",{});}]),["Dip is the slope of the plane; the motion follows it."]);

/* ----- EA12.4.12: Folding ----- */
E("es-u4-412-q01",4,["EA12.4.12"],2,"var",varset([function(){var q=mcq("Which type of fold is indicated by the arrow in the diagram below?","syncline",["anticline","overturned","recumbent"],"The arrow points into the trough of the fold, where the layers bend downward: a syncline. An anticline arches upward, in the shape of the letter A.",{});q.figure='<img src="banks/earth-3209/assets/u4-412-jun06-38.png" alt="Train of folds with an arrow pointing into a trough" style="max-width:100%;height:auto">';return q;}]),["The arrow points into a trough, not an arch."]);
E("es-u4-412-q02",4,["EA12.4.12"],2,"var",varset([function(){var q=mcq("Which feature would be found in the same tectonic environment as shown in the diagram below?","folded rocks",["drumlin","rift valley","shield volcano"],"The diagram shows a compressional (convergent) environment, where the crust is squeezed. Folded rocks form in the same environment; rift valleys form under tension and drumlins are glacial deposits.",{});q.figure='<img src="banks/earth-3209/assets/u4-43-aug06-40.png" alt="Block diagram of a faulted and folded terrain" style="max-width:100%;height:auto">';return q;}]),["Match the environment, not just the picture."]);
E("es-u4-412-q03",4,["EA12.4.12"],2,"var",varset([function(){var q=mcq("What produced the structure in the diagram below?","compressional forces",["faulting","shear forces","tensional forces"],"The structure is an anticline, an upward arch of folded rock. Folds form when compressional forces slowly squeeze rock layers until they bend.",{});q.figure='<img src="banks/earth-3209/assets/u4-412-aug08-39.png" alt="Block diagram of an upfolded rock structure" style="max-width:100%;height:auto">';return q;}]),["An arch of rock layers means squeezing."]);

/* ----- EA12.4.13: Earthquakes ----- */
E("es-u4-413-q01",4,["EA12.4.13"],1,"var",varset([function(){return mcq("Which is the point of origin of an earthquake?","focus",["epicentre","epicycle","fault"],"The focus (hypocentre) is the point inside Earth where the rock first breaks and the earthquake originates. The epicentre is the point on the surface directly above it.",{});}]),["Origin means underground."]);
E("es-u4-413-q02",4,["EA12.4.13"],1,"var",varset([function(){return mcq("What is the point on Earth's surface directly above an earthquake's origin?","epicenter",["aftershock","focus","foreshock"],"The epicentre is the surface point directly above the focus, where the earthquake starts underground. Foreshocks and aftershocks are smaller earthquakes before and after the main shock.",{});}]),["Directly above the focus, on the surface."]);
E("es-u4-413-q03",4,["EA12.4.13"],1,"var",varset([function(){return mcq("What most often triggers a tsunami?","earthquake",["avalanche","hurricane","land slide"],"Most tsunamis are triggered by undersea earthquakes that suddenly lift or drop the sea floor, displacing the water column above it. Landslides can also cause them, but earthquakes are the most common trigger.",{});}]),["A sudden shift of the sea floor starts the wave."]);
E("es-u4-413-q04",4,["EA12.4.13"],1,"var",varset([function(){return mcq("After a major earthquake, a series of smaller earthquakes follows in the same area over the next several days. What are these smaller earthquakes called?","aftershocks",["epicentres","foreshocks","tremors"],"Aftershocks are smaller earthquakes that follow the main shock as the crust adjusts to its new position. Foreshocks, by contrast, come before the main earthquake.",{});}]),["Before is fore; after is after."]);

/* ----- EA12.4.14: Earthquake locations and depths ----- */
E("es-u4-414-q01",4,["EA12.4.14"],2,"var",varset([function(){var q=mcq("At which location in the diagram below would the greatest number of shallow focus earthquakes occur?","B",["A","C","D"],"Shallow focus earthquakes are most numerous where plates first begin to descend at a subduction zone, before the slab angles deeper. Location B sits at that shallow part of the Wadati-Benioff zone.",{});q.figure='<img src="banks/earth-3209/assets/u4-414-jun08-42.png" alt="Cross-section of a subduction zone with locations A, B, C and D" style="max-width:100%;height:auto">';return q;}]),["Shallow means near where the slab starts down."]);
E("es-u4-414-q02",4,["EA12.4.14"],1,"var",varset([function(){return mcq("Where do the majority of earthquakes occur?","plate boundaries",["centre of continents","continental shelves","deep ocean basins"],"Most earthquakes occur along plate boundaries, where plates grind, collide or separate and stress builds up along faults. Plate interiors, such as the centres of continents, are comparatively quiet.",{});}]),["Earthquakes trace the edges of plates."]);

/* ----- EA12.4.15: Seismic waves ----- */
E("es-u4-415-q01",4,["EA12.4.15"],1,"var",varset([function(){return mcq("Why are S-waves not recorded on the side of Earth opposite an earthquake?","They cannot travel through liquids.",["They are absorbed by the crust before reaching the mantle.","They travel too slowly to reach the far side of Earth.","They change into P-waves when they enter the mantle."],"S-waves are shear waves and need a rigid, solid material to travel through. The liquid outer core stops them completely, creating the S-wave shadow zone on the far side of Earth.",{});}]),["One wave type is stopped by liquid."]);
E("es-u4-415-q02",4,["EA12.4.15"],1,"var",varset([function(){return mcq("Which earthquake wave can travel through both solids and liquids?","primary",["rayleigh","secondary","shear"],"Primary (P) waves are compressional: they squeeze and expand the material they pass through, which works in both solids and liquids. Secondary (S) waves are shear waves and travel only through solids.",{});}]),["Compression works in any material; shear needs solid."]);
E("es-u4-415-q03",4,["EA12.4.15"],1,"var",varset([function(){return mcq("Which wave is the fastest and moves in a push-pull motion?","primary",["L","S","surface"],"Primary (P) waves are the fastest seismic waves and move by compression and expansion, a push-pull motion, which is why they are recorded first at a station.",{});}]),["Fastest and first to arrive are the same wave."]);
E("es-u4-415-q04",4,["EA12.4.15"],1,"var",varset([function(){return mcq("Which layer of Earth is liquid and blocks the movement of S-waves?","outer core",["crust","inner core","mantle"],"The outer core is liquid iron and nickel. Because S-waves cannot travel through liquid, their absence beyond the shadow zone is the main evidence that the outer core is molten; the inner core is solid.",{});}]),["The shadow zone points to one liquid layer."]);
E("es-u4-415-q05",4,["EA12.4.15"],1,"var",varset([function(){return mcq("What happens to the speed of seismic waves when they pass from the crust to the mantle?","speeds up",["remains the same","slows down","stops"],"Mantle rock is denser and more rigid than crustal rock, so seismic waves speed up when they cross into the mantle. This sudden increase at the boundary (the Mohorovicic discontinuity) is how the boundary was discovered.",{});}]),["Denser, more rigid rock carries waves faster."]);

/* ----- EA12.4.16: Magnitude and intensity scales ----- */
E("es-u4-416-q01",4,["EA12.4.16"],2,"var",varset([function(){return mcq("An earthquake with a magnitude of 7.2 did not cause any buildings to collapse. How would this earthquake be rated on the Richter and Mercalli scales?","Richter: high; Mercalli: low",["Richter: high; Mercalli: high","Richter: low; Mercalli: high","Richter: low; Mercalli: low"],"Magnitude 7.2 is a high Richter rating, since the Richter scale measures the energy released at the source. The Mercalli scale measures intensity: observed effects and damage. With no buildings collapsed, the Mercalli rating is low.",{});}]),["One scale measures the quake; the other measures its effects."]);
E("es-u4-416-q02",4,["EA12.4.16"],1,"var",varset([function(){return mcq("Which scale measures earthquake intensity and is based on damage to structures?","Modified Mercalli",["Benioff","Moh's","Richter"],"The Modified Mercalli scale rates intensity from observations of damage and effects, using Roman numerals from I to XII. The Richter scale measures magnitude from instrument readings.",{});}]),["Damage-based and Roman numerals."]);
E("es-u4-416-q03",4,["EA12.4.16"],1,"var",varset([function(){return mcq("Which aspect of earthquakes is recorded by the Modified Mercalli Scale?","intensity",["amplitude","location","magnitude"],"The Modified Mercalli scale records intensity: the observed effects of an earthquake at a place, including damage. Magnitude, measured by the Richter scale, is a single value for the earthquake itself.",{});}]),["Mercalli is about effects at a location."]);

/* ----- EA12.4.17: Magnitude, amplitude and energy ----- */
E("es-u4-417-q01",4,["EA12.4.17"],2,"var",varset([function(){return mcq("How much greater is the amplitude of a magnitude 6 earthquake than a magnitude 4 earthquake?","100 times",["2 times","10 times","1000 times"],"Each whole step on the Richter scale multiplies wave amplitude by 10. Two steps (6 - 4 = 2) multiply it by 10 x 10 = 100.",{});}]),["Amplitude grows by 10 per step; count the steps."]);
E("es-u4-417-q02",4,["EA12.4.17"],2,"var",varset([function(){return mcq("An earthquake in Japan registered 7.5 on the Richter scale and another earthquake in Mexico measured 6.5. Which earthquake showed the greatest amplitude, and by how much?","Japan by 10 times",["Japan by 30 times","Mexico by 10 times","Mexico by 30 times"],"The larger magnitude has the greater amplitude. One step on the Richter scale (7.5 - 6.5) means 10 times the amplitude. (Energy would increase by about 30 times, but the question asks about amplitude.)",{});}]),["Amplitude and energy use different multipliers."]);
E("es-u4-417-q03",4,["EA12.4.17"],2,"var",varset([function(){return mcq("How does the energy released by an earthquake of magnitude 7 compare to the energy released by an earthquake of magnitude 4?","27,000 times more energy",["30 times more energy","90 times more energy","900 times more energy"],"Each magnitude step multiplies energy released by about 30. Three steps (7 - 4 = 3) multiply it by 30 x 30 x 30 = 27,000.",{});}]),["Energy grows by about 30 per step; count the steps."]);
E("es-u4-417-q04",4,["EA12.4.17"],2,"var",varset([function(){return mcq("How would the energy released by an earthquake of magnitude 6.5 be compared to the energy released by an earthquake of magnitude 3.5?","27,000 times more energy",["30 times more energy","90 times more energy","900 times more energy"],"The difference is 3 magnitude steps, and each step multiplies energy by about 30: 30 x 30 x 30 = 27,000 times more energy.",{});}]),["Same rule: about 30 per step, three steps."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Each option is checkable by the forward rule (about 30 times the energy per magnitude step); 27,000 is three forward steps from 3.5.
// LEVELBASIS: es-u4-417-q05=the taught energy-per-magnitude rule, checked forward from each option
E("es-u4-417-q05",4,["EA12.4.17"],2,"var",varset([function(){return mcq("An earthquake released 27,000 times more energy than an earthquake of magnitude 3.5. What was the magnitude of the larger earthquake?","6.5",["4.5","5.5","7.5"],"Energy multiplies by about 30 per magnitude step. 27,000 = 30 x 30 x 30, which is three steps above 3.5, giving 3.5 + 3 = 6.5.",{});}]),["Work backwards: how many factors of 30 make 27,000?"]);

/* ----- EA12.4.18: Locating an epicentre ----- */
E("es-u4-418-q01",4,["EA12.4.18"],2,"var",varset([function(){var q=mcq("If the difference in arrival times between P- and S-waves on the graph below is 2.5 minutes, what is the distance from the epicentre of the earthquake to the seismograph station?","1500 km",["600 km","100 km","2500 km"],"On the travel-time graph, find where the gap between the S curve and the P curve equals 2.5 minutes; that gap occurs at a distance of about 1500 km.",{});q.figure='<img src="banks/earth-3209/assets/u4-418-jun06-43.png" alt="Travel-time graph for P and S waves" style="max-width:100%;height:auto">';return q;}]),["Match the arrival gap to the gap between the curves."]);
E("es-u4-418-q02",4,["EA12.4.18"],1,"var",varset([function(){return mcq("What is used to determine the distance from a seismograph station to the epicentre of an earthquake?","time between the arrival of P-waves and S-waves",["amplitude of the largest P-wave","amplitude of the largest S-wave","distance between the P-waves and S-waves"],"P-waves travel faster than S-waves, so the time gap between their arrivals grows with distance. A travel-time graph converts that gap into the distance to the epicentre.",{});}]),["The faster wave pulls ahead; the gap tells the distance."]);
E("es-u4-418-q03",4,["EA12.4.18"],2,"var",varset([function(){var q=mcq("What is the time difference between the arrival of the P-waves and the S-waves at Station A, as shown on the seismogram below?","7 minutes",["4 minutes","10 minutes","13 minutes"],"On the seismogram, the P-waves arrive at about 9:08 and the S-waves follow at about 9:15, which is 7 minutes later. That arrival difference is what a travel-time graph converts into distance. The answer is <b>7 minutes</b>.",{});q.figure='<img src="banks/earth-3209/assets/u4-418-aug07-44.png" alt="Seismogram recorded at Station A" style="max-width:100%;height:auto">';return q;}]),["Read the two arrival times off the record and subtract."]);
E("es-u4-418-q04",4,["EA12.4.18"],1,"var",varset([function(){return mcq("What is the minimum number of seismograph stations needed to locate the epicentre of an earthquake?","three",["one","two","four"],"Each station gives a distance, which defines a circle of possible locations. Two circles intersect at two points; a third station's circle pins the epicentre to the single point where all three meet.",{});}]),["Circles from stations must meet at one point."]);

/* ----- EA12.4.19: Volcanoes ----- */
E("es-u4-419-q01",4,["EA12.4.19"],1,"var",varset([function(){return mcq("Which type of volcano is the smallest with the steepest slope?","cinder",["composite","shield","strato"],"Cinder (ash and cinder) cones are built from loose pyroclastic fragments piled at the angle of repose, so they stay small but steep. Shield volcanoes are broad with gentle slopes, and composite (strato) volcanoes grow much larger.",{});}]),["Small and steep go together for one type."]);
E("es-u4-419-q02",4,["EA12.4.19"],2,"var",varset([function(){var q=mcq("Which is represented in the diagram below?","composite volcano",["cinder cone","pyroclastic cone","shield volcano"],"The diagram shows a cone built of alternating layers of ash and lava flows, the layered structure of a composite volcano.",{});q.figure='<img src="banks/earth-3209/assets/u4-419-aug06-44.png" alt="Volcano cross-section with alternating ash and lava layers labelled" style="max-width:100%;height:auto">';return q;}]),["Alternating ash and lava layers are the clue."]);
E("es-u4-419-q03",4,["EA12.4.19"],2,"var",varset([function(){return mcq("A volcano erupts runny, low-viscosity basaltic lava in quiet flows, while another erupts thick, high-viscosity magma in violent explosions. Which property of the magma is mainly responsible for the difference in eruption style?","its silica content, which controls viscosity",["its temperature alone, regardless of composition","the depth of the magma chamber below the volcano","the height of the volcano through which it erupts"],"Silica-rich magma is viscous: it traps gases until pressure builds to a violent release. Low-silica basaltic magma is fluid, lets gases escape, and erupts quietly. Composition, through viscosity, is the main control on eruption style.",{});}]),["Thick magma traps gas; runny magma lets it go."]);

/* ----- EA12.4.20: Eruptions and plate boundaries ----- */
E("es-u4-420-q01",4,["EA12.4.20"],2,"var",varset([function(){var q=mcq("Which type of volcano and plate boundary is present in the diagram below?","Volcano: composite; Plate Boundary: convergent",["Volcano: composite; Plate Boundary: divergent","Volcano: shield; Plate Boundary: convergent","Volcano: shield; Plate Boundary: divergent"],"The diagram shows a steep, layered cone erupting explosively above a subduction zone: a composite volcano at a convergent boundary.",{});q.figure='<img src="banks/earth-3209/assets/u4-420-jun06-47.png" alt="Erupting volcano above a subduction zone" style="max-width:100%;height:auto">';return q;}]),["Explosive and layered, above a sinking plate."]);
E("es-u4-420-q02",4,["EA12.4.20"],2,"var",varset([function(){var q=mcq("What type of plate boundary would produce the volcano below?","convergent",["divergent","hot spot","transform"],"The volcano in the diagram is a composite cone of alternating pyroclastic layers and lava flows, the type built above subduction zones at convergent boundaries.",{});q.figure='<img src="banks/earth-3209/assets/u4-420-jun08-46.png" alt="Block diagram of a composite volcano with pyroclastic layers and lava flows labelled" style="max-width:100%;height:auto">';return q;}]),["Layered cone, explosive history: which boundary?"]);
E("es-u4-420-q03",4,["EA12.4.20"],1,"var",varset([function(){return mcq("Which geological setting would be the site of violent volcanic eruptions?","convergent plate boundary",["divergent plate boundary","mid-oceanic hot spot","transform plate boundary"],"At convergent boundaries, subduction produces silica-rich, viscous magma that traps gas and erupts violently. Divergent boundaries and ocean hot spots erupt fluid basalt comparatively quietly.",{});}]),["Violence needs viscous, gas-rich magma."]);

/* ----- EA12.4.21: Rocks of volcanoes ----- */
E("es-u4-421-q01",4,["EA12.4.21"],1,"var",varset([function(){return mcq("At which location is andesite most likely found?","convergent plate boundary",["divergent plate boundary","hot spot","transform plate boundary"],"Andesite, named for the Andes, is the characteristic volcanic rock of subduction zones at convergent boundaries, with an intermediate silica content between basalt and rhyolite.",{});}]),["Andesite is named for a subduction mountain range."]);
E("es-u4-421-q02",4,["EA12.4.21"],1,"var",varset([function(){return mcq("Which volcano will produce basaltic lava when it erupts?","shield",["cinder","composite","stratovolcano"],"Shield volcanoes are built almost entirely of fluid basaltic lava flows. Composite volcanoes (stratovolcanoes) erupt andesite, basalt and rhyolite, and cinder cones erupt basalt and scoria.",{});}]),["One type is basalt from base to summit."]);
E("es-u4-421-q03",4,["EA12.4.21"],2,"var",varset([function(){var q=mcq("Which landform at location X and rock type at location Y is shown in the diagram below?","X: island arc; Y: gabbro",["X: island arc; Y: basalt","X: volcanic arc; Y: basalt","X: volcanic arc; Y: gabbro"],"Location X is the chain of volcanic islands built above the subduction zone, an island arc. Location Y lies deep in the crust beneath it, where magma cools slowly into gabbro, the intrusive equivalent of basalt.",{});q.figure='<img src="banks/earth-3209/assets/u4-421-aug09-40.png" alt="Subduction cross-section with locations X and Y marked" style="max-width:100%;height:auto">';return q;}]),["Y is deep and slow-cooling: which rock forms there?"]);
E("es-u4-421-q04",4,["EA12.4.21"],2,"var",varset([function(){return mcq("What is the correct pairing of rock type and plate boundary?","Rock Type: basalt; Plate Boundary: ocean-ocean divergent",["Rock Type: gabbro; Plate Boundary: convergent","Rock Type: granite; Plate Boundary: divergent","Rock Type: gypsum; Plate Boundary: ocean-continent convergent"],"Basalt is the volcanic rock of divergent boundaries, including where two oceanic plates separate at a mid-ocean ridge. Granite forms in continental crust, and gypsum is a sedimentary evaporite, not a boundary rock.",{});}]),["Basalt belongs to the ridges."]);

/* ----- EA12.4.22: Lava types ----- */
E("es-u4-422-q01",4,["EA12.4.22"],1,"var",varset([function(){return mcq("A basaltic lava flow cools with a smooth, ropy surface that looks like twisted rope. What is this type of lava called?","pahoehoe",["aa","pillow lava","scoria"],"Pahoehoe is fluid basaltic lava whose surface wrinkles into smooth, ropy folds as it flows. Aa, in contrast, is jagged and blocky.",{});}]),["Ropy and smooth names one type."]);
E("es-u4-422-q02",4,["EA12.4.22"],1,"var",varset([function(){return mcq("Which description matches aa lava?","a jagged, angular surface of rough, broken blocks",["a smooth, ropy surface that wrinkles as it flows","rounded, pillow-shaped masses formed under water","a frothy, gas-filled rock light enough to float"],"Aa forms when lava loses gas and stiffens as it moves, tearing its crust into jagged, angular blocks. The smooth ropy texture is pahoehoe, and the rounded underwater forms are pillow lava.",{});}]),["Aa is the rough one you would not walk on."]);

/* ----- EA12.4.23: Hotspots ----- */
E("es-u4-423-q01",4,["EA12.4.23"],2,"var",varset([function(){return mcq("A series of older, extinct volcanoes extends north from a large active volcano in the center of a tectonic plate. Which most likely formed all these volcanoes?","hot spot",["deep-ocean trench","mid-ocean ridge","plate boundary"],"The volcanoes sit in the middle of a plate, away from any boundary. A stationary hot spot under the moving plate built each volcano in turn, leaving a chain that ages away from the active end.",{});}]),["Mid-plate and arranged in an aging line."]);
E("es-u4-423-q02",4,["EA12.4.23"],1,"var",varset([function(){return mcq("Which is an example of hotspot volcanism?","Hawaiian Islands",["Aleutian Trench","Himalayan Mountains","San Andreas Fault"],"The Hawaiian Islands were built by a hot spot under the Pacific plate. The Aleutians are a subduction island arc, the Himalayas a continent-continent collision, and the San Andreas a transform fault.",{});}]),["One of these is mid-plate."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Age increases with distance from the hotspot along the track: the one taught relationship, read off the figure.
// LEVELBASIS: es-u4-423-q03=the taught hotspot-track relationship: age grows with distance
E("es-u4-423-q03",4,["EA12.4.23"],2,"var",varset([function(){var q=mcq("The cross-section below shows the direction of movement of an oceanic plate over a mantle hotspot. The age of volcano C is shown. What are the most likely ages of volcanoes B and D?","Volcano B: 5 million years old; Volcano D: 12 million years old",["Volcano B: 2 million years old; Volcano D: 6 million years old","Volcano B: 9 million years old; Volcano D: 9 million years old","Volcano B: 10 million years old; Volcano D: 4 million years old"],"Volcanoes age with distance from the hot spot, in the direction the plate has carried them. B lies a short distance past C, so it is slightly older; D lies much farther along the track, so it is the oldest.",{});q.figure='<img src="banks/earth-3209/assets/u4-423-jun07-39.png" alt="Cross-section of volcanoes A to D over a mantle hotspot" style="max-width:100%;height:auto">';return q;}]),["Age increases with distance from the plume."]);

/* ----- EA12.4.24: Lava plateaus ----- */
E("es-u4-424-q01",4,["EA12.4.24"],1,"var",varset([function(){return mcq("How does a lava plateau form?","Huge volumes of fluid lava pour from long fissures and spread over the landscape in successive flows.",["A single central volcano erupts for millions of years, stacking lava into a high plateau.","Ash from explosive eruptions settles evenly over a region and hardens into flat layers.","A block of crust is uplifted between faults and then levelled flat by erosion."],"A lava plateau is built by fissure eruptions: cracks that reach deep toward the mantle release enormous volumes of runny basalt, which floods the surface flow after flow until a thick, flat plateau stands where valleys once were. It does not come from a crater or a single cone.",{});}]),["Fissures, not craters, flood whole landscapes."]);
E("es-u4-424-q02",4,["EA12.4.24"],2,"var",varset([function(){return mcq("A region is covered by a flat-topped stack of basalt flows, each about the same thickness, extending for hundreds of kilometres with no central volcano. What is the best interpretation?","Fissure eruptions from deep cracks flooded the area repeatedly, building a lava plateau.",["One shield volcano grew so wide that its slopes appear flat across the whole region.","Explosive eruptions from many small cinder cones merged into a single flat deposit.","The basalt was deposited as sediment in a shallow sea and later exposed by erosion."],"Uniform flows over a huge area, with no cone, are the signature of fissure-fed flood eruptions. A shield volcano, however broad, is thickest at its centre; these flows are not.",{});}]),["No cone, uniform thickness, vast area."]);

/* ----- EA12.9.7: Careers in Earth systems science ----- */
E("es-u4-97-q01",4,["EA12.9.7"],1,"var",varset([function(){return mcq("Who studies lava eruptions and rates of cooling?","volcanologist",["hydrologist","paleontologist","seismologist"],"A volcanologist studies volcanoes: eruptions, lava and how volcanic materials cool. A seismologist studies earthquakes, a hydrologist water, and a paleontologist ancient life.",{});}]),["The career name matches the volcano."]);
E("es-u4-97-q02",4,["EA12.9.7"],1,"var",varset([function(){return mcq("Which scientist studies earthquakes and the waves they generate to understand Earth's interior and assess seismic risk?","seismologist",["geomorphologist","petrologist","sedimentologist"],"A seismologist studies earthquakes and seismic waves, using them both to image Earth's interior and to assess where damaging earthquakes are likely. Petrologists study rocks, sedimentologists sediments, and geomorphologists landforms.",{});}]),["Seismic waves are this scientist's tool."]);
E("es-u4-97-q03",4,["EA12.9.7"],1,"var",varset([function(){return mcq("A mining company needs to know how folded and faulted rock layers will behave before it opens a new mine. Which specialist should it hire?","structural geologist",["geochemist","sedimentologist","volcanologist"],"A structural geologist studies deformed rock: folds, faults and the stresses that produced them, exactly what mine planning in deformed terrain requires.",{});}]),["Folds and faults are one specialty's subject."]);


/* ===== Finishing-pass top-ups (Nov 14, 2026): five genuine Level 3 SR items
   authored to the guide elaborations after the whole-preset gate showed the
   final preset short on Unit 4 Level 3 (SR pool was 60/40/3 against a line
   needing 5 Level 3 marks). Each demands multi-step work: a two-step
   calculation, data interpretation across cases, or a joint application of
   two variables to a novel scenario. No existing item was retagged. ===== */

/* ----- EA12.4.15: Describe properties of the different seismic waves ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Two divisions and a subtraction; the distractors are the two travel times themselves.
// LEVELBASIS: es-u4-415-q06=the taught arrival-time computation: two travel times differenced
E("es-u4-415-q06",4,["EA12.4.15"],2,"var",varset([function(){return mcq("Through Earth's crust, P-waves travel at about 6 km/s and S-waves at about 3.6 km/s. An earthquake occurs 360 km from a seismograph station. How much later than the P-waves do the S-waves arrive at the station?","40 seconds",["60 seconds","100 seconds","160 seconds"],"The P-waves cover the 360 km at 6 km/s, taking 360 / 6 = 60 seconds. The S-waves cover the same 360 km at 3.6 km/s, taking 360 / 3.6 = 100 seconds. The S-waves therefore arrive 100 - 60 = 40 seconds after the P-waves. The gap grows with distance, which is what makes it useful for locating an epicentre.",{});}]),["Find each wave's travel time separately, then compare the two times."]);

/* ----- EA12.4.18: Describe how seismographs and resulting seismograms are used ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Compute each station's gap and rank them: the taught gap-distance relationship applied three times.
// LEVELBASIS: es-u4-418-q05=the taught gap-distance relationship applied to three stations
E("es-u4-418-q05",4,["EA12.4.18"],2,"var",varset([function(){return mcq("One earthquake was recorded at three seismograph stations. Station A recorded the P-waves at 10:02 and the S-waves at 10:06. Station B recorded the P-waves at 10:04 and the S-waves at 10:11. Station C recorded the P-waves at 10:01 and the S-waves at 10:03. Which statement about the stations' distances from the epicentre is correct?","Station C is the closest to the epicentre and Station B is the farthest.",["Station B is the closest to the epicentre and Station C is the farthest.","Station A is the closest to the epicentre and Station C is the farthest.","All three stations are about the same distance from the epicentre."],"Distance is read from the gap between the P and S arrivals at each station. The gaps are 4 minutes at Station A (10:06 minus 10:02), 7 minutes at Station B (10:11 minus 10:04) and 2 minutes at Station C (10:03 minus 10:01). S-waves fall further behind P-waves the longer both have travelled, so the smallest gap marks the shortest journey: Station C is closest, and Station B, with the largest gap, is farthest.",{});}]),["Work out the P-to-S gap at each station first; rank the gaps, not the clock times."]);

/* ----- EA12.9.5: Analyse examples of Canadian contributions to science ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Distance over age, then a unit conversion: the section's standard rate computation, with the distractors as its conversion errors.
// LEVELBASIS: es-u4-95-q03=the taught plate-rate computation with unit conversion
E("es-u4-95-q03",4,["EA12.9.5"],2,"var",varset([function(){return mcq("Wilson's hot spot idea lets the ages of a volcanic island chain record plate motion. One island in a chain lies 300 km from the presently active volcano and has been dated at 6 million years old. At what average rate has the plate been moving over the hot spot?","5 cm per year",["50 cm per year","0.5 cm per year","180 cm per year"],"The island has been carried 300 km in 6 million years, so the plate averages 300 / 6 = 50 km per million years. Converting units: 50 km is 5,000,000 cm and one million years is 1,000,000 years, so the rate is 5,000,000 / 1,000,000 = 5 cm per year, a typical plate speed and the kind of estimate a hot spot track makes possible.",{});}]),["Divide distance by age first, then convert km per million years into cm per year."]);

/* ----- EA12.4.19 / EA12.4.20: Volcano types, eruption factors, and eruption type by boundary ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Both magmas are the end members of the taught silica-and-gas table; matching the extremes to the table's rows settles both volcanoes.
// LEVELBASIS: es-u4-420-q04=matching the taught silica-and-gas table at its two extremes
E("es-u4-420-q04",4,["EA12.4.19","EA12.4.20"],2,"var",varset([function(){return mcq("Two volcanoes are fed by different magmas. Volcano A is fed by magma with about 50% silica and about 1% dissolved gas. Volcano B is fed by magma with about 70% silica and about 5% dissolved gas. Which pairing of eruption style and volcano type is correct?","A: quiet, free-flowing lava flows that build a broad shield volcano; B: violent, explosive eruptions that build a steep ash and cinder cone",["A: violent, explosive eruptions that build a steep ash and cinder cone; B: quiet, free-flowing lava flows that build a broad shield volcano","A: quiet, free-flowing lava flows that build a broad shield volcano; B: alternating lava flows and explosive eruptions that build a composite cone","A: alternating lava flows and explosive eruptions that build a composite cone; B: violent, explosive eruptions that build a steep ash and cinder cone"],"Silica content sets the magma's viscosity, and dissolved gas supplies the explosive pressure. Volcano A's magma is the lowest in both silica and gas, so it is runny and releases its gas easily: it erupts in quiet, free-flowing flows that spread out into a broad shield volcano. Volcano B's magma is the highest in both silica and gas, so it is stiff and traps its gas until it bursts free: it erupts violently and explosively, piling fragments into a steep ash and cinder cone.",{});}]),["Rank each magma for silica and for gas, then match the lowest and the highest against the volcano table."]);

/* ----- EA12.4.2: Describe and give examples of the different types of convergent plate boundaries ----- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Foci deepening inland along a dipping zone are the unit's named signature of a subducting slab; recognizing the signature is the taught interpretation of this pattern.
// LEVELBASIS: es-u4-42-q09=recognition of the taught Wadati-Benioff signature
E("es-u4-42-q09",4,["EA12.4.2"],2,"var",varset([function(){return mcq("Along one plate boundary, earthquakes occur at shallow depths beneath an offshore trench, at intermediate depths beneath the coast, and at depths of several hundred kilometres far inland. Taken together, the earthquake foci define a single zone that dips inland at about 45 degrees. What does this pattern indicate?","Oceanic lithosphere is subducting beneath the overriding plate, and the earthquakes trace the descending slab.",["A transform fault is slipping sideways along the boundary, and the earthquakes deepen where the fault bends downward.","A mantle plume is rising beneath the continent, and the earthquakes trace the plume's path toward the surface.","Two continental plates are colliding head-on, and the earthquakes mark a fault zone that cuts vertically through the crust."],"Earthquake foci that deepen steadily along a dipping zone are the signature of a subducting slab: the cold oceanic lithosphere sinks into the mantle at about 45 degrees and keeps generating earthquakes as it descends, shallow near the trench and several hundred kilometres deep far inland. Transform faults produce shallow foci only, and a continental collision deforms the crust without sending a slab to such depths.",{});}]),["Ask what moving body could carry earthquake sources to several hundred kilometres deep along a sloping path."]);

/* ----- bank-u5.js ----- */
// CRMARKS: es-u5-cr-q01=2
// CRMARKS: es-u5-cr-q02=2
// CRMARKS: es-u5-cr-q03=2
// CRMARKS: es-u5-cr-q04=3
// CRMARKS: es-u5-cr-q05=3
// CRMARKS: es-u5-cr-q06=2
// CRMARKS: es-u5-cr-q07=2
// CRMARKS: es-u5-cr-q08=4
// CRMARKS: es-u5-cr-q09=2
// CRMARKS: es-u5-cr-q10=2
// CRMARKS: es-u5-cr-q11=2
// CRMARKS: es-u5-cr-q12=3
// CRMARKS: es-u5-cr-q13=2
// CRMARKS: es-u5-cr-q14=2
// CRMARKS: es-u5-cr-q15=2
// CRMARKS: es-u5-cr-q16=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: es-u5-51-q01=2
// CRMARKS: es-u5-51-q02=2
// CRMARKS: es-u5-51-q03=2
// CRMARKS: es-u5-51-q04=2
// CRMARKS: es-u5-51-q05=2
// CRMARKS: es-u5-51-q06=2
// CRMARKS: es-u5-51-q07=2
// CRMARKS: es-u5-51-q08=2
// CRMARKS: es-u5-51-q09=2
// CRMARKS: es-u5-51-q10=2
// CRMARKS: es-u5-51-q11=2
// CRMARKS: es-u5-51-q12=2
// CRMARKS: es-u5-51-q13=2
// CRMARKS: es-u5-51-q14=2
// CRMARKS: es-u5-51-q15=2
// CRMARKS: es-u5-51-q16=2
// CRMARKS: es-u5-51-q17=2
// CRMARKS: es-u5-51-q18=2
// CRMARKS: es-u5-51-q19=2
// CRMARKS: es-u5-52-q02=2
// CRMARKS: es-u5-52-q03=2
// CRMARKS: es-u5-52-q04=2
// CRMARKS: es-u5-101-q01=2
// CRMARKS: es-u5-101-q02=2
// CRMARKS: es-u5-101-q03=2
// CRMARKS: es-u5-53-q01=2
// CRMARKS: es-u5-53-q02=2
// CRMARKS: es-u5-53-q03=2
// CRMARKS: es-u5-53-q04=2
// CRMARKS: es-u5-53-q05=2
// CRMARKS: es-u5-54-q01=2
// CRMARKS: es-u5-54-q02=2
// CRMARKS: es-u5-54-q03=2
// CRMARKS: es-u5-54-q04=2
// CRMARKS: es-u5-55-q01=2
// CRMARKS: es-u5-55-q02=2
// CRMARKS: es-u5-55-q03=2
// CRMARKS: es-u5-57-q01=2
// CRMARKS: es-u5-57-q02=2
// CRMARKS: es-u5-58-q01=2
// CRMARKS: es-u5-58-q02=2
// CRMARKS: es-u5-58-q03=2
// CRMARKS: es-u5-59-q01=2
// CRMARKS: es-u5-59-q02=2
// CRMARKS: es-u5-59-q03=2
// CRMARKS: es-u5-59-q04=2
// CRMARKS: es-u5-59-q05=2
// CRMARKS: es-u5-59-q06=2
// CRMARKS: es-u5-510-q01=2
// CRMARKS: es-u5-510-q02=2
// CRMARKS: es-u5-510-q03=3
// CRMARKS: es-u5-510-q04=2
// CRMARKS: es-u5-510-q05=2
// CRMARKS: es-u5-511-q01=2
// CRMARKS: es-u5-511-q02=4
// CRMARKS: es-u5-512-q01=2
// CRMARKS: es-u5-512-q02=2
// CRMARKS: es-u5-512-q03=3
// CRMARKS: es-u5-512-q04=2
// CRMARKS: es-u5-513-q01=2
// CRMARKS: es-u5-513-q02=2
// CRMARKS: es-u5-513-q03=2
// CRMARKS: es-u5-513-q04=2
// CRMARKS: es-u5-514-q02=2
// CRMARKS: es-u5-514-q03=2
// CRMARKS: es-u5-514-q04=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: es-u5-51-q01=a
// BIMODAL: es-u5-51-q02=a
// BIMODAL: es-u5-51-q03=a
// BIMODAL: es-u5-51-q04=a
// BIMODAL: es-u5-51-q05=a
// BIMODAL: es-u5-51-q06=a
// BIMODAL: es-u5-51-q07=a
// BIMODAL: es-u5-51-q08=a
// BIMODAL: es-u5-51-q09=a
// BIMODAL: es-u5-51-q10=a
// BIMODAL: es-u5-51-q11=a
// BIMODAL: es-u5-51-q12=a
// BIMODAL: es-u5-51-q13=a
// BIMODAL: es-u5-51-q14=a
// BIMODAL: es-u5-51-q15=a
// BIMODAL: es-u5-51-q16=a
// BIMODAL: es-u5-51-q17=a
// BIMODAL: es-u5-51-q18=a
// BIMODAL: es-u5-51-q19=a
// BIMODAL: es-u5-52-q02=a
// BIMODAL: es-u5-52-q03=a
// BIMODAL: es-u5-52-q04=a
// BIMODAL: es-u5-101-q01=a
// BIMODAL: es-u5-101-q02=a
// BIMODAL: es-u5-101-q03=a
// BIMODAL: es-u5-53-q01=a
// BIMODAL: es-u5-53-q02=a
// BIMODAL: es-u5-53-q03=a
// BIMODAL: es-u5-53-q04=a
// BIMODAL: es-u5-53-q05=a
// BIMODAL: es-u5-54-q01=a
// BIMODAL: es-u5-54-q02=a
// BIMODAL: es-u5-54-q03=a
// BIMODAL: es-u5-54-q04=a
// BIMODAL: es-u5-55-q01=a
// BIMODAL: es-u5-55-q02=a
// BIMODAL: es-u5-55-q03=a
// BIMODAL: es-u5-57-q01=a
// BIMODAL: es-u5-57-q02=a
// BIMODAL: es-u5-58-q01=a
// BIMODAL: es-u5-58-q02=a
// BIMODAL: es-u5-58-q03=a
// BIMODAL: es-u5-59-q01=a
// BIMODAL: es-u5-59-q02=a
// BIMODAL: es-u5-59-q03=a
// BIMODAL: es-u5-59-q04=a
// BIMODAL: es-u5-59-q05=a
// BIMODAL: es-u5-59-q06=a
// BIMODAL: es-u5-510-q01=a
// BIMODAL: es-u5-510-q02=a
// BIMODAL: es-u5-510-q03=a
// BIMODAL: es-u5-510-q04=a
// BIMODAL: es-u5-510-q05=a
// BIMODAL: es-u5-511-q01=a
// BIMODAL: es-u5-511-q02=b
// BIMODAL: es-u5-512-q01=a
// BIMODAL: es-u5-512-q02=a
// BIMODAL: es-u5-512-q03=b
// BIMODAL: es-u5-512-q04=a
// BIMODAL: es-u5-513-q01=a
// BIMODAL: es-u5-513-q02=a
// BIMODAL: es-u5-513-q03=a
// BIMODAL: es-u5-513-q04=a
// BIMODAL: es-u5-514-q02=a
// BIMODAL: es-u5-514-q03=a
// BIMODAL: es-u5-514-q04=b
// Earth Systems 3209, Unit 5: Earth Resources: Real Life Applications.
// Sources: NL public exams June/August 2006-2009 and the Dr Dean sample final
// (items carried verbatim, house fixes only, keys re-verified against the
// grading standards and marked copies); the Woodland workbook Unit 5
// (reviewed only to gauge the expected depth and range of treatment;
// all items written new for this app); fresh items authored to the
// curriculum guide elaborations
// for the indicators the exams reach thinly or not at all (EA12.5.2, EA12.5.3,
// EA12.5.11, EA12.5.12) and for EA12.10.1, a class C indicator with no
// item-shaped source. EA12.5.6 is served by dual-tagged Unit 1 spheres
// entries (see bank-u1.js) plus one dual-tagged CR in this file. Unit 5 is
// final-course scope only: no postMid or preFinal flags.

// EA12.5.1 Describe the importance of minerals and mineral exploration at the local, provincial, national and global levels
// Source: June 2006 public exam, item 45.
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: es-u5-51-q09
// CONTEXT: es-u5-51-q11
// CONTEXT: es-u5-51-q18
// CONTEXT: es-u5-51-q19
// CONTEXT: es-u5-52-q05
// CONTEXT: es-u5-59-q05
// CONTEXT: es-u5-512-q02
// CONTEXT: es-u5-514-q04
// CONTEXT: es-u5-cr-q09
// CONTEXT: es-u5-cr-q15
E("es-u5-51-q01",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which is directly associated with hydrothermal activity?","native copper",["crude oil","placer gold","rock gypsum"],"Hydrothermal activity, hot mineral-rich water moving through cracks in rock, deposits native copper as the fluids cool and the metal precipitates out of solution.",{});}]),["Hot water moving through rock carries dissolved metals."]);

// Source: June 2006 public exam, item 46.
E("es-u5-51-q02",5,["EA12.5.1"],1,"var",varset([function(){return mcq("What property of gold enables it to form placer deposits?","high density",["high hardness value","low density","low hardness value"],"Gold is far denser than the sediment around it, so running water cannot carry it far; it settles out of the current and concentrates in placer deposits where the water slows.",{});}]),["Think about why gold sinks while sand is carried away."]);

// Source: June 2006 public exam, item 49.
E("es-u5-51-q03",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which mineral is correctly matched with its economic use?","barite: drilling mud",["galena: cement","pyrite: copper wire","sphalerite: lead pipe"],"Barite is a dense mineral that is ground up and added to drilling mud to increase its weight. Galena is the ore of lead, pyrite is an iron sulfide, and sphalerite is the ore of zinc, so none of those pairings is correct.",{});}]),["One mineral is named for its use in drilling."]);

// Source: June 2007 public exam, item 46.
E("es-u5-51-q04",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which mineral is correctly matched with its economic use?","galena: lead pipe",["barite: copper wire","pyrite: copper wire","sphalerite: lead pipe"],"Galena is the chief ore of lead, so it pairs with lead pipe. Barite is used in drilling mud rather than in wire, pyrite is an iron sulfide, and sphalerite is the ore of zinc.",{});}]),["One option names the main ore of lead."]);

// Source: June 2007 public exam, item 51.
E("es-u5-51-q05",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which mineral concentrates in Earth’s crust due to placer deposits?","gold",["bauxite","halite","hematite"],"Gold's high density lets it settle out of moving water and concentrate in placer deposits in streambeds, unlike the lighter or chemically deposited minerals listed.",{});}]),["Placer deposits collect heavy minerals from running water."]);

// Source: June 2008 public exam, item 47.
E("es-u5-51-q06",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which is the correct match for a mineral and its economic use?","bauxite (Al(OH)3·H2O): aluminum",["chalcopyrite (CuFeS2): plastics","fluorite (CaF2): cement","hematite (Fe2O3): copper"],"Bauxite is the principal ore from which aluminum is extracted. Chalcopyrite is an ore of copper and hematite is an ore of iron, so those pairings fail, and fluorite is not the mineral paired with cement.",{});}]),["One mineral is the ore of a lightweight metal."]);

// Source: June 2008 public exam, item 50.
E("es-u5-51-q07",5,["EA12.5.1"],1,"var",varset([function(){return mcq("What type of mineral deposit concentrates copper in a vein system?","hydrothermal",["magmatic","placer","residual"],"Copper concentrated in a vein system was deposited by hydrothermal fluids: hot water dissolved the metal, carried it through cracks in the rock, and precipitated it in veins as the fluid cooled.",{});}]),["Veins are filled by minerals precipitating from hot water."]);

// Source: August 2006 public exam, item 49.
E("es-u5-51-q08",5,["EA12.5.1"],2,"var",varset([function(){var q=mcq("What type of mineral deposit will form at the locations indicated by letter “A” in the diagram below?","hydrothermal",["magmatic","pegmatitic","placer"],"The letter A marks the branching veins in the fractured rock above the intrusion. Hot fluids heated by the intrusion dissolved metals and precipitated them in those cracks, which is a hydrothermal deposit.",{});q.figure="<img src=\"banks/earth-3209/assets/u5-51-aug06-49.png\" alt=\"Cross-section of a speckled magma body intruding layered sedimentary rock. Dark branching veins extend upward from the top of the intrusion into the fractured sedimentary layers above it, and two arrows from the letter A at the left point to the veins.\">";return q;}]),["The arrows point to veins in cracked rock above a hot intrusion."]);

// Source: August 2006 public exam, item 50.
E("es-u5-51-q09",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which resource is present at the Voisey’s Bay site in Labrador?","nickel",["asbestos","crude oil","iron"],"Voisey's Bay in Labrador is a nickel deposit, with copper and cobalt, and is one of the most significant nickel finds in the world.",{});}]),["The site is a famous sulfide deposit on the Labrador coast."]);

// Source: August 2007 public exam, item 45.
E("es-u5-51-q10",5,["EA12.5.1"],2,"var",varset([function(){return mcq("Which type of mineral deposit would we expect to be forming at the present day Mid-Atlantic ridge?","hydrothermal",["evaporite","placer","residual"],"At a mid-ocean ridge, seawater circulates through hot new crust, dissolves metals from the rock, and precipitates them as the fluid vents and cools, so hydrothermal deposits are forming at the Mid-Atlantic Ridge today.",{});}]),["Hot seawater circulates through the new crust at a ridge."]);

// Source: August 2008 public exam, item 48.
E("es-u5-51-q11",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which elements are currently being mined at Voisey’s Bay, Labrador?","copper and nickel",["lead and gold","magnesium and silver","zinc and aluminum"],"The Voisey's Bay mine in Labrador produces nickel and copper, with cobalt, from its massive sulfide deposit.",{});}]),["The deposit is a nickel sulfide ore body."]);

// Source: August 2008 public exam, item 49.
E("es-u5-51-q12",5,["EA12.5.1"],1,"var",varset([function(){return mcq("What mineral is the main source of iron?","hematite",["bauxite","galena","sphalerite"],"Hematite, an iron oxide, is the main ore mineral of iron. Galena is the ore of lead and sphalerite the ore of zinc.",{});}]),["The mineral's chemical formula contains iron and oxygen."]);

// Source: August 2009 public exam, item 43.
E("es-u5-51-q13",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which process will produce mineral deposits from enriched hot fluids?","hydrothermal",["evaporite","placer","residual"],"Mineral deposits precipitated from enriched hot fluids moving through rock are hydrothermal deposits: the fluids dissolve metals while hot and deposit them as they cool.",{});}]),["The fluids are hot and carry dissolved metals."]);

// Source: August 2006 public exam, item 46.
E("es-u5-51-q14",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which mineral is the main source of zinc?","sphalerite",["galena","gypsum","hematite"],"Sphalerite, a zinc sulfide, is the main ore mineral of zinc; galena is the corresponding ore of lead.",{});}]),["The mineral is a zinc sulfide."]);

// Source: June 2009 public exam, item 48.
E("es-u5-51-q15",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which native element is paired correctly with its economic use?","graphite: pencils",["copper: fertilizers","diamond: lubricants","silver: cements"],"Graphite is the soft native form of carbon used as pencil lead. Diamond, the other native carbon, is an abrasive rather than a lubricant, and neither copper nor silver pairs with the use listed beside it.",{});}]),["One element is soft enough to leave a mark on paper."]);

// Source: June 2009 public exam, item 51.
E("es-u5-51-q16",5,["EA12.5.1"],1,"var",varset([function(){return mcq("Which rock is paired with the correct economic use?","granite: counter tops",["basalt: wall board","gypsum: roof shingles","marble: paint"],"Granite is hard, durable and takes a polish, which makes it a standard material for counter tops. Gypsum is the wall board material, not a roofing material.",{});}]),["One rock is valued for being hard and polishable."]);

// Source: Sample final exam, item 65.
E("es-u5-51-q17",5,["EA12.5.1"],2,"var",varset([function(){return mcq("Which process produces copper mineralization in veins around granitic intrusions?","hydrothermal",["layered magmatic","metamorphism","placer"],"Copper mineralization in veins around a granitic intrusion is the work of hydrothermal fluids driven by the intrusion's heat, which dissolve copper from the rock and precipitate it in cracks as the fluids cool.",{});}]),["The intrusion's heat drives hot fluids through the surrounding rock."]);

// Source: Rewritten from the Woodland workbook, Unit 5, Economic Minerals.
E("es-u5-51-q18",5,["EA12.5.1"],1,"var",varset([function(){return mcq("In which location of Newfoundland and Labrador would an ore deposit containing nickel, copper, and cobalt be found?","Voisey’s Bay",["Baie Verte","Buchans","Labrador City"],"Voisey's Bay, on the coast of Labrador, hosts the nickel-copper-cobalt deposit. Labrador City mines iron ore, and Buchans and Baie Verte are known for other base metals without this nickel-copper-cobalt combination.",{});}]),["All four locations are real mining areas in the province."]);
// Source: Authored for this bank for EA12.5.1. Harvest item H-16 from the November 17, 2026 audit of the Earth Systems 2021 classroom folder; written new for this app, no source wording used.
E("es-u5-51-q19",5,["EA12.5.1"],1,"var",varset([function(){return mcq("For over sixty years, miners on Bell Island in Conception Bay extracted a red iron ore from workings that extended beneath the sea floor. Which mineral were they mining?","hematite",["chalcopyrite","magnetite","pyrite"],"The Bell Island mines worked hematite, the red iron oxide, from sedimentary beds that continue out under Conception Bay; the deposit was one of the province's major iron producers for much of the twentieth century. Magnetite is the iron ore mined in the Labrador trough, not on Bell Island.",{});}]),["The ore was red, the colour of this iron oxide's streak."]);

// EA12.5.2 Describe the evolution of extraction and the use of several resources obtained from the lithosphere
// Source: Sample final exam, item 66.
E("es-u5-52-q01",5,["EA12.5.2"],1,"var",varset([function(){return mcq("Which is an exploration technique?","seismic records",["cracking","floatation","reforming"],"Seismic records are an exploration technique: reflected sound waves are used to image rock layers below the surface before any drilling takes place. Cracking and reforming are petroleum refining methods, and floatation is an ore processing technique.",{});}]),["Exploration happens before anything is extracted."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.2.
E("es-u5-52-q02",5,["EA12.5.2"],1,"var",varset([function(){return mcq("An exploration crew records variations in Earth’s magnetic field across a survey grid to locate a buried ore body. Which exploration technique are they using?","magnetic survey",["geochemical sampling","gravity survey","seismic surveying"],"A magnetic survey measures variations in Earth's magnetic field caused by magnetic minerals in the buried rock, and the pattern of variations can outline an ore body before any drilling is done.",{});}]),["The crew is measuring a field produced by magnetic minerals."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.2.
E("es-u5-52-q03",5,["EA12.5.2"],2,"var",varset([function(){return mcq("An ore body lies several hundred metres below the surface, too deep for surface excavation to reach it economically. Which type of mining would be used to extract it?","underground mining, reached by shafts sunk down to the deposit",["open pit mining, worked from a terraced excavation at the surface","placer mining, worked by washing loose sediment at the surface","surface extraction, worked by stripping the deposit layer by layer"],"Deep deposits are extracted from underground mines, which are accessed through shafts and tunnels. Underground mining disturbs less surface soil and vegetation than open pit mining, but it is more costly and less safe.",{});}]),["The depth of the deposit decides the mine type."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.2.
E("es-u5-52-q04",5,["EA12.5.2"],2,"var",varset([function(){return mcq("During exploration, a company drills a series of narrow holes and examines the cylinders of rock brought up from each hole. What is the main purpose of examining these drill cores?","to observe the rock layers and judge the quality of the ore below the surface",["to measure the magnetic field produced by the buried rock layers","to refine the petroleum contained in the rock into usable fractions","to remove the ore from the deposit a small amount at a time"],"Drill cores give geologists a direct sample of the rock below the surface: the layers can be identified and logged, and the amount of ore mineral in the core shows whether the deposit is worth developing.",{});}]),["The cores are a sample of what lies underground."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.2.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. A permeable reservoir folded into an arch under an impermeable seal is the taught geometry of a petroleum trap; the other options fail on their face.
// LEVELBASIS: es-u5-52-q05=recognition of the taught petroleum-trap geometry
E("es-u5-52-q05",5,["EA12.5.2"],2,"var",varset([function(){return mcq("Seismic records and drill cores from an offshore site show a permeable sandstone layer folded into an arch and sealed above by impermeable shale. Which conclusion is best supported by this evidence?","The structure could trap petroleum and is a promising target for an exploration well",["No petroleum exploration is worthwhile because the reservoir rock is folded","The sandstone is an ore body that should be extracted by open pit mining","The site is ready for petroleum refining to begin immediately"],"A folded, permeable reservoir layer sealed by impermeable cap rock is the geometry of a petroleum trap: petroleum migrating through the sandstone would collect at the crest of the arch and be held there by the shale. The evidence justifies drilling an exploration well to test it.",{});}]),["Put the exploration evidence together: reservoir, seal and structure."]);

// EA12.10.1 Analyse and describe examples where technologies were developed based on scientific understanding
// Source: Authored for this bank from the curriculum guide's elaboration of EA12.10.1, Core Lab #7: Seismic Reflection Imaging.
E("es-u5-101-q01",5,["EA12.10.1"],2,"var",varset([function(){return mcq("Survey crews send sound waves into the ground and record the echoes that return from boundaries between rock layers, building a picture of the structures below the surface. Which technology, developed from the scientific understanding of how seismic waves behave, is being used?","seismic reflection imaging",["geologic mapping","gravity surveying","heap leaching"],"Seismic reflection imaging applies the understanding that seismic waves reflect off boundaries between rock layers. Timing the returning echoes builds an image of the subsurface, which geoscientists use to identify structures such as possible oil traps before drilling.",{});}]),["The picture is built from reflected waves."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.10.1, Core Lab #6: Geologic Mapping and Cross-Sections.
E("es-u5-101-q02",5,["EA12.10.1"],2,"var",varset([function(){return mcq("A geologist combines surface mapping with drill core records to construct a cross-section of an area, and a company uses the cross-section to predict where a gold-bearing layer continues below ground and where to drill next. The cross-section technique works because it applies","scientific understanding of how rock layers form, fold and fault over time",["chemical processing used to separate gold from the rock that contains it","satellite imagery of the vegetation covering the surface of the area","seismic travel times measured from earthquakes on the other side of Earth"],"Constructing a geologic cross-section from mapping and drill cores applies the scientific understanding of how rock layers are laid down and later folded and faulted, so the layers seen at the surface and in the cores can be projected into the ground between and beyond the drill sites.",{});}]),["The prediction rests on knowing how layers behave underground."]);
// Source: Authored for this bank for EA12.10.1. Harvest item H-18 from the November 17, 2026 audit of the Earth Systems 2021 classroom folder; written new for this app, no source wording used.
E("es-u5-101-q03",5,["EA12.10.1"],2,"var",varset([function(){return mcq("After a well is drilled, instruments are lowered into the hole on a cable to measure the properties of the rock layers it passes through. A gamma-ray log from one well clearly separates its shale layers from its sandstone layers. What is the main purpose of well logging of this kind?","to identify rock layers below the surface and find zones that may hold petroleum",["to remove samples of each rock layer so they can be tested in a surface laboratory","to measure the pressure of the petroleum so the flow rate of the well can be set","to seal off the rock layers that contain water so they cannot flood the well"],"Well logging lowers measuring instruments into a drill hole and records how properties such as natural radioactivity change with depth. Shale is naturally more radioactive than sandstone, so a gamma-ray log separates the two. The log as a whole identifies the layers underground and picks out porous zones that could hold petroleum, which guides the decisions made about the well.",{});}]),["The instruments measure the layers in place; nothing is brought up but data."]);

// EA12.5.3 Describe the various processes used to separate and process minerals from their ores
// Source: Sample final exam, item 67.
E("es-u5-53-q01",5,["EA12.5.3"],1,"var",varset([function(){return mcq("Which separation technique uses a liquid percolating through ore to dissolve valuable minerals?","heap leaching",["column distillation","gravity separation","magnetic separation"],"Heap leaching places ore in a heap on impermeable material and irrigates it with a liquid that percolates through the heap, dissolving the valuable minerals so they can be collected as the liquid drains out.",{});}]),["The liquid soaks down through a pile of ore."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.3.
E("es-u5-53-q02",5,["EA12.5.3"],1,"var",varset([function(){return mcq("In the floatation method of processing ore, ground ore is mixed with water, oil and chemicals, and air bubbles are passed through the mixture. What happens to the valuable minerals?","They attach to the bubbles, float to the top, and are skimmed off",["They dissolve into the water and are recovered by evaporating it","They melt at high temperature and are poured off from the top","They settle to the bottom because they are the densest material present"],"In floatation, the ground ore is mixed with water, oil and chemicals and air bubbles are forced through the mixture. The valuable minerals attach to the bubbles, float to the top, and are skimmed off for further treatment.",{});}]),["The name of the method describes what the minerals do."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.3.
E("es-u5-53-q03",5,["EA12.5.3"],2,"var",varset([function(){return mcq("A processing plant feeds ground ore into a pulsating body of water. The heavy material settles while the lighter material is washed away. Which technique is being used?","gravity separation",["floatation","heap leaching","hydromet"],"Gravity separation passes the ground ore through a pulsating body of water so that the heavy material settles out and the remaining material, with its lower density, is washed away by the water.",{});}]),["The separation depends on how heavy the particles are."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.3.
E("es-u5-53-q04",5,["EA12.5.3"],2,"var",varset([function(){return mcq("Which ore processing technique separates valuable minerals by oxidation and acid leaching?","hydromet",["floatation","gravity separation","pyromet"],"Hydromet separates valuable minerals from their ores using oxidation and acid leaching. Pyromet uses heat instead, and floatation and gravity separation are physical methods that use bubbles and water.",{});}]),["The technique is chemical rather than physical."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.3.
E("es-u5-53-q05",5,["EA12.5.3"],1,"var",varset([function(){return mcq("Pyromet processes ore by using","heat, so materials separate by density and the valuable minerals can be removed",["a liquid percolating through a heap of ground ore on an impermeable base","a pulsating body of water that settles the heaviest material first","bubbles of air in a mixture of water, oil and chemicals"],"Pyromet uses heat to process the ore, separating the materials by density so that the desired minerals can be removed.",{});}]),["The prefix of the technique name means fire."]);

// EA12.5.4 Define petroleum and be aware of how it is mined and processed in various areas of the world
// Source: August 2007 public exam, item 46.
E("es-u5-54-q01",5,["EA12.5.4"],1,"var",varset([function(){return mcq("Which resource group consists of fossil fuels?","coal, petroleum, tar sands, natural gas",["coal, biomass, timber, charcoal","petroleum, uranium, hydroelectric, tar sands","solar, wind, tidal, geothermal"],"Coal, petroleum, tar sands and natural gas are all fossil fuels: hydrocarbon resources formed from ancient organic matter buried in the Earth.",{});}]),["Fossil fuels all formed from ancient organic matter."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.4.
E("es-u5-54-q02",5,["EA12.5.4"],1,"var",varset([function(){return mcq("Hydrocarbons are chemical compounds made up of","hydrogen and carbon atoms",["carbon and oxygen atoms","hydrogen and nitrogen atoms","hydrogen and oxygen atoms"],"By definition, hydrocarbons contain only hydrogen and carbon. Methane, ethane, propane and butane are all hydrocarbons.",{});}]),["The name of the compound class joins its two elements."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.4.
E("es-u5-54-q03",5,["EA12.5.4"],1,"var",varset([function(){return mcq("Petroleum is best described as","a naturally occurring flammable liquid mixture of hydrocarbons found below Earth’s surface",["a gas released when organic matter decays at the surface in swamps","a refined product manufactured from minerals in a distillation column","a solid hydrocarbon deposit extracted from underground seams"],"Petroleum is a naturally occurring flammable liquid found in geologic formations below Earth's surface and composed of a complex mixture of hydrocarbons; it is also called crude oil. The solid deposit in the third distractor describes coal.",{});}]),["Petroleum is also called crude oil."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.4.
E("es-u5-54-q04",5,["EA12.5.4"],2,"var",varset([function(){return mcq("A natural gas deposit consists predominantly of methane. The deposit is referred to as","dry gas",["crude gas","liquid gas","wet gas"],"Natural gas that is predominantly methane is referred to as dry gas. Mixtures richer in the heavier hydrocarbons, such as ethane, propane and butane, are the wet gases.",{});}]),["Methane alone makes the gas the 'dry' kind."]);

// EA12.5.5 Explain why petroleum forms mainly from the remains of microscopic organisms
// Source: Sample final exam, item 68.
E("es-u5-55-q01",5,["EA12.5.5"],2,"var",varset([function(){return mcq("Which two factors are most essential for the formation of petroleum?","organic matter; anaerobic conditions",["granular sediments; low temperatures","inorganic matter; low pressure","silicate minerals; aerobic conditions"],"Petroleum begins with abundant organic matter, the remains of microscopic marine organisms. Anaerobic, oxygen-free conditions are essential because they prevent that organic matter from decaying completely, preserving it so that burial, heat and pressure can convert it to petroleum.",{});}]),["One factor supplies the starting material; the other preserves it."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.5.
E("es-u5-55-q02",5,["EA12.5.5"],1,"var",varset([function(){return mcq("The organic matter from which petroleum forms comes mainly from","microscopic marine plants and animals in ancient oceans",["dinosaurs and other large marine reptiles","forests buried by advancing continental glaciers","large land plants that grew in coastal swamps"],"Petroleum forms from microscopic marine organisms, the zooplankton and phytoplankton whose remains settled into ocean sediments. The large land plants of coastal swamps are the source material for coal instead.",{});}]),["The organisms were tiny and lived in the sea."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.5.
E("es-u5-55-q03",5,["EA12.5.5"],2,"var",varset([function(){return mcq("Which pair of conditions most favours the preservation of organic matter so that petroleum can eventually form?","anaerobic conditions and rapid burial by fine-grained sediment",["anaerobic conditions and slow burial by coarse-grained sediment","oxygen-rich conditions and rapid burial by fine-grained sediment","oxygen-rich conditions and slow burial by coarse-grained sediment"],"Two things preserve the organic matter: anaerobic conditions, so it is not broken down by decay, and rapid sedimentation by fine-grained material, which buries it quickly and seals it away from oxygen.",{});}]),["Preservation needs no oxygen and a quick, fine-grained cover."]);

// EA12.5.7 Describe the relationship between kerogen and petroleum
// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.7.
E("es-u5-57-q01",5,["EA12.5.7"],1,"var",varset([function(){return mcq("Kerogen is best defined as","a mixture of organic matter in sediments from which petroleum is released",["a liquid petroleum product collected at the top of a distillation column","a type of cap rock that seals petroleum inside a reservoir rock","the solid residue left over after petroleum has been refined"],"Kerogen is the mixture of organic matter in sediments from which petroleum is released as burial, heat and pressure act on it over time.",{});}]),["Kerogen is what petroleum comes out of."]);

// Source: Sample final exam, item 70.
E("es-u5-57-q02",5,["EA12.5.7"],2,"var",varset([function(){return mcq("Kerogen is transformed into crude oil through the process of maturation, which requires","deep burial, high temperature, high pressure",["deep burial, low temperature, high pressure","shallow burial, low temperature, low pressure","shallow burial, high temperature, low pressure"],"Kerogen matures into crude oil during deep burial, where high temperature and high pressure drive the chemical changes. The oil released then migrates upward until it is trapped.",{});}]),["Maturation happens deep underground."]);

// EA12.5.8 Arrange, in order, three phases involved in the formation of petroleum
// Source: Sample final exam, item 69.
E("es-u5-58-q01",5,["EA12.5.8"],1,"var",varset([function(){return mcq("Which is the correct order of phases in the formation of petroleum?","diagenesis → catagenesis → metagenesis",["catagenesis → diagenesis → metagenesis","diagenesis → metagenesis → catagenesis","metagenesis → catagenesis → diagenesis"],"The phases run in order of increasing burial, temperature and pressure: diagenesis first, then catagenesis, then metagenesis.",{});}]),["Burial deepens as the phases advance."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.8.
E("es-u5-58-q02",5,["EA12.5.8"],2,"var",varset([function(){return mcq("During catagenesis, deeper burial increases the temperature and pressure acting on kerogen, and the kerogen releases","petroleum, first oil and then gas",["kerogen fragments and solid coal","methane only, as the final hydrocarbon product","methane, carbon dioxide and water only"],"In catagenesis the increasing temperature and pressure release petroleum from the kerogen, first oil and then gas. Methane alone is the product of the later metagenesis phase, while methane, carbon dioxide and water are what diagenesis leaves behind in the kerogen stage.",{});}]),["Catagenesis is the middle phase, and oil comes before gas."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.8.
E("es-u5-58-q03",5,["EA12.5.8"],1,"var",varset([function(){return mcq("Which hydrocarbon is the only one released during the metagenesis phase of petroleum formation?","methane",["butane","crude oil","propane"],"At the highest temperatures and pressures of metagenesis, close to the onset of metamorphism, the only hydrocarbon released is methane, as natural gas.",{});}]),["Metagenesis is the last and hottest phase."]);

// EA12.5.9 Explain the characteristics of a rock which make it suitable as a petroleum source, reservoir and cap
// Source: June 2006 public exam, item 51.
E("es-u5-59-q01",5,["EA12.5.9"],1,"var",varset([function(){return mcq("Which rock type would be best suited as a cap rock in an oil reservoir?","shale",["dolomite","limestone","sandstone"],"Shale is fine-grained and impermeable, so it seals a reservoir and keeps the petroleum from migrating up and escaping. Sandstone, limestone and dolomite are porous rocks that serve as reservoirs instead.",{});}]),["A cap rock must not let petroleum pass through it."]);

// Source: August 2009 public exam, item 46.
E("es-u5-59-q02",5,["EA12.5.9"],1,"var",varset([function(){return mcq("In order to prevent oil from escaping to the surface, a cap rock must be","impermeable",["igneous","permeable","porous"],"A cap rock must be impermeable so that the petroleum beneath it cannot migrate through it and escape to the surface. Porosity and permeability are the properties wanted in the reservoir rock below it.",{});}]),["The cap's job is to block movement."]);

// Source: August 2007 public exam, item 49.
E("es-u5-59-q03",5,["EA12.5.9"],2,"var",varset([function(){return mcq("Which characteristics are necessary for a good petroleum reservoir rock?","high porosity, high permeability",["high porosity, low permeability","low porosity, high permeability","low porosity, low permeability"],"A reservoir rock must store petroleum and let it flow to a well: high porosity provides the storage space between grains, and high permeability means the pores are connected so the petroleum can move through the rock. (House fix: the source printed 'permeabilty'; the standard spelling is 'permeability'.)",{});}]),["The rock must both hold the oil and let it move."]);

// Source: Sample final exam, item 71.
E("es-u5-59-q04",5,["EA12.5.9"],1,"var",varset([function(){return mcq("Why is sandstone considered a good reservoir rock for petroleum?","It is both porous and permeable.",["It has interlocking crystals.","It is composed of organic material.","It is smooth and polished."],"Sandstone's grains leave connected pore spaces, giving it both the porosity to store petroleum and the permeability to let it flow. Granite and quartzite are dense and tight, and shale is effectively impermeable.",{});}]),["A reservoir rock needs storage space and connected pores."]);

// Source: August 2008 public exam, item 51.
E("es-u5-59-q05",5,["EA12.5.9"],1,"var",varset([function(){return mcq("In which geologic formation are the Hibernia oil and gas deposits to be found?","sedimentary",["igneous","metamorphic","unconsolidated"],"The Hibernia oil and gas deposits offshore Newfoundland occur in sedimentary rock, the sandstone reservoirs of the Jeanne d'Arc Basin. Petroleum source, reservoir and cap rocks are all sedimentary.",{});}]),["Petroleum systems are built from one rock family."]);

// Source: June 2007 public exam, item 12.
E("es-u5-59-q06",5,["EA12.5.9"],2,"var",varset([function(){return mcq("Oil spills can be harmful to the environment, mainly the water system. Which will prevent an oil spill from contaminating the ground water?","a layer of shale at the surface",["a layer of sandstone at the surface","coarse gravel deposited at the surface","thick vegetation at the surface"],"Shale is impermeable, so a shale layer at the surface forms a barrier that keeps spilled oil from soaking down into the groundwater. Sandstone and gravel are porous and permeable and would let the oil pass through.",{});}]),["The barrier rock is the one oil cannot soak through."]);

// EA12.5.10 Identify the traps which result in petroleum accumulations of economic size
// Source: June 2008 public exam, item 49.
E("es-u5-510-q01",5,["EA12.5.10"],2,"var",varset([function(){var q=mcq("The diagram below shows the accumulation of petroleum in a trap. What type of trap is this?","anticline",["fault","salt dome","stratigraphic"],"The reservoir layer is folded into an arch, an anticline, and gas, oil and water have collected at the crest of the arch under the impermeable shale, in order of increasing density.",{});q.figure="<img src=\"banks/earth-3209/assets/u5-510-jun08-49.png\" alt=\"Cross-section of folded rock layers. A sandstone layer arches upward in a fold and contains three stacked bands labelled, from top to bottom, Gas, Oil and Water. The legend identifies sand and gravel at the surface, shale layers surrounding the fold, and sandstone as the fluid-bearing layer.\">";return q;}]),["The reservoir layer is folded upward into an arch."]);

// Source: Sample final exam, item 72.
E("es-u5-510-q02",5,["EA12.5.10"],1,"var",varset([function(){return mcq("Which type of trap generally forms in a simple fold?","anticline",["fault","salt dome","stratigraphic"],"A simple fold that arches upward is an anticline, and petroleum migrating through the reservoir layer collects at the crest of the arch, held down by the cap rock.",{});}]),["The fold arches upward."]);

// Source: Sample final exam, item 73.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Read the dropped block in the figure as a normal fault, then tension and fault trap: the taught figure reading.
// LEVELBASIS: es-u5-510-q03=the taught fault-trap figure reading
E("es-u5-510-q03",5,["EA12.5.10"],2,"var",varset([function(){var q=mcq("Which type of force and trap are represented in the diagram below?","tensional: fault",["compressional: salt dome","compressional: stratigraphic","tensional: anticline"],"In the diagram the layers are cut by a fault and the block on the right has dropped down relative to the block on the left, which is the offset of a normal fault. Normal faults are produced by tensional forces pulling the crust apart, so the trap shown is a fault trap formed by tension.",{});q.figure="<img src=\"banks/earth-3209/assets/u5-510-final-73.png\" alt=\"Cross-section of three tilted parallel rock layers cut by a diagonal fault. The layers on the right side of the fault sit lower than the matching layers on the left, so each layer is offset downward to the right.\">";return q;}]),["Work out the fault type from which side moved down."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.10.
E("es-u5-510-q04",5,["EA12.5.10"],1,"var",varset([function(){return mcq("Which type of petroleum trap forms when a buried salt mass flows upward and arches the rock layers above it?","salt dome trap",["anticline trap","fault trap","stratigraphic trap"],"A rising mass of salt pushes up and deforms the layers above it, creating a salt dome trap: petroleum collects in the arched reservoir rock around and above the salt, sealed by impermeable layers.",{});}]),["The trap is named for the material that rises."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.10.
E("es-u5-510-q05",5,["EA12.5.10"],2,"var",varset([function(){return mcq("A porous limestone reef that formed in an ancient sea is buried beneath impermeable shale and is found to hold petroleum. Which type of trap is this?","stratigraphic trap",["anticline trap","fault trap","salt dome trap"],"This is a stratigraphic trap: the petroleum is held in a buried reef body that is sealed by the impermeable rock around it, rather than in a fold, a fault offset, or a salt structure. The curriculum guide treats stratigraphic traps through this limestone reef type.",{});}]),["No folding or faulting made this trap; the rock body itself did."]);

// EA12.5.11 Explain the relationship between the density of petroleum, gas and water and their distribution in a reservoir rock
// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.11.
E("es-u5-511-q01",5,["EA12.5.11"],1,"var",varset([function(){return mcq("In a petroleum reservoir, gas, oil and water are arranged from top to bottom in which order?","gas, oil, water",["gas, water, oil","oil, gas, water","water, oil, gas"],"The fluids separate by density inside the reservoir: water is denser than oil, and oil is denser than gas, so gas collects at the top, oil in the middle, and water at the bottom.",{});}]),["The least dense fluid rises to the top."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.11.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The gas, oil, water order down a well is the one taught principle of density sorting in a reservoir.
// LEVELBASIS: es-u5-511-q02=the taught density-sorting principle for reservoir fluids
E("es-u5-511-q02",5,["EA12.5.11"],2,"var",varset([function(){return mcq("A well drilled down through a petroleum trap passes through gas first, then oil, and finally water as the hole deepens. Which statement best explains this sequence?","The fluids separate by density inside the reservoir: gas is the least dense and collects at the top, while water is the most dense and settles at the bottom",["Pressure increases with depth and compresses the deepest fluid in the reservoir into water","The fluids were deposited in that order as the reservoir rock formed grain by grain","The oil dissolved the gas above it and pushed the water down by chemical reaction"],"Water is denser than oil and oil is denser than gas, so the three fluids sort themselves by density inside the reservoir rock. A drill working downward therefore encounters the least dense fluid, gas, first, and the most dense, water, last.",{});}]),["Compare the densities of the three fluids."]);

// EA12.5.12 Explain how the extraction of the immobile hydrocarbons coal and tar sands, differ from the extraction of oil and natural gas
// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.12.
E("es-u5-512-q01",5,["EA12.5.12"],1,"var",varset([function(){return mcq("What are the two main means of extracting petroleum from Earth?","drilling and surface extraction",["drilling and refining","seismic surveying and drilling","surface extraction and cracking"],"Petroleum is extracted in two main ways: by drilling, as at conventional wells and the offshore fields, and by surface extraction, the open pit mining used for the Alberta oil sands. Refining methods such as cracking come after extraction.",{});}]),["One method reaches deep deposits; the other mines at the surface."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.12.
E("es-u5-512-q02",5,["EA12.5.12"],2,"var",varset([function(){return mcq("The petroleum in Alberta’s oil sands is recovered mainly by surface extraction rather than by drilling into a trap. Why?","The petroleum lies in loose, unconsolidated sediment close to the surface",["Surface extraction is the only method permitted for petroleum in Canada","The oil sands contain no reservoir rock for a drill to penetrate","The petroleum there is under such high pressure that drilling is unsafe"],"The oil sands hold petroleum in loose sediment near the surface, so the deposit is mined by surface extraction in open pits. Where hydrocarbons are too thick to flow, steam injection can be used to make them mobile enough to recover.",{});}]),["Depth and the state of the sediment decide the method."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.12.
E("es-u5-512-q03",5,["EA12.5.12"],2,"var",varset([function(){return mcq("When a drill first taps a newly discovered petroleum trap, some of the petroleum flows out without any pumping. This happens because","part of the petroleum in the trap is under natural pressure, which is released when the trap is tapped",["groundwater below the reservoir pushes all of the petroleum upward","the drill bit heats the petroleum and lowers its viscosity","the petroleum expands permanently once it is exposed to air"],"A proportion of the petroleum in a trap is under natural pressure, and when the trap is tapped by a drill that pressure drives some of the petroleum out. The rest is drawn out by other techniques, such as pumping water into the ground to force it out.",{});}]),["The trap is pressurized, like a shaken bottle of soda."]);
// Source: Authored for this bank for EA12.5.12. Harvest item H-17 from the November 17, 2026 audit of the Earth Systems 2021 classroom folder; written new for this app, no source wording used.
E("es-u5-512-q04",5,["EA12.5.12"],2,"var",varset([function(){return mcq("Natural gas is trapped in the tiny pore spaces of a deep shale formation and cannot flow to a well on its own. Which extraction method releases the gas by cracking the shale?","hydraulic fracturing, pumping fluid at high pressure to crack the rock",["surface extraction, removing the rock in an open pit to reach the gas","steam injection, heating the rock until the trapped gas expands and flows","solution mining, dissolving the rock so the gas can be pumped out"],"Shale is effectively impermeable: its pores are so small and poorly connected that gas cannot flow through it to a well. In hydraulic fracturing, fluid is pumped down the well at a pressure high enough to crack the shale, and the fractures give the gas pathways to reach the well. Surface extraction can only work where the resource lies near the surface, and steam injection is the method used to mobilize thick petroleum in the oil sands.",{});}]),["The rock itself has to be cracked before anything can flow."]);

// EA12.5.13 Describe the processes involved in refining petroleum
// Source: Sample final exam, item 74.
E("es-u5-513-q01",5,["EA12.5.13"],1,"var",varset([function(){return mcq("Which refining method uses heat, pressure and catalysts to rearrange compounds?","reforming",["cracking","distillation","filtration"],"Reforming uses heat, pressure and catalysts to transform, or rearrange, petroleum compounds into different, more useful ones.",{});}]),["The method rearranges the compounds rather than separating them."]);

// Source: Sample final exam, item 75.
E("es-u5-513-q02",5,["EA12.5.13"],2,"var",varset([function(){var q=mcq("In the refining of petroleum, liquids with the lowest boiling points would be collected at which location of the distillation column?","A",["B","C","D"],"The column is coolest at the top, so the hydrocarbons with the lowest boiling points stay vapour longest, rise the highest, and are collected at the top outlet, location A.",{});q.figure="<img src=\"banks/earth-3209/assets/u5-513-final-75.png\" alt=\"A distillation column drawn as a tall vertical tower with a series of trays. Petroleum enters through a pipe low on the tower. Four outlet pipes on the right side are labelled from top to bottom A, B, C and D, with A nearest the top of the column.\">";return q;}]),["Vapours rise higher in the column the lower their boiling point."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.13.
E("es-u5-513-q03",5,["EA12.5.13"],1,"var",varset([function(){return mcq("Distillation separates the hydrocarbons in petroleum into fractions based on differences in their","boiling points",["densities","melting points","viscosities"],"In distillation, petroleum is heated and its fractions condense at different heights in the column according to their boiling points, yielding products from gasoline to asphalt.",{});}]),["Each fraction condenses at its own temperature."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.13.
E("es-u5-513-q04",5,["EA12.5.13"],2,"var",varset([function(){return mcq("In the refining method called cracking,","large hydrocarbon molecules are broken down into smaller, more useful molecules",["hydrocarbon compounds are rearranged using heat, pressure and catalysts","petroleum fractions are separated according to their boiling points","valuable minerals are dissolved out of the ore by acid leaching"],"Cracking breaks large hydrocarbon molecules down into smaller ones that are in greater demand. Rearranging compounds with heat, pressure and catalysts is reforming, and separation by boiling point is distillation.",{});}]),["The method's name says what happens to the molecules."]);

// EA12.5.14 Evaluate the use of non-renewable Earth resources by considering all factors
// Source: June 2007 public exam, item 57.
E("es-u5-514-q01",5,["EA12.5.14"],1,"var",varset([function(){return mcq("Which of the following is a non-renewable resource?","iron ore",["fish","solar power","trees"],"Iron ore is a non-renewable resource: it forms over geologic time and is removed far faster than nature replaces it. Fish, trees and solar power all renew themselves on human timescales.",{});}]),["A non-renewable resource is gone for good once used."]);

// Source: August 2007 public exam, item 60.
E("es-u5-514-q02",5,["EA12.5.14"],1,"var",varset([function(){return mcq("Which is an essential characteristic of a renewable resource?","With careful management it will last forever.",["A large portion is easily accessible.","It can be used by everyone.","It was formed in the distant past."],"A renewable resource regenerates and replenishes itself through natural processes, so with careful management it can last indefinitely. A resource that is gone once it is extracted, however accessible it is, is non-renewable.",{});}]),["Renewable means nature replaces it."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.14.
E("es-u5-514-q03",5,["EA12.5.14"],2,"var",varset([function(){return mcq("Judging whether an Earth resource is being developed in a sustainable manner requires considering","economic, environmental, and social and cultural factors together",["economic factors only, since profit decides whether a project proceeds","environmental factors only, since other concerns lie outside Earth science","political factors only, since governments approve all resource projects"],"Sustainability in resource development includes sustainable economics, effects on the environment, and the political, social and cultural aspects of a project. The decisions made today about a non-renewable resource will impact the future, so all of these factors have to be weighed together.",{});}]),["Sustainability is broader than any single factor."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.5.14.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The key restates the taught definition of sustainable development; the distractors are its impossible extremes and eliminate themselves.
// LEVELBASIS: es-u5-514-q04=recognition of the taught sustainable-development definition
E("es-u5-514-q04",5,["EA12.5.14"],2,"var",varset([function(){return mcq("A company develops the Voisey’s Bay nickel deposit and ships concentrate to the Long Harbour processing facility. Which approach best reflects developing the resource in a sustainable manner?","Weighing the jobs and revenue the project creates against its environmental effects and its impacts on local communities, so that decisions made today do not compromise the future",["Delaying all development until the resource can be extracted at no financial cost","Maximizing the rate of extraction so the deposit is used up while prices are highest","Proceeding only if the project can operate with no environmental effects of any kind"],"Because the resource is non-renewable, the decisions made today will impact the future. Sustainable development weighs the economics of the project, its environmental effects, and its social and cultural impacts on communities together, rather than maximizing short-term extraction or demanding an impossible zero-impact operation.",{});}]),["Balance the economics, the environment and the people affected."]);

// Constructed response (marking schemes from the official grading standards
// and answer keys; diagram-sketch items are banked as describe tasks, the
// Unit 4 pattern, so every scheme point stays assessable in text form)
// Source: June 2007 public exam, item 63(i), 2 marks; marking points from the official grading standards.
E("es-u5-cr-q01",5,["EA12.5.1"],2,"var",varset([function(){return textq("Explain how economic minerals are concentrated in hydrothermal deposits.",["heated fluids dissolve metals from the rock they pass through","as the fluids cool in cracks, the metals precipitate and concentrate in veins"],"<b>Model answer:</b> Water is heated, usually by magma, and as it moves through hot rock it dissolves metals from the rock. When the fluid later cools, for example as it moves into cracks farther from the heat source, the dissolved metals precipitate out and are concentrated in veins in the rock.<br><br><b>Marking points (2 marks):</b> 1 mark for hot fluids dissolving metals as they pass through rock; 1 mark for the metals precipitating and concentrating in veins as the fluids cool.",{});}]),["Follow the hot water: what it picks up, and what it drops."]);

// Source: June 2008 public exam, item 63(h), 2 marks; marking points from the official grading standards.
E("es-u5-cr-q02",5,["EA12.5.1"],2,"var",varset([function(){return textq("Before a mine is started, a number of factors must be considered. List and describe any two factors that should be taken into consideration before starting a mine.",["the deposit can be mined at a profit, and there is demand for the mineral","environmental criteria are met, such as an environmental impact study"],"<b>Model answer:</b> Any two of the following. Economic feasibility: the mineral must be present in a concentration that can be mined at a profit. Demand: there must be a need and a market for the mineral. Environment: environmental criteria must be met, for example through an environmental impact study. Location: the site must be workable and accessible. Cost of operation: the costs of running the mine must be acceptable. Workforce: a skilled workforce must be available.<br><br><b>Marking points (2 marks):</b> 1 mark for each factor named and described, any two.",{});}]),["Think money, market, environment, place, cost and people."]);

// Source: August 2008 public exam, item 63(i), 2 marks; marking points from the official grading standards.
E("es-u5-cr-q03",5,["EA12.5.1"],2,"var",varset([function(){return textq("Describe one type of mineral deposit that may be associated with a large igneous intrusion.",["magmatic deposits form as minerals crystallize from the cooling magma","hydrothermal deposits form as hot mineral-laden water precipitates minerals in cracks"],"<b>Model answer:</b> Either type earns full marks. Magmatic: as the large intrusion cools and crystallizes, valuable minerals crystallize from the magma itself and are concentrated in the intrusion, either as massive bodies or disseminated through the rock. Hydrothermal: water heated by the intrusion becomes laden with dissolved minerals, moves through cracks in the surrounding rock, and precipitates the minerals in veins as it cools.<br><br><b>Marking points (2 marks):</b> 2 marks for one type correctly described: formation during magma crystallization for a magmatic deposit, or precipitation from hot, mineral-laden water for a hydrothermal deposit.",{});}]),["The intrusion can concentrate minerals inside itself, or in the rock around it."]);

// Source: June 2009 public exam, item 63(h), 3 marks; marking points from the official grading standards.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The deposit type is read from the figure's setting and its formation is the section's standard hydrothermal account.
// LEVELBASIS: es-u5-cr-q04=the taught hydrothermal deposit account tied to the figure
E("es-u5-cr-q04",5,["EA12.5.1"],2,"var",varset([function(){var q=textq("Indicate the type of mineral deposit which could form at location A and explain the process.",["the deposit type is hydrothermal, a vein deposit","fluids fractured the overlying rock, dissolved elements while warm, and precipitated them in the fractures as they cooled"],"<b>Model answer:</b> A hydrothermal (vein) deposit forms at location A. As the magma intruded, its pressure and heat fractured the overlying sedimentary rock layers. Warm water moving through those fractures dissolved elements from the rock, and as the water cooled the elements precipitated into the fractures, concentrating minerals in veins above the intrusion.<br><br><b>Marking points (3 marks):</b> 1 mark for identifying a hydrothermal (vein) deposit; 1 mark for the fractures in the overlying sedimentary layers caused by the intrusion; 1 mark for warm water dissolving elements and cold water precipitating them into the fractures to form the deposit.",{});q.figure="<img src=\"banks/earth-3209/assets/u5-51-jun09-63h.png\" alt=\"Cross-section of a speckled magma body, labelled Magma, intruding layered sedimentary rocks. Dark fractures run through the sedimentary layers above the intrusion, and the letter A in a circle marks one of the fractures near the top of the magma body.\">";return q;}]),["Location A sits in cracked rock directly above the heat source."]);

// Source: Sample final exam, item 80(b), 3 marks; marking points from the official answer key.
E("es-u5-cr-q05",5,["EA12.5.1"],2,"var",varset([function(){var q=textq("Which letter represents a location in the river where a placer deposit would most likely form? Explain two reasons to support your choice.",["location C, on the inside of a bend where the water moves slowest","placer minerals are dense, so they settle out where the current loses energy"],"<b>Model answer:</b> Location C. The water in a meandering river moves slowest on the inside of a bend, which is where C sits. Placer minerals such as gold are very dense and need fast-moving water to be transported, so where the current slows and loses energy they settle out and accumulate, forming a placer deposit.<br><br><b>Marking points (3 marks):</b> 1 mark for identifying location C; 1 mark for connecting C to the slow-moving water on the inside of a meander bend; 1 mark for connecting the high density of placer minerals to their settling where the current's energy drops.",{});q.figure="<img src=\"banks/earth-3209/assets/u5-51-final-80b.png\" alt=\"Plan view of a meandering river drawn as a winding band with arrows showing the flow direction. Four locations are marked with letters: A at the lower left, B at the lower right, C at the upper left on the inside of a bend, and D near the top of the diagram.\">";return q;}]),["Heavy minerals drop out where the water slows down."]);

// Source: June 2007 public exam, item 62(b), 2 marks; marking points from the official grading standards.
E("es-u5-cr-q06",5,["EA12.5.5","EA12.5.6"],2,"var",varset([function(){return textq("Describe how the interaction of two of Earth’s spheres resulted in the formation of oil.",["the biosphere supplied the microscopic organisms and the geosphere buried their remains","burial, heat and pressure in the geosphere converted the organic matter to oil"],"<b>Model answer:</b> Microscopic organisms of the biosphere lived in the ancient ocean and, on dying, their remains were buried in sediments of the geosphere under anaerobic conditions. Continued burial subjected the organic matter to heat and pressure, which broke the kerogen down and converted it to oil. (The hydrosphere is also acceptable as one of the spheres, as the ocean the organisms lived and died in.)<br><br><b>Marking points (2 marks):</b> 1 mark for naming the two spheres involved, the biosphere and the geosphere (hydrosphere also accepted); 1 mark for describing the formation of the oil in relation to the interaction of the spheres. (House fix: the grading standard printed 'keragen'; the standard spelling is 'kerogen'.)",{});}]),["One sphere supplied the organisms; the other buried and cooked them."]);

// Source: June 2008 public exam, item 62(b), 2 marks; marking points from the official grading standards.
E("es-u5-cr-q07",5,["EA12.5.9"],2,"var",varset([function(){return textq("Using an example, explain how a rock can be very porous, yet impermeable.",["the rock's pore spaces are not interconnected, so fluid cannot flow through it","examples: shale, vesicular basalt, or pumice"],"<b>Model answer:</b> A rock can hold many pore spaces, giving it high porosity, but if those pores are not interconnected the fluid stored in them cannot move from pore to pore, so the rock is impermeable. Shale is an example: its tiny pores hold water but do not connect, so water cannot flow through it. Vesicular basalt and pumice, whose gas-bubble pores are sealed off from one another, are also accepted examples.<br><br><b>Marking points (2 marks):</b> 1 mark for explaining that the pore spaces are not interconnected; 1 mark for a valid example (shale, vesicular basalt, or pumice).",{});}]),["Porosity counts the spaces; permeability asks whether they connect."]);

// Source: August 2009 public exam, item 63(j), 4 marks; marking points from the official grading standards.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Source rock, reservoir rock, cap rock and structure in order is the section's standard system account, produced as taught.
// LEVELBASIS: es-u5-cr-q08=the taught oil-trap system account produced
E("es-u5-cr-q08",5,["EA12.5.9"],2,"var",varset([function(){return textq("Explain the conditions needed to form an oil trap, including the roles of the source rock, reservoir rock and cap rock, and the structure that must be present.",["a source rock rich in hydrocarbons, covered by a porous and permeable reservoir rock","an impermeable cap rock above, and a trap structure to hold the petroleum"],"<b>Model answer:</b> First, a source rock rich in hydrocarbons (from buried organic matter) must be covered by a reservoir rock that is porous and permeable, such as sandstone, and the reservoir must in turn be buried by an impermeable cap rock such as shale. Given heat, pressure and time, the hydrocarbons mature in the source rock and are squeezed into the reservoir rock, where they migrate upward by buoyancy. Finally, a trap structure, such as an anticline, fault, salt dome or stratigraphic trap, must be present so the cap rock holds the petroleum in place instead of letting it disperse.<br><br><b>Marking points (4 marks):</b> 1 mark for a hydrocarbon-rich source rock covered by a porous, permeable reservoir rock; 1 mark for the reservoir buried by an impermeable cap rock; 1 mark for heat, pressure and time maturing the hydrocarbons, which migrate upward by buoyancy into the reservoir; 1 mark for a trap structure being present to hold the petroleum. (The source item asked for a labelled diagram; it is banked here as an explanation so every scheme point stays assessable.)",{});}]),["Build the system in order: source, reservoir, seal, structure."]);

// Source: Sample final exam, item 80(a), 2 marks; marking points from the official answer key.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Any two of the taught failure modes earn the marks; no single analysis is forced by the stem's facts.
// LEVELBASIS: es-u5-cr-q09=any two of the taught reasons an exploration well fails
E("es-u5-cr-q09",5,["EA12.5.9"],2,"var",varset([function(){return textq("A petroleum company drilled an exploration well and encountered the sedimentary rocks of shale, conglomerate and shale with increasing depth. Only water was encountered in the conglomerate. Explain two reasons why the exploration well was unsuccessful.",["there may have been no kerogen in the source rock to mature into petroleum","there may have been no trap structure, so any petroleum dispersed instead of accumulating"],"<b>Model answer:</b> Any two of the following. The source rock may have contained no organic matter (kerogen) to mature into petroleum in the first place. There may have been no actual trap structure, so any petroleum that formed dispersed rather than accumulating in the conglomerate. The cap rock may have been fractured, letting the petroleum leak away. Or the well may have missed the top of the trap and entered the conglomerate where water, the densest fluid, sits below any petroleum.<br><br><b>Marking points (2 marks):</b> 1 mark for each valid reason, any two of: no organic matter (kerogen) in the source rock; no trap structure, so the petroleum dispersed; leakage through a fractured cap rock; the well missed the top of the trap and hit the water below the petroleum.",{});}]),["The well found a reservoir rock but no petroleum: what could be missing?"]);

// Source: June 2007 public exam, item 63(h), 2 marks; marking points from the official grading standards.
E("es-u5-cr-q10",5,["EA12.5.10"],2,"var",varset([function(){return textq("A large oil reservoir was discovered in a deformed sedimentary basin located in a shallow ocean. Describe how the oil is trapped, including the sequence of fluids within the reservoir rock, and indicate the best location for drilling a well.",["an impermeable cap rock seals a porous reservoir rock in the deformed basin","gas lies above oil above water, and the best drilling location is the crest of the trap"],"<b>Model answer:</b> In the deformed (folded) basin, a porous and permeable reservoir rock is sealed above by an impermeable cap rock, so petroleum migrating into the reservoir cannot escape. Within the reservoir the fluids settle by density: natural gas at the top, oil below it, and water at the bottom. The best location for drilling a well is at the top of the trap, through the cap rock into the crest where the oil and gas have collected.<br><br><b>Marking points (2 marks):</b> one half mark each for the cap rock, the reservoir rock, the water-oil-gas sequence within the reservoir, and the best drilling location at the top of the trap. (The source item asked for a labelled diagram; it is banked here as a description so every scheme point stays assessable.)",{});}]),["Name the seal, the reservoir, the fluid order and the drill site."]);

// Source: June 2009 public exam, item 63(i), 2 marks; marking points from the official grading standards.
E("es-u5-cr-q11",5,["EA12.5.10"],2,"var",varset([function(){return textq("Describe an oil trap that resulted from the compression of sedimentary layers, naming the type of trap and each of its required components.",["compression folds the layers into an anticline trap","the trap needs a source rock, a reservoir rock, a cap rock, and oil collected in the trapped region"],"<b>Model answer:</b> Compression folds the sedimentary layers into an anticline, an upward arch. Petroleum generated in a source rock migrates into a porous reservoir rock within the fold and rises to the crest, where an impermeable cap rock stops it from escaping; the oil collects in the trapped region at the top of the arch with its surface horizontal. (Reverse-fault and angular-unconformity stratigraphic traps are also products of compression and are accepted; a salt dome is not.)<br><br><b>Marking points (2 marks):</b> one half mark each for the source rock, the reservoir rock, the cap rock, and the oil (with a horizontal surface) shown in the trapped region of a compressional trap. (The source item asked for a labelled sketch; it is banked here as a description so every scheme point stays assessable.)",{});}]),["Compression makes folds and reverse faults, not salt domes."]);

// Source: August 2006 public exam, item 63(h), 3 marks.
E("es-u5-cr-q12",5,["EA12.5.10"],2,"var",varset([function(){return textq("Describe a cross-section of a fault-type oil trap, naming the cap rock, the reservoir rock, the locations of oil, natural gas and water within it, and the best drill hole location.",["a fault seals the reservoir rock against an impermeable cap rock","gas sits above oil above water, and the drill hole targets the crest of the accumulation"],"<b>Model answer:</b> A fault has offset the layers so that a porous, permeable reservoir rock is sealed against an impermeable cap rock along the fault. Petroleum migrating through the reservoir collects against the seal and sorts by density: natural gas at the top, oil below it, and water at the bottom. The best drill hole location is down into the top of the accumulation, through the cap rock into the crest where the gas and oil are trapped.<br><br><b>Marking points (3 marks):</b> one half mark each for correctly placing the cap rock, the reservoir rock, the oil, the natural gas, the water, and the best drill hole location. (The source item asked for a labelled cross-section, and the marking points are the labels the item itself requires.)",{});}]),["The fault does the sealing; the fluids still sort by density."]);

// Source: August 2008 public exam, item 63(j), 2 marks.
E("es-u5-cr-q13",5,["EA12.5.10"],2,"var",varset([function(){return textq("Describe an anticline oil trap, including its cap rock, reservoir rock, and the positions of oil, natural gas and water within it.",["the reservoir rock is folded into an arch and sealed by an impermeable cap rock","gas collects at the crest, with oil below it and water at the bottom"],"<b>Model answer:</b> The reservoir rock, a porous and permeable layer such as sandstone, is folded into an upward arch and covered by an impermeable cap rock such as shale. Petroleum migrating through the reservoir rises to the crest of the arch and is trapped there, sorted by density: natural gas at the very top, oil beneath the gas, and water at the bottom of the reservoir.<br><br><b>Marking points (2 marks):</b> award across the five components the source item requires to be labelled: the cap rock, the reservoir rock, the oil, the natural gas, and the water, each in its correct position. (The source item asked for a labelled sketch and is banked here as a description so every component stays assessable.)",{});}]),["An anticline is an arch; the lightest fluid takes the top."]);

// Source: August 2007 public exam, item 63(k), 2 marks; marking points from the official grading standards.
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Anticline traps and syncline drains: the taught trap reading of the figure, with the standard reason.
// LEVELBASIS: es-u5-cr-q14=the taught anticline-versus-syncline trap reading
E("es-u5-cr-q14",5,["EA12.5.10"],2,"var",varset([function(){var q=textq("The diagram below shows two sites that are being considered for oil drilling. Select the better site and explain why it is better.",["Site #1 is the better site","oil moving through the permeable sandstone is trapped in the anticline at Site #1, while Site #2 sits over a syncline"],"<b>Model answer:</b> Site #1. Oil, natural gas and water move through the permeable sandstone layer, and at Site #1 the sandstone is folded into an anticline, an up-fold. The low-density oil rises into the crest of the fold and is trapped there by the impermeable shale above it. Site #2 sits over a syncline, a down-fold, where fluids drain away from the crest rather than collecting, so no trap exists there.<br><br><b>Marking points (2 marks):</b> 1 mark for selecting Site #1; 1 mark for explaining that oil moving through the permeable sandstone is trapped in the anticline up-fold under the impermeable shale, while Site #2 is a syncline.",{});q.figure="<img src=\"banks/earth-3209/assets/u5-510-aug07-63k.png\" alt=\"Cross-section of a permeable sandstone layer, shown as a dotted band, folded into a wave shape between impermeable shale layers. A drill rig labelled Site #1 stands at the surface above a crest of the fold, and a second rig labelled Site #2 stands above a trough of the fold.\">";return q;}]),["Petroleum collects in up-folds, not down-folds."]);

// Source: August 2006 public exam, item 64(b), 2 marks; marking points from the official grading standards.
E("es-u5-cr-q15",5,["EA12.5.14"],2,"var",varset([function(){return textq("Name one renewable and one non-renewable resource found in Newfoundland and Labrador and explain why each resource is classified this way.",["a renewable resource such as trees, fish or water, which regenerates naturally","a non-renewable resource such as a mineral or fossil fuel, which does not regenerate and is gone once used"],"<b>Model answer:</b> Renewable: trees (or fish, or water), because the resource regenerates naturally and can be replaced as it is used. Non-renewable: a mineral resource such as iron ore, or a fossil fuel such as the province's offshore oil, because it does not regenerate on a human timescale and is gone for good once it is used up.<br><br><b>Marking points (2 marks):</b> 1 mark for a renewable resource found in Newfoundland and Labrador with the regeneration reason; 1 mark for a non-renewable resource found in Newfoundland and Labrador with the reason that it does not regenerate and is exhausted once used.",{});}]),["Classification turns on whether nature replaces the resource."]);

// Source: Authored for this bank from the curriculum guide's elaboration of EA12.10.1, Core Lab #7: Seismic Reflection Imaging.
E("es-u5-cr-q16",5,["EA12.10.1"],2,"var",varset([function(){return textq("Explain how seismic reflection imaging works, and describe how geoscientists use it to identify locations of possible oil traps.",["seismic waves sent into the ground reflect off boundaries between rock layers, and the returning echoes are recorded","the records are used to build an image of subsurface structures, where possible traps can be identified"],"<b>Model answer:</b> In seismic reflection imaging, seismic (sound) waves are sent into the ground from the surface. Where the waves meet a boundary between different rock layers, part of the energy reflects back to the surface, and instruments record the returning echoes and the time they take to arrive. Because the travel time depends on the depth of the boundary, the records can be assembled into an image of the layered structure underground. Geoscientists read that image for structures that could hold petroleum, such as anticlines or faulted layers sealed by impermeable rock, and use them to choose where an exploration well should be drilled, all before any drilling is done.<br><br><b>Marking points (2 marks):</b> 1 mark for explaining that seismic waves reflect off boundaries between rock layers and the returning reflections are recorded and timed; 1 mark for describing how the resulting image of subsurface structures is used to identify possible oil traps.",{});}]),["Echoes in, picture out, traps identified."]);

/* ============ Constructed-response marks (generated) ============ */
/* Built by assemble-bank.py from the CRMARKS manifests at the top of
   each unit file. Exam Section B draws only from these entries. */
window.__BANK_CRMARKS={"es-u1-11-q01":2,"es-u1-11-q02":2,"es-u1-11-q03":2,"es-u1-11-q04":3,"es-u1-11-q05":2,"es-u1-11-q06":3,"es-u1-12-q01":2,"es-u1-12-q02":2,"es-u1-12-q03":2,"es-u1-12-q04":2,"es-u1-12-q05":4,"es-u1-13-q01":2,"es-u1-13-q02":2,"es-u1-13-q03":2,"es-u1-13-q04":2,"es-u1-13-q05":2,"es-u1-13-q07":2,"es-u1-13-q08":2,"es-u1-13-q09":2,"es-u1-13-q10":2,"es-u1-13-q11":2,"es-u1-13-q12":2,"es-u1-13-q13":2,"es-u1-14-q01":2,"es-u1-14-q03":2,"es-u1-14-q04":2,"es-u1-15-q01":2,"es-u1-15-q02":2,"es-u1-15-q03":2,"es-u1-15-q04":2,"es-u1-15-q05":2,"es-u1-15-q06":2,"es-u1-15-q07":2,"es-u1-15-q08":2,"es-u1-15-q09":2,"es-u1-15-q10":2,"es-u1-15-q11":2,"es-u1-61-q01":2,"es-u1-61-q02":2,"es-u1-61-q03":2,"es-u1-61-q04":2,"es-u1-61-q05":2,"es-u1-61-q06":2,"es-u1-61-q08":2,"es-u1-62-q01":2,"es-u1-62-q02":2,"es-u1-62-q03":2,"es-u1-62-q04":2,"es-u1-62-q05":2,"es-u1-cr-q01":2,"es-u1-cr-q02":2,"es-u1-cr-q03":2,"es-u1-cr-q04":2,"es-u1-cr-q05":2,"es-u1-cr-q06":2,"es-u1-cr-q07":2,"es-u1-cr-q08":2,"es-u1-cr-q09":2,"es-u1-cr-q10":2,"es-u2-115-q01":2,"es-u2-115-q02":2,"es-u2-115-q03":3,"es-u2-210-q01":2,"es-u2-210-q02":2,"es-u2-210-q03":2,"es-u2-211-q01":2,"es-u2-211-q02":2,"es-u2-211-q03":2,"es-u2-211-q04":2,"es-u2-211-q05":2,"es-u2-211-q07":3,"es-u2-212-q01":2,"es-u2-212-q02":2,"es-u2-212-q03":2,"es-u2-213-q01":2,"es-u2-213-q02":2,"es-u2-214-q01":2,"es-u2-214-q02":2,"es-u2-215-q01":2,"es-u2-216-q01":2,"es-u2-216-q02":2,"es-u2-216-q03":2,"es-u2-217-q01":2,"es-u2-217-q02":2,"es-u2-217-q03":2,"es-u2-217-q04":2,"es-u2-217-q05":2,"es-u2-217-q06":2,"es-u2-218-q01":2,"es-u2-218-q02":2,"es-u2-218-q03":2,"es-u2-218-q04":2,"es-u2-218-q05":2,"es-u2-218-q06":3,"es-u2-219-q01":2,"es-u2-219-q02":2,"es-u2-219-q03":3,"es-u2-23-q01":2,"es-u2-23-q02":2,"es-u2-23-q03":2,"es-u2-23-q04":2,"es-u2-23-q05":2,"es-u2-23-q06":2,"es-u2-23-q07":2,"es-u2-23-q08":2,"es-u2-23-q09":2,"es-u2-23-q10":2,"es-u2-23-q11":2,"es-u2-24-q01":3,"es-u2-24-q03":3,"es-u2-24-q04":3,"es-u2-24-q05":2,"es-u2-24-q06":2,"es-u2-25-q01":2,"es-u2-26-q01":2,"es-u2-26-q02":2,"es-u2-26-q03":3,"es-u2-26-q04":2,"es-u2-27-q01":2,"es-u2-27-q02":2,"es-u2-27-q03":2,"es-u2-27-q04":2,"es-u2-27-q05":3,"es-u2-27-q06":2,"es-u2-27-q07":2,"es-u2-27-q08":2,"es-u2-28-q01":2,"es-u2-28-q02":2,"es-u2-28-q04":2,"es-u2-29-q01":2,"es-u2-73-q01":3,"es-u2-cr-q01":2,"es-u2-cr-q02":2,"es-u2-cr-q03":3,"es-u2-cr-q04":2,"es-u2-cr-q05":2,"es-u2-cr-q06":3,"es-u2-cr-q07":2,"es-u2-cr-q08":4,"es-u2-cr-q09":4,"es-u2-cr-q10":4,"es-u2-cr-q11":2,"es-u2-cr-q12":2,"es-u2-cr-q13":4,"es-u2-cr-q14":2,"es-u2-cr-q15":2,"es-u2-cr-q16":2,"es-u2-cr-q17":2,"es-u2-cr-q18":2,"es-u2-cr-q19":2,"es-u2-cr-q20":2,"es-u2-cr-q21":2,"es-u2-cr-q22":3,"es-u2-cr-q23":2,"es-u2-cr-q24":2,"es-u2-cr-q25":2,"es-u2-cr-q26":2,"es-u3-31-q01":2,"es-u3-31-q02":2,"es-u3-31-q03":2,"es-u3-310-q01":2,"es-u3-310-q02":2,"es-u3-310-q03":3,"es-u3-310-q04":3,"es-u3-311-q02":2,"es-u3-312-q01":2,"es-u3-312-q02":2,"es-u3-312-q03":2,"es-u3-313-q01":3,"es-u3-313-q02":2,"es-u3-313-q03":2,"es-u3-313-q04":2,"es-u3-314-q01":2,"es-u3-314-q02":3,"es-u3-315-q01":2,"es-u3-315-q02":2,"es-u3-315-q03":2,"es-u3-316-q01":2,"es-u3-316-q02":2,"es-u3-316-q03":2,"es-u3-316-q04":2,"es-u3-317-q01":2,"es-u3-317-q02":2,"es-u3-317-q03":2,"es-u3-317-q04":4,"es-u3-318-q01":2,"es-u3-318-q02":2,"es-u3-318-q03":3,"es-u3-319-q01":2,"es-u3-319-q02":2,"es-u3-319-q03":3,"es-u3-32-q01":2,"es-u3-32-q02":2,"es-u3-32-q03":2,"es-u3-320-q01":2,"es-u3-320-q02":2,"es-u3-320-q03":2,"es-u3-320-q04":2,"es-u3-321-q01":2,"es-u3-321-q02":2,"es-u3-321-q03":2,"es-u3-322-q02":2,"es-u3-323-q01":2,"es-u3-323-q03":2,"es-u3-323-q04":4,"es-u3-324-q01":2,"es-u3-324-q02":2,"es-u3-325-q01":2,"es-u3-325-q02":2,"es-u3-325-q03":2,"es-u3-326-q02":2,"es-u3-327-q01":2,"es-u3-327-q02":2,"es-u3-328-q01":2,"es-u3-328-q03":2,"es-u3-329-q01":2,"es-u3-329-q02":2,"es-u3-329-q03":2,"es-u3-33-q01":2,"es-u3-33-q02":2,"es-u3-33-q03":2,"es-u3-330-q01":2,"es-u3-330-q02":3,"es-u3-331-q01":2,"es-u3-331-q02":2,"es-u3-332-q01":2,"es-u3-332-q02":2,"es-u3-333-q01":2,"es-u3-333-q02":3,"es-u3-334-q01":2,"es-u3-334-q02":3,"es-u3-334-q03":2,"es-u3-334-q04":4,"es-u3-335-q01":2,"es-u3-335-q02":2,"es-u3-335-q03":2,"es-u3-336-q01":2,"es-u3-336-q02":2,"es-u3-337-q01":3,"es-u3-337-q02":2,"es-u3-338-q01":2,"es-u3-338-q02":2,"es-u3-339-q01":2,"es-u3-339-q02":2,"es-u3-339-q03":2,"es-u3-34-q02":2,"es-u3-35-q01":3,"es-u3-35-q02":2,"es-u3-36-q02":2,"es-u3-36-q03":2,"es-u3-36-q04":2,"es-u3-37-q01":2,"es-u3-37-q02":2,"es-u3-38-q01":2,"es-u3-38-q02":2,"es-u3-38-q03":2,"es-u3-39-q01":2,"es-u3-39-q02":2,"es-u3-39-q03":2,"es-u3-39-q04":2,"es-u3-39-q05":2,"es-u3-39-q06":3,"es-u3-39-q07":2,"es-u3-39-q08":2,"es-u3-39-q09":2,"es-u3-39-q10":2,"es-u3-81-q01":2,"es-u3-81-q02":2,"es-u3-82-q01":2,"es-u3-82-q03":3,"es-u3-82-q04":2,"es-u3-88-q01":2,"es-u3-88-q02":2,"es-u3-cr-q01":2,"es-u3-cr-q02":3,"es-u3-cr-q03":2,"es-u3-cr-q04":2,"es-u3-cr-q05":2,"es-u3-cr-q06":2,"es-u3-cr-q07":2,"es-u3-cr-q08":3,"es-u3-cr-q09":3,"es-u3-cr-q10":3,"es-u3-cr-q11":2,"es-u3-cr-q12":2,"es-u3-cr-q13":2,"es-u3-cr-q14":2,"es-u3-cr-q15":2,"es-u3-cr-q16":3,"es-u3-cr-q17":2,"es-u3-cr-q18":3,"es-u3-cr-q19":2,"es-u4-41-q01":2,"es-u4-41-q02":2,"es-u4-41-q03":2,"es-u4-41-q04":2,"es-u4-410-q01":2,"es-u4-410-q02":3,"es-u4-411-q01":2,"es-u4-411-q02":2,"es-u4-411-q03":2,"es-u4-411-q04":2,"es-u4-411-q05":2,"es-u4-411-q06":2,"es-u4-411-q07":2,"es-u4-411-q08":2,"es-u4-411-q09":2,"es-u4-411-q10":2,"es-u4-412-q01":2,"es-u4-412-q02":2,"es-u4-412-q03":2,"es-u4-413-q01":2,"es-u4-413-q02":2,"es-u4-413-q03":2,"es-u4-413-q04":2,"es-u4-414-q01":2,"es-u4-414-q02":2,"es-u4-415-q01":2,"es-u4-415-q02":2,"es-u4-415-q03":2,"es-u4-415-q04":2,"es-u4-415-q05":2,"es-u4-415-q06":3,"es-u4-416-q01":2,"es-u4-416-q02":2,"es-u4-416-q03":2,"es-u4-417-q01":2,"es-u4-417-q02":2,"es-u4-417-q03":2,"es-u4-417-q04":2,"es-u4-417-q05":3,"es-u4-418-q01":2,"es-u4-418-q02":2,"es-u4-418-q03":2,"es-u4-418-q04":2,"es-u4-418-q05":3,"es-u4-419-q01":2,"es-u4-419-q02":2,"es-u4-419-q03":2,"es-u4-42-q01":2,"es-u4-42-q02":2,"es-u4-42-q03":2,"es-u4-42-q04":2,"es-u4-42-q05":2,"es-u4-42-q06":2,"es-u4-42-q07":2,"es-u4-42-q08":2,"es-u4-42-q09":4,"es-u4-420-q01":2,"es-u4-420-q02":2,"es-u4-420-q03":2,"es-u4-420-q04":4,"es-u4-421-q01":2,"es-u4-421-q02":2,"es-u4-421-q03":2,"es-u4-421-q04":2,"es-u4-422-q01":2,"es-u4-422-q02":2,"es-u4-423-q01":2,"es-u4-423-q03":3,"es-u4-424-q01":3,"es-u4-424-q02":3,"es-u4-43-q01":2,"es-u4-43-q02":2,"es-u4-43-q03":3,"es-u4-44-q01":2,"es-u4-44-q02":2,"es-u4-44-q03":2,"es-u4-44-q04":2,"es-u4-44-q05":2,"es-u4-45-q01":2,"es-u4-45-q02":2,"es-u4-45-q03":2,"es-u4-45-q04":2,"es-u4-46-q01":2,"es-u4-46-q02":2,"es-u4-47-q01":2,"es-u4-47-q02":2,"es-u4-47-q03":2,"es-u4-48-q01":2,"es-u4-48-q02":2,"es-u4-49-q01":2,"es-u4-49-q02":2,"es-u4-91-q01":2,"es-u4-91-q02":3,"es-u4-92-q01":2,"es-u4-92-q02":2,"es-u4-92-q03":2,"es-u4-93-q01":2,"es-u4-93-q02":2,"es-u4-93-q03":2,"es-u4-93-q04":2,"es-u4-94-q01":2,"es-u4-94-q02":3,"es-u4-95-q01":2,"es-u4-95-q02":2,"es-u4-95-q03":3,"es-u4-96-q01":2,"es-u4-97-q01":2,"es-u4-97-q02":2,"es-u4-97-q03":2,"es-u4-cr-q01":2,"es-u4-cr-q02":3,"es-u4-cr-q03":2,"es-u4-cr-q04":2,"es-u4-cr-q05":2,"es-u4-cr-q06":3,"es-u4-cr-q07":3,"es-u4-cr-q08":2,"es-u4-cr-q09":3,"es-u4-cr-q10":3,"es-u4-cr-q11":3,"es-u4-cr-q12":3,"es-u4-cr-q13":3,"es-u4-cr-q14":4,"es-u4-cr-q15":2,"es-u4-cr-q16":3,"es-u4-cr-q17":3,"es-u4-cr-q18":4,"es-u4-cr-q19":4,"es-u4-cr-q20":2,"es-u4-cr-q21":2,"es-u4-cr-q22":2,"es-u4-cr-q23":3,"es-u4-cr-q24":2,"es-u4-cr-q25":2,"es-u4-cr-q26":2,"es-u4-cr-q27":2,"es-u5-101-q01":2,"es-u5-101-q02":2,"es-u5-101-q03":2,"es-u5-51-q01":2,"es-u5-51-q02":2,"es-u5-51-q03":2,"es-u5-51-q04":2,"es-u5-51-q05":2,"es-u5-51-q06":2,"es-u5-51-q07":2,"es-u5-51-q08":2,"es-u5-51-q09":2,"es-u5-51-q10":2,"es-u5-51-q11":2,"es-u5-51-q12":2,"es-u5-51-q13":2,"es-u5-51-q14":2,"es-u5-51-q15":2,"es-u5-51-q16":2,"es-u5-51-q17":2,"es-u5-51-q18":2,"es-u5-51-q19":2,"es-u5-510-q01":2,"es-u5-510-q02":2,"es-u5-510-q03":3,"es-u5-510-q04":2,"es-u5-510-q05":2,"es-u5-511-q01":2,"es-u5-511-q02":4,"es-u5-512-q01":2,"es-u5-512-q02":2,"es-u5-512-q03":3,"es-u5-512-q04":2,"es-u5-513-q01":2,"es-u5-513-q02":2,"es-u5-513-q03":2,"es-u5-513-q04":2,"es-u5-514-q02":2,"es-u5-514-q03":2,"es-u5-514-q04":4,"es-u5-52-q02":2,"es-u5-52-q03":2,"es-u5-52-q04":2,"es-u5-53-q01":2,"es-u5-53-q02":2,"es-u5-53-q03":2,"es-u5-53-q04":2,"es-u5-53-q05":2,"es-u5-54-q01":2,"es-u5-54-q02":2,"es-u5-54-q03":2,"es-u5-54-q04":2,"es-u5-55-q01":2,"es-u5-55-q02":2,"es-u5-55-q03":2,"es-u5-57-q01":2,"es-u5-57-q02":2,"es-u5-58-q01":2,"es-u5-58-q02":2,"es-u5-58-q03":2,"es-u5-59-q01":2,"es-u5-59-q02":2,"es-u5-59-q03":2,"es-u5-59-q04":2,"es-u5-59-q05":2,"es-u5-59-q06":2,"es-u5-cr-q01":2,"es-u5-cr-q02":2,"es-u5-cr-q03":2,"es-u5-cr-q04":3,"es-u5-cr-q05":3,"es-u5-cr-q06":2,"es-u5-cr-q07":2,"es-u5-cr-q08":4,"es-u5-cr-q09":2,"es-u5-cr-q10":2,"es-u5-cr-q11":2,"es-u5-cr-q12":3,"es-u5-cr-q13":2,"es-u5-cr-q14":2,"es-u5-cr-q15":2,"es-u5-cr-q16":2};
/* ============ Bimodal entries (generated) ============ */
/* Built by assemble-bank.py from the BIMODAL manifests in the unit
   files (Spec-Bimodal-Questions-2026-11-19.md): entries whose
   multiple-choice questions may be stripped to constructed
   response, class a (online-checkable) or b (print/self-check). */
window.__BANK_BIMODAL={"es-u1-11-q01":"a","es-u1-11-q02":"a","es-u1-11-q03":"a","es-u1-11-q04":"a","es-u1-11-q05":"a","es-u1-11-q06":"b","es-u1-12-q01":"a","es-u1-12-q02":"a","es-u1-12-q03":"a","es-u1-12-q04":"a","es-u1-12-q05":"b","es-u1-13-q01":"a","es-u1-13-q02":"a","es-u1-13-q03":"a","es-u1-13-q04":"a","es-u1-13-q05":"a","es-u1-13-q07":"a","es-u1-13-q08":"a","es-u1-13-q09":"a","es-u1-13-q10":"a","es-u1-13-q11":"a","es-u1-13-q12":"a","es-u1-13-q13":"a","es-u1-14-q01":"a","es-u1-14-q03":"a","es-u1-14-q04":"a","es-u1-15-q01":"a","es-u1-15-q02":"a","es-u1-15-q03":"a","es-u1-15-q04":"a","es-u1-15-q05":"a","es-u1-15-q06":"a","es-u1-15-q07":"a","es-u1-15-q08":"a","es-u1-15-q09":"a","es-u1-15-q10":"a","es-u1-15-q11":"a","es-u1-61-q01":"a","es-u1-61-q02":"a","es-u1-61-q03":"a","es-u1-61-q04":"a","es-u1-61-q05":"a","es-u1-61-q06":"a","es-u1-61-q08":"a","es-u1-62-q01":"a","es-u1-62-q02":"a","es-u1-62-q03":"a","es-u1-62-q04":"a","es-u1-62-q05":"a","es-u2-115-q01":"a","es-u2-115-q02":"a","es-u2-115-q03":"b","es-u2-210-q01":"a","es-u2-210-q02":"a","es-u2-210-q03":"a","es-u2-211-q01":"a","es-u2-211-q02":"a","es-u2-211-q03":"a","es-u2-211-q04":"a","es-u2-211-q05":"a","es-u2-211-q07":"b","es-u2-212-q01":"a","es-u2-212-q02":"a","es-u2-212-q03":"a","es-u2-213-q01":"a","es-u2-213-q02":"a","es-u2-214-q01":"a","es-u2-214-q02":"a","es-u2-215-q01":"a","es-u2-216-q01":"a","es-u2-216-q02":"a","es-u2-216-q03":"a","es-u2-217-q01":"a","es-u2-217-q02":"a","es-u2-217-q03":"a","es-u2-217-q04":"a","es-u2-217-q05":"a","es-u2-217-q06":"a","es-u2-218-q01":"a","es-u2-218-q02":"a","es-u2-218-q03":"a","es-u2-218-q04":"a","es-u2-218-q05":"a","es-u2-218-q06":"a","es-u2-219-q01":"a","es-u2-219-q02":"a","es-u2-219-q03":"b","es-u2-23-q01":"a","es-u2-23-q02":"a","es-u2-23-q03":"a","es-u2-23-q04":"a","es-u2-23-q05":"a","es-u2-23-q06":"a","es-u2-23-q07":"a","es-u2-23-q08":"a","es-u2-23-q09":"a","es-u2-23-q10":"a","es-u2-23-q11":"a","es-u2-24-q01":"a","es-u2-24-q03":"a","es-u2-24-q04":"a","es-u2-24-q05":"a","es-u2-24-q06":"a","es-u2-25-q01":"a","es-u2-26-q01":"a","es-u2-26-q02":"a","es-u2-26-q03":"b","es-u2-26-q04":"a","es-u2-27-q01":"a","es-u2-27-q02":"a","es-u2-27-q03":"a","es-u2-27-q04":"a","es-u2-27-q05":"a","es-u2-27-q06":"a","es-u2-27-q07":"a","es-u2-27-q08":"a","es-u2-28-q01":"a","es-u2-28-q02":"a","es-u2-28-q04":"a","es-u2-29-q01":"a","es-u2-73-q01":"b","es-u3-31-q01":"a","es-u3-31-q02":"a","es-u3-31-q03":"a","es-u3-310-q01":"a","es-u3-310-q02":"a","es-u3-310-q03":"a","es-u3-310-q04":"a","es-u3-311-q02":"a","es-u3-312-q01":"a","es-u3-312-q02":"a","es-u3-312-q03":"a","es-u3-313-q01":"a","es-u3-313-q02":"a","es-u3-313-q03":"a","es-u3-313-q04":"a","es-u3-314-q01":"a","es-u3-314-q02":"a","es-u3-315-q01":"a","es-u3-315-q02":"a","es-u3-315-q03":"a","es-u3-316-q01":"a","es-u3-316-q02":"a","es-u3-316-q03":"a","es-u3-316-q04":"a","es-u3-317-q01":"a","es-u3-317-q02":"a","es-u3-317-q03":"a","es-u3-317-q04":"b","es-u3-318-q01":"a","es-u3-318-q02":"a","es-u3-318-q03":"a","es-u3-319-q01":"a","es-u3-319-q02":"a","es-u3-319-q03":"b","es-u3-32-q01":"a","es-u3-32-q02":"a","es-u3-32-q03":"a","es-u3-320-q01":"a","es-u3-320-q02":"a","es-u3-320-q03":"a","es-u3-320-q04":"a","es-u3-321-q01":"a","es-u3-321-q02":"a","es-u3-321-q03":"a","es-u3-322-q02":"a","es-u3-323-q01":"a","es-u3-323-q03":"a","es-u3-323-q04":"b","es-u3-324-q01":"a","es-u3-324-q02":"a","es-u3-325-q01":"a","es-u3-325-q02":"a","es-u3-325-q03":"a","es-u3-326-q02":"a","es-u3-327-q01":"a","es-u3-327-q02":"a","es-u3-328-q01":"a","es-u3-328-q03":"a","es-u3-329-q01":"a","es-u3-329-q02":"a","es-u3-329-q03":"a","es-u3-33-q01":"a","es-u3-33-q02":"a","es-u3-33-q03":"a","es-u3-330-q01":"a","es-u3-330-q02":"b","es-u3-331-q01":"a","es-u3-331-q02":"a","es-u3-332-q01":"a","es-u3-332-q02":"a","es-u3-333-q01":"a","es-u3-333-q02":"a","es-u3-334-q01":"a","es-u3-334-q02":"a","es-u3-334-q03":"a","es-u3-334-q04":"b","es-u3-335-q01":"a","es-u3-335-q02":"a","es-u3-335-q03":"a","es-u3-336-q01":"a","es-u3-336-q02":"a","es-u3-337-q01":"b","es-u3-337-q02":"a","es-u3-338-q01":"a","es-u3-338-q02":"a","es-u3-339-q01":"a","es-u3-339-q02":"a","es-u3-339-q03":"a","es-u3-34-q02":"a","es-u3-35-q01":"b","es-u3-35-q02":"a","es-u3-36-q02":"a","es-u3-36-q03":"a","es-u3-36-q04":"a","es-u3-37-q01":"a","es-u3-37-q02":"a","es-u3-38-q01":"a","es-u3-38-q02":"a","es-u3-38-q03":"a","es-u3-39-q01":"a","es-u3-39-q02":"a","es-u3-39-q03":"a","es-u3-39-q04":"a","es-u3-39-q05":"a","es-u3-39-q06":"a","es-u3-39-q07":"a","es-u3-39-q08":"a","es-u3-39-q09":"a","es-u3-39-q10":"a","es-u3-81-q01":"a","es-u3-81-q02":"a","es-u3-82-q01":"a","es-u3-82-q03":"a","es-u3-82-q04":"a","es-u3-88-q01":"a","es-u3-88-q02":"a","es-u4-41-q01":"a","es-u4-41-q02":"a","es-u4-41-q03":"a","es-u4-41-q04":"a","es-u4-410-q01":"a","es-u4-410-q02":"a","es-u4-411-q01":"a","es-u4-411-q02":"a","es-u4-411-q03":"a","es-u4-411-q04":"a","es-u4-411-q05":"a","es-u4-411-q06":"a","es-u4-411-q07":"a","es-u4-411-q08":"a","es-u4-411-q09":"a","es-u4-411-q10":"a","es-u4-412-q01":"a","es-u4-412-q02":"a","es-u4-412-q03":"a","es-u4-413-q01":"a","es-u4-413-q02":"a","es-u4-413-q03":"a","es-u4-413-q04":"a","es-u4-414-q01":"a","es-u4-414-q02":"a","es-u4-415-q01":"a","es-u4-415-q02":"a","es-u4-415-q03":"a","es-u4-415-q04":"a","es-u4-415-q05":"a","es-u4-415-q06":"a","es-u4-416-q01":"a","es-u4-416-q02":"a","es-u4-416-q03":"a","es-u4-417-q01":"a","es-u4-417-q02":"a","es-u4-417-q03":"a","es-u4-417-q04":"a","es-u4-417-q05":"a","es-u4-418-q01":"a","es-u4-418-q02":"a","es-u4-418-q03":"a","es-u4-418-q04":"a","es-u4-418-q05":"a","es-u4-419-q01":"a","es-u4-419-q02":"a","es-u4-419-q03":"a","es-u4-42-q01":"a","es-u4-42-q02":"a","es-u4-42-q03":"a","es-u4-42-q04":"a","es-u4-42-q05":"a","es-u4-42-q06":"a","es-u4-42-q07":"a","es-u4-42-q08":"a","es-u4-42-q09":"b","es-u4-420-q01":"a","es-u4-420-q02":"a","es-u4-420-q03":"a","es-u4-420-q04":"b","es-u4-421-q01":"a","es-u4-421-q02":"a","es-u4-421-q03":"a","es-u4-421-q04":"a","es-u4-422-q01":"a","es-u4-422-q02":"a","es-u4-423-q01":"a","es-u4-423-q03":"a","es-u4-424-q01":"b","es-u4-424-q02":"b","es-u4-43-q01":"a","es-u4-43-q02":"a","es-u4-43-q03":"b","es-u4-44-q01":"a","es-u4-44-q02":"a","es-u4-44-q03":"a","es-u4-44-q04":"a","es-u4-44-q05":"a","es-u4-45-q01":"a","es-u4-45-q02":"a","es-u4-45-q03":"a","es-u4-45-q04":"a","es-u4-46-q01":"a","es-u4-46-q02":"a","es-u4-47-q01":"a","es-u4-47-q02":"a","es-u4-47-q03":"a","es-u4-48-q01":"a","es-u4-48-q02":"a","es-u4-49-q01":"a","es-u4-49-q02":"a","es-u4-91-q01":"a","es-u4-91-q02":"b","es-u4-92-q01":"a","es-u4-92-q02":"a","es-u4-92-q03":"a","es-u4-93-q01":"a","es-u4-93-q02":"a","es-u4-93-q03":"a","es-u4-93-q04":"a","es-u4-94-q01":"a","es-u4-94-q02":"b","es-u4-95-q01":"a","es-u4-95-q02":"a","es-u4-95-q03":"a","es-u4-96-q01":"a","es-u4-97-q01":"a","es-u4-97-q02":"a","es-u4-97-q03":"a","es-u5-101-q01":"a","es-u5-101-q02":"a","es-u5-101-q03":"a","es-u5-51-q01":"a","es-u5-51-q02":"a","es-u5-51-q03":"a","es-u5-51-q04":"a","es-u5-51-q05":"a","es-u5-51-q06":"a","es-u5-51-q07":"a","es-u5-51-q08":"a","es-u5-51-q09":"a","es-u5-51-q10":"a","es-u5-51-q11":"a","es-u5-51-q12":"a","es-u5-51-q13":"a","es-u5-51-q14":"a","es-u5-51-q15":"a","es-u5-51-q16":"a","es-u5-51-q17":"a","es-u5-51-q18":"a","es-u5-51-q19":"a","es-u5-510-q01":"a","es-u5-510-q02":"a","es-u5-510-q03":"a","es-u5-510-q04":"a","es-u5-510-q05":"a","es-u5-511-q01":"a","es-u5-511-q02":"b","es-u5-512-q01":"a","es-u5-512-q02":"a","es-u5-512-q03":"b","es-u5-512-q04":"a","es-u5-513-q01":"a","es-u5-513-q02":"a","es-u5-513-q03":"a","es-u5-513-q04":"a","es-u5-514-q02":"a","es-u5-514-q03":"a","es-u5-514-q04":"b","es-u5-52-q02":"a","es-u5-52-q03":"a","es-u5-52-q04":"a","es-u5-53-q01":"a","es-u5-53-q02":"a","es-u5-53-q03":"a","es-u5-53-q04":"a","es-u5-53-q05":"a","es-u5-54-q01":"a","es-u5-54-q02":"a","es-u5-54-q03":"a","es-u5-54-q04":"a","es-u5-55-q01":"a","es-u5-55-q02":"a","es-u5-55-q03":"a","es-u5-57-q01":"a","es-u5-57-q02":"a","es-u5-58-q01":"a","es-u5-58-q02":"a","es-u5-58-q03":"a","es-u5-59-q01":"a","es-u5-59-q02":"a","es-u5-59-q03":"a","es-u5-59-q04":"a","es-u5-59-q05":"a","es-u5-59-q06":"a"};
/* ============ Level basis labels (generated) ============ */
/* Built by assemble-bank.py from the LEVELBASIS comments at each
   audited entry (November 25, 2026): the criterion that decided
   the entry's level under the adopted criteria card, shown in
   teacher mode beside the level on the question card. Entries
   no audit has covered have no label. */
window.__BANK_LEVELBASIS={"es-u1-11-q04":"reading the taught Nebular Hypothesis sequence off the panel figure","es-u1-12-q05":"the taught differentiation account: no melting, no segregation","es-u1-15-q12":"one taught observation: the event originates in the geosphere","es-u1-cr-q06":"the taught segregation account produced for an unmelted body","es-u1-cr-q07":"the taught segregation inference applied to the reversed density pattern","es-u2-218-q06":"the taught definition of the Paleozoic base applied to a hypothetical find","es-u2-24-q01":"the taught relative-dating routine applied to the cross-section","es-u2-24-q02":"cross-cutting applied once: the dyke that cuts everything is youngest","es-u2-24-q03":"the taught event sequence for an angular unconformity","es-u2-24-q04":"the taught relative-dating routine applied to the cross-section","es-u2-27-q05":"the taught half-life chain: rebuild, count halvings, multiply","es-u2-cr-q03":"recognition of uniformitarianism and its standard explanation","es-u2-cr-q06":"the taught relative-dating routine applied to a listed event set","es-u2-cr-q07":"executing the stem's listed event sequence as a drawing","es-u2-cr-q08":"the taught relative-dating routine plus the cross-cutting comparison of two intrusions","es-u2-cr-q09":"the taught relative-dating routine plus the contact-metamorphism test","es-u2-cr-q10":"the taught relative-dating routine plus the principle of inclusions","es-u2-cr-q18":"error diagnosis: reasoning from an inflated age back to daughter contamination","es-u3-310-q03":"compute specific gravity, then match the chart","es-u3-310-q04":"the taught diagnostic property set for calcite","es-u3-313-q01":"reading the classification chart at its felsic and mafic ends","es-u3-314-q02":"the taught classification-chart routine plus the volcanic equivalent","es-u3-317-q04":"the taught Bowen's series order and its taught consequence for the melt","es-u3-318-q03":"the taught composition-plus-grain-size classification routine","es-u3-323-q04":"judgement: reconciling rounding against sorting to choose the transporting agent","es-u3-333-q02":"recall of the taught shale metamorphic sequence","es-u3-334-q02":"two taught identifications: granite to gneiss, granitic magma to rhyolite","es-u3-334-q04":"the taught contact-metamorphism account: limestone to marble beside the intrusion","es-u3-39-q06":"the taught property-matching identification exercise","es-u3-82-q03":"checking each rock type against its taught formation conditions","es-u3-cr-q10":"the taught kimberlite and diamond account produced","es-u3-cr-q13":"the taught way-up criteria stated in inverted form","es-u3-cr-q14":"the taught rock-cycle explanation for the youth of sedimentary rock","es-u3-cr-q16":"the taught shale metamorphic sequence produced with its descriptions","es-u3-cr-q17":"one taught inference: both are metamorphic products","es-u3-cr-q18":"the taught regional-versus-contact contrast produced","es-u4-410-q02":"the taught brittle-versus-ductile response account","es-u4-415-q06":"the taught arrival-time computation: two travel times differenced","es-u4-417-q05":"the taught energy-per-magnitude rule, checked forward from each option","es-u4-418-q05":"the taught gap-distance relationship applied to three stations","es-u4-42-q09":"recognition of the taught Wadati-Benioff signature","es-u4-420-q04":"matching the taught silica-and-gas table at its two extremes","es-u4-423-q03":"the taught hotspot-track relationship: age grows with distance","es-u4-95-q03":"the taught plate-rate computation with unit conversion","es-u4-cr-q02":"the taught drift-versus-tectonics comparison produced","es-u4-cr-q06":"matching each taught feature of a subduction boundary","es-u4-cr-q07":"the taught reading of the subduction cross-section figure","es-u4-cr-q10":"the taught Newfoundland zones account produced","es-u4-cr-q14":"the taught fault definitions contrasted on fault-plane angle","es-u4-cr-q17":"the taught P and S propagation rules applied station by station","es-u4-cr-q18":"the taught seismogram and travel-time graph procedure","es-u4-cr-q19":"the taught travel-time graph procedure","es-u4-cr-q23":"the taught hotspot inference chain: mid-plate, hotspot, shield","es-u5-510-q03":"the taught fault-trap figure reading","es-u5-511-q02":"the taught density-sorting principle for reservoir fluids","es-u5-514-q04":"recognition of the taught sustainable-development definition","es-u5-52-q05":"recognition of the taught petroleum-trap geometry","es-u5-cr-q04":"the taught hydrothermal deposit account tied to the figure","es-u5-cr-q08":"the taught oil-trap system account produced","es-u5-cr-q09":"any two of the taught reasons an exploration well fails","es-u5-cr-q14":"the taught anticline-versus-syncline trap reading"};
/* ============ Contextual story entries (generated) ============ */
/* Built by assemble-bank.py from the CONTEXT manifests in the unit
   files (December 16, 2026, Jason's set-composition ruling):
   entries whose generator deals a story or word-problem stem.
   The composer deals each of these at most once per set; when
   they run out the set deals short rather than repeating one. */
window.__BANK_CONTEXT={"es-u1-15-q12":1,"es-u1-cr-q07":1,"es-u2-211-q07":1,"es-u2-212-q03":1,"es-u2-216-q03":1,"es-u2-23-q11":1,"es-u2-27-q08":1,"es-u2-73-q02":1,"es-u2-cr-q18":1,"es-u2-cr-q20":1,"es-u2-cr-q22":1,"es-u2-cr-q25":1,"es-u2-cr-q26":1,"es-u3-327-q02":1,"es-u4-41-q04":1,"es-u4-43-q03":1,"es-u4-45-q01":1,"es-u4-45-q02":1,"es-u4-45-q03":1,"es-u4-45-q04":1,"es-u4-91-q02":1,"es-u4-94-q02":1,"es-u4-95-q02":1,"es-u4-cr-q06":1,"es-u4-cr-q10":1,"es-u4-cr-q11":1,"es-u4-cr-q12":1,"es-u4-cr-q23":1,"es-u5-51-q09":1,"es-u5-51-q11":1,"es-u5-51-q18":1,"es-u5-51-q19":1,"es-u5-512-q02":1,"es-u5-514-q04":1,"es-u5-52-q05":1,"es-u5-59-q05":1,"es-u5-cr-q09":1,"es-u5-cr-q15":1};
