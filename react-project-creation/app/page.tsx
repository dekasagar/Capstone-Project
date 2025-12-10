"use client"

import { useState, useMemo } from "react"
import ApplicationTable from "@/components/application-table"
import AnalyticsDashboard from "@/components/analytics-dashboard"
import DocumentChecklist from "@/components/document-checklist"
import FilterPanel from "@/components/filter-panel"
import applicationData from "@/data/applications-full.json" // Updated to use the complete 250 records dataset

export default function Home() {
  const [selectedTab, setSelectedTab] = useState("dashboard")
  const [filters, setFilters] = useState({
    industry: "",
    category: "",
    documentStatus: "",
    searchTerm: "",
  })
  const [selectedApp, setSelectedApp] = useState(null)

  // Parse and enhance application data with eligibility status
  const applications = useMemo(() => {
    return applicationData.map((app) => {
      const docsSubmitted =
        (app["Income Document Submitted"] === "Yes" ? 1 : 0) +
        (app["KYC Submitted"] === "Yes" ? 1 : 0) +
        (app["Business Proof Submitted"] === "Yes" ? 1 : 0)

      const status = docsSubmitted === 3 ? "approved" : docsSubmitted === 0 ? "bounce" : "pending"

      return {
        ...app,
        docsSubmitted,
        status,
        eligibility: status === "approved" ? "eligible" : status === "bounce" ? "ineligible" : "review",
      }
    })
  }, [])

  // Apply filters
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesIndustry = !filters.industry || app["Applicant's Industry"] === filters.industry
      const matchesCategory = !filters.category || app["Applicant's Category"] === filters.category
      const matchesStatus =
        !filters.documentStatus ||
        (filters.documentStatus === "complete" && app.docsSubmitted === 3) ||
        (filters.documentStatus === "incomplete" && app.docsSubmitted < 3) ||
        (filters.documentStatus === "bounce" && app.docsSubmitted === 0)
      const matchesSearch =
        !filters.searchTerm || app["Applicant ID"].toLowerCase().includes(filters.searchTerm.toLowerCase())

      return matchesIndustry && matchesCategory && matchesStatus && matchesSearch
    })
  }, [applications, filters])

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">SME Loan Pre-Screen</h1>
            <p className="text-sm text-slate-600">Right-First-Time Application Processing</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span className="font-semibold text-slate-900">{filteredApplications.length}</span>
            <span>applications</span>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-6 p-6 lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full lg:w-64">
          <FilterPanel filters={filters} onFiltersChange={setFilters} />
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Tab Navigation */}
          <div className="mb-6 flex gap-2 border-b border-slate-200">
            <button
              onClick={() => setSelectedTab("dashboard")}
              className={`px-4 py-3 text-sm font-medium transition-colors ${
                selectedTab === "dashboard"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setSelectedTab("applications")}
              className={`px-4 py-3 text-sm font-medium transition-colors ${
                selectedTab === "applications"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All Applications
            </button>
            <button
              onClick={() => {
                setSelectedTab("checklist")
                setSelectedApp(null)
              }}
              className={`px-4 py-3 text-sm font-medium transition-colors ${
                selectedTab === "checklist"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Document Checklist
            </button>
          </div>

          {/* Tab Content */}
          {selectedTab === "dashboard" && <AnalyticsDashboard applications={applications} />}

          {selectedTab === "applications" && (
            <ApplicationTable
              applications={filteredApplications}
              onSelectApp={setSelectedApp}
              selectedApp={selectedApp}
            />
          )}

          {selectedTab === "checklist" && <DocumentChecklist applications={applications} />}
        </div>
      </div>
    </main>
  )
}
