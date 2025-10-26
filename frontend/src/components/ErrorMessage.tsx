import React from 'react';

type Props = { message: string };

const ErrorMessage: React.FC<Props> = ({ message }) => (
  <div className="text-red-500 text-center p-4">{message}</div>
);

export default ErrorMessage;
