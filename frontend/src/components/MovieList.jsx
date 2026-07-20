import { useQuery } from '@apollo/client';
import { GET_MOVIES } from '../graphql';
import MovieCard from './MovieCard';
import MovieForm from './MovieForm';

export default function MovieList() {
  const { loading, error, data } = useQuery(GET_MOVIES);

  return (
    <div>
      <MovieForm />
      
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6 text-slate-200">Your Movies</h2>
        
        {loading && (
          <div className="flex justify-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
          </div>
        )}
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl">
            <p>Error loading movies: {error.message}</p>
            <p className="text-sm mt-2 opacity-70">Make sure your backend server is running and MongoDB is connected.</p>
          </div>
        )}
        
        {data && data.getMovies && data.getMovies.length === 0 && (
          <div className="text-center p-12 bg-slate-800/50 rounded-2xl border border-slate-700/50 border-dashed">
            <p className="text-slate-400">No movies found. Add one above!</p>
          </div>
        )}
        
        {data && data.getMovies && data.getMovies.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.getMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
