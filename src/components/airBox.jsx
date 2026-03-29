import React from 'react'
import MovieCard from './movieCard'

const AirBox = () => {

    return(
        <>
            <div className='air-box'>
                <h2>ai recommends</h2>
                <div className='movie-container'>
                    <MovieCard 
                        movieDetails={{
                            id: 1,
                            title: "Inception",
                            overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.",
                            url: "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg"
                        }}
                        isFavorite={false}
                        onFavoriteClick={() => console.log("Inception favorite button clicked!")}
                    />
                </div>
            </div>
        </> 
    )
}

export default AirBox