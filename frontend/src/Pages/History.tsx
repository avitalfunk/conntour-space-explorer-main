import React, { useEffect, useState } from 'react';
import axios from '../api';
import type { SearchRecord } from '../types';

import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';
import HistoryItem from '../components/HistoryItem';

type HistoryResponse = { items: SearchRecord[]; page: number; pageSize: number; total: number };

const HistoryPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [data, setData] = useState<HistoryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const load = async (p = page) => {
    setLoading(true);
    setErr(null);
    try {
      const res = await axios.get('/api/history', { params: { page: p, pageSize } });
      setData(res.data as HistoryResponse);
    } catch {
      setErr('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(1); }, []);

  const onDelete = async (id: string) => {
    try {
      await axios.delete(`/api/history/${id}`);
      const newPage = data && data.items.length === 1 && page > 1 ? page - 1 : page;
      setPage(newPage);
      await load(newPage);
    } catch {
      alert('Delete failed');
    }
  };

  if (loading && !data) return <Spinner />;
  if (err) return <ErrorMessage message={err} />;
  if (!data || data.items.length === 0) return <div className="text-gray-500">No history yet.</div>;

  const totalPages = Math.max(1, Math.ceil(data.total / data.pageSize));

  return (
    <div className="container mx-auto px-4 py-8">
      <Pagination
        page={data.page}
        totalPages={totalPages}
        onPrev={() => { const p = Math.max(1, page - 1); setPage(p); load(p); }}
        onNext={() => { const p = Math.min(totalPages, page + 1); setPage(p); load(p); }}
      />

      <div className="grid gap-3">
        {data.items.map((rec) => (
          <HistoryItem key={rec.id} record={rec} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
};

export default HistoryPage;
