import React, { useState, useEffect } from 'react';
import './Player.css';
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from 'react-router-dom';

const Player = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  });

  useEffect(() => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiYWE0MzU4MWU2NzEwMWQ2ZGRjOTgyMzRmY2U5ZDlhMiIsIm5iZiI6MTc1ODAzNzcwMC4wNTIsInN1YiI6IjY4Yzk4NmM0ZDcyODQxYzdiM2RjZDQzMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.WclOlgL3dUvM6YEDlAd0BJSzVyYyf_C6D-70z6nbx-Q'
      }
    };

    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results?.[0] || {}))
      .catch(err => console.error(err));

  }, [id]);

  return (
    <div className='player'>
      {/* FIXED EVENT */}
      <img 
        src={back_arrow_icon} 
        alt="Back"
        onClick={() => navigate(-1)}
        className="back-btn"
      />

      {/* FIXED VIDEO KEY */}
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData?.key}`}
        title="trailer"
        frameBorder="0"
        allowFullScreen
      ></iframe>

      <div className="info">
        <p>{apiData?.published_at?.slice(0, 10)}</p>
        <p>{apiData?.name}</p>
        <p>{apiData?.type}</p>
      </div>

    </div>
  );
}

export default Player;
