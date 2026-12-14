# 🎮 PubQuiz Nederland - Firebase Edition

Kahoot-stijl pubquiz voor 5 categorieën × 5 vragen over Nederland. Werkt 100% client-side met **Firebase Realtime Database** - perfect voor **GitHub Pages**, **Netlify**, **Vercel**, **ct.ws**, of elke statische hosting.

## 🚀 Snelle setup (5 minuten)

### 1. Firebase project aanmaken
1. Ga naar [Firebase Console](https://console.firebase.google.com)
2. **Add project** → naam invullen → **Continue** → **Disable** Google Analytics → **Create project**
3. In project: **Build** → **Realtime Database** → **Create database**
   - Locatie: `europe-west1` (Belgium) of `us-central1`
   - **Start in test mode** (belangrijk!)
4. **Project settings** (tandwiel) → **General** → **Web app** (</> icoon)
   - Nickname: `pubquiz` → **Register app**
   - **Copy de config object** (apiKey, authDomain, databaseURL, etc.)

### 2. Config invoeren
Bewerk `public/firebase-config.js`:
```javascript
const firebaseConfig = {
  apiKey: "JOUW_API_KEY",
  authDomain: "JOUW_PROJECT.firebaseapp.com",
  databaseURL: "https://JOUW_PROJECT-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "JOUW_PROJECT",
  storageBucket: "JOUW_PROJECT.appspot.com",
  messagingSenderId: "JOUW_SENDER_ID",
  appId: "JOUW_APP_ID"
};
```
> **Let op:** `databaseURL` moet je Realtime Database URL zijn (niet Firestore!)

### 3. Database rules (test mode)
In Firebase Console → **Realtime Database** → **Rules**:
```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```
> Voor productie: beperk tot je domein met auth.

### 4. Deployen
**GitHub Pages:**
1. Push deze folder naar GitHub repo
2. Settings → Pages → Source: `Deploy from branch` → `main` / `public` folder
3. Klaar! URL: `https://jouwnaam.github.io/repo/`

**Netlify/Vercel/ct.ws:**
- Sleep `public` folder naar dashboard of koppel Git repo
- Build command: *leeg* / Output folder: `public`

## 🎯 Spelen
1. Open **Host scherm** (beamer/TV) → toont 6-letterige code
2. Spelers open **Spelen op telefoon** → code + naam invullen
3. Host kiest categorie → **Start Spel**
4. Vraag op groot scherm, antwoorden op telefoon
5. Live scores na elke vraag

## 📁 Structuur
```
pubquiz/
├── public/
│   ├── index.html          # Landing page
│   ├── host.html           # Host scherm (TV/beamer)
│   ├── player.html         # Speler scherm (telefoon)
│   └── firebase-config.js  # 🔧 JOUW CONFIG HIER
└── README.md
```

## 🔧 Troubleshooting
- **"Spel niet gevonden"** → Check databaseURL in config (moet `default-rtdb` bevatten)
- **Geen realtime updates** → Check Database Rules (`.read/.write: true`)
- **CORS errors** → Firebase werkt op elk domein, geen CORS issues
- **Host ziet geen spelers** → Vernieuw host pagina na deploy (cache)

## 🎨 Categorieën & Vragen
5 categorieën, elk 5 vragen over Nederland:
- 📚 **Algemeen** - Provincies, hoofdstad, vlag, KLM, landcode
- 🏛️ **Geschiedenis** - VOC, koningen, Grondwet, beleggen, Nachtwacht
- 🌍 **Geografie** - Vaalserberg, Rijn, inwoners, Waddeneilanden, grenzen
- ⚽ **Sport** - Ajax, topscorers, EK 1988, De Kuip, Tour de France
- 🎭 **Cultuur** - Leeuw, kaasmarkten, haring, Max Havelaar, DJ's

Vragen aanpassen? Bewerk `QUESTIONS` object in `firebase-config.js`.

## 💰 Kosten
**Firebase Spark (gratis) plan:**
- 1 GB database storage
- 10 GB/maand download
- 100 gelijktijdige verbindingen
- **Volledig voldoende** voor pubquiz avonden

---
**Veel plezier met quizen!** 🍻
