import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/search/${query}`);
            setQuery('');
        }
    };

    return (
        <header className="bg-gray-800 p-4 shadow-lg sticky top-0 z-50">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                <Link to="/" className="text-2xl font-bold text-red-600 hover:text-red-500 transition">
                    MovieFlix
                </Link>

                <nav className="flex gap-6 text-gray-300 font-medium">
                    <Link to="/" className="hover:text-white transition">Home</Link>
                    <Link to="/explore" className="hover:text-white transition">Explore</Link>
                </nav>

                <form onSubmit={handleSearch} className="flex w-full md:w-auto">
                    <input
                        type="text"
                        placeholder="Search movies & shows..."
                        className="bg-gray-700 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-red-600 w-full"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <button type="submit" className="bg-red-600 px-4 py-2 rounded-r-md hover:bg-red-700 transition">
                        Search
                    </button>
                </form>
            </div>
        </header>
    );
};

export default Header;
