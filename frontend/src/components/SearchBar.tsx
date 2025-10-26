import React from 'react';

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  loading?: boolean;
  placeholder?: string;
};

const SearchBar: React.FC<Props> = ({ value, onChange, onSubmit, loading, placeholder }) => {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="flex gap-2 mb-4">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? 'Search...'}
        className="flex-1 border rounded px-3 py-2"
      />
      <button type="submit" disabled={loading || !value.trim()} className="border rounded px-4 py-2 disabled:opacity-50">
        {loading ? '...' : 'Search'}
      </button>
    </form>
  );
};

export default SearchBar;
