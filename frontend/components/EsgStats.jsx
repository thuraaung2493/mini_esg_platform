export default function EsgStats({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
        <p className="text-sm font-medium text-gray-500">Total Waste</p>
        <p className="text-3xl font-bold text-gray-900 mt-1">
          {stats.totalWaste.toFixed(2)} kg
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
        <p className="text-sm font-medium text-gray-500">Recycling %</p>
        <p className="text-3xl font-bold text-gray-900 mt-1">
          {stats.recyclingPercent}%
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
        <p className="text-sm font-medium text-gray-500">Total Transactions</p>
        <p className="text-3xl font-bold text-gray-900 mt-1">
          {stats.totalTransactions}
        </p>
      </div>
    </div>
  );
}
