import React from 'react';
import { Source } from '../types';

type Props = { data: Source; score?: number };

const SourceCard: React.FC<Props> = ({ data, score }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100">
      {data.image_url && (
        <img
          src={data.image_url}
          alt={data.name}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
      )}
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-1 line-clamp-1">
          {data.name} <span className="text-sm text-gray-500">({data.type})</span>
        </h2>
        <p className="text-gray-600 mb-2 text-sm line-clamp-3">{data.description}</p>

        <div className="text-sm text-gray-500 flex items-center gap-2">
          {data.launch_date && new Date(data.launch_date).toLocaleDateString()}
          {typeof score === 'number' && (
            <>
              <span>•</span>
              <b>Score:</b> {score}
            </>
          )}
        </div>

        {data.image_url && (
          <a
            href={data.image_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700 transition-colors"
          >
            View Full Image
          </a>
        )}
      </div>
    </div>
  );
};

export default SourceCard;
