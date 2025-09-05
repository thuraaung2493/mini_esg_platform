import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default function EsgDashboard({
  transactions,
  aiSummary,
  onGenerateSummary,
  isLoading,
  onSearch,
  searchQuery,
  setSearchQuery,
}) {
  const data = transactions
    .map((t) => ({
      date: t.date,
      waste: t.weight,
      emissions: t.emissions,
    }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="bg-white rounded-xl shadow-sm p-8 h-full flex flex-col">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Dashboard</h2>
      <div className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="e.g., show me recycling in March"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSearch()}
          className="flex-grow rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
        <button
          onClick={onSearch}
          className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 disabled:bg-indigo-400 transition"
          disabled={isLoading}
        >
          Search
        </button>
      </div>
      <div className="flex-grow flex flex-col space-y-8">
        <div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            Waste & Emissions Trends
          </h3>
          <div className="bg-gray-50 rounded-lg p-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                <Tooltip />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="waste"
                  stroke="#8884d8"
                  name="Waste (kg)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="emissions"
                  stroke="#82ca9d"
                  name="Emissions (kg CO2e)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8">
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            AI Performance Summary
          </h3>
          <div className="bg-gray-50 rounded-lg p-4 min-h-[10rem]">
            {isLoading ? (
              <div className="flex justify-center items-center h-full">
                <svg
                  className="animate-spin h-5 w-5 text-gray-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              </div>
            ) : (
              <p className="text-gray-700">
                {aiSummary || 'Click "Generate Summary" to get AI insights.'}
              </p>
            )}
          </div>
          <button
            onClick={onGenerateSummary}
            disabled={isLoading}
            className="mt-4 px-6 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 disabled:bg-indigo-400 transition"
          >
            {isLoading ? 'Generating...' : 'Generate Summary'}
          </button>
        </div>
      </div>
    </div>
  );
}
