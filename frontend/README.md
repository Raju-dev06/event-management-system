# College Event Management System - Frontend

A modern, responsive frontend for the College Event Management System, built with **React** and **Vite**. This application empowers students and administrators to manage college events seamlessly, featuring user authentication, event creation, and a dynamic dashboard.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Folder Structure](#folder-structure)
- [Contributing](#contributing)

## Features

- **User Authentication**: Secure Login and Signup functionality.
- **Dashboard**: A centralized hub to view and manage events.
- **Event Management**:
  - **Create Event**: Easy-to-use form to add new events.
  - **Event List**: Browse upcoming and past events.
- **Responsive Design**: Optimized for various screen sizes with modern styling.

## Tech Stack

- **Framework**: [React](https://react.dev/) (v18)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Routing**: [React Router](https://reactrouter.com/) (v6)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: CSS Modules / Vanilla CSS

## Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (Latest LTS version recommended)
- [npm](https://www.npmjs.com/) (typically bundled with Node.js)

## Installation

1.  **Navigate to the frontend directory**:
    ```bash
    cd frontend
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

## Usage

### Development Server

Start the application in development mode with hot-reload:

```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.

### Production Build

Build the application for production:

```bash
npm run build
```

This generates a `dist` folder with optimized assets.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run the linter to catch code issues:

```bash
npm run lint
```

## Folder Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── api/             # API integration services
│   ├── assets/          # Static assets (images, fonts)
│   ├── components/      # Reusable UI components
│   ├── pages/           # Page components (Login, Dashboard, etc.)
│   ├── App.jsx          # Main application component and routing
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Project dependencies and scripts
└── vite.config.js       # Vite configuration
```

## Contributing

1.  Fork the repository.
2.  Create a feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

Developed for the College Event Management System.
