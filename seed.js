/* Reisen aus der Vorlage «Zusammenfassung - Statistik Reisekosten.csv» */
const SEED_TRIPS=[
 {
  "name": "Tansania",
  "start": "2017-07-19",
  "end": "2017-08-03",
  "persons": 5,
  "legacyTotal": 46416
 },
 {
  "name": "Malediven 21",
  "start": "2021-11-20",
  "end": "2021-12-05",
  "persons": 2,
  "legacyTotal": 18013
 },
 {
  "name": "Malediven 24",
  "start": "2024-11-30",
  "end": "2024-12-13",
  "persons": 5,
  "legacyTotal": 32074
 },
 {
  "name": "Chicago/Keys",
  "start": "2015-11-28",
  "end": "2015-12-10",
  "persons": 2,
  "legacyTotal": 9949
 },
 {
  "name": "NY",
  "start": "2014-10-12",
  "end": "2014-10-19",
  "persons": 5,
  "legacyTotal": 13719
 },
 {
  "name": "Oman 25",
  "start": "2025-11-21",
  "end": "2025-12-09",
  "persons": 2,
  "legacyTotal": 13496
 },
 {
  "name": "USA '14",
  "start": "2014-04-18",
  "end": "2014-04-26",
  "persons": 5,
  "legacyTotal": 13068
 },
 {
  "name": "Tauchsafari Rotes Meer 3",
  "start": "2025-08-28",
  "end": "2025-09-11",
  "persons": 2,
  "legacyTotal": 7775
 },
 {
  "name": "Sulawesi, Bali",
  "start": "2014-07-19",
  "end": "2014-08-10",
  "persons": 5,
  "legacyTotal": 29945
 },
 {
  "name": "Patagonien",
  "start": "2023-11-12",
  "end": "2023-12-02",
  "persons": 2,
  "legacyTotal": 10888
 },
 {
  "name": "Alaska",
  "start": "2016-07-17",
  "end": "2016-08-07",
  "persons": 4,
  "legacyTotal": 21955
 },
 {
  "name": "Tauchsafari Rotes Meer 2",
  "start": "2022-08-18",
  "end": "2022-09-01",
  "persons": 2,
  "legacyTotal": 7204
 },
 {
  "name": "Lahami Bay",
  "start": "2013-04-19",
  "end": "2013-05-03",
  "persons": 5,
  "legacyTotal": 17460
 },
 {
  "name": "Rhodos",
  "start": "2016-10-12",
  "end": "2016-10-22",
  "persons": 2,
  "legacyTotal": 4848
 },
 {
  "name": "4-Vallées",
  "start": "2019-12-28",
  "end": "2020-01-04",
  "persons": 2,
  "legacyTotal": 3057
 },
 {
  "name": "Basken, Galizien, Portugal",
  "start": "2024-06-15",
  "end": "2024-07-05",
  "persons": 2,
  "legacyTotal": 7829
 },
 {
  "name": "Tauchsafari Rotes Meer 1",
  "start": "2019-08-29",
  "end": "2019-09-12",
  "persons": 5,
  "legacyTotal": 11020
 },
 {
  "name": "Les Arcs 17/18",
  "start": "2017-12-30",
  "end": "2018-01-06",
  "persons": 3,
  "legacyTotal": 3109
 },
 {
  "name": "W. Lahmy Azur",
  "start": "2026-10-21",
  "end": "2026-11-05",
  "persons": 2,
  "legacyTotal": 4619
 },
 {
  "name": "Saas Almagell 14/15",
  "start": "2014-12-27",
  "end": "2015-01-03",
  "persons": 4,
  "legacyTotal": 3527
 },
 {
  "name": "Barcelona, Katalonien",
  "start": "2017-10-11",
  "end": "2017-10-22",
  "persons": 2,
  "legacyTotal": 2758
 },
 {
  "name": "Saas Almagell",
  "start": "2013-12-28",
  "end": "2014-01-04",
  "persons": 5,
  "legacyTotal": 3811
 },
 {
  "name": "Anzère 16/17",
  "start": "2016-12-31",
  "end": "2017-01-07",
  "persons": 4,
  "legacyTotal": 2930
 },
 {
  "name": "Anzère 15/16",
  "start": "2015-12-26",
  "end": "2016-01-02",
  "persons": 4,
  "legacyTotal": 2741
 },
 {
  "name": "Malediven 27",
  "start": "2027-11-22",
  "end": "2027-12-04",
  "persons": 7,
  "legacyTotal": 0
 },
 {
  "name": "Weltreise 27",
  "start": "2027-02-01",
  "end": "2027-05-31",
  "persons": 2,
  "legacyTotal": 4661
 }
];

/* Buchungen aus «Malediven 27-Tabelle 1.csv» (Rechnung-Spalte), einmalig ergänzt */
const SEED_ENTRIES = [
 {
  "key": "mv27-01",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "bezahlt",
  "date": "2026-11-01",
  "text": "Anzahlung Andrina",
  "chf": 1200,
  "party": "Andrina",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": ""
 },
 {
  "key": "mv27-02",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "bezahlt",
  "date": "2026-11-06",
  "text": "Anzahlung Nijo",
  "chf": 1200,
  "party": "Nijo",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": ""
 },
 {
  "key": "mv27-03",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "bezahlt",
  "date": "2026-11-06",
  "text": "Anzahlung Nicola",
  "chf": 1200,
  "party": "Nicola",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": ""
 },
 {
  "key": "mv27-04",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "bezahlt",
  "date": "2026-11-02",
  "text": "Anzahlung Claris",
  "chf": 1200,
  "party": "Claris",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": ""
 },
 {
  "key": "mv27-05",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "geplant",
  "date": "2027-11-22",
  "text": "Anzahlung Alena",
  "chf": 1200,
  "party": "Alena",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": "Datum in Tabelle leer: noch nicht bezahlt; Reisebeginn als Platzhalter-Fälligkeit"
 },
 {
  "key": "mv27-06",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "geplant",
  "date": "2027-11-22",
  "text": "Anzahlung Claude, Bea",
  "chf": 2400,
  "party": "Claude, Bea",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": "Datum in Tabelle leer: noch nicht bezahlt; Reisebeginn als Platzhalter-Fälligkeit"
 },
 {
  "key": "mv27-07",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "bezahlt",
  "date": "2026-11-06",
  "text": "Restzahlung Hotel Nijo",
  "chf": 1765,
  "party": "Nijo",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": ""
 },
 {
  "key": "mv27-08",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "geplant",
  "date": "2027-11-22",
  "text": "Restzahlung Hotel Andrina",
  "chf": 1765,
  "party": "Andrina",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": "Fälligkeit in Tabelle offen; Reisebeginn als Platzhalter"
 },
 {
  "key": "mv27-09",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "geplant",
  "date": "2027-11-22",
  "text": "Restzahlung Hotel Claris",
  "chf": 1765,
  "party": "Claris",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": "Fälligkeit in Tabelle offen; Reisebeginn als Platzhalter"
 },
 {
  "key": "mv27-10",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "geplant",
  "date": "2027-11-22",
  "text": "Restzahlung Hotel Nicola",
  "chf": 1765,
  "party": "Nicola",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": "Fälligkeit in Tabelle offen; Reisebeginn als Platzhalter"
 },
 {
  "key": "mv27-11",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "geplant",
  "date": "2027-11-22",
  "text": "Restzahlung Hotel Alena",
  "chf": 1765,
  "party": "Alena",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": "Fälligkeit in Tabelle offen; Reisebeginn als Platzhalter"
 },
 {
  "key": "mv27-12",
  "trip": "Malediven 27",
  "type": "eingang",
  "status": "geplant",
  "date": "2027-11-22",
  "text": "Restzahlung Hotel Claude, Bea",
  "chf": 3530,
  "party": "Claude, Bea",
  "cat": "",
  "method": "Rechnung / Überweisung",
  "note": "Fälligkeit in Tabelle offen; Reisebeginn als Platzhalter"
 },
 {
  "key": "mv27-13",
  "trip": "Malediven 27",
  "type": "ausgabe",
  "status": "bezahlt",
  "date": "2026-11-09",
  "text": "Anzahlung Hotel",
  "chf": 8400,
  "party": "",
  "cat": "Unterkunft",
  "method": "Rechnung / Überweisung",
  "note": ""
 }
];

/* Einmalige Korrekturen für bereits übernommene Vorlage-Buchungen */
const SEED_PATCHES = [
 { key: 'mv27-05#2', trip: 'Malediven 27', text: 'Anzahlung Alena', type: 'eingang', from: { status: 'bezahlt', date: '2026-11-09' }, set: { status: 'geplant', date: '2027-11-22', note: "Datum in Tabelle leer: noch nicht bezahlt; Reisebeginn als Platzhalter-Fälligkeit" } },
 { key: 'mv27-06#2', trip: 'Malediven 27', text: 'Anzahlung Claude, Bea', type: 'eingang', from: { status: 'bezahlt', date: '2026-11-09' }, set: { status: 'geplant', date: '2027-11-22', note: "Datum in Tabelle leer: noch nicht bezahlt; Reisebeginn als Platzhalter-Fälligkeit" } }
];
/* Einzelbuchungen aus allen Tabellenblättern (einmalig je Reise übernommen).
   Zeile: [Typ a/e, Status b/g, Datum, Text, Kategorie, Zahlungsart, CHF, Währung, Fremdbetrag, Teilabschnitt, Notiz] */
