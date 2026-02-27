import { useLoaderData } from "react-router-dom"
import Card from "../components/ui/Card";

const Movie = () => {
  
  const moviesDatas =  useLoaderData();

  console.log(moviesDatas)



  return (
    <ul className="grid grid-cols-4 gap-6">
    {moviesDatas.Search.map((movie) => (
       <Card key={movie.imdbID} movieData={movie} />
    ))}
    </ul>
  )
}

export default Movie