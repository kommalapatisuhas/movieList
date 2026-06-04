// import { use, useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import MovieCard from './components/movieCard.jsx'
// import { fetchData,askGeminiVanilla,searchMovieByTitle} from './services/api.js'
// import AirBox from './components/airBox.jsx'

// function App() {

//   const [currentPage, setCurrentPage] = useState(1);
//   const baseUrl = "https://api.themoviedb.org/3";
//   const [count, setCount] = useState(0);
//   const [airecommendations, setAiRecommendations] = useState([]);
//   const [movieData, setMovieData] = useState([]);
//   const [likedMovies, setLikedMovies] = useState(() => {
//     const savedLikes = sessionStorage.getItem("likedMoviesList");
//     return savedLikes ? JSON.parse(savedLikes) : [];
//   });
//   const [airecommendation, setAirecommendation] = useState([]);
//   const [airRendering, setAirRendering] = useState([]);

//   useEffect( () => {
//     const onLoadRunJob = async () => {
//       try{
//         if(currentPage < 1) {
//           setCurrentPage(1);
//           return;
//         }
//         const data =  await fetchData(currentPage,'');
//         setMovieData(data);
//         console.log("Fetched Movie Data from useEffect:", data);  
//       }
//       catch(error){
//         console.error('Error fetching movie data in useEffect:', error);
//       }
//     }
//     onLoadRunJob();
//   },[currentPage]);

//   useEffect(() => {
//     const prompt = `
//       Based on these liked movies: ${likedMovies.map(m => m.title).join(", ")}, 
//       suggest 5 movies. 
//       Return ONLY array of objects with "title" and "year",tmdb movie id.Title and Year are very important.
//       Example: [{"title": "Inception", "year": "2010", "id": 135397},{"title": "The Dark Knight", "year": "2008", "id": 155}].
//       no other text, no explanations, just the array of objects.
//     `;

//     sessionStorage.setItem("likedMoviesList", JSON.stringify(likedMovies));
//     console.log("Session Storage Updated:", likedMovies);

//     if (likedMovies.length > 3) {
//       // const deboucerMechanism = setTimeout(async () => {
//       //     const geminiResponse = await askGeminiVanilla(prompt);
//       //     // setAiRecommendations(geminiResponse.content.parts[0].text);
//       //     console.log("Gemini Response:", geminiResponse);
//       //     // 2. Remove the "```json" and "```" markers using Regex
//       //       // This replaces the code block markers with an empty string
//       //       // const cleanJsonString = rawContent.replace(/```json|```/g, "").trim();
            
//       //       // 3. Convert the string into an actual JavaScript Array
//       //       setAiRecommendations(geminiResponse.candidates[0].content.parts[0].text);
//       // },20000);
//       const deboucerMechanism = setTimeout(async () => {
//         try {
//             const geminiResponse = await askGeminiVanilla(prompt);
            
//             // 1. Get the raw string from the Gemini response object
//             const rawContent = geminiResponse.candidates[0].content.parts[0].text;
            
//             // 2. Extract only the content between the first [ and the last ]
//             // This is safer than regex because it handles any extra text Gemini might add
//             const startIndex = rawContent.indexOf("[");
//             const endIndex = rawContent.lastIndexOf("]") + 1;
            
//             if (startIndex !== -1 && endIndex !== -1) {
//                 const jsonString = rawContent.substring(startIndex, endIndex);
                
//                 // 3. Parse the string into an actual JavaScript Array
//                 const moviesArray = JSON.parse(jsonString);
                
//                 // 4. Update the state with the ARRAY (not the string!)
//                 setAiRecommendations(moviesArray);
                
//                 console.log("AI Recommendations is now an Array:", moviesArray);
//             }
//         } catch (error) {
//             console.error("Error parsing AI recommendations:", error);
//         }
//       }, 20000);

//       return () => clearTimeout(deboucerMechanism);
//     }
//   }, [likedMovies]);

//   // useEffect(() => {//This useffect is fetching movies data that have been recommended by gemini
//   //   console.log("AI Recommendations  from useeffect:", airecommendations);
//   //   console.log(
//   //     "Type:", typeof airecommendations, 
//   //     "Is Array?:", Array.isArray(airecommendations), 
//   //     "Value:", airecommendations
//   //   );
//   //   if(Array.isArray(airecommendations) && airecommendations.length > 0) {
//   //     try{
//   //       const fetchRecommendedMovies = async () => {
//   //         const recommendedMoviesData = await Promise.all(airecommendations.map(async (rec) => {
//   //           const response = await fetch(`${baseUrl}/movie/${rec.id}`, {
//   //             headers: {
//   //               Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`,
//   //               Accept: 'application/json',
//   //             }
//   //           });
//   //           const data = await response.json();
//   //           return {
//   //             id: rec.id,
//   //             title: rec.title,
//   //             year: rec.year,
//   //             overview: data.overview,
//   //             url: data.poster_path ? `https://image.tmdb.org/t/p/w500${data.poster_path}` : null
//   //           };
//   //         }));
//   //         console.log("Recommended Movies Data:", recommendedMoviesData);
//   //         setAirRendering(recommendedMoviesData);
//   //       }
//   //       fetchRecommendedMovies();
//   //     }
//   //     catch(error){
//   //       console.error("Error fetching recommended movies details:", error);
//   //     }
//   //   }

