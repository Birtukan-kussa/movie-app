import { gql } from '@apollo/client';

export const GET_MOVIES = gql`
  query GetMovies {
    getMovies {
      id
      title
      director
      year
      rating
      posterUrl
    }
  }
`;

export const ADD_MOVIE = gql`
  mutation AddMovie($title: String!, $director: String!, $year: Int!, $rating: Float, $posterUrl: String) {
    addMovie(title: $title, director: $director, year: $year, rating: $rating, posterUrl: $posterUrl) {
      id
      title
      director
      year
      rating
      posterUrl
    }
  }
`;

export const DELETE_MOVIE = gql`
  mutation DeleteMovie($id: ID!) {
    deleteMovie(id: $id)
  }
`;

export const UPDATE_MOVIE = gql`
  mutation UpdateMovie($id: ID!, $title: String, $director: String, $year: Int, $rating: Float, $posterUrl: String) {
    updateMovie(id: $id, title: $title, director: $director, year: $year, rating: $rating, posterUrl: $posterUrl) {
      id
      title
      director
      year
      rating
      posterUrl
    }
  }
`;
