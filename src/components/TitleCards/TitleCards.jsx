import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import { Link } from 'react-router-dom'


const TitleCards = ({title, category}) => {

  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

// options object moved inside useEffect below



const handleWheel = (event) => {
  event.preventDefault();
  cardsRef.current.scrollLeft += event.deltaY;
}

useEffect(() => {
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiYWE0MzU4MWU2NzEwMWQ2ZGRjOTgyMzRmY2U5ZDlhMiIsIm5iZiI6MTc1ODAzNzcwMC4wNTIsInN1YiI6IjY4Yzk4NmM0ZDcyODQxYzdiM2RjZDQzMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.WclOlgL3dUvM6YEDlAd0BJSzVyYyf_C6D-70z6nbx-Q'
    }
  };

  fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
    .then(response => response.json())
    .then(response => setApiData(response.results))
    .catch(err => console.error(err));

  const refCurrent = cardsRef.current;
  if (refCurrent) {
    refCurrent.addEventListener('wheel', handleWheel);
    return () => {
      refCurrent.removeEventListener('wheel', handleWheel);
    };
  }
}, [category]);

return (
  <div className="title-cards">
    <h2>{title}</h2>
    <div className="cards-container" ref={cardsRef}>
      {apiData && apiData.map((card, index) => (
        <Link to={`/player/${card.id}`} className="card" key={index}>
          <img src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} alt="" />
          <p>{card.original_title}</p>
        </Link>
      ))}
    </div>
  </div>
)
}

export default TitleCards