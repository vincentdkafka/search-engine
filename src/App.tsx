import { useState } from 'react';
import Header from './components/Header';
import SearchBox from './components/SearchBox';
import ResultsContainer from './components/ResultsContainer';
import { fetchSearchResults } from './api/googleSearch';

export default function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState<number | null>(null);

  const handleSearch = async (newPage = 1) => {
    if (!query) return;
    const startIndex = (newPage - 1) * 10 + 1;
    const data = await fetchSearchResults(query, startIndex);
    setResults(data.items || []);
    setTotalResults(Number(data.searchInformation?.totalResults) || 0);
    setPage(newPage);
  };

  const handleHomeClick = () => {
    setQuery('');
    setResults([]);
    setPage(1);
    setTotalResults(null);
  };

  return (
    <div>

      <Header onHomeClick={handleHomeClick} />
      <SearchBox query={query} setQuery={setQuery} onSearch={() => handleSearch(1)} />
      <ResultsContainer
        results={results}
        currentPage={page}
        totalResults={totalResults}
        onPageChange={handleSearch}
      />
    </div>
  );
}
