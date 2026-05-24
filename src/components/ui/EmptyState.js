import React from 'react';
export default function EmptyState({ icon = 'bi-ticket-perforated', title = 'No tickets found', subtitle = 'Create a new ticket to get started' }) {
  return (
    <div className="text-center py-5 text-muted">
      <i className={`bi ${icon} display-3 d-block mb-3`}></i>
      <h6 className="fw-semibold">{title}</h6>
      {subtitle && <p className="small mb-0">{subtitle}</p>}
    </div>
  );
}
