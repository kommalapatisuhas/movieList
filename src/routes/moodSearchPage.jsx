import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { getMoodListFromLance,searchMovieByTitle} from '../services/api.js'
import MovieCard from '../components/movieCard.jsx'
import { TextField } from '@mui/material';
import './index.css'

const MoodSearchPage =() => {
  const [moodFromUser, setMoodFromUser] = useState('');
  const [movies, setMovies] = useState([]);
  const [moodMoviesList, setMoodMoviesList] = useState([]);
  const [likedMovies, setLikedMovies] = useState(() => {
    const savedLikes = sessionStorage.getItem("likedMoviesList");
    return savedLikes ? JSON.parse(savedLikes) : [];
  });

  // const handleSearch = async (event) => {
  //   event.preventDefault();
  //   const mood = moodFromUser;
  //   console.log("Calling api: ",mood);
  //   try{
  //     const response = await getMoodListFromLance(mood);
  //     console.log("here is response from mood api: ",response);
  //     if(response.results.length !== 0){
  //       for(response.length <9){
  //         response
  //         const moodMovieFromTmdb = searchMovieByTitle(title,year);

  //       }

  //     }
  //   }
  //   catch(error){
  //     console.log("something in moodsearcpage broke");
  //   }
  // }

  const handleSearch = async (event) => {
    event.preventDefault();
    
    // Basic validation
    if (!moodFromUser.trim()) return;

    try {
      const response = await getMoodListFromLance(moodFromUser);
      
      // Ensure we are working with an array (handling different API response shapes)
      const movieMatches = response.results || response; 

      if (movieMatches && movieMatches.length > 0) {
        
        // Fetch TMDB data for every movie at once
        const hydratedMovies = await Promise.all(
          movieMatches.map(async (movie) => {
            try {
              // searchMovieByTitle should return an object like { poster_path: '...', vote_average: 8.5 }
              const tmdbData = await searchMovieByTitle(movie.title, movie.release_date);
              
              // Combine LanceDB (mood match) + TMDB (images/ratings)
              return { ...movie, ...tmdbData };
            } catch (e) {
              console.warn(`TMDB details not found for ${movie.title}`);
              return movie; // Fallback to just the AI data if TMDB fails
            }
          })
        );

        // Update the list state
        setMoodMoviesList(hydratedMovies);
      }
    } catch (error) {
      console.error("Search process failed:", error);
    }
};

  const handleMoodInput = (event) => {
      const temporaryValueHolder = event.target.value;
      setMoodFromUser(temporaryValueHolder);  
      console.log("mood is: ",temporaryValueHolder);
  }

  return (
    <div>
      <h1>Mood Search</h1>
      <form onSubmit={handleSearch}>
          {/* <input
            type="text"
            value={moodFromUser}
            onChange={handleMoodInput}
            placeholder="Descibe what you are in mood for."
          /> */}
          <br/>
          <TextField 
            fullWidth 
            placeholder="mood search"
            label="What kind of movies do you feel like watching..."
            value={moodFromUser}
            onChange={handleMoodInput}
            sx={{
              // 1. Color of the label
              '& .MuiInputLabel-root': { color: 'gray' },
              // 2. Color of the label when focused
              '& .MuiInputLabel-root.Mui-focused': { color: '#3b82f6' }, // Tailwind blue-500
              // 3. Color of the input text
              '& .MuiInputBase-input': { color: 'white' },
              // 4. Border color
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: 'gray' },
                '&:hover fieldset': { borderColor: 'white' },
                '&.Mui-focused fieldset': { borderColor: '#3b82f6' }, // Tailwind blue-500
              },
            }}
          />
      </form>
     
     <div className='movie-container'>
        {moodMoviesList.map(movie => (
          <MovieCard 
            key={movie.id}
            movieDetails={{
              id: movie.id,
              title: movie.title,
              overview: movie.overview,
              release_date: movie.release_date,
              rating: movie.vote_average,
              vote_count: movie.vote_count,
              // Create the full image path here
              url: `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
            }}
            // isFavorite={likedMovies.some(m => m.id === movie.id)}
            onFavoriteClick={() => toggleLike(movie)}
            
          />
        ))}
      </div>
    </div>
  )
}

export default MoodSearchPage
export const Route = createFileRoute('/moodSearchPage')({
  component: MoodSearchPage,
})