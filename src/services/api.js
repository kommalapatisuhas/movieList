import axios from 'axios';

const TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

async function fetchData(page = 1, generalId = '') {
  // req tmdb for home page mvie list
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/discover/movie`,{
        headers:{
            Authorization: `Bearer ${TOKEN}`,
            Accept: 'application/json',
        },
        params:{
            include_adult: false,
            include_video: false,
            language: 'en-US',
            page: page,
            sort_by: 'popularity.desc', // Try 'revenue.desc' or 'primary_release_date.desc'
            // with_genres: genreId,
        }
    });
    console.log("Call successful:", response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error);
  }
}


const fetchMovieById = async (movieId) => {
  //req tmdb, search mvie by id
    try{
        const response = await axios.get(`${TMDB_BASE_URL}/movie/${movieId}`,{ 
                            headers:{
                                Authorization: `Bearer ${TOKEN}`,
                                Accept: 'application/json',
                            },
                            params:{
                                language: 'en-US',
                            }
                        });
    }
    catch (error) {
        console.error("Error fetching movie by ID:", error);
    }
};//might be useless.



const askGeminiVanilla = async (prompt) => {
  // req 2 gemini, gives list of similar to liked movies 
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GTOKEN}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      tools: [{ google_search: {} }]
    })
  });

  const data = await response.json();
  console.log(data.candidates[0].content.parts[0].text);
  return data;
};

const searchMovieByTitle = async (title, year) => {
  // req tmdb. endpoint for selecting 1 movie by name
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        Accept: 'application/json',
      },
      params: {
        query: title,
        primary_release_year: year,
        language: 'en-US',
        page: 1,
      }
    });
    // Return the first result (most relevant)
    return response.data.results[0];
  } catch (error) {
    console.error("Search error:", error);
    return null;
  }
};

const getMoodListFromLance = async (mood) => {
  try{
    const response = await axios.get('http://127.0.0.1:8000/mood', 
    {
      params:{
        query: mood
      }
    })
    return response.data;  
  }
  catch(error){
    console.error("Error fetching from LanceDB backend:", error.response?.data || error.message);
    throw error;
  }
}

export { TMDB_BASE_URL, fetchData,askGeminiVanilla, searchMovieByTitle, fetchMovieById, getMoodListFromLance};