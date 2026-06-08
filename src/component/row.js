import React, { useState, useEffect, useRef } from "react";

function Row({ title, movies: initialMovies }) {
  const [movies, setMovies] = useState([]);

  // slider ref
  const sliderRef = useRef(null);

  useEffect(() => {
    if (initialMovies && initialMovies.length > 0) {
      setMovies(initialMovies);
      return;
    }

    const data = [
      {
        id: 1,
        image:
          "https://image.tmdb.org/t/p/w300/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      },
      {
        id: 2,
        image:
          "https://image.tmdb.org/t/p/w300/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg",
      },
      {
        id: 3,
        image:
          "https://image.tmdb.org/t/p/w300/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
      },
      {
        id: 4,
        image:
          "https://image.tmdb.org/t/p/w300/6MKr3KgOLmzOP6MSuZERO41Lpkt.jpg",
      },
      {
        id: 5,
        image:
          "https://image.tmdb.org/t/p/w300/5GA3vV1aWWHTSDO5eno8V5zDo8r.jpg",
      },
    ];

    setMovies(data);
  }, [initialMovies]);

  // scroll right
  const slideRight = () => {
    sliderRef.current.scrollLeft += 400;
  };

  // scroll left
  const slideLeft = () => {
    sliderRef.current.scrollLeft -= 400;
  };

  return (
    <div className="row">
      <h2>{title}</h2>

      {/* LEFT BUTTON */}
      <button className="slider-btn left-btn" onClick={slideLeft}>
        ❮
      </button>

      {/* MOVIES */}
      <div className="row-posters" ref={sliderRef}>
        {movies.map((movie, index) => (
          <div className="poster-container" key={movie.id}>
            <h1 className="poster-number">{index + 1}</h1>

            <img
              className="row-poster"
              src={movie.image}
              alt="movie"
            />
          </div>
        ))}
      </div>

      {/* RIGHT BUTTON */}
      <button className="slider-btn right-btn" onClick={slideRight}>
        ❯
      </button>
    </div>
  );
}

export default Row;