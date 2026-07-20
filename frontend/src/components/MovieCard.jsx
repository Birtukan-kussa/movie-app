import { useMutation } from '@apollo/client';
import { DELETE_MOVIE, GET_MOVIES } from '../graphql';

export default function MovieCard({ movie }) {
  const [deleteMovie, { loading }] = useMutation(DELETE_MOVIE, {
    refetchQueries: [{ query: GET_MOVIES }]
  });

  const handleDelete = () => {
    if(window.confirm('Are you sure you want to delete this movie?')) {
      deleteMovie({ variables: { id: movie.id } });
    }
  };

  return (
    <div className="group relative bg-slate-800 rounded-2xl overflow-hidden shadow-xl border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1">
      <div className="h-48 bg-slate-900 relative overflow-hidden flex items-center justify-center">
        {movie.posterUrl ? (
          <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
        ) : (
          <div className="text-slate-600 font-bold text-2xl">No Poster</div>
        )}
        {movie.rating && (
          <div className="absolute top-4 right-4 bg-yellow-400 text-slate-900 font-bold px-3 py-1 rounded-full shadow-lg">
            ⭐ {movie.rating}
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold mb-1 text-slate-100 line-clamp-1">{movie.title}</h3>
        <p className="text-slate-400 text-sm mb-4">{movie.director} • {movie.year}</p>
        
        <div className="flex gap-2">
          <button onClick={handleDelete} disabled={loading} className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 py-2 rounded-lg font-medium transition-colors border border-red-500/20 disabled:opacity-50">
            {loading ? '...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
