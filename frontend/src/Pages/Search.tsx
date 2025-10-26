import React, { useState } from 'react';
import axios from '../api';
import type { SearchItem } from '../types';

import SearchBar from '../components/SearchBar';
import SourceCard from '../components/SourceCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const SearchPage: React.FC = () => {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const onSearch = async () => {
    if (!q.trim()) return;
    setLoading(true);
    setErr(null);
    setSearched(true);
    try {
      const res = await axios.get('/api/search', { params: { q } });
      setResults(res.data?.results ?? []);
    } catch {
      setErr('Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <SearchBar
        value={q}
        onChange={setQ}
        onSubmit={onSearch}
        loading={loading}
        placeholder="Search space images..."
      />

      {loading && <Spinner />}
      {err && <ErrorMessage message={err} />}

      {!loading && searched && results.length === 0 && !err && (
        <div className="text-gray-500">No results.</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((r) => (
          <SourceCard key={`${r.id}-${r.score}`} data={r} score={r.score} />
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
