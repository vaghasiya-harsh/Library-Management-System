# 📚 Lumina Library – Library Management System

A modern and responsive **Library Management System** built using React.js. This application helps administrators manage books, members, and library transactions efficiently through a clean and user-friendly dashboard.

The system provides features for managing book records, tracking issued and returned books, monitoring overdue books, and maintaining library data using Browser LocalStorage.

## 🌐 Live Demo

🔗 **Live Website:** https://library-management-system-xi-gules-35.vercel.app/

## ✨ Features

### 📊 Dashboard
- Overview of total books and members.
- Track currently issued books.
- Monitor available books.
- Display overdue books.
- View recently issued books.

### 📚 Book Management
- Add new books.
- Edit existing book details.
- Delete books.
- View detailed book information.
- Search and manage book records.

### 👥 Member Management
- Add new library members.
- Update member information.
- Delete member records.
- View individual member details.
- Manage member information efficiently.

### 🔄 Transaction Management
- Issue books to library members.
- Return issued books.
- Track issue and return records.
- Monitor overdue transactions.
- Maintain transaction history.

### ⚡ Additional Features
- Responsive user interface.
- Data persistence using LocalStorage.
- Search and filtering functionality.
- Reusable React components.
- React Router navigation.
- Dark mode support.
- Confirmation and alert modals.
- CSV export for transaction records.

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React.js | Building user interfaces |
| JavaScript (ES6+) | Application logic |
| Vite | Development environment and build tool |
| React Router | Client-side routing |
| Tailwind CSS | Styling and responsive design |
| Browser LocalStorage | Data persistence |
| HTML5 | Application structure |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
library-management-system/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── common/
│   │   └── layout/
│   │
│   ├── context/
│   │
│   ├── hooks/
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Books.jsx
│   │   ├── BookDetails.jsx
│   │   ├── Members.jsx
│   │   ├── MemberDetails.jsx
│   │   └── Transactions.jsx
│   │
│   ├── services/
│   │
│   ├── utils/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project on your local machine.

### 1. Clone the Repository

```bash
git clone https://github.com/vaghasiya-harsh/Library-Management-System.git
```

### 2. Navigate to Project Directory

```bash
cd Library-Management-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit the following URL:

```text
http://localhost:5173
```

## 💾 Data Management

This project uses Browser LocalStorage to store and manage application data.

- Book records are stored locally.
- Member information is maintained in LocalStorage.
- Issue and return transactions are tracked.
- Data remains available after refreshing the browser.

**Note:** Data is stored in the user's browser and is not synchronized between different devices or users.

## 🎯 Project Objectives

- Understand React.js fundamentals and component-based architecture.
- Learn state management using React Hooks and Context API.
- Implement CRUD operations.
- Understand React Router and dynamic routing.
- Work with Browser LocalStorage for data persistence.
- Build responsive dashboards using Tailwind CSS.
- Develop a practical real-world management application.

## 🚀 Deployment

This project is deployed using **Vercel**.

🔗 **Live Project:** https://library-management-system-xi-gules-35.vercel.app/

## 👨‍💻 Developer

**Harsh Vaghasiya**

Frontend Developer | React.js | Next.js

- GitHub: https://github.com/vaghasiya-harsh
- LinkedIn: https://linkedin.com/in/harsh-vaghasiya-0ba663360/

---

⭐ If you find this project useful, don't forget to give it a star!

**Built with ❤️ using React.js and Tailwind CSS.**
