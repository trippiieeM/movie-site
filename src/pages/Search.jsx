import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useApiFetch } from '../hooks/useApiFetch';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Pagination from '../components/Pagination';

const Search = () => {
    const { query } = useParams();
    const [page, setPage] = useState(1);
    const { data, loading, error } = useApiFetch('/search/multi', {
        params: { query, page },
    });

    // Reset page when query changes
    useEffect(() => {
        setPage(1);
    }, [query]);

    // Handle page change
    const handlePageChange = (newPage) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <div className="text-center text-red-500 text-xl mt-12">Error: {error}</div>;

    return (
        <div>
            <h2 className="text-3xl font-bold mb-8">
                Search Results for "<span className="text-red-600">{query}</span>"
            </h2>

            {data?.results?.length === 0 ? (
                <p className="text-gray-400 text-lg">No results found.</p>
            ) : (
                <>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {data?.results.map((item) => (
                            <MovieCard key={item.id} item={item} type={item.media_type || 'movie'} />
                        ))}
                    </div>
                    <Pagination
                        currentPage={page}
                        totalPages={data?.total_pages}
                        onPageChange={handlePageChange}
                    />
                </>
            )}
        </div>
    );
};

export default Search;
