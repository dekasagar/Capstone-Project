"use client"

interface FilterPanelProps {
  filters: {
    industry: string
    category: string
    documentStatus: string
    searchTerm: string
  }
  onFiltersChange: (filters: any) => void
}

export default function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const handleChange = (key: string, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    })
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">Filters</h2>

      <div className="space-y-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Search Applicant ID</label>
          <input
            type="text"
            placeholder="e.g., SMEServ1"
            value={filters.searchTerm}
            onChange={(e) => handleChange("searchTerm", e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Industry */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Industry</label>
          <select
            value={filters.industry}
            onChange={(e) => handleChange("industry", e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">All Industries</option>
            <option value="Services">Services</option>
            <option value="Trading">Trading</option>
            <option value="Manufacturing">Manufacturing</option>
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Applicant Category</label>
          <select
            value={filters.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
          </select>
        </div>

        {/* Document Status */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Document Status</label>
          <select
            value={filters.documentStatus}
            onChange={(e) => handleChange("documentStatus", e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">All Statuses</option>
            <option value="complete">Complete (All Docs)</option>
            <option value="incomplete">Incomplete (Partial)</option>
            <option value="bounce">Bounce Risk (No Docs)</option>
          </select>
        </div>

        {/* Reset Button */}
        <button
          onClick={() =>
            onFiltersChange({
              industry: "",
              category: "",
              documentStatus: "",
              searchTerm: "",
            })
          }
          className="w-full rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200 transition-colors"
        >
          Reset Filters
        </button>
      </div>
    </div>
  )
}
