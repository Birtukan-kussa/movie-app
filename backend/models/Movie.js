import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  director: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  rating: {
    type: Number,
    required: false
  },
  posterUrl: {
    type: String,
    required: false
  }
}, { timestamps: true });

export const Movie = mongoose.model('Movie', movieSchema);
