import { Link } from 'react-router-dom';

const MovieCard = ({ item, type = 'movie' }) => {
    const imageUrl = item.poster_path
        ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
        : 'https://via.placeholder.com/500x750?text=No+Image';

    const title = item.title || item.name;
    const date = item.release_date || item.first_air_date;
    const linkPath = item.media_type ? `/${item.media_type}/${item.id}` : `/${type}/${item.id}`;

    return (
        <Link to={linkPath} className="block group">
            <div className="relative overflow-hidden rounded-lg shadow-lg bg-gray-800 transition transform group-hover:scale-105">
                <img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-auto object-cover aspect-[2/3]"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <h3 className="text-white font-bold text-lg leading-tight">{title}</h3>
                    <p className="text-gray-300 text-sm mt-1">{date ? date.split('-')[0] : 'N/A'}</p>
                    <div className="mt-2 flex items-center">
                        <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                            {item.vote_average ? item.vote_average.toFixed(1) : 'NR'}
                        </span>
                    </div>
                </div>
            </div>
            {/* Mobile-friendly static title below image */}
            <div className="mt-2 md:hidden">
                <h3 className="text-white font-semibold text-sm truncate">{title}</h3>
                <p className="text-gray-400 text-xs">{date ? date.split('-')[0] : 'N/A'}</p>
            </div>
        </Link>
    );
};

export default MovieCard;
