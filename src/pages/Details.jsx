import { useParams } from 'react-router-dom';
import { useApiFetch } from '../hooks/useApiFetch';
import LoadingSpinner from '../components/LoadingSpinner';
import MovieCard from '../components/MovieCard';

const Details = ({ type }) => {
    const { id } = useParams();
    const { data: details, loading, error } = useApiFetch(`/${type}/${id}`, {
        params: { append_to_response: 'credits,similar,videos' }
    });

    if (loading) return <LoadingSpinner />;
    if (error) return <div className="text-center text-red-500 text-xl mt-12">Error: {error}</div>;
    if (!details) return null;

    const title = details.title || details.name;
    const releaseDate = details.release_date || details.first_air_date;
    const runtime = details.runtime || (details.episode_run_time ? details.episode_run_time[0] : null);
    const backdropUrl = details.backdrop_path
        ? `https://image.tmdb.org/t/p/original${details.backdrop_path}`
        : null;
    const posterUrl = details.poster_path
        ? `https://image.tmdb.org/t/p/w500${details.poster_path}`
        : 'https://via.placeholder.com/500x750?text=No+Image';

    const trailer = details.videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube');

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <div
                className="relative py-16 px-4 md:px-16 rounded-3xl overflow-hidden shadow-2xl mb-12"
                style={{
                    backgroundImage: backdropUrl ? `url(${backdropUrl})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm"></div>

                <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                    <img
                        src={posterUrl}
                        alt={title}
                        className="w-full md:w-80 rounded-xl shadow-lg border-4 border-gray-800"
                    />
                    <div className="text-white flex-1">
                        <h1 className="text-4xl md:text-5xl font-bold mb-2">{title} <span className="text-gray-400 font-normal">({releaseDate ? releaseDate.split('-')[0] : 'N/A'})</span></h1>

                        <div className="flex flex-wrap gap-4 mb-6 text-sm md:text-base">
                            <span className="bg-red-600 px-3 py-1 rounded-full">{details.vote_average?.toFixed(1)} Rating</span>
                            {details.genres?.map(g => (
                                <span key={g.id} className="bg-gray-700 px-3 py-1 rounded-full">{g.name}</span>
                            ))}
                            {runtime && <span className="text-gray-300 py-1">{Math.floor(runtime / 60)}h {runtime % 60}m</span>}
                        </div>

                        <p className="text-gray-300 text-lg leading-relaxed italic mb-6">
                            {details.tagline}
                        </p>

                        <h3 className="text-xl font-bold mb-2">Overview</h3>
                        <p className="text-gray-300 leading-relaxed mb-8 max-w-3xl">
                            {details.overview}
                        </p>

                        {trailer && (
                            <a
                                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition font-semibold"
                            >
                                Watch Trailer
                            </a>
                        )}
                    </div>
                </div>
            </div>

            {/* Cast */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold mb-6">Top Cast</h2>
                <div className="flex overflow-x-auto gap-4 py-4 scrollbar-hide">
                    {details.credits?.cast?.slice(0, 10).map(actor => (
                        <div key={actor.id} className="flex-shrink-0 w-32 md:w-40 text-center">
                            <img
                                src={actor.profile_path ? `https://image.tmdb.org/t/p/w185${actor.profile_path}` : 'https://via.placeholder.com/150'}
                                alt={actor.name}
                                className="w-full h-40 md:h-52 object-cover rounded-lg mb-2 shadow-md"
                            />
                            <p className="font-semibold text-sm">{actor.name}</p>
                            <p className="text-xs text-gray-400 truncate">{actor.character}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Similar */}
            {details.similar?.results?.length > 0 && (
                <section>
                    <h2 className="text-2xl font-bold mb-6">Similar {type === 'movie' ? 'Movies' : 'TV Shows'}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {details.similar.results.slice(0, 5).map(item => (
                            <MovieCard key={item.id} item={item} type={type} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default Details;
