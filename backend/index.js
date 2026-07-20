import cors from 'cors';
import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Movie } from './models/Movie.js';

dotenv.config();

async function init() {
  const app = express();
  app.use(cors());
  app.use(express.json());
  const PORT = process.env.PORT || 8000;

  // Connect to MongoDB
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/movie-app';
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
  }

  // Define GraphQL Schema
  const typeDefs = `
    type Movie {
      id: ID!
      title: String!
      director: String!
      year: Int!
      rating: Float
      posterUrl: String
    }

    type Query {
      getMovies: [Movie]
      getMovie(id: ID!): Movie
    }

    type Mutation {
      addMovie(title: String!, director: String!, year: Int!, rating: Float, posterUrl: String): Movie
      updateMovie(id: ID!, title: String, director: String, year: Int, rating: Float, posterUrl: String): Movie
      deleteMovie(id: ID!): String
    }
  `;

  // Define Resolvers
  const resolvers = {
    Query: {
      getMovies: async () => {
        return await Movie.find();
      },
      getMovie: async (_, { id }) => {
        return await Movie.findById(id);
      }
    },
    Mutation: {
      addMovie: async (_, args) => {
        const newMovie = new Movie(args);
        return await newMovie.save();
      },
      updateMovie: async (_, { id, ...args }) => {
        return await Movie.findByIdAndUpdate(id, args, { new: true });
      },
      deleteMovie: async (_, { id }) => {
        await Movie.findByIdAndDelete(id);
        return "Movie deleted successfully";
      }
    }
  };

  const gqlServer = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await gqlServer.start();

  app.get('/', (req, res) => {
    res.json({ message: 'Movie App GraphQL server is up and running' });
  });

  app.use('/graphql', expressMiddleware(gqlServer));

  app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}/graphql`));
}

init();