import React from "react";
import { NavLink } from "react-router-dom";

const Card = ({ movieData }) => {
  const { Title, Poster, Year, imdbID } = movieData;

  return (
    <li className="bg-zinc-900 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 w-64">
      
      {/* Poster */}
      <div className="h-80 bg-zinc-800">
        <img
          src={Poster !== "N/A" ? Poster : "https://via.placeholder.com/300x450?text=No+Image"}
          alt={Title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg truncate">
          {Title}
        </h3>
      </div>
      <div>
        <NavLink to={`/movie/${imdbID}`}>
            watch
        </NavLink>
      </div>
    </li>
  );
};

export default Card;
