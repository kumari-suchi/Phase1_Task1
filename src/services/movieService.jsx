import axios from 'axios';

const API_KEY = 'e5ba48901e13149a3924c3aa114745aa';
const BASE_URL = 'https://api.themoviedb.org/3';

export const getMovies = async (query = '', genreId = '', rating = '') => {
  try {
    let url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US`;

    if (query) url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`;
    if (genreId) url += `&with_genres=${genreId}`;
    if (rating) url += `&vote_average.gte=${rating}`;

    const response = await axios.get(url);
    return response.data.results;
  } catch (error) {
    throw new Error('Failed to fetch movies');
  }
};