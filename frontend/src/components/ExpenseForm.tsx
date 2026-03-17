import { useState } from 'react';
import { ExpenseRequest, Category } from '../types';

interface ExpenseFormProps { onSubmit: (data: ExpenseRequest) => Promise<void>; isLoading: boolean; }

const categories: { value: Category; label: string }[] = [
  { value: 'MEALS', label: 'Meals & Food' },
  { value: 'TRANSPORT', label: 'Transport' },
  { value: 'SUPPLIES', label: 'Office Supplies' },
  { value: 'TRAINING', label: 'Training & Conferences' },
  { value: 'ACCOMMODATION', label: 'Accommodation' },
  { value: 'OTHER', label: 'Other' },
];

export default function ExpenseForm({ onSubmit, isLoading }: ExpenseFormProps) {
  const [form, setForm] = useState<ExpenseRequest>({ title: '', description: '', amount: '', category: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof ExpenseRequest, string>>>({});

  const validate = (): boolean => {
    const e: Partial<Record<keyof ExpenseRequest, string>> = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.amount || Number(form.amount) <= 0) e.amount = 'Enter a valid amount';
    if (!form.category) e.category = 'Please select a category';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => { ev.preventDefault(); if (!validate()) return; await onSubmit(form); };
  const handleChange = (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = ev.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof ExpenseRequest]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="title" className="label">Title</label>
        <input id="title" name="title" type="text" value={form.title} onChange={handleChange} placeholder="e.g. Team lunch" className={`input-field ${errors.title ? 'border-red-300 focus:ring-red-200' : ''}`} />
        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="category" className="label">Category</label>
          <select id="category" name="category" value={form.category} onChange={handleChange} className={`input-field ${errors.category ? 'border-red-300 focus:ring-red-200' : ''}`}>
            <option value="">Select category</option>
            {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
          {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
        </div>
        <div>
          <label htmlFor="amount" className="label">Amount (USD)</label>
          <input id="amount" name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={handleChange} placeholder="0.00" className={`input-field font-mono ${errors.amount ? 'border-red-300 focus:ring-red-200' : ''}`} />
          {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="description" className="label">Description <span className="text-slate-400 font-normal">(optional)</span></label>
        <textarea id="description" name="description" rows={3} value={form.description} onChange={handleChange} placeholder="Add more details about this expense..." className="input-field resize-none" />
      </div>
      <button type="submit" className="btn-primary w-full py-2.5" disabled={isLoading}>
        {isLoading ? 'Submitting...' : 'Submit Expense'}
      </button>
    </form>
  );
}
