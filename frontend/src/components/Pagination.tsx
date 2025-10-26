import React from 'react';

type Props = {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
};

const Pagination: React.FC<Props> = ({ page, totalPages, onPrev, onNext }) => (
  <div className="flex justify-between items-center mb-4">
    <div>Page {page} / {totalPages}</div>
    <div className="space-x-2">
      <button onClick={onPrev} disabled={page <= 1} className="px-3 py-1 border rounded disabled:opacity-50">
        Prev
      </button>
      <button onClick={onNext} disabled={page >= totalPages} className="px-3 py-1 border rounded disabled:opacity-50">
        Next
      </button>
    </div>
  </div>
);

export default Pagination;
