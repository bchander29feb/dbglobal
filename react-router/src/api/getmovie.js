import axios from "axios";

 const getmovie = async() => {
   const api = 'https://www.omdbapi.com/?apikey=63497031&s=batman&type=movie'
    try{
        const res = await axios.get(api)

        return res.data

    }
    catch(error){
        console.log(error.message)
    }

}

export default getmovie

