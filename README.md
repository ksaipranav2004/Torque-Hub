<<<<<<< HEAD
# TorqueHub Spares

TorqueHub Spares is a responsive e-commerce web application designed for sports-bike spare parts and accessories. It provides a searchable product catalogue, an interactive motorcycle explorer, a product assistance chatbot and a dedicated admin dashboard.

## Features

### Customer Portal
- Customer registration and login.
- Browse products by motorcycle brand, model and category.
- View prices, offers, ratings, warranties and stock availability.
- Shopping cart, wishlist and demo order tracking.
- Animated promotional slides and responsive layouts.

### Admin Dashboard
- Separate admin login, registration and local password recovery.
- Add, edit and delete products.
- Update product names, images, prices, discounts, descriptions and warranties.
- Manage stock and order status.

### Interactive Features
- Animated, draggable chatbot that answers product-related questions using rule-based JavaScript and catalogue data.
- Interactive motorcycle explorer with cursor-based CSS 3D tilt effects and selectable part hotspots.
- Locally stored product images and motorcycle brand graphics.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React.js | User interface and state management |
| JavaScript | Application logic and product filtering |
| HTML / JSX | Page structure |
| CSS3 | Responsive design and animations |
| Vite | Development and production build |
| LocalStorage / SessionStorage | Browser-based data storage |
| Web Crypto API | Admin password hashing and reset tokens |
| Lucide React | Interface icons |

## Project Structure

```text
TorqueHub/
├── src/
│   ├── assets/
│   ├── main.jsx
│   ├── SportExplorer.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

## Getting Started

Install Node.js and npm, then open the project folder in a terminal:

```bash
npm install
npm run dev
```

Open `http://localhost:5173` or the URL displayed in the terminal.

To access the admin dashboard, select **Admin Login** and create an administrator account.

## Deployment

The application can be deployed on Vercel by importing the GitHub repository and selecting the Vite framework preset.

- Build command: `npm run build`
- Output directory: `dist`

## Limitations and Future Scope

This is a frontend-only demonstration. Accounts and product changes are stored in the browser and do not synchronize across devices. Authentication, password recovery and payments are demonstration features. The chatbot is rule-based and the motorcycle explorer uses a 2D image with 3D-style effects.

Future improvements include a centralized database, secure backend authentication, real payment integration and a generative AI assistant.

## Customer reports
The storefront support form records email, phone, issue description and submission time. Admins can review reports, update status and write internal notes. Reports use localStorage and are not transmitted or shared across browsers.
=======
# Torque-Hub
>>>>>>> 9d842d990d173f63677dc76bfd9dbcd6440e61f8
