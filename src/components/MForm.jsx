import { useState } from "react";

function MForm({ addMovie }) {
  const [name, setName] = useState("");
  const [genre, setGenre] = useState("");
  const [duration, setDuration] = useState(120);
  const [imageUrl, setImageUrl] = useState("");
  const [rating, setRating] = useState(5);
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newMovie = { name, genre, duration, imageUrl, rating, description };
    addMovie(newMovie);

    setName("");
    setGenre("");
    setDuration(120);
    setImageUrl("");
    setRating(5);
    setDescription("");
  };


  return (
    <div className="flex justify-center items-center bg-black p-4">
      <div className="bg-black/80 p-10 rounded-md w-full max-w-[50vw] border border-gray-800 shadow-2xl">
        <h2 className="text-white text-3xl font-bold mb-8">Add New Movie</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Movie Name"
            required
            className="w-full bg-[#333] text-white rounded px-5 py-4 focus:bg-[#454545] outline-none border-b-2 border-transparent focus:border-[#e50914] transition"
          />

          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
            className="w-full bg-[#333] text-gray-400 rounded px-5 py-4 focus:bg-[#454545] outline-none appearance-none"
          >
            <option value="" disabled>Choose Genre</option>
            <option value="Action">Action</option>
            <option value="Comedy">Comedy</option>
            <option value="Drama">Drama</option>
            <option value="Horror">Horror</option>
          </select>

          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Poster URL"
            className="w-full bg-[#333] text-white rounded px-5 py-4 focus:bg-[#454545] outline-none border-b-2 border-transparent focus:border-[#e50914] transition"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            rows="3"
            className="w-full bg-[#333] text-white rounded px-5 py-4 focus:bg-[#454545] outline-none border-b-2 border-transparent focus:border-[#e50914] transition resize-none"
          ></textarea>

          <div className="space-y-2">
            <div className="flex justify-between text-gray-400 text-sm">
              <span>Duration</span>
              <span className="text-white font-bold">{duration} min</span>
            </div>
            <input
              type="range"
              min="60"
              max="240"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full accent-[#e50914] cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-gray-400 text-sm">
              <span>Rating</span>
              <span className="text-white font-bold">{rating} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="0.5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="w-full accent-[#e50914] cursor-pointer"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#e50914] text-white font-bold text-3xl p-4 rounded transition hover:bg-[#f6121d] active:scale-95 mt-4"
          >
            Add Movie
          </button>
        </form>
      </div>
    </div>
  );
}

export default MForm;