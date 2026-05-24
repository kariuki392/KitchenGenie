# 🍳 KitchenGenie

KitchenGenie is a TypeScript-based web application for recipe discovery and kitchen management, featuring inventory tracking, recipe suggestions, and automated shopping lists.

---

## 🚀 Key Features

*   **📦 Smart Inventory:** Track pantry stock levels.
*   **🍲 Recipe Discovery:** Filter recipes by available ingredients.
*   **🛒 Shopping Lists:** Generate lists for missing ingredients.
*   **⚡ Compatibility Engine:** Real-time recipe recommendations.
*   **🛡️ Type Safety:** Shared interfaces between client and server.

---

## 🛠️ Tech Stack

*   **Frontend:** React (Vite)
*   **Backend:** Node.js, Express.js
*   **Database/ORM:** Drizzle ORM
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS

---

## 📂 Project Structure

```text
├── client/                 # React UI
├── server/                 # Express API & Logic
├── shared/                 # Shared Types/Interfaces
├── drizzle.config.ts       # ORM Configuration
└── package.json            # Scripts and Dependencies
```

---

## 💻 Getting Started

### 1. Prerequisites
*   Node.js (LTS recommended)

### 2. Setup
```bash
git clone https://github.com
cd KitchenGenie
npm install
```

### 3. Database & Development
```bash
npm run db:push  # Run migrations
npm run dev      # Start dev server
```

---

## 🧱 Key Scripts

*   `npm run dev`: Starts the development environment.
*   `npm run build`: Builds the project for production.
*   `npm run db:push`: Applies database schema changes.
