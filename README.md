# Mathblox 🎮✖️

Εκπαιδευτικό παιχνίδι εξάσκησης προπαίδειας για παιδιά, με 3 διαφορετικά modes παιχνιδιού, ήχο Web Audio API, υποστήριξη κινητών/tablet και λειτουργία **PWA** (εγκατάσταση & offline παιχνίδι).

## 🎯 Modes Παιχνιδιού

### 1. Διαδρομή Obby (3D Runner)
- Τρισδιάστατος runner με Three.js, πύλες πολλαπλασιασμού, επιλογή χαρακτήρα, επίπεδα δυσκολίας και Top 10 τοπικό πίνακα ρεκόρ.

### 2. Περιπέτεια Mario (2D Platformer RPG)
- **6 Κόσμοι** (από την Πράσινη Κοιλάδα έως το Κάστρο του Shadow Dragon).
- **Power-ups** από τα `?` blocks: Μανιτάρι (`🍄`), Αστέρι ατρωσίας (`⭐`) και Fire Flower (`🌺` με ρίψη φωτιάς).
- **Platforming**: Stomp πάνω στους εχθρούς, μυστικοί σωλήνες (`↓`) που οδηγούν σε Bonus Coin Rooms, και κέρματα από τούβλα.
- **Μάχη & Προπαίδεια**: Critical Hits σε γρήγορη απάντηση (<3s), πολλαπλασιαστής Combo (`×2` / `×3` / `×4`), ειδικές επιθέσεις Boss και **Spaced Repetition** στις πράξεις που γίνονται λάθος.
- **Πρόοδος Ήρωα (`🏆`)**: Βαθμολογία 3 αστεριών ανά πίστα, Καθημερινές Αποστολές, 6 Τρόπαια (Badges) και Top 5 τοπικά ρεκόρ.

### 3. PRO-ΠΑΙΔΕΙΑ (Quiz Ταχύτητας 60")
- Εξάσκηση σε κάθε προπαίδεια ξεχωριστά (1–12) ή σε όλες μαζί («Όλα»).
- Δύο τρόποι παιχνιδιού: **Επιλογές** και **Γράψιμο** (με ενσωματωμένο πληκτρολόγιο αφής).
- Διατηρεί αυτόματα και τα παλιά high scores (`hs_v9_*` / `selected_level_v1`) από προηγούμενη έκδοση.

## 📱 PWA & Offline Υποστήριξη
- Περιλαμβάνει [manifest.json](manifest.json) και [sw.js](sw.js) με caching όλων των τοπικών αρχείων (`index.html`, CSS, JS, εικονίδια).
- Μπορεί να εγκατασταθεί σε Android, iOS («Προσθήκη στην Οθόνη Αφετηρίας») και Desktop browsers.

## 🛠️ Τεχνολογίες & Δομή Αρχείων
- **HTML / CSS / Vanilla JavaScript** (χωρίς build step)
- **Three.js** & **canvas-confetti** (μέσω CDN)
- **Web Audio API** (`audio.js`, `rpg.js`, `propaideia.js`) για procedural ηχητικά εφέ

```text
├── index.html          # Κύρια σελίδα & οθόνες των 3 modes
├── style.css           # Στυλ αρχικής οθόνης & 3D Obby
├── rpg.css             # Στυλ για Περιπέτεια Mario
├── propaideia.css      # Στυλ για PRO-ΠΑΙΔΕΙΑ
├── game.js             # Λογική 3D Obby Runner
├── rpg.js              # Λογική 2D Mario Math RPG
├── propaideia.js       # Λογική PRO-ΠΑΙΔΕΙΑ Quiz
├── audio.js            # Διαχείριση ήχου (mute/unmute)
├── manifest.json       # Ρυθμίσεις PWA
├── sw.js               # Service Worker για offline caching
├── icon-192x192.png    # Εικονίδιο εφαρμογής (192x192)
└── icon-512x512.png    # Εικονίδιο εφαρμογής (512x512)
```

## 🚀 Παίξε Online
Μπορείς να παίξεις απευθείας στον browser (σε υπολογιστή, tablet ή κινητό):

👉 **[Παίξε το Mathblox Online](https://dmcode9.github.io/MultiplicationsGame/)**

## 📄 Άδεια
Το έργο διατίθεται υπό την άδεια [MIT](LICENSE).
