import axios from "axios";

const movieDetails = async ({ params }) => {
  const { movieId } = params;

  const api = `https://www.omdbapi.com/?apikey=63497031&i=${movieId}`;

  try {
      const res = await axios.get(api);

    if (res.data.Response === "False") {
      throw new Response(res.data.Error, { status: 404 });
    }

    return res.data;
  } catch (error) {
    throw new Response("Failed to load movie details", { status: 500 });
  }
};

export default movieDetails;
