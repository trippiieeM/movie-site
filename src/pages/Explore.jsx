import { useState, useEffect } from 'react';
import { useApiFetch } from '../hooks/useApiFetch';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Pagination from '../components/Pagination';

const Explore = () => {
    const [type, setType] = useState('movie'); // 'movie' or 'tv'
    const [genre, setGenre] = useState('');
    const [sort, setSort] = useState('popularity.desc');
    const [page, setPage] = useState(1);

    // Fetch Genres
    const { data: genreData } = useApiFetch(`/genre/${type}/list`);

    // Fetch Discover Results
    const { data, loading, error } = useApiFetch(`/discover/${type}`, {
        params: {
            sort_by: sort,
            with_genres: genre,
            page: page,
        }
    });

    const handlePageChange = (newPage) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleTypeChange = (newType) => {
        setType(newType);
        setGenre('');
        setPage(1);
    };

    const handleGenreChange = (e) => {
        setGenre(e.target.value);
        setPage(1);
    }

    const handleSortChange = (e) => {
        setSort(e.target.value);
        setPage(1);
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Explore</h1>

            {/* Filters */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg mb-8 flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                    <label className="block text-gray-400 text-sm font-bold mb-2">Type</label>
                    <div className="flex gap-4">
                        <button
                            onClick={() => handleTypeChange('movie')}
                            className={`px-4 py-2 rounded-md transition ${type === 'movie' ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                        >
                            Movies
                        </button>
                        <button
                            onClick={() => handleTypeChange('tv')}
                            className={`px-4 py-2 rounded-md transition ${type === 'tv' ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                        >
                            TV Shows
                        </button>
                    </div>
                </div>

                <div className="flex-1">
                    <label className="block text-gray-400 text-sm font-bold mb-2">Genre</label>
                    <select
                        value={genre}
                        onChange={handleGenreChange}
                        className="w-full bg-gray-700 text-white border-none rounded-md px-4 py-2 focus:ring-2 focus:ring-red-600"
                    >
                        <option value="">All Genres</option>
                        {genreData?.genres?.map((g) => (
                            <option key={g.id} value={g.id}>{g.name}</option>
                        ))}
                    </select>
                </div>

                <div className="flex-1">
                    <label className="block text-gray-400 text-sm font-bold mb-2">Sort By</label>
                    <select
                        value={sort}
                        onChange={handleSortChange}
                        className="w-full bg-gray-700 text-white border-none rounded-md px-4 py-2 focus:ring-2 focus:ring-red-600"
                    >
                        <option value="popularity.desc">Most Popular</option>
                        <option value="vote_average.desc">Top Rated</option>
                        <option value="primary_release_date.desc">Newest Releases</option>
                    </select>
                </div>
            </div>

            {loading && <LoadingSpinner />}
            {error && <div className="text-red-500">Error: {error}</div>}

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {data?.results?.map((item) => (
                    <MovieCard key={item.id} item={item} type={type} />
                ))}
            </div>

            <Pagination
                currentPage={page}
                totalPages={100} // TMDB limits page depth for standard keys usually, keeping strictly safe or dynamic
                onPageChange={handlePageChange}
            />
            {/* Note: data?.total_pages can be huge (500+), TMDB API often limits discover to 500 pages. */}
        </div>
    );
};

export default Explore;
