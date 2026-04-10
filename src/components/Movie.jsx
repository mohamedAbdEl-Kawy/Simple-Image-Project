const Movie = ({ name, duration, genre, imageUrl, rating, description }) => {
  const posterUrl = imageUrl || "https://images.unsplash.com/photo-1616530940355-351fabd9524b?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const stars = [1, 2, 3, 4, 5];

  return (
    <div  className="group bg-[#141414] rounded-sm overflow-hidden transition-transform duration-300 hover:scale-105 cursor-pointer">
      <div className="relative h-40">
        <img
          src={posterUrl}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-2 left-2 bg-[#e50914] text-white text-[10px] font-bold px-2 py-0.5 rounded">
          {genre}
        </div>
      </div>

      <div className="p-3">
        <h3 className="font-bold text-white text-xl">{name}</h3>

        <div className="flex items-center gap-2 mt-1">
          <div className="flex">
             {/* { for(let i = 1; i < =5; i++){
               <span key={star}  className={i <= rating / 2 ? "text-red-600" : "text-gray-600"} >
                ★
              </span>
            } */
            stars.map((star) => (
              <span key={star}  className={star <= rating / 2 ? "text-red-600" : "text-gray-600"} >
                ★
              </span>
            ))}
          </div>
          <span className="text-gray-400 text-xs">{duration}m</span>
        </div>

        <p className="mt-2 text-gray-400 text-xs line-clamp-2">
          {description || "No description available."}
        </p>

        <div className="mt-3 w-full bg-gray-700 h-1">
          <div className="bg-[#e50914] h-1 w-1/3"></div>
        </div>
      </div>
    </div>
  );
};

export default Movie;