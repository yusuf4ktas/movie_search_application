const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';


export async function discoverMedia(mediaType: 'movie' | 'tv', sortBy: string, page: number) {
  const url = `${BASE_URL}/discover/${mediaType}?include_adult=false&language=en-US&page=${page}&sort_by=${sortBy}`;
  return await fetchFromTMDB(url);
}

export async function getMovieCredits(id: string) {
  const url = `${BASE_URL}/movie/${id}/credits?language=en-US`;
  return await fetchFromTMDB(url, false); 
}

export async function getPopularMovies() {
  const url = `${BASE_URL}/movie/popular?language=en-US&page=1`;
  return await fetchFromTMDB(url);
}

export async function getTopRatedMovies() {
  const url = `${BASE_URL}/movie/top_rated?language=en-US&page=1`;
  return await fetchFromTMDB(url);
}

export async function getMovieDetails(id: string) {
  const url = `${BASE_URL}/movie/${id}?language=en-US`;
  return await fetchFromTMDB(url, false);
}

export async function searchMovies(query: string) {
  const url = `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`;
  return await fetchFromTMDB(url);
}

// TV SHOW FUNCTIONS

export async function getPopularTvShows() {
  const url = `${BASE_URL}/tv/popular?language=en-US&page=1`;
  return await fetchFromTMDB(url);
}

export async function getTopRatedTvShows() {
  const url = `${BASE_URL}/tv/top_rated?language=en-US&page=1`;
  return await fetchFromTMDB(url);
}

export async function getTvShowDetails(id: string) {
  const url = `${BASE_URL}/tv/${id}?language=en-US`;
  return await fetchFromTMDB(url, false);
}
export async function getTvShowCredits(id: string) {
  const url = `${BASE_URL}/tv/${id}/credits?language=en-US`;
  return await fetchFromTMDB(url, false); 
}

export async function searchMulti(query: string) {
  const url = `${BASE_URL}/search/multi?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`;
  return await fetchFromTMDB(url);
}


async function fetchFromTMDB(url: string, expectResultsArray = true) {
  const urlWithKey = `${url}${url.includes('?') ? '&' : '?'}api_key=${API_KEY}`;
  
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
    },
    cache: 'no-store' as RequestCache
  };

  try {
    const response = await fetch(urlWithKey, options);
    if (!response.ok) {
      throw new Error(`Failed to fetch from TMDB: ${response.statusText}`);
    }
    const data = await response.json();
    
    if (expectResultsArray) {
      return { results: data.results, totalPages: data.total_pages };
    } else {
      return data;
    }
  } catch (error) {
    console.error(error);
    
    if (expectResultsArray) {
      return { results: [], totalPages: 1 };
    } else {
      return null;
    }
  }
}