//   // }, [airecommendations]);

// useEffect(() => {
//   if (Array.isArray(airecommendations) && airecommendations.length > 0) {
//     const resolveAiMovies = async () => {
//       try {
//         const validatedMovies = await Promise.all(
//           airecommendations.map(async (rec) => {
//             // Using the function you exported from api.js
//             const searchResult = await searchMovieByTitle(rec.title, rec.year);
            
//             if (searchResult) {
//               return {
//                 id: searchResult.id,
//                 title: searchResult.title,
//                 year: searchResult.release_date?.split('-')[0] || rec.year,
//                 overview: searchResult.overview, // Directly from search
//                 url: searchResult.poster_path 
//                   ? `https://image.tmdb.org/t/p/w500${searchResult.poster_path}` 
//                   : null
//               };
//             }
//             return null;
//           })
//         );

//         setAirRendering(validatedMovies.filter(m => m !== null));
//       } catch (error) {
//         console.error("Error in resolveAiMovies:", error);
//       }
//     };

//     resolveAiMovies();
//   }
// }, [airecommendations]);

//   // Function to fetch movie data and update state
//   const getMovieData = async () => {
//     try {
//       const data = await fetchData(currentPage,'');
//       console.log("Fetched Movie Data:", data);
//       await setMovieData(data);
//     } catch (error) {
//       console.error('Error fetching movie data:', error);
//     }
//   }

//  const toggleLike = (movie) => {
//     setLikedMovies((currentLikes) => {
//       // Check if movie is already liked
//       const alreadyLiked = currentLikes.some(m => m.id === movie.id);
//       console.log(`Toggling like for movie: ${movie.title}, already liked: ${alreadyLiked}`);

//       if (alreadyLiked) {
//         console.log(currentLikes.filter(m => m.id !== movie.id));
//         // UNLIKE: Filter it out
//         return currentLikes.filter(m => m.id !== movie.id);
//       } else {
//         console.log("Adding to liked movies:", ...currentLikes, movie);
//         // LIKE: Add it to the list
//         return [...currentLikes, movie];
//       }
//     });
//   };

//   return (
//     <>
//       <h1>Latest Popular Movies</h1>

//       <button onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
//       <button onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
//       <button onClick={console.log("mood page needs to be loaded")}>Mood Search</button>
      
//       <div className='movie-container'>
//         {movieData && movieData.results ? (
//           movieData.results.map(movie => (
//             <MovieCard 
//               key= {movie.id}
//               movieDetails={{
//                   id: movie.id,
//                   title: movie.title,
//                   overview: movie.overview,
//                   release_date: movie.release_date,
//                   rating: movie.vote_average,
//                   vote_count: movie.vote_count,
//                   // Create the full image path here
//                   url: `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
//               }}
//               isFavorite={likedMovies.some(m => m.id === movie.id)}
//               onFavoriteClick={() => toggleLike(movie)}
//             />
//           ))
//         ) : (
//           <p>Loading movies...</p>
//         )}
//         {/* {console.log("Movie Data:", movieData)} */}
        
       
//         {/* <button onClick={() => console.log(airecommendations)}>Print AI Recommendations</button> */}
//       </div>
        
//         <button onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
//         <button onClick={() => setCurrentPage(currentPage + 1)}>Next</button>

//       <div>
//          {airRendering && airRendering.length > 0 ? (
//           <>
//             <h2>AI Recommendations</h2>
//             <div className='movie-container'>
//               {airRendering.map(movie => (
//                 <MovieCard 
//                   key={movie.id}
//                   movieDetails={movie}
//                   isFavorite={likedMovies.some(m => m.id === movie.id)}
//                   onFavoriteClick={() => toggleLike(movie)}
                  
//                 />
//               ))}
//             </div>
//           </>
//         ) : null}
//       </div>
     
//     </>
//   )
// }

// export default App


import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen' // This is the file TanStack auto-generated
import './App.css'

// 1. Initialize the Router with the generated route tree
const router = createRouter({ routeTree })

function App() {
  return (
    // 2. Provide the router to your application
    <RouterProvider router={router} />
  )
}

export default App