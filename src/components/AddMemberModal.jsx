import React, { useState } from 'react';
import { X, UserPlus } from 'lucide-react';
import { MEMBERSHIP_TYPES } from '../data/members';

const empty = { name: '', email: '', membershipType: 'Basic' };

export default function AddMemberModal({ onAdd, onClose }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    else if (form.name.trim().length < 2) e.name = 'Name must be at least 2 characters';

    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';

    if (!form.membershipType) e.membershipType = 'Select a membership type';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }

    setLoading(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 800));
    onAdd({
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      membershipType: form.membershipType,
      status: 'Active',
      joinedDate: new Date().toISOString().split('T')[0],
    });
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white dark:bg-card border border-light-border dark:border-border rounded-2xl w-full max-w-md shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-light-border dark:border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <UserPlus size={18} className="text-accent" />
            </div>
            <h2 className="text-lg font-semibold text-ink dark:text-white">Add New Member</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-light-surface dark:hover:bg-surface transition-colors">
            <X size={18} className="text-muted" />
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">
          <Field label="Full Name" error={errors.name}>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Arjun Sharma"
              className={inputClass(errors.name)}
              autoFocus
            />
          </Field>

          <Field label="Email Address" error={errors.email}>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. arjun@example.com"
              className={inputClass(errors.email)}
              type="email"
            />
          </Field>

          <Field label="Membership Type" error={errors.membershipType}>
            <select
              name="membershipType"
              value={form.membershipType}
              onChange={handleChange}
              className={inputClass(errors.membershipType)}
            >
              {MEMBERSHIP_TYPES.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-light-border dark:border-border flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-xl border border-light-border dark:border-border text-sm font-medium text-muted hover:bg-light-surface dark:hover:bg-surface transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 px-4 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-light disabled:opacity-60 transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Adding...
              </>
            ) : 'Add Member'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink dark:text-white mb-1.5">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
    </div>
  );
}

function inputClass(error) {
  return `w-full px-3.5 py-2.5 rounded-xl text-sm border transition-colors bg-white dark:bg-surface text-ink dark:text-white placeholder:text-muted outline-none focus:ring-2
    ${error
      ? 'border-rose-400 focus:ring-rose-200 dark:focus:ring-rose-900'
      : 'border-light-border dark:border-border focus:ring-accent/30 focus:border-accent'}`;
}
