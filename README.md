# MovieDB: A Next.js Movie & TV Tracker

![MovieDB Screenshot](public/home_page.png)

**MovieDB** is a modern, responsive web application for discovering and tracking movies and TV series. Built from the ground up as a learning project, it serves as a comprehensive example of modern web development practices using **Next.js**, **TypeScript**, and **Docker**. The application fetches real-time data from The Movie Database (TMDB) API to provide a rich, interactive user experience.

## Core Features

- **Discover Content**: Browse extensive, sortable lists of popular and top-rated movies and TV shows.
- **Pagination**: Seamlessly navigate through pages of results, with data fetched on demand.
- **Advanced Search**: A debounced search bar provides instant results for movies and TV shows as you type.
- **Detailed Views**: Click any item to see a dedicated page with its poster, overview, user score, and top-billed cast.
- **Persistent Favorites**: Mark movies and TV shows as favorites. Selections are saved in local storage and persist between visits.
- **Favorites Page**: A dedicated page to view all your favorited items in one place.
- **Fully Responsive**: A clean UI designed to work beautifully on all screen sizes, from mobile to desktop.
- **Containerized**: The entire application is containerized with Docker for consistent, predictable deployment.


![Search Functionality](public/search_banner.png)
![Favorites Page](public/favorites.png)
![Media Details](public/movie_page.png)


## Technology Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: The Movie Database (TMDB) API
- **State Management**: React Context API
- **Deployment**: Docker & Docker Compose

## Getting Started

### Option 1: Run with Docker (Recommended for Users)

This is the easiest way to run the application in a stable, production-like environment. You **do not** need Node.js or npm installed on your computer for this method.

**Prerequisites:**
- Docker Desktop installed and running.
- An API Key from The Movie Database (TMDB).

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yusuf4ktas/movie_search_application.git
   cd movie_search_application
   ```

2. **Create an environment file:** In the root of the project, create a new file named `.env`.

3. **Add your TMDB API Key:** Open the `.env` file and add your key.

   ```env
   NEXT_PUBLIC_TMDB_API_KEY=your_api_key_here
   ```

4. **Build and run the container:** This single command will build the image and start the application.

   ```bash
   docker-compose up --build -d
   ```

5. **Access the application:** Open `http://localhost:3000` in your browser.

6. **To stop the application:**

   ```bash
   docker-compose down
   ```

### Option 2: Run Locally (For Developers)

This method is for developers who want to modify the code and see changes in real-time.

**Prerequisites:**
- Node.js (v18 or later) & npm
- An API Key from The Movie Database (TMDB).

1. **Clone the repository and navigate into it.**

2. **Create and configure the** `.env` **file** with your API key as described in the Docker setup.

3. **Install dependencies:**

   ```bash
   npm install
   ```

4. **Run the development server:** This will start the app with hot-reloading enabled.

   ```bash
   npm run dev
   ```

5. **Access the application:** Open `http://localhost:3000` with your browser to see the result.
