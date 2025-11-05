#  InfoHub — Full-Stack Web Utility Hub

InfoHub is a lightweight full-stack application that combines three everyday tools into one simple interface:

✅ Real-time Weather Information

✅ INR to USD/EUR Currency Converter

✅ Motivational Quote Generator

Built to demonstrate practical skills in **React + Node.js/Express**, API integration, error handling, state management, and user-friendly UI design.

---

## 🚀 Tech Stack

| Layer            | Technology                                                 |
| ---------------- | ---------------------------------------------------------- |
| Frontend         | React (Vite), Axios, CSS/Tailwind                          |
| Backend          | Node.js, Express, Axios, CORS                              |
| External APIs    | OpenWeather / Open-Meteo, Frankfurter FX API, Quotable API |
| Package Managers | npm / yarn                                                 |

---

## 📂 Project Structure

```
InfoHub/
├── client/                      
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── WeatherModule.jsx      (Handles Weather UI and fetch)
│   │   │   ├── CurrencyConverter.jsx  (Handles Converter UI and fetch)
│   │   │   └── QuoteGenerator.jsx     (Handles Quotes UI and fetch)
│   │   ├── App.jsx                    (Main application, handles tabs/navigation)
│   │   ├── index.css
│   │   └── main.jsx                   (App entry point)
│   └── package.json
│
└── server/                      (Your Node.js/Express Backend)
    ├── node_modules/
    ├── .env                     (API Keys go here!)
    ├── server.js                (Main Express server logic)
    └── package.json
```

---

## ✨ Features

### 🌦 Weather Module

* Search by city
* Fetches temp & condition
* Fallback weather API when API key missing

### 💱 Currency Converter

* Convert INR → USD/EUR
* Live exchange rates
* Input validation & error handling

### 💡 Motivational Quotes

* Displays random motivational quotes
* API + fallback local quote list

---

## 🔧 Installation & Setup

### 1️⃣ Clone the repo

```bash
git clone <your-repo-url>
cd InfoHub
```

### 2️⃣ Backend Setup

```bash
cd server
npm install
cp .env.example .env   # Add OpenWeather API key (optional)
npm start
```

### 3️⃣ Frontend Setup

Open new terminal:

```bash
cd client
npm install
npm run dev
```

Your app runs on:
🌐 **Frontend:** [http://localhost:5173](http://localhost:5173)
🖥 **Backend:** [http://localhost:3001](http://localhost:3001)

---

## 🔑 Environment Variables

Create `server/.env`:

```
PORT=3001
OPENWEATHER_API_KEY=your_key_here   # optional
```

> If no key is provided, fallback weather API will be used.

---

## 🛠 API Endpoints

| Route                          | Description              |
| ------------------------------ | ------------------------ |
| `GET /api/weather?city=Delhi`  | Fetch weather            |
| `GET /api/currency?amount=100` | INR → USD/EUR            |
| `GET /api/quote`               | Fetch motivational quote |

---

## ✅ Demo Walkthrough

| Behavior       | Expected Output               |
| -------------- | ----------------------------- |
| Loading state  | “Loading…” indicators         |
| Error handling | Clean message, no stack trace |
| Bad input      | Proper 400 response           |
| City not found | Fallback or proper validation |

---

## 🚀 Deployment Options

| Service          | Purpose          |
| ---------------- | ---------------- |
| Vercel           | Frontend hosting |
| Render / Railway | Backend hosting  |
| `.env`           | For API keys     |

---

## 📦 Future Enhancements

* 🌙 Dark mode UI
* 🌍 Multi-currency support
* 📊 Weather charts (temperature trends)
* 🗃 Local caching for better performance

---

## 👨‍💻 Author

Built with ❤️ for **ByteXL Coding Challenge**
Demonstrates practical full-stack development, problem-solving, and API handling.

---

## ⭐ Feedback

If you found this useful, give the project a **star** ⭐
Suggestions and contributions are welcome!

---
