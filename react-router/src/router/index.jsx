import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Movie from "../pages/Movie";
import MainLayout from "../layouts/MainLayout";
import getmovie from "../api/getmovie";
import ErrorPage from "../pages/ErrorPage";
import MovieDetails from "../components/ui/MovieDetails";
import movieDetails from "../api/movieDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "movie",
        element: <Movie />,
        loader: getmovie,
      },
      {
        path: "movie/:movieId",
        element: <MovieDetails />,
        loader: movieDetails,
      },
    ],
  },
]);
