import React from 'react'
import './MovieCard.css'

const MovieCard = ({movie}) => {
  return (
    <a target='_blank' className='movie_card' href={`https://www.themoviedb.org/movie/${movie.id}`}>
        <img src={`https://image.tmdb.org/t/p/w500/${movie.backdrop_path}`} className='movie_poster' alt="" />

        <div className="movie_details">
            <h3 className="movie_details_heading">{movie.original_title}</h3>
            <div className="movie_date_rate">
                <p>{movie.release_date}</p>
                <p>{movie.vote_average}</p>
            </div>
            <p className='movie_desc'>{movie.overview.slice(0,100)+ "..."}</p>
        </div>
    </a>
  )
}

export default MovieCard