// 🔧 VERVANG DEZE CONFIG MET JOUW FIREBASE PROJECT CONFIG
// Ga naar https://console.firebase.google.com → Project settings → General → Web app
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Categories & questions (shared)
export const CATEGORIES = [
  { id: 'algemeen', name: 'Algemeen', icon: '📚' },
  { id: 'geschiedenis', name: 'Geschiedenis', icon: '🏛️' },
  { id: 'geografie', name: 'Geografie', icon: '🌍' },
  { id: 'sport', name: 'Sport', icon: '⚽' },
  { id: 'cultuur', name: 'Cultuur', icon: '🎭' }
];

export const QUESTIONS = {
  algemeen: [
    { q: 'Hoeveel provincies heeft Nederland?', options: ['10', '11', '12', '13'], answer: 2 },
    { q: 'Wat is de hoofdstad van Nederland?', options: ['Rotterdam', 'Amsterdam', 'Den Haag', 'Utrecht'], answer: 1 },
    { q: 'Welke kleur heeft de middenstreep van de Nederlandse vlag?', options: ['Rood', 'Wit', 'Blauw', 'Oranje'], answer: 1 },
    { q: 'Hoe heet de Nederlandse luchtvaartmaatschappij?', options: ['KLM', 'Transavia', 'Corendon', 'TUI'], answer: 0 },
    { q: 'Wat is de landcode van Nederland?', options: ['NL', 'NE', 'ND', 'NT'], answer: 0 }
  ],
  geschiedenis: [
    { q: 'In welk jaar werd de VOC opgericht?', options: ['1602', '1605', '1610', '1621'], answer: 0 },
    { q: 'Wie was de eerste koning der Nederlanden?', options: ['Willem I', 'Willem II', 'Willem III', 'Willem-Alexander'], answer: 0 },
    { q: 'In welk jaar werd de Nederlandse Grondwet ingesteld?', options: ['1798', '1814', '1848', '1867'], answer: 0 },
    { q: 'Welk beleg duurde van 1573 tot 1574?', options: ['Beleg van Leiden', 'Beleg van Haarlem', 'Beleg van Alkmaar', 'Beleg van Breda'], answer: 0 },
    { q: 'Wie schilderde de Nachtwacht?', options: ['Vincent van Gogh', 'Rembrandt van Rijn', 'Johannes Vermeer', 'Piet Mondriaan'], answer: 1 }
  ],
  geografie: [
    { q: 'Wat is de hoogste berg van Nederland?', options: ['Vaalserberg', 'Grevelingse berg', 'Kop van de Berg', 'Amerongse Berg'], answer: 0 },
    { q: 'Door welke stad stroomt de Rijn niet?', options: ['Arnhem', 'Nijmegen', 'Rotterdam', 'Utrecht'], answer: 2 },
    { q: 'Hoeveel inwoners heeft Nederland ongeveer?', options: ['15 miljoen', '17,5 miljoen', '20 miljoen', '22 miljoen'], answer: 1 },
    { q: 'Wat is de grootste Waddeneiland?', options: ['Texel', 'Terschelling', 'Ameland', 'Schiermonnikoog'], answer: 0 },
    { q: 'Welke provincie grenst niet aan Duitsland?', options: ['Limburg', 'Groningen', 'Drenthe', 'Zeeland'], answer: 3 }
  ],
  sport: [
    { q: 'Hoeveel keer won Ajax de Champions League?', options: ['3', '4', '5', '6'], answer: 1 },
    { q: 'Wie is de topscorer aller tijden van Oranje?', options: ['Robin van Persie', 'Patrick Kluivert', 'Klaas-Jan Huntelaar', 'Arjen Robben'], answer: 0 },
    { q: 'In welk jaar won Nederland het EK voetbal?', options: ['1984', '1988', '1992', '2000'], answer: 1 },
    { q: 'Hoe heet het stadion van Feyenoord?', options: ['De Kuip', 'Johan Cruijff ArenA', 'Philips Stadion', 'De Grolsch Veste'], answer: 0 },
    { q: 'Welke Nederlander won de Tour de France?', options: ['Joop Zoetemelk', 'Jan Janssen', 'Steven Rooks', 'Beide A en B'], answer: 3 }
  ],
  cultuur: [
    { q: 'Wat is het nationale symbool van Nederland?', options: ['Leeuw', 'Adelaar', 'Hert', 'Wolf'], answer: 0 },
    { q: 'Hoe heet het beroemde kaasmarktplaatsje?', options: ['Alkmaar, Gouda, Edam', 'Amsterdam, Rotterdam, Utrecht', 'Haarlem, Leiden, Delft', 'Groningen, Leeuwarden, Assen'], answer: 0 },
    { q: 'Wat is "haring happen"?', options: ['Een dans', 'Raw haring eten', 'Een feest', 'Een sport'], answer: 1 },
    { q: 'Wie schreef "Max Havelaar"?', options: ['Multatuli', 'Harry Mulisch', 'Gerard Reve', 'Willem Frederik Hermans'], answer: 0 },
    { q: 'Wat is de bekendste Nederlandse DJ?', options: ['Tiesto', 'Armin van Buuren', 'Martin Garrix', 'Hardwell'], answer: 0 }
  ]
};
