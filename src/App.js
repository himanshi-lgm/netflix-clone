import React, { useRef } from "react";
import Banner from "./component/Banner.js";
import "./App.css";
import FAQ from "./component/FAQ.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./component/Login";
import Footer from "./component/Footer";



const movies = [
  {
    id: 1,
    title: "Dhurandhar",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnoW-XKdKhcAakAJMLFh2-Dwi99qvsPEdG4A&s=10",
  },
  {
    id: 2,
    title: "Romeo s3",
    image:
      "https://m.media-amazon.com/images/M/MV5BOGZhMWZhZmMtYWFhMC00ZDdhLTgzM2UtM2NkZjA2YjViZGJmXkEyXkFqcGc@._V1_.jpg",
  },
  {
    id: 3,
    title: "Saiyarra",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9HVORBqUhkVAaKyKhvIheKShHDUU-13R4cA&s=10",
  },
  {
    id: 4,
    title: "Bhoot Bangla",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2UNIabfy0uKyG0uRn_OCisP7VDUhsRh7SZg&s=10",
  },
  {
    id: 5,
    title: "Kartavya",
    image:
      "https://upload.wikimedia.org/wikipedia/en/thumb/d/d7/Kartavya_2026_film_poster.jpg/250px-Kartavya_2026_film_poster.jpg",
  },
  {
    id: 6,
    title: "Money Heist",
    image:
      "https://m.media-amazon.com/images/M/MV5BZjkxZWJiNTUtYjQwYS00MTBlLTgwODQtM2FkNWMyMjMwOGZiXkEyXkFqcGc@._V1_.jpg",
  },
  {
    id: 7,
    title: "Stranger Things",
    image:
      "https://m.media-amazon.com/images/I/91642K5R3QL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    id: 8,
    title: "The Crown",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzpy-NQOVd2iA7FUG2bx8z-qF23EUOtE2xA6Q4lBb4klcBJ2y7dz0WEKyiP6QEfYosy9EV&s=10",
  },
  {
    id: 9,
    title: "Glory",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwDrCAaNahqzz_ykHKAPcuDlg25tESxdWx3w&s=10",
  },
];

function App() {
  const sliderRef = useRef();

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft -= 320;
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += 320;
    }
  };

  const reasons = [
    {
      title: "Enjoy on your TV",
      text: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: "🖥️",
    },
    {
      title: "Download your shows to watch offline",
      text: "Save your favourites easily and always have something to watch.",
      icon: "⬇️",
    },
    {
      title: "Watch everywhere",
      text: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
      icon: "🎬",
    },
    {
      title: "Create profiles for kids",
      text: "Send kids on adventures with their favourite characters in a space made just for them.",
      icon: "😊",
    },
  ];

  const homePage = (
    <div className="app">
      <Banner />

      {/* Trending Row */}
      <div className="row">
        <h2>Trending Now</h2>

        <button className="scroll-btn left-scroll" onClick={slideLeft}>
          ❮
        </button>

        <div className="row-posters" ref={sliderRef}>
          {movies.map((movie, index) => (
            <div className="poster-container" key={movie.id}>
              <h1 className="rank">{index + 1}</h1>

              <img
                className="row-poster"
                src={movie.image}
                alt={movie.title}
              />
            </div>
          ))}
        </div>

        <button className="scroll-btn right-scroll" onClick={slideRight}>
          ❯
        </button>
      </div>

      {/* Reasons Section */}
      <div className="reasons-section">
        <h2>More reasons to join</h2>

        <div className="reasons-container">
          {reasons.map((reason) => (
            <div className="reason-card" key={reason.title}>
              <span className="reason-icon">{reason.icon}</span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
      <FAQ />
      <Footer />
    </div>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={homePage} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;