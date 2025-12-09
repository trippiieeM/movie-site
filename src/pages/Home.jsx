import { useApiFetch } from '../hooks/useApiFetch';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Section = ({ title, endpoint, type = 'movie' }) => {
    const { data, loading, error } = useApiFetch(endpoint);

    if (loading) return <LoadingSpinner />;
    if (error) return <div className="text-red-500">Error: {error}</div>;

    return (
        <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-red-600 pl-4">{title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {data?.results?.slice(0, 10).map((item) => (
                    <MovieCard key={item.id} item={item} type={type} />
                ))}
            </div>
        </section>
    );
};

const Home = () => {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;

    if (!apiKey || apiKey === 'your_api_key_here') {
        return (
            <div className="text-center py-20">
                <h2 className="text-3xl font-bold text-red-600 mb-4">Config Required</h2>
                <p className="text-xl">Please set your TMDB API Key in the .env file.</p>
            </div>
        )
    }

    return (
        <div>
            <div className="text-center mb-12 py-12 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl shadow-2xl">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to <span className="text-red-600">MovieFlix</span></h1>
                <p className="text-gray-400 text-lg">Discover millions of movies and TV shows.</p>
            </div>

            <Section title="Trending Movies" endpoint="/trending/movie/day" type="movie" />
            <Section title="Trending TV Shows" endpoint="/trending/tv/day" type="tv" />
            <Section title="Popular Movies" endpoint="/movie/popular" type="movie" />
            <Section title="Top Rated TV" endpoint="/tv/top_rated" type="tv" />
        </div>
    );
};

export default Home;
