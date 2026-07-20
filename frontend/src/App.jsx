import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';
import MovieList from './components/MovieList';

const client = new ApolloClient({
  uri: 'http://localhost:8000/graphql',
  cache: new InMemoryCache(),
});

function App() {
  return (
    <ApolloProvider client={client}>
      <div className="min-h-screen bg-slate-900 text-slate-100 p-8 font-sans">
        <div className="max-w-5xl mx-auto">
          <header className="mb-10 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
              Movie Collection
            </h1>
            <p className="text-slate-400 mt-2">Manage your favorite movies with ease</p>
          </header>
          
          <main>
            <MovieList />
          </main>
        </div>
      </div>
    </ApolloProvider>
  );
}

export default App;
