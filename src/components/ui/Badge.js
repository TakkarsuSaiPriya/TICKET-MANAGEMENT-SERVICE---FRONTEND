import React from 'react';
const PRIORITY_CLASS = { LOW: 'bg-success', MEDIUM: 'bg-warning text-dark', HIGH: 'bg-danger', CRITICAL: 'bg-danger' };
const STATUS_CLASS = { OPEN: 'bg-primary', IN_PROGRESS: 'bg-warning text-dark', RESOLVED: 'bg-success', CLOSED: 'bg-secondary' };
export function PriorityBadge({ value }) { if (!value) return <span className="text-muted">-</span>; return <span className={`badge ${PRIORITY_CLASS[value] || 'bg-secondary'}`}>{value}</span>; }
export function StatusBadge({ value }) { if (!value) return <span className="text-muted">-</span>; return <span className={`badge ${STATUS_CLASS[value] || 'bg-secondary'}`}>{value.replace(/_/g, ' ')}</span>; }
