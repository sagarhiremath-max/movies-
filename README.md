# Netflix Clone

A production-ready Netflix clone built with React, Vite, Tailwind CSS, and the OMDB API.

## Features

- **Authentication**: Sign up and login with email/password (stored in localStorage).
- **Movie Search**: Search for movies using the OMDB API with debouncing.
- **Home Page**: Featured hero banner, horizontal scrolling rows for categories (Marvel, Star Wars, Harry Potter).
- **Movie Details**: Comprehensive movie information including plot, cast, director, and ratings.
- **Responsive Design**: Fully responsive layout for mobile and desktop.
- **Protected Routes**: Redirects unauthenticated users to the login page.

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

## Setup

1.  **Install Dependencies:**

    ```bash
    npm install
    ```

2.  **Environment Configuration:**

    The project comes with a pre-configured `.env` file containing the OMDB API key.
    
    ```
    VITE_OMDB_API_KEY=4ae250ab
    ```

3.  **Run the Application:**

    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173/`.

## Project Structure

- `src/components`: Reusable UI components (Navbar, MovieRow, MovieCard, etc.)
- `src/pages`: Application pages (Home, Login, Signup, MovieDetails)
- `src/context`: React Context for state management (AuthContext)
- `src/services`: API integration services (omdbService)
- `src/hooks`: Custom React hooks (useDebounce)

## Technologies

- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
