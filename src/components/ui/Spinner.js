import React from 'react';
export default function Spinner({ size = 'sm', color = 'light' }) {
  return <span className={`spinner-border spinner-border-${size} text-${color}`} role="status" aria-hidden="true" />;
}
