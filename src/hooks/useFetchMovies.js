import { useEffect, useState } from "react";

export const API_KEY = "ae11a481";

/** 
*@param {string} query
*@return {Object} 
*/

export function useFetchMovies(query) {
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    useEffect(() => {
        if (query.length < 3){
            setMovies([]);
            setError("");
            return;
        }

        async function fetchMovies() {
            try{
                setIsLoading(true);
                setError(null);

                const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);

                if (!response.ok)
                    throw new Error("Error al cargar peliculas");
                
                const data = await response.json();
                console.log(data)

                if (data.Response === "False") 
                    throw new Error("No se encontraron resultados");
                
                setMovies(data.Search);
            } catch (err) {
                setError(err.message);
                setMovies([]);
            }  finally {
                setIsLoading(false);
            }
        }

        fetchMovies();
    }, [query]);
    return { movies, isLoading, error};
} 
