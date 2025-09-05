'use client';

import { useState } from 'react';

export default function EsgForms({ onAddTransaction, isLoading }) {
  const [transaction, setTransaction] = useState({
    date: '',
    type: 'Waste',
    weight: '',
    location: '',
    item: '',
  });

  const handleTransactionChange = (e) => {
    const { name, value } = e.target;
    setTransaction((prev) => ({ ...prev, [name]: value }));
  };

  const handleTransactionSubmit = (e) => {
    e.preventDefault();
    onAddTransaction(transaction);
    setTransaction({
      date: '',
      type: 'Waste',
      weight: '',
      location: '',
      item: '',
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-8 h-full flex flex-col">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Data Entry</h2>
      <div className="flex-grow space-y-8">
        <form onSubmit={handleTransactionSubmit} className="space-y-4">
          <h3 className="text-lg font-medium text-gray-700">Add Transaction</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={transaction.date}
              onChange={handleTransactionChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Type
            </label>
            <select
              name="type"
              value={transaction.type}
              onChange={handleTransactionChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
              <option>Waste</option>
              <option>Recycling</option>
              <option>Donation</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Weight (kg)
            </label>
            <input
              type="number"
              name="weight"
              value={transaction.weight}
              step="0.1"
              min={0}
              onChange={handleTransactionChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Item
            </label>
            <input
              type="text"
              name="item"
              value={transaction.item}
              placeholder="e.g. Cardboard, Plastic Bottles"
              onChange={handleTransactionChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={transaction.location}
              onChange={handleTransactionChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-4 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 disabled:bg-indigo-400 transition"
          >
            Add Transaction
          </button>
        </form>
      </div>
    </div>
  );
}
