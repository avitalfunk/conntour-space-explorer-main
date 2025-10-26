import React from 'react';

const Spinner: React.FC = () => (
  <div className="flex justify-center items-center py-8">
    <div className="animate-spin h-8 w-8 border-2 border-gray-500 border-t-transparent rounded-full" />
  </div>
);

export default Spinner;
