import React from 'react'
import "../css/MovieCard.css"

const MovieCard = ({ movieDetails, isFavorite, onFavoriteClick }) => {
    const title = movieDetails?.title || 'Movie Name';
    const overview = movieDetails?.overview || 'No description available.';
    const url = movieDetails?.url || null;
    const year = movieDetails?.release_date ? movieDetails.release_date.split('-')[0] : "N/A";
    const rating = movieDetails?.rating ? movieDetails.rating.toFixed(1): "N/A";
    const voteCount = movieDetails?.vote_count || 0;

    console.log("Rendering MovieCard.jsx for:","title", title,"overview", overview,"url", url, "year", year, "rating", rating, "voteCount"  , voteCount);

    return (
        <div className='movie-card detail-mode'>
            <div className="movie-poster-container">
                {url ? (
                    <img className="movie-poster" src={url} alt={title} />
                ) : (
                    <div className="poster-placeholder">No Image</div>
                )}
                
                {/* Favorite button stays on top of the poster */}
                <button 
                    className={`favorite-btn ${isFavorite ? 'active' : ''}`} 
                    onClick={onFavoriteClick}
                >
                    {isFavorite ? "❤️" : "🤍"}
                </button>
            </div>
            
            <div className="movie-info-persistent">
                <div className="info-header">
                    <h3>{title}</h3>
                    <span className="movie-year">{year}</span>
                </div>
                
                <div className="movie-stats">
                    <span className="rating-badge">⭐ {rating} 👤 {voteCount}</span>
                </div>

                <p className="movie-description">
                    {overview.length > 150 
                        ? `${overview.substring(0, 199)}...` 
                        : overview}
                </p>
            </div>
        </div>
    )
}

export default MovieCard