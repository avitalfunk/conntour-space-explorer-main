import React, { useState } from 'react';
import Sources from './Pages/Sources';
import SearchPage from './Pages/Search';
import HistoryPage from './Pages/History';

const App: React.FC = () => {
  const [tab, setTab] = useState<'browse'|'search'|'history'>('browse');

  return (
    <div className="max-w-6xl mx-auto p-4">
      <nav className="flex gap-2 mb-6">
        <button onClick={() => setTab('browse')} className="px-3 py-1 border rounded">Browse</button>
        <button onClick={() => setTab('search')} className="px-3 py-1 border rounded">Search</button>
        <button onClick={() => setTab('history')} className="px-3 py-1 border rounded">History</button>
      </nav>

      {tab === 'browse' && <Sources />}
      {tab === 'search' && <SearchPage />}
      {tab === 'history' && <HistoryPage />}
    </div>
  );
};

export default App;
