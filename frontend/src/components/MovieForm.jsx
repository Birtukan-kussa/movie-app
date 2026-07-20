import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_MOVIE, GET_MOVIES } from '../graphql';

export default function MovieForm() {
  const [formData, setFormData] = useState({
    title: '',
    director: '',
    year: '',
    rating: '',
    posterUrl: ''
  });

  const [addMovie, { loading }] = useMutation(ADD_MOVIE, {
    refetchQueries: [{ query: GET_MOVIES }],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addMovie({
      variables: {
        title: formData.title,
        director: formData.director,
        year: parseInt(formData.year),
        rating: formData.rating ? parseFloat(formData.rating) : null,
        posterUrl: formData.posterUrl
      }
    });
    setFormData({ title: '', director: '', year: '', rating: '', posterUrl: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-2xl shadow-xl mb-10 border border-slate-700">
      <h2 className="text-2xl font-bold mb-6 text-emerald-400">Add a New Movie</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="title" value={formData.title} onChange={handleChange} placeholder="Movie Title" required className="p-3 bg-slate-900 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500 transition-colors" />
        <input name="director" value={formData.director} onChange={handleChange} placeholder="Director" required className="p-3 bg-slate-900 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500 transition-colors" />
        <input name="year" type="number" value={formData.year} onChange={handleChange} placeholder="Release Year" required className="p-3 bg-slate-900 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500 transition-colors" />
        <input name="rating" type="number" step="0.1" max="10" value={formData.rating} onChange={handleChange} placeholder="Rating (0-10)" className="p-3 bg-slate-900 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500 transition-colors" />
        <input name="posterUrl" value={formData.posterUrl} onChange={handleChange} placeholder="Poster URL (optional)" className="p-3 bg-slate-900 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500 transition-colors md:col-span-2" />
      </div>
      <button disabled={loading} type="submit" className="mt-6 w-full md:w-auto px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-lg transition-transform active:scale-95 shadow-lg shadow-emerald-500/20 disabled:opacity-50">
        {loading ? 'Adding...' : 'Add Movie'}
      </button>
    </form>
  );
}
