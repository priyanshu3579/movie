import React, { useEffect, useState } from 'react'
import './MovieList.css'
import _ from 'lodash'
import MovieCard from './MovieCard'

const MovieList = ({type ,title}) => {

    const [movies, setMovies] = useState([])
    const [minRating, setMinRating] = useState(0)
    const [short, setShort] = useState({
        by: "default",
        order:"ase"
    })
    const [filterMovie, setFilterMovie] = useState([])

    useEffect(() => {
        fetchMovie()
    }, [])
    
    const fetchMovie = async () =>{
        const response = await fetch(`https://api.themoviedb.org/3/movie/${type}?api_key=6ec329255d8ab892d54b4c9d58e88ab2`)        
        const data = await response.json()
        setMovies(data.results)
       setFilterMovie(data.results)
    }

    const handleFilter = (rate) =>{
        if(rate === minRating){
            setMinRating(0)
            setFilterMovie(movies)
        }else{
            setMinRating(rate)
     
                const filter =  movies.filter((movie) => movie.vote_average >= rate)
                setFilterMovie(filter)
        }


    }

    useEffect(()=>{
        if(short.by !== "default"){
          const sorrtedMovies =  _.orderBy(filterMovie, [short.by], [short.order] )
          setFilterMovie(sorrtedMovies)
        }
    },[short])


    const handleShort = (e) =>{
        const {name , value} = e.target;
        setShort(prev => ({...prev, [name]: value}))
    }



  return (
    <div>
        <section className='movie_list' id={type}>

            <header className="movie_list_header">
                <h2 className='movie_list_heading'>{title}</h2>


                <div className="movie_list_fs">
                    <ul className="movie_filter">
                        <li className="movie_filter_iter" onClick={() => handleFilter(8)}>8+ Star</li>
                        <li className="movie_filter_iter" onClick={() => handleFilter(7)}>7+ Star</li>
                        <li className="movie_filter_iter" onClick={() => handleFilter(6)}>6+ Star</li>
                    </ul>

                    <select name="by" id="" onChange={handleShort} value={short.by} className="movie_sorting">
                        <option value="default">SortBy</option>
                        <option value="release_Date">Date</option>
                        <option value="vote_average">Rating</option>
                    </select>

                    <select name="order" onChange={handleShort} value={short.order} id="" className="movie_sorting">
                        <option value="asc">Ascending</option>
                        <option value="desc">Desending</option>
                    </select>
                </div>
            </header>

            <div className="movie_cards">
                {
                    filterMovie.map(movie => <MovieCard key={movie.id} movie={movie}/>)
                }
            </div>
        </section>
    </div>
  )
}

export default MovieList