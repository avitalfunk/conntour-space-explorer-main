import React from 'react';
import type { SearchRecord } from '../types';

type Props = {
  record: SearchRecord;
  onDelete: (id: string) => void;
};

const HistoryItem: React.FC<Props> = ({ record, onDelete }) => {
  return (
    <div className="border rounded-lg p-4 bg-white">
      <div className="flex items-center justify-between">
        <div>
          <b>#{record.id}</b> — <span className="text-gray-600">{record.query}</span>
          <div className="text-xs text-gray-500">
            {new Date(record.createdAt).toLocaleString()}
          </div>
        </div>
        <button
          onClick={() => onDelete(record.id)}
          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Delete
        </button>
      </div>

      {record.results?.length > 0 && (
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {record.results.slice(0, 3).map((r) => (
            <div key={`${record.id}-${r.id}`} className="border rounded p-2 text-sm">
              <div className="font-medium">{r.name}</div>
              <div className="text-gray-500">score: {r.score}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryItem;
