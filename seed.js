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