const SEED_DETAIL = {"4-Vallées":{"segs":[],"notes":"","rows":[["a","b","2019-04-14","Anzahlung 1/3","Diverses","Rechnung / Überweisung",450.0,"CHF",0,"",""],["e","b","2020-01-02","Maestro","","Bar / TWINT",300.0,"CHF",0,"",""],["a","b","2020-01-02","Lebensmittel","Verpflegung","VISA Debit",30.7,"CHF",0,"",""],["a","b","2019-12-27","Skitickets","Aktivitäten","Kreditkarte Claude",746.0,"CHF",0,"","Karte: VISA"],["a","b","2019-11-27","Restzahlung 1/3","Diverses","Rechnung / Überweisung",1383.35,"CHF",0,"",""],["a","b","2020-01-03","Essen la combuse","Verpflegung","Bar / TWINT",165.0,"CHF",0,"",""],["a","b","2019-12-30","Lebensmittel","Verpflegung","VISA Debit",41.35,"CHF",0,"",""],["a","b","2019-12-29","Rechnung Coop","Verpflegung","Rechnung / Überweisung",227.4,"CHF",0,"",""],["a","b","2019-12-30","Restaurant","Verpflegung","VISA Debit",35.7,"CHF",0,"",""],["a","b","2019-12-28","Tanken","Mietwagen / Wohnmobil","VISA Debit",141.54,"CHF",0,"",""],["a","b","2020-01-02","Maestro","Diverses","VISA Debit",300.0,"CHF",0,"",""],["e","b","2020-01-03","Anteil Wüethrich","","VISA Debit",80.35,"CHF",0,"",""],["e","b","2020-01-03","Anteil Geertsen","","VISA Debit",83.35,"CHF",0,"",""]]},"Alaska":{"segs":[],"notes":"","rows":[["e","b","2016-07-17","Schulden Alena","","Bar / TWINT",180.0,"USD",183.0,"","Datum in Tabelle leer"],["a","b","2016-07-17","Maestro Flughafen","Bargeldbezug","VISA Debit",520.3,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-07-17","Condor Filmangebot 4x","Flug","Kreditkarte Claude",27.02,"CHF",0,"",""],["e","b","2016-07-17","Schulden Claris, ok","","Bar / TWINT",158.0,"USD",163.0,"","Datum in Tabelle leer"],["a","b","2016-07-17","Visa Dawson City","Bargeldbezug","VISA Debit",77.12,"CAD",80.0,"","Datum in Tabelle leer"],["a","b","2016-07-17","Fat Ptarmigan Anchorage","Diverses","Kreditkarte Claude",106.85,"USD",105.0,"",""],["a","b","2016-07-17","Visa Fairbanks","Bargeldbezug","VISA Debit",207.09,"USD",203.0,"","Datum in Tabelle leer"],["a","b","2016-07-18","Carrs Safeway Anchorage","Verpflegung","Kreditkarte Claude",540.62,"CHF",0,"",""],["a","b","2016-07-17","Maestro Seward","Bargeldbezug","VISA Debit",107.66,"USD",100.0,"","Datum in Tabelle leer"],["a","b","2016-07-18","Historic Anchorage Hotel","Unterkunft","Kreditkarte Claude",272.58,"CHF",0,"",""],["a","b","2016-07-17","Flughafen Frankfurt","Diverses","VISA Debit",115.74,"EUR",100.0,"","Datum in Tabelle leer"],["a","b","2016-07-19","Cruise America inkl. Depot","Bargeldbezug","Kreditkarte Claude",870.22,"USD",854.57,"",""],["a","b","2016-07-17","Einkauf Frankfurt","Diverses","VISA Debit",141.42,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-07-19","Aramark Wac front desk","Diverses","Kreditkarte Claude",179.46,"USD",176.0,"",""],["a","b","2016-07-19","Tanken Wasilla","Mietwagen / Wohnmobil","Kreditkarte Claude",72.59,"USD",71.19,"",""],["a","b","2016-07-19","Rei Anchorage Sport","Einkäufe","Kreditkarte Claude",380.52,"USD",373.68,"",""],["e","b","2016-07-19","Historic Anchorage Hotel retour","","Kreditkarte Claude",261.18,"USD",256.48,"",""],["a","b","2016-07-22","Rivers Edge RV Fairbanks","Diverses","Kreditkarte Claude",56.06,"USD",54.95,"",""],["a","b","2016-07-23","Safeway Fairbanks","Verpflegung","Kreditkarte Claude",39.6,"USD",38.82,"",""],["a","b","2016-07-23","Chenas Alaskan Grill","Verpflegung","Kreditkarte Claude",183.63,"USD",180.0,"",""],["a","b","2016-07-23","Fred Meyer Lebensmittel","Verpflegung","Kreditkarte Claude",26.69,"USD",26.16,"",""],["a","b","2016-07-23","Safeway Fairbanks","Verpflegung","Kreditkarte Claude",112.7,"USD",110.47,"",""],["a","b","2016-07-23","Safeway Fairbanks","Verpflegung","Kreditkarte Claude",307.3,"USD",301.23,"",""],["a","b","2016-07-24","Chicken Cafe","Verpflegung","Kreditkarte Claude",32.54,"USD",31.9,"",""],["a","b","2016-07-24","Three Bears Tok Lebensmittel","Verpflegung","Kreditkarte Claude",55.03,"USD",53.94,"",""],["a","b","2016-07-24","Tok RV Village","Unterkunft","Kreditkarte Claude",56.36,"USD",55.25,"",""],["a","b","2016-07-25","Bonanza RV Park Dawson City","Unterkunft","Kreditkarte Claude",31.99,"CAD",41.48,"",""],["a","b","2016-07-25","Dawson City Postgebühren","Gebühren / Visa","Kreditkarte Claude",36.65,"CAD",47.25,"",""],["a","b","2016-07-25","Benzin Stewart Crossing","Mietwagen / Wohnmobil","Kreditkarte Claude",77.56,"CAD",100.0,"",""],["a","b","2016-07-26","Benzin Fas Gas Kopper Selkirk Center","Mietwagen / Wohnmobil","Kreditkarte Claude",118.8,"CAD",153.17,"",""],["a","b","2016-07-26","Real Superstore Whitehorse","Diverses","Kreditkarte Claude",156.69,"CAD",202.02,"",""],["a","b","2016-07-26","Kommission Bargeldbezug 2x10.-","Bargeldbezug","Kreditkarte Claude",20.0,"CHF",0,"","Datum in Tabelle 26.01.16, vermutlich 26.07.16"],["a","b","2016-07-28","Chevron Tok Benzin","Mietwagen / Wohnmobil","Kreditkarte Claude",69.34,"USD",69.32,"",""],["a","b","2016-07-28","Bear Paw Camper Park Valdez","Mietwagen / Wohnmobil","Kreditkarte Claude",55.76,"USD",55.0,"",""],["a","b","2016-07-29","Eagle Quality Center Safeway Valdez","Verpflegung","Kreditkarte Claude",73.94,"USD",73.92,"",""],["a","b","2016-07-29","Mikes Palace Valdez","Diverses","Kreditkarte Claude",175.05,"USD",153.2,"",""],["a","b","2016-07-29","AHMS Valdez Tickets Sales","Aktivitäten","Kreditkarte Claude",544.17,"USD",544.0,"",""],["a","b","2016-07-29","Bayside RV Park","Unterkunft","Kreditkarte Claude",45.01,"USD",45.0,"",""],["a","b","2016-07-30","Captn Joes Tankstelle Tesoro","Mietwagen / Wohnmobil","Kreditkarte Claude",102.0,"USD",101.97,"",""],["a","b","2016-07-31","Waterside Campground Seward","Unterkunft","Kreditkarte Claude",40.01,"USD",40.0,"",""],["a","b","2016-07-31","Safeway Seward","Verpflegung","Kreditkarte Claude",119.18,"USD",119.14,"",""],["a","b","2016-07-31","Safeway Seward","Verpflegung","Kreditkarte Claude",18.66,"USD",18.65,"",""],["a","b","2016-07-31","Kenayfjords Tours Boat Trip","Aktivitäten","Kreditkarte Claude",750.39,"USD",750.16,"",""],["a","b","2016-07-31","Chattermark Seward Restaurant","Verpflegung","Kreditkarte Claude",130.04,"USD",113.0,"",""],["a","b","2016-07-31","Authentic Folk Art Gallery Seward","Einkäufe","Kreditkarte Claude",50.31,"USD",50.29,"",""],["a","b","2016-08-02","Safeway Seward","Verpflegung","Kreditkarte Claude",87.14,"USD",87.26,"",""],["a","b","2016-08-02","Essential Propane Seward","Mietwagen / Wohnmobil","Kreditkarte Claude",17.69,"USD",17.72,"",""],["a","b","2016-08-02","Sunny Cove Sea Kayaking Seward","Aktivitäten","Kreditkarte Claude",288.49,"USD",288.4,"",""],["a","b","2016-08-02","Once in a blue moose Seward","Diverses","Kreditkarte Claude",27.62,"USD",27.66,"",""],["a","b","2016-08-02","Safeway Seward","Verpflegung","Kreditkarte Claude",70.11,"USD",69.79,"",""],["a","b","2016-08-02","Safeway Seward","Verpflegung","Kreditkarte Claude",11.81,"USD",11.76,"",""],["a","b","2016-08-03","Safeway Seward","Verpflegung","Kreditkarte Claude",79.36,"USD",78.86,"",""],["a","b","2016-08-03","Stoney Creek RV Park Seward","Unterkunft","Kreditkarte Claude",207.09,"USD",205.79,"",""],["a","b","2016-08-05","Frontier Healing Arts Seward","Diverses","Kreditkarte Claude",54.33,"USD",53.99,"",""],["a","b","2016-08-04","Alaska Sealife Center","Aktivitäten","Kreditkarte Claude",95.3,"USD",93.95,"",""],["a","b","2016-08-05","Authentic Folk Art Gallery Seward","Einkäufe","Kreditkarte Claude",32.56,"USD",32.1,"",""],["a","b","2016-08-05","Safeway Seward","Verpflegung","Kreditkarte Claude",25.88,"USD",25.51,"",""],["a","b","2016-08-05","REI Anchorage","Einkäufe","Kreditkarte Claude",1029.19,"USD",1014.63,"",""],["a","b","2016-08-05","Golden Nugget RV Park","Unterkunft","Kreditkarte Claude",43.82,"USD",43.2,"",""],["a","b","2016-08-05","American Eagle Anchorage","Einkäufe","Kreditkarte Claude",181.71,"USD",179.14,"",""],["a","b","2016-08-05","Sullivans Steakhouse","Verpflegung","Kreditkarte Claude",243.44,"USD",206.0,"",""],["a","b","2016-08-06","Cruise America zusätzl. zu Depot","Bargeldbezug","Kreditkarte Claude",8.39,"USD",9.0,"",""],["a","b","2016-08-06","Yogurtland Anchorage","Verpflegung","Kreditkarte Claude",21.91,"USD",21.6,"",""],["a","b","2016-08-06","Pork & Pickle Snacks Pub Grill","Verpflegung","Kreditkarte Claude",60.86,"USD",60.0,"",""],["a","b","2016-08-06","eBook Alena","Einkäufe","Kreditkarte Claude",15.21,"USD",14.99,"",""],["a","b","2016-08-06","Bier Condor","Flug","Kreditkarte Claude",6.74,"EUR",6.0,"",""],["a","b","2016-08-05","Essential Steward","Verpflegung","Kreditkarte Claude",53.2,"USD",52.45,"",""],["a","b","2016-07-17","Wohnmobil (Pauschale)","Mietwagen / Wohnmobil","Rechnung / Überweisung",6689.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2016-07-17","Flüge (Pauschale)","Flug","Rechnung / Überweisung",6099.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"]]},"Anzère 15/16":{"segs":[],"notes":"","rows":[["a","b","2015-12-26","Anzahlung","Diverses","Rechnung / Überweisung",1500.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2015-12-26","Bezug","Bargeldbezug","Bar / TWINT",500.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Bezug","Bargeldbezug","VISA Debit",500.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-27","Skibillette inkl. Mauro und Livia","Aktivitäten","Kreditkarte Claude",180.0,"CHF",0,"",""],["a","b","2015-12-26","Restzahlung","Diverses","Rechnung / Überweisung",5950.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Depot","Bargeldbezug","Bar / TWINT",500.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Coop","Verpflegung","VISA Debit",23.85,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-27","Skibrille Claris","Aktivitäten","Kreditkarte Claude",76.0,"CHF",0,"",""],["e","b","2015-12-26","Anteil Wüthrich","","Rechnung / Überweisung",1774.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Essen 27.12.","Verpflegung","Bar / TWINT",55.5,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Bäckerei","Verpflegung","VISA Debit",32.1,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-28","Skibillette inkl. Mauro und Livia","Aktivitäten","Kreditkarte Claude",160.0,"CHF",0,"",""],["e","b","2015-12-26","Anteil Brändli","","Rechnung / Überweisung",1420.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2015-12-26","Tageskarte Livia, Mauro","","Bar / TWINT",50.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Coop","Verpflegung","VISA Debit",425.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-31","Skibillette inkl. Simon, Eric, Luc und Leon","Aktivitäten","Kreditkarte Claude",230.0,"CHF",0,"",""],["e","b","2015-12-26","Anteil Geertsen","","Rechnung / Überweisung",1419.2,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Essen 28.12.","Verpflegung","Bar / TWINT",39.5,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Coop","Verpflegung","VISA Debit",396.8,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-01-01","Tageskarten","Aktivitäten","Kreditkarte Claude",144.0,"CHF",0,"",""],["e","b","2015-12-26","Anteil Tanno","","Rechnung / Überweisung",1419.2,"CHF",0,"","Datum in Tabelle leer"],["e","b","2015-12-26","Tageskarte Livia, Mauro","","Bar / TWINT",50.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Bahnfahrt Flug mit Giani","Transfer","Bar / TWINT",6.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Essen 31.12.","Verpflegung","Bar / TWINT",54.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2015-12-26","Tageskarte Luc, Leon, Simon, Eric","","Bar / TWINT",80.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2015-12-26","Anteil Brändli","","Bar / TWINT",105.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2015-12-26","Anteil Vroni","","Bar / TWINT",290.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Anteil Geertsen","Diverses","Bar / TWINT",117.5,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Anteil Tannò","Diverses","Bar / TWINT",28.5,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Essen Crans","Verpflegung","Bar / TWINT",71.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2015-12-26","Anteil Wüthrich","","Bar / TWINT",331.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-26","Essen Pizza","Verpflegung","Bar / TWINT",190.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2015-12-26","Retour Depot","Bargeldbezug","Bar / TWINT",500.0,"CHF",0,"","Datum in Tabelle leer"]]},"Anzère 16/17":{"segs":[],"notes":"","rows":[["a","b","2016-12-31","Anzahlung","Diverses","Rechnung / Überweisung",1500.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Daniela","","Bar / TWINT",415.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Kaffee","Verpflegung","VISA Debit",230.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-01-04","Handschuhe Bea","Einkäufe","Kreditkarte Claude",29.0,"CHF",0,"",""],["a","b","2016-12-31","Restzahlung","Diverses","Rechnung / Überweisung",5950.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Daniela Essen","","Bar / TWINT",85.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Coop 31.12.","Verpflegung","VISA Debit",101.3,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Anteil Wüthrich","","Rechnung / Überweisung",2000.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Depot","Bargeldbezug","Bar / TWINT",500.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Bankomat","Bargeldbezug","VISA Debit",200.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Anteil Brändli","","Rechnung / Überweisung",1656.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Anteil-Rest Wüthrich","","Bar / TWINT",70.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Tickets","Aktivitäten","VISA Debit",96.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Anteil Geertsen","","Rechnung / Überweisung",1656.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Bezug","Bargeldbezug","Bar / TWINT",200.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Tickets","Aktivitäten","VISA Debit",146.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Abrechnung von Wüthrich","","Rechnung / Überweisung",164.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Bezug","Bargeldbezug","Bar / TWINT",200.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Tickets Daniela","Aktivitäten","VISA Debit",30.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Essen 2.1.","Verpflegung","Bar / TWINT",30.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Tickets","Aktivitäten","VISA Debit",146.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Essen 3.1.","Verpflegung","Bar / TWINT",44.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Tickets Daniela","Aktivitäten","VISA Debit",30.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Essen 6.1.","Verpflegung","Bar / TWINT",25.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Coop","Verpflegung","VISA Debit",327.75,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Essen Nici 3.1.","Verpflegung","Bar / TWINT",50.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Coop","Verpflegung","VISA Debit",30.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Pizzeria","Diverses","Bar / TWINT",170.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Bäckerei","Verpflegung","VISA Debit",11.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Daniela","","Bar / TWINT",130.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Bankomat","Bargeldbezug","VISA Debit",200.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Abrechnung an Brändli","Diverses","Bar / TWINT",32.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Tickets","Aktivitäten","VISA Debit",139.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Abrechnung Geertsen","","Bar / TWINT",17.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Tickets Daniela","Aktivitäten","VISA Debit",35.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Anteil Rahel Wohnung","","Bar / TWINT",33.0,"CHF",0,"","Datum in Tabelle leer"],["e","b","2016-12-31","Depot - 1 Glas","Bargeldbezug","Bar / TWINT",497.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2016-12-31","Differenz zur Tabellensumme","Diverses","Bar / TWINT",0.45,"CHF",0,"","Rundungs-/Eingabedifferenz in der Tabelle (0.45)"]]},"Barcelona, Katalonien":{"segs":[],"notes":"","rows":[["a","b","2017-10-11","noch Zuhause","Diverses","Bar / TWINT",59.0,"EUR",50.0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",355.52,"EUR",300.0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Flug Vueling","Flug","Kreditkarte Claude",302.4,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Vueling Gepäckstück","Flug","Kreditkarte Bea",58.14,"CHF",0,"","Datum in Tabelle leer"],["e","b","2017-10-11","Bankomat","","Bar / TWINT",355.52,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",621.66,"EUR",500.0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Goldcar Autovermieter","Mietwagen / Wohnmobil","Kreditkarte Claude",154.62,"EUR",129.55,"","Datum in Tabelle leer"],["a","b","2017-10-11","Vueling Sitze","Flug","Kreditkarte Bea",19.33,"CHF",0,"","Datum in Tabelle leer"],["e","b","2017-10-11","Bankomat","","Bar / TWINT",621.66,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Hotel BCN Catedral","Unterkunft","Kreditkarte Claude",1245.65,"EUR",1043.67,"","Datum in Tabelle leer"],["a","b","2017-10-11","Montfalcon BCN","Diverses","Kreditkarte Bea",253.04,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-10-11","diverse Ausgaben","Tauchen","Bar / TWINT",355.52,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Hotel Catalunya Catedral","Unterkunft","Kreditkarte Claude",182.68,"EUR",152.42,"","Datum in Tabelle leer"],["a","b","2017-10-11","Obey your Body BCN","Diverses","Kreditkarte Bea",211.41,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-10-11","diverse Ausgaben","Tauchen","Bar / TWINT",621.66,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Hotel Playa Sol, Cadaqués","Unterkunft","Kreditkarte Claude",380.93,"EUR",318.4,"","Datum in Tabelle leer"],["a","b","2017-10-11","Ferran 25","Diverses","Kreditkarte Bea",83.76,"EUR",70.0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Hotel Cal Sastre, Les Voltes Santa Pau","Unterkunft","Kreditkarte Claude",142.99,"EUR",120.0,"","Datum in Tabelle leer"],["a","b","2017-10-11","BCN. Arcs","Diverses","Kreditkarte Bea",204.25,"EUR",170.88,"","Datum in Tabelle leer"],["a","b","2017-10-11","Hotel Andria, La Seu D’Urgell","Unterkunft","Kreditkarte Claude",94.51,"EUR",79.0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Int. Chf Retl. Fee 3x","Gebühren / Visa","Kreditkarte Bea",10.15,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Hotel Capri, Sitges","Unterkunft","Kreditkarte Claude",227.89,"EUR",189.5,"","Datum in Tabelle leer"],["a","b","2017-10-11","Montfalcon BCN","Diverses","Kreditkarte Bea",62.75,"EUR",52.5,"","Datum in Tabelle leer"],["a","b","2017-10-11","Teima","Diverses","Kreditkarte Bea",69.35,"EUR",58.0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Decathlon Ramblas","Einkäufe","Kreditkarte Bea",222.89,"EUR",184.96,"","Datum in Tabelle leer"],["a","b","2017-10-11","Decathlon Ramblas MAESTRO","Einkäufe","Kreditkarte Bea",111.35,"EUR",93.87,"","Datum in Tabelle leer"],["a","b","2017-10-11","Podivm PLVS","Diverses","Kreditkarte Bea",50.22,"EUR",42.0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Safra 18","Diverses","Kreditkarte Bea",77.69,"EUR",65.0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Decathlon Sant Pere de Ribes","Einkäufe","Kreditkarte Bea",91.38,"EUR",75.99,"","Datum in Tabelle leer"],["a","b","2017-10-11","Sports Bar Sitges","Verpflegung","Kreditkarte Bea",46.88,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-10-11","Rest. Gabriel","Verpflegung","Kreditkarte Bea",51.62,"EUR",42.9,"","Datum in Tabelle leer"],["a","b","2017-10-11","Tanken Flughafen","Mietwagen / Wohnmobil","Kreditkarte Bea",20.61,"EUR",17.13,"","Datum in Tabelle leer"]]},"Basken, Galizien, Portugal":{"segs":[],"notes":"","rows":[["a","b","2024-02-05","Flug, Mietauto – Gutschein lastminute","Flug","Rechnung / Überweisung",938.0,"CHF",0,"",""],["a","b","2024-06-15","Bar Bea","Verpflegung","Bar / TWINT",50.0,"EUR",50.0,"",""],["a","b","2024-06-15","WDFG MADRID MILENIUM","Diverses","VISA Debit",4.2,"CHF",0,"",""],["a","b","2024-06-15","Taxi Flugh.-Bilbao","Transfer","Kreditkarte Claude",29.75,"CHF",0,"","Karte: Visa Cumulus"],["a","b","2024-02-07","Hotel – Sercotel lastminute","Flug","Rechnung / Überweisung",339.0,"CHF",0,"",""],["a","b","2024-06-16","BANKINTER","Bargeldbezug","Bar / TWINT",107.18,"EUR",103.95,"",""],["a","b","2024-06-15","Gateshop Gate A60 Term","Einkäufe","VISA Debit",4.5,"CHF",0,"",""],["a","b","2024-06-16","ÖV Bilbao","Transfer","Kreditkarte Claude",3.75,"CHF",0,"","Karte: Visa Cumulus"],["e","b","2024-07-16","Lastminute – Rückzahlung Auto","","Rechnung / Überweisung",525.16,"EUR",547.89,"",""],["a","b","2024-06-26","Bank. Santander","Bargeldbezug","Bar / TWINT",141.09,"EUR",147.0,"",""],["a","b","2024-06-15","AEROP. ADOLFO SUARE...","Diverses","VISA Debit",18.85,"CHF",0,"",""],["a","b","2024-06-16","Reservation Hertz","Mietwagen / Wohnmobil","Kreditkarte Claude",689.23,"CHF",0,"","Karte: Visa Cumulus"],["a","b","2024-07-02","Bancosabadell Bezug","Bargeldbezug","Bar / TWINT",165.07,"EUR",161.8,"",""],["a","b","2024-06-15","NZZ Bar ZH","Verpflegung","VISA Debit",25.8,"CHF",0,"",""],["a","b","2024-06-16","ebookers Taxi","Flug","Kreditkarte Claude",523.84,"CHF",0,"","Karte: Visa UBS"],["a","b","2024-06-15","BAR RESTAURANTE VICT...","Verpflegung","VISA Debit",49.5,"CHF",0,"",""],["a","b","2024-06-16","Rest. Itzen Barik Bilbao","Verpflegung","Kreditkarte Claude",98.44,"CHF",0,"","Karte: Visa UBS"],["a","b","2024-06-16","METRO BILBAO S.A.","Transfer","VISA Debit",4.69,"CHF",0,"",""],["a","b","2024-06-17","Hotel Catalonia Donosti","Unterkunft","Kreditkarte Claude",732.6,"CHF",0,"","Karte: Visa Cumulus"],["a","b","2024-06-16","FUNIKULAR DE ARTXANDA","Transfer","VISA Debit",5.85,"CHF",0,"",""],["a","b","2024-06-18","O Relax do Rio","Diverses","Kreditkarte Claude",152.44,"EUR",155.04,"","Karte: Visa UBS"],["a","b","2024-06-16","PUENTE COLGANTE LAS...","Diverses","VISA Debit",20.41,"CHF",0,"",""],["a","b","2024-06-18","Casa Rural Eguzkelore","Unterkunft","Kreditkarte Claude",96.35,"EUR",98.0,"","Karte: Visa UBS"],["a","b","2024-06-17","BLINKAY MOBILITY GERNI","Diverses","VISA Debit",3.32,"CHF",0,"",""],["a","b","2024-06-18","Posada punta Linera","Unterkunft","Kreditkarte Claude",61.94,"EUR",63.0,"","Karte: Visa UBS"],["a","b","2024-06-17","5008 / VITORIA","Diverses","VISA Debit",13.99,"CHF",0,"",""],["a","b","2024-06-19","Maut","Mietwagen / Wohnmobil","Kreditkarte Claude",2.92,"CHF",0,"","Karte: Visa Cumulus"],["a","b","2024-06-17","CERVECERIA GARAGAR","Verpflegung","VISA Debit",15.78,"CHF",0,"",""],["a","b","2024-06-21","Evan  Salinas","Diverses","Kreditkarte Claude",23.73,"EUR",24.0,"","Karte: Visa UBS"],["a","b","2024-06-17","LA RAVIOLINA","Verpflegung","VISA Debit",83.74,"CHF",0,"",""],["a","b","2024-06-21","Marexada Foz Esp","Diverses","Kreditkarte Claude",5.93,"EUR",6.0,"","Karte: Visa UBS"],["a","b","2024-06-18","CARAVANSERAI","Diverses","VISA Debit",28.07,"CHF",0,"",""],["a","b","2024-06-21","Rest. Casa Damian","Unterkunft","Kreditkarte Claude",69.22,"EUR",70.0,"","Karte: Visa UBS"],["a","b","2024-06-18","BAR BAZTAN","Verpflegung","VISA Debit",64.1,"CHF",0,"",""],["a","b","2024-06-22","Alen do mis","Diverses","Kreditkarte Claude",85.24,"EUR",86.2,"","Karte: Visa UBS"],["a","b","2024-06-19","COMMUNE DE BIARRITZ","Diverses","VISA Debit",2.87,"CHF",0,"",""],["a","b","2024-06-22","Gadis Supermarkt","Verpflegung","Kreditkarte Claude",38.36,"EUR",38.79,"","Karte: Visa UBS"],["a","b","2024-06-19","Maut","Mietwagen / Wohnmobil","VISA Debit",7.57,"CHF",0,"",""],["a","b","2024-06-22","Tanken","Mietwagen / Wohnmobil","Kreditkarte Claude",69.68,"EUR",70.46,"","Karte: Visa UBS"],["a","b","2024-06-19","INTERBIAK","Diverses","VISA Debit",12.45,"CHF",0,"",""],["a","b","2024-06-22","Maut","Mietwagen / Wohnmobil","Kreditkarte Claude",4.24,"EUR",4.25,"","Karte: Visa UBS"],["a","b","2024-06-19","LEGAZPI SOPELA","Diverses","VISA Debit",38.07,"CHF",0,"",""],["a","b","2024-06-22","Rest. A Marina","Verpflegung","Kreditkarte Claude",31.65,"EUR",32.0,"","Karte: Visa UBS"],["a","b","2024-06-19","DECATHLON 0053","Einkäufe","VISA Debit",56.52,"CHF",0,"",""],["a","b","2024-06-22","Rest. Muxia Alemania","Verpflegung","Kreditkarte Claude",49.45,"EUR",50.0,"","Karte: Visa UBS"],["a","b","2024-06-20","CAFETERIA EL MANANTI...","Verpflegung","VISA Debit",17.32,"CHF",0,"",""],["a","b","2024-06-23","Casa Dona Edite","Unterkunft","Kreditkarte Claude",160.2,"EUR",162.0,"","Karte: Visa UBS"],["a","b","2024-06-20","Carrefour","Verpflegung","VISA Debit",31.75,"CHF",0,"",""],["a","b","2024-06-23","INATEL Linhares","Diverses","Kreditkarte Claude",203.15,"EUR",205.63,"","Karte: Visa UBS"],["a","b","2024-06-20","CARREFOUR ERAND H","Verpflegung","VISA Debit",31.75,"CHF",0,"",""],["a","b","2024-06-23","Rest. A Marina","Verpflegung","Kreditkarte Claude",73.77,"EUR",74.6,"","Karte: Visa UBS"],["a","b","2024-06-20","Tanken","Mietwagen / Wohnmobil","VISA Debit",59.53,"CHF",0,"",""],["a","b","2024-06-25","Decathlon Santiago","Einkäufe","Kreditkarte Claude",65.81,"EUR",66.46,"","Karte: Visa UBS"],["a","b","2024-06-20","ES ENEKURI","Diverses","VISA Debit",59.53,"CHF",0,"",""],["a","b","2024-06-25","A Fuego lento","Diverses","Kreditkarte Claude",69.32,"EUR",70.0,"","Karte: Visa UBS"],["a","b","2024-06-20","RESTAURANTE EL MUELLE","Verpflegung","VISA Debit",62.06,"CHF",0,"",""],["a","b","2024-06-25","Parking Santiago","Mietwagen / Wohnmobil","Kreditkarte Claude",4.75,"EUR",4.8,"","Karte: Visa UBS"],["a","b","2024-06-26","Parking Santiago","Mietwagen / Wohnmobil","Kreditkarte Claude",8.54,"EUR",8.6,"","Karte: Visa UBS"],["a","b","2024-06-25","Sercotel Bilbao","Diverses","Kreditkarte Claude",210.95,"EUR",213.03,"","Karte: Visa UBS"],["a","b","2024-06-26","Ottone Vigo Juwelier","Einkäufe","Kreditkarte Claude",34.24,"EUR",34.5,"","Karte: Visa UBS"],["a","b","2024-06-26","Distega T-Shirt","Einkäufe","Kreditkarte Claude",12.8,"EUR",12.9,"","Karte: Visa UBS"],["a","b","2024-06-26","La Boca Lebensmittel","Verpflegung","Kreditkarte Claude",32.06,"EUR",32.3,"","Karte: Visa UBS"],["a","b","2024-06-26","Petiscos do Cardeal","Diverses","Kreditkarte Claude",37.71,"EUR",38.0,"","Karte: Visa UBS"],["a","b","2024-06-27","Casa de Casal","Unterkunft","Kreditkarte Claude",331.19,"EUR",332.99,"","Karte: Visa UBS"],["a","b","2024-06-27","Mercadona","Verpflegung","Kreditkarte Claude",86.39,"EUR",86.86,"","Karte: Visa UBS"],["a","b","2024-06-27","Tanken Galuresa","Mietwagen / Wohnmobil","Kreditkarte Claude",24.52,"EUR",24.65,"","Karte: Visa UBS"],["a","b","2024-06-27","Maut","Mietwagen / Wohnmobil","Kreditkarte Claude",4.62,"EUR",4.6,"","Karte: Visa UBS"],["a","b","2024-06-27","Maut","Mietwagen / Wohnmobil","Kreditkarte Claude",3.21,"EUR",3.2,"","Karte: Visa UBS"],["a","b","2024-06-27","Rest. Celtic Harp","Verpflegung","Kreditkarte Claude",26.85,"EUR",27.0,"","Karte: Visa UBS"],["a","b","2024-06-27","Rest. Porto dos Barcos","Verpflegung","Kreditkarte Claude",188.98,"EUR",190.0,"","Karte: Visa UBS"],["a","b","2024-06-28","Hotel S. Benito A Guarda","Unterkunft","Kreditkarte Claude",105.7,"EUR",106.0,"","Karte: Visa UBS"],["a","b","2024-06-28","Tanken Repsol","Mietwagen / Wohnmobil","Kreditkarte Claude",76.47,"EUR",76.69,"","Karte: Visa UBS"],["a","b","2024-06-28","Decathlon","Einkäufe","Kreditkarte Claude",63.42,"EUR",63.6,"","Karte: Visa UBS"],["a","b","2024-06-28","Maut","Mietwagen / Wohnmobil","Kreditkarte Claude",2.29,"EUR",2.3,"","Karte: Visa UBS"],["a","b","2024-06-28","Maut","Mietwagen / Wohnmobil","Kreditkarte Claude",6.83,"EUR",6.85,"","Karte: Visa UBS"],["a","b","2024-06-29","Quinta da Foz","Unterkunft","Kreditkarte Claude",36.89,"EUR",37.0,"","Karte: Visa UBS"],["a","b","2024-06-29","Portugal Tolls","Mietwagen / Wohnmobil","Kreditkarte Claude",1.32,"EUR",1.31,"","Karte: Visa UBS"],["a","b","2024-06-29","Portugal Tolls","Mietwagen / Wohnmobil","Kreditkarte Claude",1.28,"EUR",1.27,"","Karte: Visa UBS"],["a","b","2024-06-29","Quintas das Carvalhas","Unterkunft","Kreditkarte Claude",29.91,"EUR",30.0,"","Karte: Visa UBS"],["a","b","2024-06-29","Quintas das Carvalhas","Unterkunft","Kreditkarte Claude",63.83,"EUR",64.01,"","Karte: Visa UBS"],["a","b","2024-06-29","Tankstellenshop","Mietwagen / Wohnmobil","Kreditkarte Claude",9.47,"EUR",9.5,"","Karte: Visa UBS"],["a","b","2024-06-30","Portugal Tolls","Mietwagen / Wohnmobil","Kreditkarte Claude",1.18,"EUR",1.17,"","Karte: Visa UBS"],["a","b","2024-06-30","Portugal Tolls","Mietwagen / Wohnmobil","Kreditkarte Claude",1.18,"EUR",1.17,"","Karte: Visa UBS"],["a","b","2024-06-30","El Tejado de Santa Ana","Diverses","Kreditkarte Claude",269.23,"EUR",270.0,"","Karte: Visa UBS"],["a","b","2024-06-30","Cova da Loba","Diverses","Kreditkarte Claude",90.31,"EUR",90.0,"","Karte: Visa UBS"],["a","b","2024-07-01","Cova da Loba","Diverses","Kreditkarte Claude",74.39,"EUR",74.1,"","Karte: Visa UBS"],["a","b","2024-07-02","Portugal Tolls","Mietwagen / Wohnmobil","Kreditkarte Claude",0.77,"EUR",0.77,"","Karte: Visa UBS"],["a","b","2024-07-02","Portugal Tolls","Mietwagen / Wohnmobil","Kreditkarte Claude",0.57,"EUR",0.57,"","Karte: VISA UBS"],["a","b","2024-07-02","Pension Villalen de Aldea","Unterkunft","Kreditkarte Claude",75.3,"EUR",75.0,"","Karte: Visa UBS"],["a","b","2024-07-02","Essen Ribadesella","Verpflegung","Kreditkarte Claude",57.83,"EUR",57.6,"","Karte: VISA UBS"],["a","b","2024-07-02","Autob. Raststätte","Mietwagen / Wohnmobil","Kreditkarte Claude",16.36,"EUR",16.3,"","Karte: VISA UBS"],["a","b","2024-07-03","Tanken Baira","Mietwagen / Wohnmobil","Kreditkarte Claude",65.66,"EUR",65.4,"","Karte: VISA UBS"],["a","b","2024-07-03","Kaffee","Verpflegung","Kreditkarte Claude",4.62,"EUR",4.6,"","Karte: VISA UBS"],["a","b","2024-07-03","Maut","Mietwagen / Wohnmobil","Kreditkarte Claude",15.1,"EUR",15.0,"","Karte: VISA UBS"],["a","b","2024-07-03","Getränke","Verpflegung","Kreditkarte Claude",5.74,"EUR",5.7,"","Karte: VISA UBS"],["a","b","2024-07-03","Mercadona","Verpflegung","Kreditkarte Claude",14.75,"EUR",14.65,"","Karte: VISA UBS"],["a","b","2024-07-03","Tanken Laredo","Mietwagen / Wohnmobil","Kreditkarte Claude",85.0,"EUR",84.44,"","Karte: VISA UBS"],["a","b","2024-07-03","Rest. Ipar Itxaso","Verpflegung","Kreditkarte Claude",74.36,"EUR",73.87,"","Karte: VISA UBS"],["a","b","2024-07-03","Rest. Ipar Itxaso","Verpflegung","Kreditkarte Claude",5.64,"EUR",5.6,"","Karte: VISA UBS"],["a","b","2024-07-03","Rest. Ipar Itxaso","Verpflegung","Kreditkarte Claude",5.03,"EUR",5.0,"","Karte: VISA UBS"],["a","b","2024-07-04","Parking","Mietwagen / Wohnmobil","Kreditkarte Claude",2.57,"EUR",2.55,"","Karte: VISA UBS"],["a","b","2024-07-04","Parking","Mietwagen / Wohnmobil","Kreditkarte Claude",0.55,"EUR",0.55,"","Karte: VISA UBS"],["a","b","2024-07-04","Rest. Solito","Verpflegung","Kreditkarte Claude",9.26,"EUR",9.2,"","Karte: VISA UBS"],["a","b","2024-07-04","Solitobeach","Diverses","Kreditkarte Claude",79.37,"EUR",78.9,"","Karte: VISA UBS"],["a","b","2024-07-04","Salero Rest.","Verpflegung","Kreditkarte Claude",4.02,"EUR",4.0,"","Karte: VISA UBS"],["a","b","2024-07-05","Tanken Sopelana","Mietwagen / Wohnmobil","Kreditkarte Claude",15.35,"EUR",15.25,"","Karte: VISA UBS"],["a","b","2024-07-05","Parking Arenal Bilbao","Mietwagen / Wohnmobil","Kreditkarte Claude",1.96,"EUR",1.95,"","Karte: VISA UBS"],["a","b","2024-07-05","Gerri Taberna Bilbao","Verpflegung","Kreditkarte Claude",34.97,"EUR",34.75,"","Karte: VISA UBS"],["a","b","2024-07-05","Victor Montes Rest.","Verpflegung","Kreditkarte Claude",127.96,"EUR",127.15,"","Karte: VISA UBS"],["a","b","2024-07-05","Gelati Bilboa","Verpflegung","Kreditkarte Claude",7.04,"EUR",7.0,"","Karte: VISA UBS"]]},"Chicago/Keys":{"segs":[],"notes":"","rows":[["a","b","2015-11-28","Total abgehoben","Bargeldbezug","Bar / TWINT",428.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2015-12-10","Kreditkartenzahlung","Diverses","Kreditkarte Claude",3217.0,"CHF",0,"",""],["a","b","2015-12-10","Kreditkartenzahlung","Diverses","Kreditkarte Claude",59.46,"CHF",0,"",""],["a","b","2015-11-28","Unterkunft (Pauschale)","Unterkunft","Rechnung / Überweisung",4166.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2015-11-28","Flüge (Pauschale)","Flug","Rechnung / Überweisung",2079.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"]]},"Lahami Bay":{"segs":[],"notes":"","rows":[["a","b","2013-05-03","Tauchen Claude","Tauchen","Kreditkarte Claude",591.0,"CHF",0,"",""],["a","b","2013-05-03","Tauchen Bea","Tauchen","Kreditkarte Claude",591.0,"CHF",0,"",""],["a","b","2013-05-03","Tauchen Alena","Tauchen","Kreditkarte Claude",647.0,"CHF",0,"",""],["a","b","2013-05-03","Tauchen Nicola","Tauchen","Kreditkarte Claude",705.0,"CHF",0,"",""],["a","b","2013-05-03","Tauchen Claris","Tauchen","Kreditkarte Claude",698.0,"CHF",0,"",""],["a","b","2013-05-03","Duty Free","Einkäufe","Kreditkarte Claude",23.14,"CHF",0,"",""],["a","b","2013-05-03","Costa Café Marsa Alam","Verpflegung","Kreditkarte Claude",53.81,"CHF",0,"",""],["a","b","2013-05-03","Lahami Bay Hotel","Unterkunft","Kreditkarte Claude",23.89,"CHF",0,"",""],["a","b","2013-04-19","Hotel Lahami Bay Kinder (Pauschale)","Unterkunft","Rechnung / Überweisung",7820.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2013-04-19","Hotel Lahami Bay Eltern (Pauschale)","Unterkunft","Rechnung / Überweisung",5274.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2013-04-19","Tauchen (Pauschale)","Tauchen","Rechnung / Überweisung",1032.77,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"]]},"Les Arcs 17/18":{"segs":[],"notes":"","rows":[["a","b","2017-05-10","Anzahlung","Diverses","Rechnung / Überweisung",1048.0,"EUR",939.2,"",""],["e","b","2017-12-29","Bar-Ausgabe","","Bar / TWINT",800.0,"EUR",800.0,"","Bargeld in EUR, Tabelle rechnet 1:1 mit CHF"],["a","b","2017-12-29","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",800.0,"EUR",800.0,"","Bargeld in EUR, Tabelle rechnet 1:1 mit CHF"],["a","b","2017-12-30","SHERPA PLAN LANDRY","Diverses","Kreditkarte Claude",73.15,"CHF",0,"","Karte: Mastercard; Datum in Tabelle leer"],["a","b","2017-12-04","Restzahlung","Diverses","Rechnung / Überweisung",4455.15,"EUR",3756.8,"",""],["a","b","2018-01-05","Bar-Ausgabe","Verpflegung","Bar / TWINT",420.0,"EUR",420.0,"","Bargeld in EUR, Tabelle rechnet 1:1 mit CHF"],["a","b","2017-12-30","SRA LE LODGE BOURG ST MAUR","Unterkunft","Kreditkarte Claude",127.78,"CHF",0,"","Karte: Mastercard; Datum in Tabelle leer"],["e","b","2017-11-27","Anteil Wüthrich","","Rechnung / Überweisung",1829.55,"EUR",1565.5,"",""],["a","b","2017-12-30","SHERPA VILLAGE PEISEY NANCRO","Unterkunft","Kreditkarte Claude",162.25,"CHF",0,"","Karte: Mastercard; Datum in Tabelle leer"],["e","b","2017-11-27","Anteil Brändli","","Rechnung / Überweisung",1565.5,"CHF",0,"",""],["e","b","2017-12-04","Anteil Brändli","","Rechnung / Überweisung",265.0,"CHF",0,"",""],["e","b","2017-12-04","Anteil Leon","","Rechnung / Überweisung",420.0,"EUR",362.0,"",""],["a","b","2017-12-21","Skibillette","Aktivitäten","Rechnung / Überweisung",3245.27,"EUR",2724.0,"",""],["e","b","2017-12-22","Ski Wüthrich","","Rechnung / Überweisung",1237.35,"EUR",1056.0,"",""],["e","b","2017-12-22","Ski Brändli","","Rechnung / Überweisung",640.39,"EUR",556.0,"",""],["e","b","2017-12-27","Ski Leon","","Rechnung / Überweisung",326.0,"EUR",278.0,"",""],["e","b","2018-01-24","Rückerstattung Ski","","Rechnung / Überweisung",462.55,"EUR",400.0,"",""],["a","b","2017-12-30","Rückerstattung Wue","Diverses","Rechnung / Überweisung",185.02,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-12-30","Rückerstattung Brä","Diverses","Rechnung / Überweisung",92.51,"CHF",0,"","Datum in Tabelle leer"],["a","b","2017-12-30","Rückerstattung Leon","Diverses","Rechnung / Überweisung",46.26,"CHF",0,"","Datum in Tabelle leer"]]},"Malediven 21":{"segs":[],"notes":"","rows":[["a","b","2021-05-20","Anzahlung","Diverses","Rechnung / Überweisung",5000.0,"CHF",0,"",""],["a","b","2021-11-20","Dollar Trinkgeld","Trinkgelder","Bar / TWINT",46.0,"USD",50.0,"",""],["a","b","2021-12-05","Endzahlung Komandoo","Diverses","Kreditkarte Claude",2565.15,"CHF",0,"","Karte: MC"],["a","b","2021-10-27","Restzahlung","Diverses","Rechnung / Überweisung",10362.0,"CHF",0,"",""],["a","b","2021-11-30","Dollar Trinkgeld","Trinkgelder","Bar / TWINT",92.0,"USD",100.0,"",""],["e","b","2021-12-05","Rest","","Bar / TWINT",52.44,"USD",57.0,"",""]]},"Malediven 24":{"segs":[],"notes":"","rows":[["a","b","2024-01-10","Anzahlung Let‘s go","Diverses","Rechnung / Überweisung",8000.0,"CHF",0,"",""],["a","b","2024-11-30","Centerbar Airport","Verpflegung","Bar / TWINT",31.5,"CHF",0,"",""],["a","b","2024-12-12","Tauchen Rest","Tauchen","Kreditkarte Claude",1173.3,"EUR",1217.01,"","Karte: VISA UBS"],["a","b","2024-10-16","Restzahlung Let‘s go","Diverses","Rechnung / Überweisung",16810.0,"CHF",0,"",""],["a","b","2024-12-01","Tel. SIM Karte","Einkäufe","Bar / TWINT",36.51,"USD",40.0,"",""],["a","b","2024-12-03","$-Barbezug","Bargeldbezug","Kreditkarte Claude",205.95,"USD",200.0,"","Karte: VISA UBS"],["a","b","2024-11-21","Tauchpakete W. Lau","Tauchen","Rechnung / Überweisung",5246.67,"CHF",0,"",""],["e","b","2024-12-24","Massage Claris","","Bar / TWINT",85.0,"USD",91.88,"",""],["a","b","2024-11-30","ExpressVPN","Diverses","Kreditkarte Claude",11.82,"CHF",0,"","Karte: VISA UBS"],["e","b","2024-12-24","Massage Nicola","","Bar / TWINT",85.0,"USD",91.88,"",""],["a","b","2024-12-02","E-Travel Maled. Visa","Gebühren / Visa","Kreditkarte Claude",94.92,"USD",104.0,"","Karte: VISA UBS"],["e","b","2024-12-24","Whaleshark Claris","","Bar / TWINT",94.0,"USD",101.5,"",""],["a","b","2024-12-02","Bier Edelweiss","Flug","Kreditkarte Claude",10.0,"CHF",0,"","Karte: VISA UBS"],["e","b","2024-12-24","Whaleshark Alena","","Bar / TWINT",94.0,"USD",101.5,"",""],["a","b","2024-12-12","Filitheyo Resort","Unterkunft","Kreditkarte Claude",773.68,"USD",837.05,"","Karte: VISA UBS"],["a","b","2024-12-13","Costa Cofee","Gebühren / Visa","Kreditkarte Claude",37.9,"USD",41.0,"","Karte: VISA UBS"]]},"NY":{"segs":[],"notes":"","rows":[["a","b","2014-10-12","Bar-Ausgabe","Verpflegung","Bar / TWINT",480.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2013-09-25","USCUSTOMS ESTA APPL PMT  317-617-4458 USA","Gebühren / Visa","Kreditkarte Claude",52.7,"CHF",0,"",""],["a","b","2013-10-19","ABERCROMBIE & FITCH #9          NEW YORK     USA","Einkäufe","Kreditkarte Bea",161.93,"CHF",0,"",""],["a","b","2014-10-12","Bar-Ausgabe","Verpflegung","Bar / TWINT",280.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2013-10-01","TM *BLUE MAN GROUP       800-653-8000 USA","Aktivitäten","Kreditkarte Claude",524.94,"CHF",0,"",""],["a","b","2013-10-19","EEBELE PARIS          NEW YORK     USA","Diverses","Kreditkarte Bea",71.04,"CHF",0,"",""],["a","b","2014-10-12","Bar-Ausgabe","Verpflegung","Bar / TWINT",150.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2013-10-12","MTA MVM*34TH STREET-PEN  NEW YORK     USA","Transfer","Kreditkarte Claude",29.15,"CHF",0,"",""],["a","b","2013-10-19","PARADIS #9973 Q02 NEWARK     USA","Diverses","Kreditkarte Bea",21.1,"CHF",0,"",""],["a","b","2013-10-12","MTA MVM*34TH STREET-PEN  NEW YORK     USA","Transfer","Kreditkarte Claude",29.15,"CHF",0,"",""],["a","b","2013-10-13","44 SW                    NEW YORK     USA","Diverses","Kreditkarte Claude",243.68,"CHF",0,"",""],["a","b","2013-10-13","SKYLINE TOURS LLC        NEW YORK     USA","Aktivitäten","Kreditkarte Claude",317.91,"CHF",0,"",""],["a","b","2013-10-14","NOVECENTO                NEW YORK     USA","Diverses","Kreditkarte Claude",266.59,"CHF",0,"",""],["a","b","2013-10-15","PROPEL FOOTWEAR          NEW YORK     USA","Einkäufe","Kreditkarte Claude",104.08,"CHF",0,"",""],["a","b","2013-10-15","UNIQLO SOHO US0030       NEW YORK     USA","Einkäufe","Kreditkarte Claude",132.28,"CHF",0,"",""],["a","b","2013-10-15","TRANSIT                  NEW YORK     USA","Transfer","Kreditkarte Claude",89.73,"CHF",0,"",""],["a","b","2013-10-16","NINOS 46                 NEW YORK     USA","Diverses","Kreditkarte Claude",85.86,"CHF",0,"",""],["a","b","2013-10-16","BROADWAY GIFT & ART INC. NEW YORK     USA","Einkäufe","Kreditkarte Claude",96.41,"CHF",0,"",""],["a","b","2013-10-16","ABERCROMBIE & FITCH #936 NEW YORK     USA","Einkäufe","Kreditkarte Claude",283.48,"CHF",0,"",""],["a","b","2013-10-16","A EAGLE OUTFTR00022483   NEW YORK     USA","Diverses","Kreditkarte Claude",65.16,"CHF",0,"",""],["a","b","2013-10-16","EUROPA CAFE              NEW YORK     USA","Verpflegung","Kreditkarte Claude",113.78,"CHF",0,"",""],["a","b","2013-10-17","PUTTANESCA               NEW YORK     USA","Diverses","Kreditkarte Claude",243.86,"CHF",0,"",""],["a","b","2013-10-17","BLADES BOARD & SKATES    NEW YORK     USA","Diverses","Kreditkarte Claude",126.85,"CHF",0,"",""],["a","b","2013-10-17","A EAGLE OUTFTR00022483   NEW YORK     USA","Diverses","Kreditkarte Claude",114.57,"CHF",0,"",""],["a","b","2013-10-17","SCENIC ROUTE 66 CAFE     NEW YORK     USA","Verpflegung","Kreditkarte Claude",73.65,"CHF",0,"",""],["a","b","2013-10-17","THE NORTH FACE 12        NEW YORK     USA","Einkäufe","Kreditkarte Claude",211.19,"CHF",0,"",""],["a","b","2013-10-17","HOLLISTER #31001         NEW YORK     USA","Einkäufe","Kreditkarte Claude",148.18,"CHF",0,"",""],["a","b","2013-10-17","URBAN-OUTFITTERS #0039   NEW YORK     USA","Einkäufe","Kreditkarte Claude",57.48,"CHF",0,"",""],["a","b","2013-10-18","STATUE CRUISES           JERSEY CITY  USA","Aktivitäten","Kreditkarte Claude",79.24,"CHF",0,"",""],["a","b","2013-10-18","VICTORIA'S SECRET #135  NEW YORK     USA","Diverses","Kreditkarte Claude",410.65,"CHF",0,"",""],["a","b","2014-10-12","Hotel (Pauschale)","Unterkunft","Rechnung / Überweisung",4844.27,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2014-10-12","Flug (Pauschale)","Diverses","Rechnung / Überweisung",3810.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"]]},"Oman 25":{"segs":[],"notes":"Gefahrene km: Total: 3026.5, Selbst: 2321.2, 1: 166, 2: 84.4, 3: 66.8, 4: 114.1, 5: 236.7, 6: 348.6, 7: 267.4, 8: 346.5, 9: 690.7, 10: 362.1, 12: 343.2","rows":[["a","b","2025-05-31","Flug","Diverses","Rechnung / Überweisung",1792.0,"CHF",0,"",""],["a","b","2025-11-22","Von Claris","Diverses","Bar / TWINT",320.0,"CHF",0,"",""],["a","b","2025-11-22","CROWNE PLAZA-VISA...","Unterkunft","Kreditkarte Claude",131.16,"OMR",60.0,"","Karte: VISA UBS"],["a","b","2025-11-22","Muscat Bancomat, Komm.","Bargeldbezug","Kreditkarte Bea",25.0,"CHF",0,"","Karte: VISA One"],["a","b","2025-05-31","Transfer","Transfer","Rechnung / Überweisung",90.0,"CHF",0,"",""],["a","b","2025-11-22","CROWNE PLAZA-VISA...","Unterkunft","Kreditkarte Claude",62.62,"OMR",28.64,"","Karte: VISA UBS"],["a","b","2025-05-31","Crowne Plaza Muscat","Unterkunft","Rechnung / Überweisung",620.0,"CHF",0,"",""],["a","b","2025-11-22","Muscat Bancomat","Bargeldbezug","Kreditkarte Claude",109.02,"OMR",50.0,"","Karte: VISA UBS"],["a","b","2025-05-31","Stadtrundfahrt Muscat","Aktivitäten","Rechnung / Überweisung",240.0,"CHF",0,"",""],["a","b","2025-11-22","OOREDOO - AIRPORT...","Diverses","Kreditkarte Claude",25.07,"OMR",11.5,"","Karte: VISA UBS"],["a","b","2025-05-31","Mark Car Rental Kat. H","Mietwagen / Wohnmobil","Rechnung / Überweisung",1980.0,"CHF",0,"",""],["a","b","2025-11-22","KOMMISSION FUER BAR...","Bargeldbezug","Kreditkarte Claude",10.0,"CHF",0,"","Karte: VISA UBS"],["a","b","2025-05-31","One way Gebühr","Gebühren / Visa","Rechnung / Überweisung",562.0,"CHF",0,"",""],["a","b","2025-11-24","AHLAIN HAY THADAMEE...","Diverses","Kreditkarte Claude",6.23,"OMR",2.85,"","Karte: VISA UBS"],["a","b","2025-05-31","Hanging Terraces","Diverses","Rechnung / Überweisung",276.0,"CHF",0,"",""],["a","b","2025-11-24","HYPERMAX QURUM CIT","Diverses","Kreditkarte Claude",89.6,"OMR",40.98,"","Karte: VISA UBS"],["a","b","2025-05-31","1000 Nights Camp","Unterkunft","Rechnung / Überweisung",226.0,"CHF",0,"",""],["a","b","2025-11-24","FIT - QCC","Diverses","Kreditkarte Claude",16.18,"OMR",7.4,"","Karte: VISA UBS"],["a","b","2025-05-31","Fähre Masirah Island","Transfer","Rechnung / Überweisung",250.0,"CHF",0,"",""],["a","b","2025-11-27","OMAN ACROSS AGES...","Diverses","Kreditkarte Claude",21.82,"OMR",10.0,"","Karte: VISA UBS"],["a","b","2025-05-31","Crowne Plaza Duqm","Unterkunft","Rechnung / Überweisung",298.0,"CHF",0,"",""],["a","b","2025-12-01","OMAN OIL- SHANAH...","Diverses","Kreditkarte Claude",36.6,"OMR",16.8,"","Karte: VISA UBS"],["a","b","2025-05-31","Souly Ecolodge Salalah","Unterkunft","Rechnung / Überweisung",280.0,"CHF",0,"",""],["a","b","2025-12-02","CROWNE PLAZA DUQ..","Unterkunft","Kreditkarte Claude",29.56,"OMR",13.6,"","Karte: VISA UBS"],["a","b","2025-05-31","Rub Ali Khali Express","Diverses","Rechnung / Überweisung",2850.0,"CHF",0,"",""],["a","b","2025-12-02","AL MAHA - 515 MCT..","Diverses","Kreditkarte Claude",24.35,"OMR",11.2,"","Karte: VISA UBS"],["a","b","2025-05-31","Al Baleed Resort Salalah","Unterkunft","Rechnung / Überweisung",2720.0,"CHF",0,"",""],["a","b","2025-12-02","ASTOOL MUQSHIN AL H...","Diverses","Kreditkarte Claude",3.26,"OMR",1.5,"","Karte: VISA UBS"],["a","b","2025-05-31","Transfer","Transfer","Rechnung / Überweisung",80.0,"CHF",0,"",""],["a","b","2025-12-02","AL MAHA - 630 MCT...","Diverses","Kreditkarte Claude",46.72,"OMR",21.49,"","Karte: VISA UBS"],["a","b","2025-12-08","AL BALEED ANANTARA","Diverses","Kreditkarte Claude",116.76,"OMR",53.496,"","Karte: VISA UBS"],["a","b","2025-12-07","WEIHR. BRENNER, KARTEN","Diverses","Kreditkarte Claude",104.37,"OMR",48.0,"","Karte: VISA UBS"],["a","b","2025-12-07","WEIHRAUCH","Diverses","Kreditkarte Claude",29.68,"OMR",13.65,"","Karte: VISA UBS"],["a","b","2025-12-08","DUTY FREE","Einkäufe","Kreditkarte Claude",12.66,"OMR",5.8,"","Karte: VISA UBS"],["a","b","2025-12-08","DUTY FREE","Einkäufe","Kreditkarte Claude",3.49,"OMR",1.6,"","Karte: VISA UBS"],["a","b","2025-12-08","KAFFEE AIRPORT","Verpflegung","Kreditkarte Claude",7.86,"OMR",3.6,"","Karte: VISA UBS"]]},"Patagonien":{"segs":[],"notes":"","rows":[["a","b","2023-04-04","Alle – Anzahlung","Diverses","Rechnung / Überweisung",3000.0,"CHF",0,"",""],["a","b","2023-11-10","Dollarbezug","Bargeldbezug","Bar / TWINT",942.5,"USD",1000.0,"",""],["a","b","2023-11-13","Bezug","Bargeldbezug","Kreditkarte Claude",48.84,"ARS",43655.0,"","Karte: Visa One"],["a","b","2023-10-25","Alle – Restzahlung","Diverses","Rechnung / Überweisung",3862.1,"CHF",0,"",""],["e","b","2023-12-01","Splitwise  Alena","","Bar / TWINT",180.0,"CHF",0,"",""],["a","b","2023-11-13","Bezug","Bargeldbezug","Kreditkarte Claude",58.07,"ARS",43655.0,"","Karte: Visa UBS"],["e","b","2023-10-26","Alena – Anteil Alena","","Rechnung / Überweisung",1802.0,"CHF",0,"",""],["a","b","2023-11-13","Lo de Jesus Rest.","Verpflegung","Kreditkarte Claude",57.03,"ARS",50100.0,"","Karte: Visa UBS"],["a","b","2023-10-25","C, B – Morena Lodge AZ, Bus","Transfer","Rechnung / Überweisung",180.0,"CHF",0,"",""],["a","b","2023-11-13","Soho luxury suites","Diverses","Kreditkarte Claude",273.07,"USD",292.16,"","Karte: Visa UBS"],["a","b","2023-03-13","Alle – Inlandflug alle","Diverses","Rechnung / Überweisung",259.09,"CHF",0,"",""],["a","b","2023-11-14","Bezug","Bargeldbezug","Kreditkarte Claude",59.69,"ARS",43655.0,"","Karte: Visa UBS"],["e","b","2023-03-10","Alena – Inlandflug Alena","","Rechnung / Überweisung",86.0,"CHF",0,"",""],["a","b","2023-11-14","Bezug","Bargeldbezug","Kreditkarte Claude",36.93,"ARS",23655.0,"","Karte: Visa UBS"],["a","b","2023-11-14","Uber","Transfer","Kreditkarte Claude",4.0,"ARS",3590.0,"","Karte: Visa UBS"],["a","b","2023-11-14","Eintritt Recoleta","Aktivitäten","Kreditkarte Claude",12.6,"ARS",11304.0,"","Karte: Visa UBS"],["a","b","2023-11-14","Uber","Transfer","Kreditkarte Claude",4.5,"ARS",4040.0,"","Karte: Visa UBS"],["a","b","2023-11-15","Rest. La Tablita","Verpflegung","Kreditkarte Claude",122.31,"ARS",110000.0,"","Karte: Visa UBS"],["a","b","2023-11-17","GetNet Pangea Rest.","Verpflegung","Kreditkarte Claude",41.3,"ARS",36800.0,"","Karte: Visa UBS"],["a","b","2023-11-18","Mercadopago","Diverses","Kreditkarte Claude",22.45,"ARS",20000.0,"","Karte: Visa UBS"],["a","b","2023-11-19","La Esquina Zmorge","Verpflegung","Kreditkarte Claude",21.55,"ARS",19200.0,"","Karte: Visa UBS"],["a","b","2023-11-19","Rest. Fuega Bistro","Verpflegung","Kreditkarte Claude",38.0,"ARS",34400.0,"","Karte: Visa UBS"],["a","b","2023-11-19","GetNet Go Patagonia","Diverses","Kreditkarte Claude",40.77,"ARS",36895.0,"","Karte: Visa UBS"],["a","b","2023-11-19","Tankstelle El Chalten","Mietwagen / Wohnmobil","Kreditkarte Claude",14.14,"ARS",12800.0,"","Karte: VISA UBS"],["a","b","2023-11-19","Mako Rest. Calafate","Verpflegung","Kreditkarte Claude",65.03,"ARS",58850.0,"","Karte: VISA UBS"],["a","b","2023-11-19","Mercadopago","Diverses","Kreditkarte Claude",21.55,"ARS",19200.0,"","Karte: Visa UBS"],["a","b","2023-11-21","Tanken El Calaf.","Mietwagen / Wohnmobil","Kreditkarte Claude",15.98,"ARS",14502.0,"","Karte: VISA UBS"],["a","b","2023-11-21","Geschenke","Einkäufe","Kreditkarte Claude",10.91,"ARS",9900.0,"","Karte: VISA UBS"],["a","b","2023-11-21","T-Shirt Claude","Einkäufe","Kreditkarte Claude",16.75,"ARS",15200.0,"","Karte: VISA UBS"],["a","b","2023-11-21","Hainen Hostel","Unterkunft","Kreditkarte Claude",78.8,"ARS",75793.0,"","Karte: VISA UBS"],["a","b","2023-11-21","Mako Rest. Calafate","Verpflegung","Kreditkarte Claude",48.55,"ARS",46700.0,"","Karte: VISA UBS"],["a","b","2023-11-22","Arte Brisa Hostel","Unterkunft","Kreditkarte Claude",82.64,"USD",90.4,"","Karte: VISA UBS"],["a","b","2023-11-23","Morrena Lodge","Unterkunft","Kreditkarte Claude",151.47,"USD",166.0,"","Karte: VISA UBS"],["a","b","2023-11-23","Bezug","Bargeldbezug","Kreditkarte Claude",125.48,"CLP",108500.0,"","Karte: VISA UBS"],["a","b","2023-11-24","Eintritt NP  Paine","Aktivitäten","Kreditkarte Claude",96.87,"CHF",0,"","Karte: VISA UBS"],["a","b","2023-11-24","Morrena Essen","Verpflegung","Kreditkarte Claude",157.41,"CLP",147619.0,"","Karte: VISA UBS"],["a","b","2023-11-24","Riverline Lodge","Unterkunft","Kreditkarte Claude",175.91,"CLP",164964.0,"","Karte: VISA UBS"],["a","b","2023-11-25","Tanken P. Natales","Mietwagen / Wohnmobil","Kreditkarte Claude",57.76,"CLP",54169.0,"","Karte: VISA UBS"],["a","b","2023-11-25","Kau Cafeteria P. Natales","Verpflegung","Kreditkarte Claude",26.93,"CLP",25259.0,"","Karte: VISA UBS"],["a","b","2023-11-26","La Mesita Grande","Verpflegung","Kreditkarte Claude",96.77,"CLP",90750.0,"","Karte: VISA UBS"],["a","b","2023-11-26","El Taller de Orfebrería","Diverses","Kreditkarte Claude",31.99,"CLP",30000.0,"","Karte: VISA UBS"],["a","b","2023-11-27","Denomades Tour","Aktivitäten","Kreditkarte Claude",306.9,"CLP",287529.0,"","Karte: VISA UBS"],["a","b","2023-11-28","Rest. Luna","Verpflegung","Kreditkarte Claude",54.59,"CLP",51393.0,"","Karte: VISA UBS"],["a","b","2023-11-28","Pullover","Einkäufe","Kreditkarte Claude",78.98,"CLP",74000.0,"","Karte: VISA UBS"],["a","b","2023-11-29","Tanken P. Arenas","Mietwagen / Wohnmobil","Kreditkarte Claude",43.55,"CLP",41000.0,"","Karte: VISA UBS"],["a","b","2023-11-30","La Serrena, Santiago","Diverses","Kreditkarte Claude",54.23,"CLP",51145.0,"","Karte: VISA UBS"],["a","b","2023-11-30","Last Minute Flug","Diverses","Kreditkarte Claude",1894.91,"CHF",0,"","Karte: VISA UBS"],["a","b","2023-12-01","Latam .com Santiago","Flug","Kreditkarte Claude",46.17,"CLP",43550.0,"","Karte: VISA UBS"],["a","b","2023-12-01","Uber Santiago","Transfer","Kreditkarte Claude",16.22,"CLP",15301.0,"","Karte: VISA UBS"],["a","b","2023-12-02","Duty Free","Einkäufe","Kreditkarte Claude",25.12,"GBP",22.0,"","Karte: VISA UBS"],["a","b","2023-12-02","Swiss Duty Free","Einkäufe","Kreditkarte Claude",51.0,"CHF",0,"","Karte: VISA UBS"],["a","b","2023-12-02","Rest. Heathrow","Verpflegung","Kreditkarte Claude",19.79,"GBP",17.33,"","Karte: VISA UBS"],["a","b","2023-12-02","Rest. Heathrow","Verpflegung","Kreditkarte Claude",4.45,"GBP",3.9,"","Karte: VISA UBS"]]},"Rhodos":{"segs":[],"notes":"","rows":[["a","b","2016-10-12","Bar-Ausgabe","Verpflegung","Bar / TWINT",275.0,"EUR",250.0,"","Datum in Tabelle leer"],["a","b","2016-10-12","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",559.0,"EUR",500.0,"",""],["a","b","2016-08-18","Flug","Diverses","Kreditkarte Claude",1129.8,"CHF",0,"",""],["a","b","2016-08-19","Hotel Aquagrand Anzahlung","Unterkunft","Kreditkarte Bea",1127.0,"EUR",1000.0,"",""],["a","b","2016-10-12","Restzahlung Hotel","Unterkunft","Kreditkarte Claude",1025.46,"EUR",910.0,"",""],["a","b","2016-10-22","Abrechnung Hotel","Unterkunft","Kreditkarte Claude",580.39,"EUR",519.4,"",""],["a","b","2016-10-20","Essen Olive street","Verpflegung","Kreditkarte Claude",111.92,"USD",100.0,"",""],["a","b","2016-10-12","Kreditkartenzahlung","Diverses","Kreditkarte Claude",39.22,"CHF",0,"","Datum in Tabelle leer"]]},"Saas Almagell 14/15":{"segs":[],"notes":"","rows":[["a","b","2014-12-27","Kurtaxe","Unterkunft","Bar / TWINT",49.35,"CHF",0,"","Datum in Tabelle leer"],["a","b","2014-12-29","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",300.0,"CHF",0,"",""],["a","b","2014-12-31","Kreditkartenzahlung","Diverses","Kreditkarte Claude",159.9,"CHF",0,"",""],["a","b","2014-12-31","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",700.0,"CHF",0,"",""],["a","b","2014-12-27","Essen Anteil","Verpflegung","Bar / TWINT",324.2,"CHF",0,"","Datum in Tabelle leer"],["a","b","2014-12-27","Unterkunft (Pauschale)","Unterkunft","Rechnung / Überweisung",1346.6,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2014-12-27","Skibillet (Pauschale)","Aktivitäten","Rechnung / Überweisung",647.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"]]},"Saas Almagell":{"segs":[],"notes":"","rows":[["a","b","2013-12-28","Kurtaxe","Unterkunft","Bar / TWINT",56.7,"CHF",0,"","Datum in Tabelle leer"],["a","b","2013-12-28","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",500.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2013-12-28","Bürgerpass","Aktivitäten","Bar / TWINT",135.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2013-12-28","Essen Anteil","Verpflegung","Bar / TWINT",388.3,"CHF",0,"","Datum in Tabelle leer"],["a","b","2013-12-28","Hotel (Pauschale)","Unterkunft","Rechnung / Überweisung",1137.5,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2013-12-28","Skibillet (Pauschale)","Aktivitäten","Rechnung / Überweisung",1593.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"]]},"Sulawesi, Bali":{"segs":[],"notes":"","rows":[["a","b","2014-08-05","Bar-Ausgabe","Verpflegung","Bar / TWINT",364.11,"CHF",0,"",""],["a","b","2014-07-16","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",1838.0,"CHF",0,"",""],["a","b","2014-07-20","Harvest Seafood Singapore","Verpflegung","Kreditkarte Claude",216.68,"CHF",0,"",""],["a","b","2014-08-04","Celebes Divers, Mapia, Manado","Tauchen","Kreditkarte Bea",1503.2,"CHF",0,"",""],["a","b","2014-07-19","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",59.9,"CHF",0,"",""],["a","b","2014-07-20","EM N EM River Rest. Singapore","Verpflegung","Kreditkarte Claude",74.24,"CHF",0,"",""],["a","b","2014-07-19","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",12.4,"CHF",0,"",""],["a","b","2014-07-20","MBS Observation Deck Singapore","Aktivitäten","Kreditkarte Claude",86.24,"CHF",0,"",""],["a","b","2014-07-19","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",270.3,"CHF",0,"",""],["a","b","2014-07-21","Sprint Cass. Stativ Singapore","Diverses","Kreditkarte Claude",187.53,"CHF",0,"",""],["a","b","2014-07-20","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",78.77,"CHF",0,"",""],["a","b","2014-07-28","Touchnote","Einkäufe","Kreditkarte Claude",2.51,"CHF",0,"",""],["a","b","2014-07-20","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",78.77,"CHF",0,"",""],["a","b","2014-08-02","Touchnote","Einkäufe","Kreditkarte Claude",37.82,"CHF",0,"",""],["a","b","2014-08-04","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",123.63,"CHF",0,"",""],["a","b","2014-07-21","Sprint Cass. 2x Doppel-Klinken-Stecker Singapore","Diverses","Kreditkarte Claude",14.02,"CHF",0,"",""],["a","b","2014-08-05","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",10.0,"CHF",0,"",""],["a","b","2014-08-04","Polo Manado","Diverses","Kreditkarte Claude",26.44,"CHF",0,"",""],["a","b","2014-08-05","Moo Moo Restaurant, Bali","Verpflegung","Kreditkarte Claude",105.26,"CHF",0,"",""],["a","b","2014-08-05","Go Vacation Bali Ausflüge","Flug","Kreditkarte Claude",784.16,"CHF",0,"",""],["a","b","2014-08-06","Painting Semar Kuning Bali","Einkäufe","Kreditkarte Claude",1007.5,"CHF",0,"",""],["a","b","2014-08-06","Carver Daging Wood Gianyar, Bali","Einkäufe","Kreditkarte Claude",153.63,"CHF",0,"",""],["a","b","2014-08-06","Silver Angel to Angel Bali","Einkäufe","Kreditkarte Claude",45.08,"CHF",0,"",""],["a","b","2014-08-06","Silver Sari Dewi Bali","Einkäufe","Kreditkarte Claude",247.25,"CHF",0,"",""],["a","b","2014-08-09","MozzarellA Legian, Bali","Verpflegung","Kreditkarte Claude",107.88,"CHF",0,"",""],["a","b","2014-07-19","Hotel Manado (Pauschale)","Unterkunft","Rechnung / Überweisung",17045.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2014-07-19","Hotel Bali (Pauschale)","Unterkunft","Rechnung / Überweisung",2955.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2014-07-19","Stopover Singapore (Pauschale)","Diverses","Rechnung / Überweisung",225.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2014-07-19","Tauchen (Pauschale)","Tauchen","Rechnung / Überweisung",2285.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"]]},"Tansania":{"segs":[],"notes":"","rows":[["e","b","2017-07-19","Bar Flughafen","","Bar / TWINT",1526.25,"USD",1500.0,"","Datum in Tabelle leer"],["a","b","2017-07-16","Bargeldbezug / Debit","Bargeldbezug","VISA Debit",1526.25,"USD",1500.0,"",""],["a","b","2017-07-25","Mafia Marine Park","Aktivitäten","Kreditkarte Claude",925.85,"USD",944.0,"",""],["a","b","2017-07-19","Getränke Serengeti","Verpflegung","Bar / TWINT",98.7,"USD",97.0,"","Datum in Tabelle leer"],["a","b","2017-08-02","Pole Pole Mafia","Diverses","Kreditkarte Claude",473.75,"USD",473.0,"",""],["a","b","2017-07-19","Tip Staff Serengeti","Trinkgelder","Bar / TWINT",101.75,"USD",100.0,"","Datum in Tabelle leer"],["a","b","2017-08-02","Diving Mafia","Tauchen","Kreditkarte Claude",2381.75,"CHF",0,"","Fremdwährungsbetrag in Tabelle unplausibel (USD 5'421'100), nur CHF übernommen"],["a","b","2017-07-19","Tip Hussein","Trinkgelder","Bar / TWINT",101.75,"USD",100.0,"","Datum in Tabelle leer"],["a","b","2017-07-31","Touchnote","Einkäufe","Kreditkarte Claude",11.8,"EUR",9.95,"",""],["a","b","2017-07-19","Schildkröten","Diverses","Bar / TWINT",50.88,"USD",50.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Getränke Ruaha","Verpflegung","Bar / TWINT",85.47,"USD",84.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Tip Staff Ruaha","Trinkgelder","Bar / TWINT",61.05,"USD",60.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Tip  Hamidu","Trinkgelder","Bar / TWINT",50.88,"USD",50.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Diving Mafia","Tauchen","Bar / TWINT",407.0,"USD",400.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Trinkgeld Luke","Trinkgelder","Bar / TWINT",20.35,"USD",20.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Essen Flughafen","Verpflegung","Bar / TWINT",40.7,"USD",40.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Geschenk Eltern","Einkäufe","Bar / TWINT",20.35,"USD",20.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Getränke Flughafen","Verpflegung","Bar / TWINT",10.18,"USD",10.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Visa","Gebühren / Visa","Bar / TWINT",254.38,"USD",250.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Trinkgeld Träger","Trinkgelder","Bar / TWINT",7.12,"USD",7.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","TG Taxi","Transfer","Bar / TWINT",20.35,"USD",20.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Rest","Diverses","Bar / TWINT",76.31,"USD",75.0,"","Datum in Tabelle leer"],["a","b","2017-07-19","Safari & Inlandflüge (Pauschale)","Flug","Rechnung / Überweisung",21600.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2017-07-19","Mafia & Inlandflüge (Pauschale)","Flug","Rechnung / Überweisung",10450.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2017-07-19","Flüge SWISS (Pauschale)","Flug","Rechnung / Überweisung",6258.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2017-07-19","Tauchen (Pauschale)","Tauchen","Rechnung / Überweisung",2788.75,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2017-07-19","Bargeld-Rest (Tabelle zählt den Bezug als Kosten)","Diverses","Bar / TWINT",119.03,"CHF",0,"","Der Barbezug von 1526.25 ist in der Tabellensumme voll als Kosten gezählt; nicht ausgegebener Rest als Ausgleichsposten"]]},"Tauchsafari Rotes Meer 1":{"segs":[],"notes":"Ohne Datum, in der Tabellensumme nicht enthalten: Flug Claude, Bea −880.00 (Rechnung / Überweisung); Flug Claris −530.00 (Rechnung / Überweisung); Flug Nicola −515.90 (Rechnung / Überweisung); Anz. Frank retour 270.00 (Rechnung / Überweisung); Rest Alena −1431.36 (Rechnung / Überweisung); Rest Nicola −817.36 (Rechnung / Überweisung); Rest Claris −1333.36 (Rechnung / Überweisung) | Teilnehmer-Abrechnung (Anteile, Pässe etc.) siehe Originaltabelle","rows":[["a","b","2018-09-23","Anzahlung MN","Diverses","Rechnung / Überweisung",3500.0,"CHF",0,"",""],["e","b","2019-08-28","Noch vorhanden","","Bar / TWINT",110.51,"EUR",100.0,"",""],["a","b","2019-08-28","Bargeld","Bargeldbezug","VISA Debit",994.62,"EUR",900.0,"",""],["a","b","2018-11-01","Anzahlung Flüge Nicola, Andrina","Flug","Kreditkarte Claude",204.79,"EUR",184.0,"","Karte: VISA"],["e","b","2018-10-01","Anzahlung Geertsen","","Rechnung / Überweisung",810.0,"CHF",0,"",""],["e","b","2019-08-28","Bancomat","","Bar / TWINT",994.62,"EUR",900.0,"",""],["e","b","2019-09-10","TWINT Leon","","VISA Debit",7.0,"CHF",0,"",""],["a","b","2019-08-02","Restzahlung Flüge Nicola, Andrina","Flug","Kreditkarte Claude",827.0,"EUR",732.0,"","Karte: VISA"],["e","b","2018-09-27","Anzahlung Frank","","Rechnung / Überweisung",270.0,"CHF",0,"",""],["a","b","2019-08-29","Flughafen","Diverses","Bar / TWINT",36.0,"CHF",0,"",""],["a","b","2019-08-31","Starbucks Kloten","Verpflegung","Kreditkarte Claude",36.3,"CHF",0,"","Karte: Mastercard"],["e","b","2018-10-11","Anzahlung Andrina","","Rechnung / Überweisung",270.0,"CHF",0,"",""],["e","b","2018-10-30","Anzahlung Melanie","","Rechnung / Überweisung",270.0,"CHF",0,"",""],["a","b","2019-09-04","TZ Alena Boot**","Tauchen","Bar / TWINT",109.96,"EUR",99.5,"",""],["a","b","2019-09-06","Teilzahlung Nicola Boot*","Tauchen","Kreditkarte Claude",215.73,"EUR",185.5,"","Karte: Mastercard"],["e","b","2018-10-31","Anzahlung Lars","","Rechnung / Überweisung",270.0,"CHF",0,"",""],["a","b","2019-09-04","TZ Claris, Boot**","Tauchen","Bar / TWINT",193.4,"EUR",175.0,"",""],["a","b","2019-09-06","Teilzahlung Eltern Boot*","Tauchen","Kreditkarte Claude",578.56,"EUR",497.5,"","Karte: Mastercard"],["e","b","2018-09-26","Anzahlung Stefan","","Rechnung / Überweisung",270.0,"CHF",0,"",""],["a","b","2019-09-04","TZ Rest Boot**","Tauchen","Bar / TWINT",110.51,"EUR",100.0,"",""],["a","b","2019-09-16","The Breakers**","Unterkunft","Kreditkarte Claude",522.28,"EGP",8079.0,"","Karte: Mastercard"],["e","b","2018-10-03","Anzahlung Marc","","Rechnung / Überweisung",270.0,"CHF",0,"",""],["e","b","2019-09-12","Retour Ralf","","Bar / TWINT",22.1,"EUR",20.0,"",""],["a","b","2019-09-16","Medical Center**","Diverses","Kreditkarte Claude",397.08,"EGP",6142.32,"","Karte: Mastercard"],["a","b","2018-11-01","Teilzahlung Flüge","Flug","Rechnung / Überweisung",4335.0,"CHF",0,"",""],["a","b","2019-09-13","Rest","Diverses","Bar / TWINT",77.36,"EUR",70.0,"",""],["a","b","2019-09-16","Tauchen ORCA**","Tauchen","Kreditkarte Claude",203.55,"CHF",0,"","Fremdwährungsbetrag in Tabelle unplausibel (EUR EUR 3148.60), nur CHF übernommen; Karte: Mastercard"],["a","b","2019-09-13","Diverses","Tauchen","Bar / TWINT",636.0,"EUR",575.5,"",""],["e","b","2018-11-26","Flug Geertsen","","Rechnung / Überweisung",880.0,"CHF",0,"",""],["e","b","2018-11-26","Flug Leon","","Rechnung / Überweisung",530.0,"CHF",0,"",""],["e","b","2019-08-08","Flug Andrina","","Rechnung / Überweisung",515.9,"CHF",0,"",""],["e","b","2018-11-09","Flug Marc","","Rechnung / Überweisung",440.0,"CHF",0,"",""],["e","b","2018-10-31","Flug Stefan","","Rechnung / Überweisung",590.0,"CHF",0,"",""],["e","b","2018-11-14","Flug Frank","","Rechnung / Überweisung",485.0,"CHF",0,"",""],["a","b","2019-07-05","Restbetrag","Diverses","Rechnung / Überweisung",16365.0,"CHF",0,"",""],["e","b","2019-07-02","Rest Andrina","","Rechnung / Überweisung",817.36,"CHF",0,"",""],["e","b","2019-07-02","Rest Stefan","","Rechnung / Überweisung",817.36,"CHF",0,"",""],["e","b","2019-07-11","Rest Marc","","Rechnung / Überweisung",1479.36,"CHF",0,"",""],["e","b","2019-07-30","Rest Melanie","","Rechnung / Überweisung",817.36,"CHF",0,"",""],["e","b","2019-08-12","Rest Jan","","Rechnung / Überweisung",1087.36,"CHF",0,"",""],["e","b","2019-07-03","Rest Geertsen","","Rechnung / Überweisung",2666.71,"CHF",0,"",""],["e","b","2019-07-09","Rest Leon","","Rechnung / Überweisung",1333.36,"CHF",0,"",""],["e","b","2019-08-07","Rest Lars (Melanie)","","Rechnung / Überweisung",327.4,"CHF",0,"",""],["e","b","2019-08-10","Rest Lars (Melanie)","","Rechnung / Überweisung",490.0,"CHF",0,"",""],["e","b","2019-09-18","1/3 Claris","","Rechnung / Überweisung",775.59,"CHF",0,"",""],["e","b","2019-09-18","1/3 Alena","","Rechnung / Überweisung",403.77,"CHF",0,"",""],["e","b","2019-09-18","1/3 Nicola","","Rechnung / Überweisung",606.33,"CHF",0,"",""],["a","b","2019-08-14","Strand-TG Hotel","Unterkunft","Rechnung / Überweisung",994.0,"CHF",0,"",""],["e","b","2019-08-14","Strand-TG Ralf, Mäggi","","Rechnung / Überweisung",274.0,"CHF",0,"",""],["e","b","2019-08-14","Strand-TG Leon","","Rechnung / Überweisung",137.0,"CHF",0,"",""],["e","b","2019-08-23","Strand-TG Marc","","Rechnung / Überweisung",137.0,"CHF",0,"",""],["e","b","2019-09-16","Retour Claris Tauchen","","Rechnung / Überweisung",142.0,"CHF",0,"",""]]},"Tauchsafari Rotes Meer 2":{"segs":[],"notes":"Ohne Datum, in der Tabellensumme nicht enthalten: VollCharter Nord, Tiran 18404.00 (Rechnung / Überweisung); Gebühren Boot 3427.20 (Rechnung / Überweisung); Visum 604.80 (Rechnung / Überweisung); Flug 6x 660 1 Wo+1 UB 4065.00 (Rechnung / Überweisung); Flug 7x 555 2 Wo 3885.00 (Rechnung / Überweisung); Flug 3x 720 1 Wo+1 UB 2245.00 (Rechnung / Überweisung); Hotel Total 6916.00 (Rechnung / Überweisung); Tauchpaket inkl. Vers. 1032.00 (Rechnung / Überweisung) | Teilnehmer-Abrechnung (Anteile, Pässe etc.) siehe Originaltabelle","rows":[["a","b","2021-08-28","Anzahlung Pauschal","Diverses","Rechnung / Überweisung",3000.0,"CHF",0,"",""],["a","b","2022-08-18","Flughafen Rest.","Verpflegung","Bar / TWINT",66.6,"CHF",0,"",""],["a","b","2022-08-29","Bancomat Luxor","Bargeldbezug","VISA Debit",50.5,"CHF",0,"",""],["a","b","2022-08-24","Coffee Hurghada","Verpflegung","Kreditkarte Claude",23.18,"CHF",0,"","Karte: Mastercard"],["e","b","2022-08-26","Luxor Lynn","","Bar / TWINT",135.0,"CHF",0,"",""],["a","b","2022-08-29","Bancomat Luxor","Bargeldbezug","VISA Debit",63.83,"CHF",0,"",""],["a","b","2022-08-25","Bancomat Hurghada","Bargeldbezug","Kreditkarte Claude",120.11,"CHF",0,"","Karte: Mastercard"],["e","b","2022-08-26","TWINT Andrina","","Bar / TWINT",25.0,"CHF",0,"",""],["a","b","2022-08-26","Luxor Claude","Diverses","VISA Debit",136.18,"CHF",0,"",""],["a","b","2022-08-24","Nadara Optics","Einkäufe","Kreditkarte Claude",86.95,"CHF",0,"","Karte: Mastercard"],["e","b","2022-08-26","Luxor Claris","","Bar / TWINT",135.0,"CHF",0,"",""],["a","b","2022-08-26","Luxor Bea","Diverses","VISA Debit",130.94,"CHF",0,"",""],["a","b","2022-08-25","Blue Seas Abrechnung","Diverses","Kreditkarte Claude",96.31,"CHF",0,"","Karte: Mastercard"],["a","b","2022-08-30","Zustupf Claris","Diverses","Bar / TWINT",520.0,"CHF",0,"",""],["a","b","2022-08-26","Luxor Lynn","Diverses","VISA Debit",136.18,"CHF",0,"",""],["a","b","2022-08-31","Tauchen Extra Divers","Tauchen","Kreditkarte Claude",240.5,"CHF",0,"","Karte: Mastercard"],["a","b","2022-08-30","Zustupf Nicola","Diverses","Bar / TWINT",300.0,"CHF",0,"",""],["a","b","2022-08-26","Luxor Claris","Diverses","VISA Debit",136.18,"CHF",0,"",""],["a","b","2022-08-31","Mövenpick","Unterkunft","Kreditkarte Claude",12.12,"CHF",0,"","Karte: Mastercard"],["e","b","2022-08-30","Anteil Claris","","Bar / TWINT",40.0,"CHF",0,"",""],["a","b","2022-09-01","Flughafen, Kaffee","Verpflegung","Kreditkarte Claude",14.32,"CHF",0,"","Karte: Mastercard"],["a","b","2022-08-30","Auslage Lynn","Diverses","Bar / TWINT",30.0,"CHF",0,"",""],["a","b","2022-06-19","Claude – Endzahlung","Diverses","Rechnung / Überweisung",37579.0,"CHF",0,"",""],["e","b","2021-09-15","Alena – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-02-17","Alena – Boot, Flug, Gebühren","","Rechnung / Überweisung",1736.44,"CHF",0,"",""],["e","b","2022-04-25","Alena – Hotel","","Rechnung / Überweisung",683.0,"CHF",0,"",""],["e","b","2021-09-13","Andrina – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-01-07","Andrina – Boot, Flug, Gebühren","","Rechnung / Überweisung",1736.44,"CHF",0,"",""],["e","b","2021-09-17","Claris – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-04-11","Claris – Boot, Flug, Gebühren","","Rechnung / Überweisung",1631.44,"CHF",0,"",""],["e","b","2022-04-11","Claris – Hotel","","Rechnung / Überweisung",740.0,"CHF",0,"",""],["e","b","2021-09-13","Jan – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-05-05","Jan – Boot, Flug, Gebühren","","Rechnung / Überweisung",1796.44,"CHF",0,"",""],["e","b","2021-09-15","Lars – Anzahlung I","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-04-13","Lars – Boot, Flug, Gebühren","","Rechnung / Überweisung",1076.44,"CHF",0,"",""],["e","b","2021-09-24","Leon – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-05-04","Leon – Boot, Flug, Gebühren","","Rechnung / Überweisung",1796.44,"CHF",0,"",""],["e","b","2021-09-16","Lynn – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-03-24","Lynn – Boot, Flug, Gebühren","","Rechnung / Überweisung",2731.45,"CHF",0,"",""],["e","b","2021-09-13","Mäggie – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-05-04","Mäggie – Boot, Flug, Gebühren","","Rechnung / Überweisung",1736.44,"CHF",0,"",""],["e","b","2021-09-17","Marc – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-03-31","Marc – Boot, Flug, Gebühren","","Rechnung / Überweisung",1631.44,"CHF",0,"",""],["e","b","2022-03-31","Marc – Hotel","","Rechnung / Überweisung",910.0,"CHF",0,"",""],["e","b","2022-05-06","Marc – Tauchpaket","","Rechnung / Überweisung",258.0,"CHF",0,"",""],["e","b","2021-09-13","Melanie – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-04-01","Melanie – Boot, Flug, Gebühren","","Rechnung / Überweisung",1076.44,"CHF",0,"",""],["e","b","2021-09-13","Nicola – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-04-05","Nicola – Boot, Flug, Gebühren","","Rechnung / Überweisung",1736.44,"CHF",0,"",""],["e","b","2021-09-13","Nijo – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-01-19","Nijo – Boot, Flug, Gebühren","","Rechnung / Überweisung",1631.44,"CHF",0,"",""],["e","b","2022-02-17","Nijo – Hotel","","Rechnung / Überweisung",740.0,"CHF",0,"",""],["e","b","2021-09-29","Philipp – Anzahlung","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-03-31","Philipp – Boot, Flug, Gebühren","","Rechnung / Überweisung",1796.44,"CHF",0,"",""],["e","b","2021-09-13","Ralf – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-02-25","Ralf – Boot, Flug, Gebühren","","Rechnung / Überweisung",1631.44,"CHF",0,"",""],["e","b","2022-02-25","Ralf – Hotel","","Rechnung / Überweisung",690.0,"CHF",0,"",""],["e","b","2022-04-22","Ralf – Tauchpaket","","Rechnung / Überweisung",258.0,"CHF",0,"",""],["e","b","2021-09-13","Stefan – Anzahlung T","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-04-05","Stefan – Boot, Flug, Gebühren","","Rechnung / Überweisung",1631.44,"CHF",0,"",""],["e","b","2022-04-06","Stefan – Hotel","","Rechnung / Überweisung",690.0,"CHF",0,"",""],["e","b","2022-05-09","Stefan – Tauchpaket","","Rechnung / Überweisung",258.0,"CHF",0,"",""],["e","b","2021-09-15","Tobi – Anzahlung I","","Rechnung / Überweisung",170.0,"CHF",0,"",""],["e","b","2022-02-17","Tobi – Boot, Flug, Gebühren","","Rechnung / Überweisung",1736.44,"CHF",0,"",""],["e","b","2022-08-18","In Tabellensumme nicht mitgezählt (Coffee Hurghada, Bancomat Hurghada)","","Kreditkarte Claude",143.36,"CHF",0,"","Die ersten zwei Kreditkartenzeilen (23.18 und 120.11) fehlen in der Tabellensumme; Ausgleichsposten, damit die Summe der Tabelle entspricht"]]},"Tauchsafari Rotes Meer 3":{"segs":[],"notes":"","rows":[["a","b","2024-10-09","Edelweiss-Flug Bea","Flug","Rechnung / Überweisung",540.0,"CHF",0,"",""],["a","b","2025-09-03","Abschluss Boot","Tauchen","Bar / TWINT",115.88,"EUR",124.0,"",""],["a","b","2025-09-10","Hotelabrechnung","Unterkunft","Kreditkarte Claude",119.53,"EUR",127.92,"","Karte: VISA UBS"],["a","b","2024-10-09","Edelweiss-Flug Claude","Flug","Rechnung / Überweisung",540.0,"CHF",0,"",""],["a","b","2025-09-03","Trinkgeld Boot","Tauchen","Bar / TWINT",186.9,"EUR",200.0,"",""],["a","b","2025-09-10","Tauchabrechnung","Tauchen","Kreditkarte Claude",402.1,"EGP",23104.0,"","Karte: VISA UBS"],["a","b","2024-10-28","Mövenpick Antzahlung","Unterkunft","Rechnung / Überweisung",795.0,"CHF",0,"",""],["a","b","2025-09-03","Endrechnung Boot","Tauchen","Bar / TWINT",23.36,"EUR",25.0,"",""],["a","b","2025-07-14","Mövenpick Restzahlung","Unterkunft","Rechnung / Überweisung",1855.0,"CHF",0,"",""],["a","b","2025-09-03","Bar","Verpflegung","Bar / TWINT",65.42,"EUR",70.0,"",""],["a","b","2025-03-19","Anzahlung Ocean Windows","Diverses","Rechnung / Überweisung",1050.0,"CHF",0,"",""],["a","b","2025-09-03","Transfer","Transfer","Bar / TWINT",46.73,"EUR",50.0,"",""],["e","b","2025-03-17","Anz.-Anteil Nijo","","Rechnung / Überweisung",150.0,"CHF",0,"",""],["a","b","2025-09-10","Hibiskus","Diverses","Bar / TWINT",18.69,"EUR",20.0,"",""],["e","b","2025-03-24","Anz.-Anteil Claris","","Rechnung / Überweisung",150.0,"CHF",0,"",""],["a","b","2025-09-11","Trinkgeld Hotel","Unterkunft","Bar / TWINT",37.38,"EUR",40.0,"",""],["e","b","2025-03-18","Anz.-Anteil Andrina","","Rechnung / Überweisung",150.0,"CHF",0,"",""],["a","b","2025-09-08","Trinkgeld Ausflug","Aktivitäten","Bar / TWINT",10.0,"CHF",0,"",""],["e","b","2025-03-20","Anz.-Anteil Nicola","","Rechnung / Überweisung",150.0,"CHF",0,"",""],["a","b","2025-09-10","Trinkgeld Tauchen","Tauchen","Bar / TWINT",18.69,"EUR",20.0,"",""],["e","b","2025-05-26","Anz.-Anteil Alena","","Rechnung / Überweisung",150.0,"CHF",0,"",""],["e","b","2025-07-02","Rest.-Anteil Nijo","","Rechnung / Überweisung",1350.0,"CHF",0,"",""],["e","b","2025-07-01","Rest.-Anteil Claris","","Rechnung / Überweisung",1350.0,"CHF",0,"",""],["e","b","2025-06-30","Rest.-Anteil Andrina","","Rechnung / Überweisung",1350.0,"CHF",0,"",""],["e","b","2025-07-01","Rest.-Anteil Nicola","","Rechnung / Überweisung",1350.0,"CHF",0,"",""],["e","b","2025-07-14","Rest.-Anteil Alena","","Rechnung / Überweisung",1350.0,"CHF",0,"",""],["a","b","2025-06-30","Restzahlung Ocean W., 30.6.25","Diverses","Rechnung / Überweisung",9450.0,"CHF",0,"",""]]},"USA '14":{"segs":[],"notes":"","rows":[["a","b","2014-04-18","Bar-Ausgabe","Verpflegung","Bar / TWINT",67.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2014-04-18","Kreditkartenzahlung","Diverses","Kreditkarte Claude",4450.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2014-04-18","Bar-Ausgabe","Verpflegung","Bar / TWINT",189.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2014-04-18","Bar-Ausgabe","Verpflegung","Bar / TWINT",186.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2014-04-18","Bar-Ausgabe","Verpflegung","Bar / TWINT",276.0,"CHF",0,"","Datum in Tabelle leer"],["a","b","2014-04-18","Hotel (Pauschale)","Unterkunft","Rechnung / Überweisung",1900.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"],["a","b","2014-04-18","Flug (Pauschale)","Diverses","Rechnung / Überweisung",6000.0,"CHF",0,"","Pauschalbetrag aus Kategoriesumme der Tabelle; Datum nicht erfasst"]]},"W. Lahmy Azur":{"segs":[],"notes":"Ohne Datum, in der Tabellensumme nicht enthalten: VISA One 28.50 (Kreditkarte Bea)","rows":[["e","b","2026-10-21","Abheben","Bargeldbezug","Bar / TWINT",400.0,"EUR",400.0,"",""],["a","b","2026-10-17","Wadi Lahmy Azur R.","Diverses","Kreditkarte Claude",1275.67,"USD",1475.14,"","Karte: VISA UBS"],["a","b","2026-11-06","Retour","Aktivitäten","Bar / TWINT",40.0,"EUR",40.0,"",""],["a","b","2026-10-17","Edelweiss ZRH-RMF","Flug","Kreditkarte Claude",1405.2,"CHF",0,"","Karte: VISA UBS"],["a","b","2026-11-05","Trinkgelder","Trinkgelder","Bar / TWINT",100.0,"EUR",100.0,"",""],["a","b","2026-10-18","Visa2Egypt Cairo EGY","Diverses","Kreditkarte Claude",25.63,"USD",30.0,"","Karte: VISA UBS"],["a","b","2026-10-22","Visa","Gebühren / Visa","Bar / TWINT",70.0,"EUR",70.0,"",""],["a","b","2026-11-05","Abrechnung Tauchen","Tauchen","Kreditkarte Claude",803.57,"EGP",51269.0,"","Karte: VISA UBS"],["a","b","2026-10-22","Transfer","Transfer","Bar / TWINT",160.0,"EUR",160.0,"",""],["a","b","2026-11-05","Abrechnung Hotel","Unterkunft","Kreditkarte Claude",169.31,"EUR",178.0,"","Karte: VISA UBS"],["a","b","2026-11-02","Hibiskus, Cola","Diverses","Bar / TWINT",20.0,"EUR",20.0,"",""],["a","b","2026-11-06","Saily eSim Claude","Einkäufe","Kreditkarte Claude",28.5,"CHF",0,"","Karte: VISA UBS"],["a","b","2026-11-06","Saily eSim Claude","Einkäufe","Kreditkarte Claude",12.7,"CHF",0,"","Karte: VISA UBS"],["a","b","2026-11-06","Uber","Transfer","Kreditkarte Claude",39.9,"CHF",0,"","Karte: VISA UBS"],["a","b","2026-11-06","Centerbar Airport","Verpflegung","Kreditkarte Claude",40.3,"CHF",0,"","Karte: VISA UBS"],["a","b","2026-11-06","Juwelier Wadi Lahmy Azur","Einkäufe","Kreditkarte Claude",807.39,"EGP",51379.0,"","Karte: VISA UBS"],["a","b","2026-11-09","Flughafen Marsa Alam","Diverses","Kreditkarte Claude",20.83,"EGP",1300.0,"","Karte: VISA UBS"]]},"Weltreise 27":{"segs":["Alena","Australien","Hinreise","Indonesien","Singapur"],"notes":"Flug ZRH-MNL für Alena: 856.20 CHF, wird von Alena zurückerstattet (neutral, nicht erfasst) | Noch ohne Preis: Flug MNL-DPS (Philippinen); Flug DPS-CNS (Australien); Flug BME-SYD (Australien); Flug SYD-ZRH (Heimreise)","rows":[["a","b","2026-11-06","Dusit Thani  Laguna Singapur","Diverses","Kreditkarte Claude",145.99,"CHF",0,"Singapur","Karte: VISA UBS"],["a","g","2027-02-01","DoubleTree by Hilton Jakarta - Diponegoro","Diverses","Kreditkarte Claude",184.11,"IDR",4111580.0,"Indonesien","Karte: VISA UBS; Datum in Tabelle leer"],["a","g","2027-02-01","Swiss-Belhotel Sorong","Flug","Kreditkarte Claude",49.26,"IDR",1100000.0,"Indonesien","Karte: VISA UBS; Datum in Tabelle leer"],["a","b","2026-06-02","Anzahlung Camper Cairns-Broome","Mietwagen / Wohnmobil","Kreditkarte Claude",1454.07,"AUD",2551.0,"Australien","Karte: VISA UBS"],["a","b","2026-05-14","Flug ZRH-SIN-CGK Swiss","Flug","Kreditkarte Claude",1514.0,"CHF",0,"Hinreise","Karte: VISA UBS"],["a","b","2026-05-14","Flug CGK-SOQ Booking","Diverses","Kreditkarte Claude",481.0,"CHF",0,"Hinreise","Karte: VISA UBS"],["a","b","2026-09-14","Flug SOQ-DPS, annulliert","Diverses","Kreditkarte Claude",264.46,"IDR",5906000.0,"","Karte: VISA UBS"],["a","b","2026-10-24","Flug SOQ-CGK-DPS, neu","Diverses","Kreditkarte Claude",460.04,"IDR",9532600.0,"Indonesien","Karte: VISA UBS"],["a","b","2026-11-07","Flug DPS-MNL","Diverses","Kreditkarte Claude",341.1,"CHF",0,"Indonesien","Karte: VISA UBS"]]}};

/* Korrekturen nach dem Detail-Import (einmalig je Schlüssel, idempotent) */
const SEED_FIXES = [
 { key: 'methods-visa#1', renameMethods: true },
 { key: 'jahre-0027#1', fixYears: true }, // Tippfehler im Jahr (0027 → 2027) // Kreditkarte Claude/Bea → VISA Claude/Bea
 { key: 'wr27-fluege#1', trip: 'Weltreise 27',
   dropNotes: ['Flug ZRH-MNL für Alena', 'Noch ohne Preis:'],
   dropSegs: ['Alena'],
   add: [
     { text: 'Flug MNL-DPS', seg: 'Philippinen', cat: 'Flug', date: '2027-02-01', note: 'Preis noch offen; Datum Platzhalter (Reisebeginn)' },
     { text: 'Flug BME-SYD', seg: 'Australien', cat: 'Flug', date: '2027-02-01', note: 'Preis noch offen; Datum Platzhalter (Reisebeginn)' },
     { text: 'Flug SYD-ZRH', seg: 'Heimreise', cat: 'Flug', date: '2027-02-01', note: 'Preis noch offen; Datum Platzhalter (Reisebeginn)' }
   ] },
 { key: 'kategorien#1', recat: [
   ["4-Vallées", "Anzahlung 1/3", "Diverses", "Unterkunft"],
   ["4-Vallées", "Restzahlung 1/3", "Diverses", "Unterkunft"],
   ["4-Vallées", "Maestro", "Diverses", "Bargeldbezug"],
   ["Alaska", "Fat Ptarmigan Anchorage", "Diverses", "Verpflegung"],
   ["Alaska", "Einkauf Frankfurt", "Diverses", "Einkäufe"],
   ["Alaska", "Aramark Wac front desk", "Diverses", "Aktivitäten"],
   ["Alaska", "Rivers Edge RV Fairbanks", "Diverses", "Unterkunft"],
   ["Alaska", "Real Superstore Whitehorse", "Diverses", "Verpflegung"],
   ["Alaska", "Mikes Palace Valdez", "Diverses", "Verpflegung"],
   ["Alaska", "Once in a blue moose Seward", "Diverses", "Einkäufe"],
   ["Anzère 15/16", "Anzahlung", "Diverses", "Unterkunft"],
   ["Anzère 15/16", "Restzahlung", "Diverses", "Unterkunft"],
   ["Anzère 16/17", "Anzahlung", "Diverses", "Unterkunft"],
   ["Anzère 16/17", "Restzahlung", "Diverses", "Unterkunft"],
   ["Anzère 16/17", "Pizzeria", "Diverses", "Verpflegung"],
   ["Basken, Galizien, Portugal", "WDFG MADRID MILENIUM", "Diverses", "Einkäufe"],
   ["Basken, Galizien, Portugal", "O Relax do Rio", "Diverses", "Unterkunft"],
   ["Basken, Galizien, Portugal", "PUENTE COLGANTE LAS...", "Diverses", "Aktivitäten"],
   ["Basken, Galizien, Portugal", "BLINKAY MOBILITY GERNI", "Diverses", "Mietwagen / Wohnmobil"],
   ["Basken, Galizien, Portugal", "CARAVANSERAI", "Diverses", "Verpflegung"],
   ["Basken, Galizien, Portugal", "COMMUNE DE BIARRITZ", "Diverses", "Mietwagen / Wohnmobil"],
   ["Basken, Galizien, Portugal", "INTERBIAK", "Diverses", "Mietwagen / Wohnmobil"],
   ["Basken, Galizien, Portugal", "INATEL Linhares", "Diverses", "Unterkunft"],
   ["Basken, Galizien, Portugal", "ES ENEKURI", "Diverses", "Verpflegung"],
   ["Basken, Galizien, Portugal", "A Fuego lento", "Diverses", "Verpflegung"],
   ["Basken, Galizien, Portugal", "Sercotel Bilbao", "Diverses", "Unterkunft"],
   ["Basken, Galizien, Portugal", "Petiscos do Cardeal", "Diverses", "Verpflegung"],
   ["Basken, Galizien, Portugal", "El Tejado de Santa Ana", "Diverses", "Unterkunft"],
   ["Basken, Galizien, Portugal", "Solitobeach", "Diverses", "Verpflegung"],
   ["Les Arcs 17/18", "Anzahlung", "Diverses", "Unterkunft"],
   ["Les Arcs 17/18", "Restzahlung", "Diverses", "Unterkunft"],
   ["Les Arcs 17/18", "SHERPA PLAN LANDRY", "Diverses", "Verpflegung"],
   ["Malediven 21", "Anzahlung", "Diverses", "Unterkunft"],
   ["Malediven 21", "Endzahlung Komandoo", "Diverses", "Unterkunft"],
   ["Malediven 21", "Restzahlung", "Diverses", "Unterkunft"],
   ["Malediven 24", "Anzahlung Let‘s go", "Diverses", "Unterkunft"],
   ["Malediven 24", "Restzahlung Let‘s go", "Diverses", "Unterkunft"],
   ["Malediven 24", "ExpressVPN", "Diverses", "Gebühren / Visa"],
   ["NY", "PARADIS #9973 Q02 NEWARK     USA", "Diverses", "Einkäufe"],
   ["NY", "NOVECENTO                NEW YORK     USA", "Diverses", "Verpflegung"],
   ["NY", "NINOS 46                 NEW YORK     USA", "Diverses", "Verpflegung"],
   ["NY", "A EAGLE OUTFTR00022483   NEW YORK     USA", "Diverses", "Einkäufe"],
   ["NY", "PUTTANESCA               NEW YORK     USA", "Diverses", "Verpflegung"],
   ["NY", "BLADES BOARD & SKATES    NEW YORK     USA", "Diverses", "Einkäufe"],
   ["NY", "VICTORIA'S SECRET #135  NEW YORK     USA", "Diverses", "Einkäufe"],
   ["NY", "Flug (Pauschale)", "Diverses", "Flug"],
   ["Oman 25", "Flug", "Diverses", "Flug"],
   ["Oman 25", "OOREDOO - AIRPORT...", "Diverses", "Einkäufe"],
   ["Oman 25", "HYPERMAX QURUM CIT", "Diverses", "Verpflegung"],
   ["Oman 25", "OMAN ACROSS AGES...", "Diverses", "Aktivitäten"],
   ["Oman 25", "OMAN OIL- SHANAH...", "Diverses", "Mietwagen / Wohnmobil"],
   ["Oman 25", "Rub Ali Khali Express", "Diverses", "Aktivitäten"],
   ["Oman 25", "AL MAHA - 515 MCT..", "Diverses", "Mietwagen / Wohnmobil"],
   ["Oman 25", "AL MAHA - 630 MCT...", "Diverses", "Mietwagen / Wohnmobil"],
   ["Oman 25", "AL BALEED ANANTARA", "Diverses", "Unterkunft"],
   ["Oman 25", "WEIHR. BRENNER, KARTEN", "Diverses", "Einkäufe"],
   ["Oman 25", "WEIHRAUCH", "Diverses", "Einkäufe"],
   ["Patagonien", "Soho luxury suites", "Diverses", "Unterkunft"],
   ["Patagonien", "Alle – Inlandflug alle", "Diverses", "Flug"],
   ["Patagonien", "El Taller de Orfebrería", "Diverses", "Einkäufe"],
   ["Patagonien", "Last Minute Flug", "Diverses", "Flug"],
   ["Rhodos", "Flug", "Diverses", "Flug"],
   ["Sulawesi, Bali", "Sprint Cass. Stativ Singapore", "Diverses", "Einkäufe"],
   ["Sulawesi, Bali", "Sprint Cass. 2x Doppel-Klinken-Stecker Singapore", "Diverses", "Einkäufe"],
   ["Sulawesi, Bali", "Polo Manado", "Diverses", "Einkäufe"],
   ["Sulawesi, Bali", "Stopover Singapore (Pauschale)", "Diverses", "Unterkunft"],
   ["Tansania", "Pole Pole Mafia", "Diverses", "Unterkunft"],
   ["Tansania", "Schildkröten", "Diverses", "Aktivitäten"],
   ["Tauchsafari Rotes Meer 1", "Anzahlung MN", "Diverses", "Tauchen"],
   ["Tauchsafari Rotes Meer 1", "Restbetrag", "Diverses", "Tauchen"],
   ["Tauchsafari Rotes Meer 2", "Anzahlung Pauschal", "Diverses", "Tauchen"],
   ["Tauchsafari Rotes Meer 2", "Luxor Claude", "Diverses", "Aktivitäten"],
   ["Tauchsafari Rotes Meer 2", "Luxor Bea", "Diverses", "Aktivitäten"],
   ["Tauchsafari Rotes Meer 2", "Luxor Lynn", "Diverses", "Aktivitäten"],
   ["Tauchsafari Rotes Meer 2", "Luxor Claris", "Diverses", "Aktivitäten"],
   ["Tauchsafari Rotes Meer 2", "Blue Seas Abrechnung", "Diverses", "Tauchen"],
   ["Tauchsafari Rotes Meer 2", "Claude – Endzahlung", "Diverses", "Tauchen"],
   ["Tauchsafari Rotes Meer 3", "Anzahlung Ocean Windows", "Diverses", "Tauchen"],
   ["Tauchsafari Rotes Meer 3", "Hibiskus", "Diverses", "Verpflegung"],
   ["Tauchsafari Rotes Meer 3", "Restzahlung Ocean W., 30.6.25", "Diverses", "Tauchen"],
   ["USA '14", "Flug (Pauschale)", "Diverses", "Flug"],
   ["W. Lahmy Azur", "Wadi Lahmy Azur R.", "Diverses", "Unterkunft"],
   ["W. Lahmy Azur", "Visa2Egypt Cairo EGY", "Diverses", "Gebühren / Visa"],
   ["W. Lahmy Azur", "Hibiskus, Cola", "Diverses", "Verpflegung"],
   ["Weltreise 27", "Dusit Thani  Laguna Singapur", "Diverses", "Unterkunft"],
   ["Weltreise 27", "DoubleTree by Hilton Jakarta - Diponegoro", "Diverses", "Unterkunft"],
   ["Weltreise 27", "Flug CGK-SOQ Booking", "Diverses", "Flug"],
   ["Weltreise 27", "Flug SOQ-DPS, annulliert", "Diverses", "Flug"],
   ["Weltreise 27", "Flug SOQ-CGK-DPS, neu", "Diverses", "Flug"],
   ["Weltreise 27", "Flug DPS-MNL", "Diverses", "Flug"],
   ["Alaska", "Bier Condor", "Flug", "Verpflegung"],
   ["Alaska", "Bear Paw Camper Park Valdez", "Mietwagen / Wohnmobil", "Unterkunft"],
   ["Alaska", "Cruise America inkl. Depot", "Bargeldbezug", "Mietwagen / Wohnmobil"],
   ["Alaska", "Cruise America zusätzl. zu Depot", "Bargeldbezug", "Mietwagen / Wohnmobil"],
   ["Basken, Galizien, Portugal", "Hotel – Sercotel lastminute", "Flug", "Unterkunft"],
   ["Malediven 24", "Bier Edelweiss", "Flug", "Verpflegung"],
   ["Malediven 24", "Costa Cofee", "Gebühren / Visa", "Verpflegung"],
   ["Sulawesi, Bali", "Go Vacation Bali Ausflüge", "Flug", "Aktivitäten"],
   ["Weltreise 27", "Swiss-Belhotel Sorong", "Flug", "Unterkunft"],
   ["Oman 25", "One way Gebühr", "Gebühren / Visa", "Mietwagen / Wohnmobil"],
   ["Anzère 15/16", "Skibrille Claris", "Aktivitäten", "Einkäufe"],
   ["Tauchsafari Rotes Meer 3", "Trinkgeld Hotel", "Unterkunft", "Trinkgelder"],
   ["Tauchsafari Rotes Meer 3", "Trinkgeld Boot", "Tauchen", "Trinkgelder"],
   ["Tauchsafari Rotes Meer 3", "Trinkgeld Tauchen", "Tauchen", "Trinkgelder"],
   ["Tauchsafari Rotes Meer 3", "Trinkgeld Ausflug", "Aktivitäten", "Trinkgelder"]
 ] },
 { key: 'kategorien#2', recat: [ // Ausgaben aus Bargeld (Bezug −, Bankomat +, Ausgaben −) – kein Tauchen
   ["Barcelona, Katalonien", "diverse Ausgaben", "Tauchen", "Diverses"]
 ] },
 { key: 'plattform#1', guessPlatform: true }, // Buchungsplattform aus Bezeichnung/Notiz
 { key: 'plattform-iata#1', guessPlatform: true }, // Airlines mit IATA-Code, z. B. SWISS → SWISS (LX)
 { key: 'wla-bargeld#1', trip: 'W. Lahmy Azur', add: [ // Bezug vom Privatkonto (−) zum Eingang «Abheben» (+) – sonst sind die Kosten um 400 zu tief
   { text: 'Bargeldbezug Privatkonto', cat: 'Bargeldbezug', type: 'ausgabe', status: 'bezahlt', chf: 400, method: 'VISA Debit', date: '2026-10-21', note: 'Gegenbuchung zu «Abheben» (Bargeld)', skipIf: { cat: 'Bargeldbezug', chf: 400 } }
 ] },
 { key: 'arten3#1', planNoPrice: true } // offene Buchungen ohne Betrag → «geplant» (noch nicht gebucht)
];
