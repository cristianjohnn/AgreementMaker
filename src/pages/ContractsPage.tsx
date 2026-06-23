// ============================================================
// AgreementMaker – Contracts List Page
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { contractService } from '../services/contractService';
import type { DeviceAgreementData } from '../types';
import { PageHeader, EmptyState, ConfirmModal } from '../components/SharedUI';

export default function ContractsPage() {
  const [contracts, setContracts] = useState<DeviceAgreementData[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<DeviceAgreementData | null>(null);

  const loadContracts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await contractService.getAll();
      setContracts(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContracts();
  }, [loadContracts]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await contractService.delete(deleteTarget.id);
      setDeleteTarget(null);
      await loadContracts();
    } catch (err) {
      alert(`Failed to delete: ${err}`);
    }
  };

  return (
    <div className="page" id="contracts-page">
      <PageHeader title="Generated Contracts" subtitle="View and print previously generated device agreements">
        <Link to="/contracts/new" className="btn btn--primary" id="new-contract-btn">
          + New Contract Form
        </Link>
      </PageHeader>

      {loading ? (
        <div className="page-loading"><div className="spinner" /></div>
      ) : contracts.length === 0 ? (
        <EmptyState
          icon="📄"
          title="No contracts generated yet"
          message={'Create your first contract by filling out the form.'}
          action={<Link to="/contracts/new" className="btn btn--primary">+ New Contract</Link>}
        />
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table className="table" id="contracts-table">
              <thead>
                <tr>
                  <th>Employee Name</th>
                  <th>Position</th>
                  <th>Department</th>
                  <th>Date Issued</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {contracts.map((c) => (
                  <tr key={c.id}>
                    <td className="font-medium">
                      <Link to={`/contracts/${c.id}`} className="table-link font-medium text-blue-600">
                        {c.employeeName || 'Unknown'}
                      </Link>
                    </td>
                    <td>{c.position || '-'}</td>
                    <td>{c.department || '-'}</td>
                    <td>{c.dateIssued ? new Date(c.dateIssued).toLocaleDateString() : '-'}</td>
                    <td>
                      <div className="table-actions">
                        <Link to={`/contracts/${c.id}`} className="btn btn--ghost btn--sm" title="View & Print">👁️ View</Link>
                        <button className="btn btn--ghost btn--sm btn--danger-text" onClick={() => setDeleteTarget(c)} title="Delete">🗑️ Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete Generated Contract"
        message={`Are you sure you want to delete this contract for ${deleteTarget?.employeeName}? This cannot be undone.`}
        confirmLabel="Delete"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
