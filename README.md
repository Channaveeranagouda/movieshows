# Netflix Clone

This is a production-ready Netflix frontend clone built with React and Vite, featuring user authentication, movie browsing via OMDB API, and a responsive UI that mimics the original Netflix experience.

## Features

-   **Authentication**:
    -   User Signup with validation.
    -   User Login with credential verification against local storage.
    -   Protected Routes ensuring only authenticated users can access the dashboard.
    -   Persistent session using local storage.

-   **Dashboard**:
    -   **Hero Section**: Displays a featured movie with a large backdrop.
    -   **Movie Rows**: Horizontally scrollable lists of movies categorized by genre (Trending, Action, Drama, Thriller, Comedy).
    -   **Movie Cards**: Hover effects with zoom animation and details.

-   **UI / UX**:
    -   **Responsive Design**: Fully responsive for mobile and desktop.
    -   **Animation**: Smooth hover transitions and scroll effects.
    -   **Theme**: Authentic Netflix dark theme and typography.

-   **Tech Stack**:
    -   React 18+
    -   Vite
    -   React Router DOM
    -   Axios
    -   Tailwind CSS (v3)
    -   Context API for state management

## Getting Started

### Prerequisites

-   Node.js (v14 or higher)
-   npm or yarn

### Installation

1.  Clone the repository (or download the source).
2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Set up environment variables:
    -   Create a `.env` file in the root directory if it doesn't exist.
    -   Add your OMDB API Key:

    ```env
    VITE_OMDB_API_KEY=4fe31258
    VITE_OMDB_BASE_URL=https://www.omdbapi.com/
    ```

    *(Note: A default key is provided in the source for demonstration purposes)*

### Running the Application

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

### Building for Production

To create a production build:

```bash
npm run build
```

The output will be in the `dist` directory.

## Project Structure

```
src/
 ├── components/       # Reusable UI components (Navbar, MovieCard, MovieRow)
 ├── context/          # Context providers (AuthContext)
 ├── pages/            # Page components (Login, Signup, Dashboard)
 ├── routes/           # App routing configuration
 ├── services/         # API service functions (OMDB integration)
 ├── App.jsx           # Root component
 ├── main.jsx          # Entry point
 └── index.css         # Global styles and Tailwind imports
```

## Implementation Details

-   **State Management**: `AuthContext` handles user authentication state globally.
-   **API Integration**: `omdbApi.js` provides reusable functions to fetch movie data.
-   **Routing**: `react-router-dom` manages navigation between public (Login, Signup) and private (Dashboard) routes.
-   **Styling**: utility-first CSS with Tailwind for rapid and consistent styling.

## Disclaimer

This project is for educational purposes only. All movie data is provided by the OMDB API. Netflix is a registered trademark of Netflix, Inc.
