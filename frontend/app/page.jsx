'use client';

import EsgDashboard from '@/components/EsgDashboard';
import EsgForms from '@/components/EsgForms';
import EsgStats from '@/components/EsgStats';
import {
  addTransaction,
  fetchFiltersFromBackend,
  generateSummary,
  getTransactions,
} from '@/lib/api';
import { useEffect, useState } from 'react';

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({
    totalWaste: 0,
    recyclingPercent: 0,
    totalTransactions: 0,
    totalEmissions: 0,
  });
  const [aiSummary, setAiSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchTransactions = async (filters = {}) => {
    setIsLoading(true);
    try {
      const fetchedTransactions = await getTransactions(filters);
      setTransactions(fetchedTransactions);
      calculateStats(fetchedTransactions);
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const calculateStats = (data) => {
    const totalWaste = data.reduce((acc, curr) => acc + curr.weight, 0);
    const totalRecycled = data
      .filter((t) => t.type === 'Recycling')
      .reduce((acc, curr) => acc + curr.weight, 0);
    const totalEmissions = data.reduce((acc, curr) => acc + curr.emissions, 0);
    const recyclingPercent =
      totalWaste > 0 ? (totalRecycled / totalWaste) * 100 : 0;
    setStats({
      totalWaste,
      recyclingPercent: recyclingPercent.toFixed(2),
      totalTransactions: data.length,
      totalEmissions,
    });
  };

  const handleAddTransaction = async (transaction) => {
    setIsLoading(true);
    try {
      await addTransaction(transaction);
      await fetchTransactions();
    } catch (error) {
      console.error('Failed to add transaction:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    try {
      const summary = await generateSummary(transactions);
      setAiSummary(summary);
    } catch (error) {
      console.error('Failed to generate summary:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async () => {
    setIsLoading(true);
    try {
      const filters = await fetchFiltersFromBackend(searchQuery);
      await fetchTransactions(filters);
    } catch (error) {
      console.error('Failed to perform search:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      <main className="w-full max-w-7xl">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800">
            ESG Management Platform
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Track, analyze, and report on your environmental performance.
          </p>
        </header>
        <EsgStats stats={stats} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <EsgDashboard
              aiSummary={aiSummary}
              transactions={transactions}
              onGenerateSummary={handleGenerateSummary}
              isLoading={isLoading}
              onSearch={handleSearch}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>
          <div className="lg:col-span-1">
            <EsgForms
              onAddTransaction={handleAddTransaction}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
