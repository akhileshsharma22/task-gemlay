# GEMLAY — Responsive Jewellery Store UI  
A fully responsive Jewellery e-commerce homepage and login system built using **React (Vite)**, **Tailwind CSS**, and **Firebase Authentication**.  
The UI is implemented **exactly as per the provided Figma design**, including the login popup, Google OAuth, product grid, hero banner, categories, promo cards, footer, and more.

---

## 🚀 Features

### 🔐 Authentication
- Google Sign-In using **Firebase Authentication**
- Login / Signup modal popup
- Firebase environment variables stored securely in `.env`
- Auth state handled via global **AuthContext**

### 🎨 UI / UX
- Pixel-perfect Figma → React conversion
- Fully responsive (Mobile, Tablet, Desktop)
- Clean, reusable & well-structured components
- Tailwind CSS for styling
- Category carousel (horizontal scroll on mobile)
- Hero banner + deals section
- Product grid with cards
- Promotional strips & feature highlights
- Modern and clean footer

### ⚛️ Tech Stack
- **React + Vite (Rolldown)**
- **Tailwind CSS**
- **Firebase Auth**
- **React Context API**
- **Component-based architecture**

---

src/
├─ components/
│ ├─ header/
│ ├─ hero/
│ ├─ categories/
│ ├─ products/
│ ├─ promo/
│ ├─ features/
│ └─ footer/
├─ pages/
│ └─ HomePage.jsx
├─ context/
│ └─ AuthContext.jsx
├─ firebase/
│ └─ firebaseConfig.js
├─ data/
│ └─ sampleProducts.js
├─ App.jsx
├─ main.jsx
└─ index.css


---

## 🔧 Environment Setup

Create a `.env` file in the root folder:



VITE_FIREBASE_API_KEY=YOUR_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_DOMAIN
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
VITE_FIREBASE_MEASUREMENT_ID=YOUR_MEASUREMENT_ID


Restart dev server after adding `.env`.

---

## ▶️ Running the Project

Install dependencies:
```bash
npm install


Start development:

npm run dev


Build for production:

npm run build


Preview build:

npm run preview

🔥 Firebase Setup

Create Firebase project

Add a Web App

Enable:

Google Authentication

Add localhost to Authorized domains

Copy Firebase config to .env

📸 Screenshots

(Add your screenshots here — Login popup, homepage desktop, homepage mobile)

🤝 Contributing

Feel free to open issues or submit PRs to improve UI, animations, or code structure.

📝 License

This project is for educational and internship assessment purposes only.
Please do not use the designs commercially without permission.

⭐ Support

If you found this helpful, feel free to star the repository ⭐
