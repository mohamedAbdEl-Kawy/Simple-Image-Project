import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";
import Movie from "./Movie";
import MForm from "./MForm";

function Movies() {
    const [moviesArr, setMoviesArr] = useState(() => {
    const savedMovies = localStorage.getItem("Movies");
    return savedMovies ? JSON.parse(savedMovies) : [];
  });

  useEffect(() => {
    localStorage.setItem("Movies", JSON.stringify(moviesArr));
  }, [moviesArr]);

  const addingHandler = (movieData) => {
    const newMovie = { ...movieData, id: uuid() };
    setMoviesArr([...moviesArr, newMovie]);
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <MForm addMovie={addingHandler} />

      <h2 className="text-3xl font-bold mb-6">My Movies</h2>
      <div className="px-10">
        {moviesArr.length === 0 ? (
          <p className="text-gray-500">No movies added yet. Start by adding one above!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {moviesArr.map((movie) => (
              <Movie key={movie.id} {...movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Movies;