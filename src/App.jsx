import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Search from './pages/Search';
import Details from './pages/Details';
import Explore from './pages/Explore';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search/:query" element={<Search />} />
            <Route path="/movie/:id" element={<Details type="movie" />} />
            <Route path="/tv/:id" element={<Details type="tv" />} />
            <Route path="/explore" element={<Explore />} />
          </Routes>
        </main>
        <footer className="bg-gray-800 text-center py-4 text-gray-400 mt-8">
          <p>Powered by TMDB</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
