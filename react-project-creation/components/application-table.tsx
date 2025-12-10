"use client"

import { useState } from "react"

interface Application {
  [key: string]: any
  docsSubmitted: number
  status: string
  eligibility: string
}

interface Props {
  applications: Application[]
  onSelectApp: (app: Application | null) => void
  selectedApp: Application | null
}

export default function ApplicationTable({ applications, onSelectApp, selectedApp }: Props) {
  const [sortField, setSortField] = useState("Applicant ID")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  const sortedApplications = [...applications].sort((a, b) => {
    const aVal = a[sortField]
    const bVal = b[sortField]

    if (typeof aVal === "number" && typeof bVal === "number") {
      return sortOrder === "asc" ? aVal - bVal : bVal - aVal
    }

    const aStr = String(aVal).toLowerCase()
    const bStr = String(bVal).toLowerCase()
    return sortOrder === "asc" ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr)
  })

  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-6 py-3 text-left font-semibold text-slate-900">ID</th>
              <th className="px-6 py-3 text-left font-semibold text-slate-900">Industry</th>
              <th className="px-6 py-3 text-left font-semibold text-slate-900">Category</th>
              <th className="px-6 py-3 text-right font-semibold text-slate-900">Loan Amount</th>
              <th className="px-6 py-3 text-center font-semibold text-slate-900">Documents</th>
              <th className="px-6 py-3 text-center font-semibold text-slate-900">Status</th>
            </tr>
          </thead>
          <tbody>
            {sortedApplications.map((app, idx) => (
              <tr
                key={idx}
                onClick={() => onSelectApp(selectedApp?.["Applicant ID"] === app["Applicant ID"] ? null : app)}
                className="border-b border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <td className="px-6 py-4 font-medium text-slate-900">{app["Applicant ID"]}</td>
                <td className="px-6 py-4 text-slate-600">{app["Applicant's Industry"]}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {app["Applicant's Category"]}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-slate-600">
                  ₹{(app["Loan Amount Requested"] / 100000).toFixed(1)}L
                </td>
                <td className="px-6 py-4 text-center">
                  <DocumentBadge count={app.docsSubmitted} />
                </td>
                <td className="px-6 py-4 text-center">
                  <StatusBadge status={app.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Panel */}
      {selectedApp && (
        <div className="border-t border-slate-200 bg-slate-50 p-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="mb-4 text-sm font-semibold text-slate-900">Application Details</h4>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-slate-600">ID:</span>{" "}
                  <span className="font-medium text-slate-900">{selectedApp["Applicant ID"]}</span>
                </p>
                <p>
                  <span className="text-slate-600">Industry:</span>{" "}
                  <span className="font-medium text-slate-900">{selectedApp["Applicant's Industry"]}</span>
                </p>
                <p>
                  <span className="text-slate-600">Category:</span>{" "}
                  <span className="font-medium text-slate-900">{selectedApp["Applicant's Category"]}</span>
                </p>
                <p>
                  <span className="text-slate-600">Loan Amount:</span>{" "}
                  <span className="font-medium text-slate-900">
                    ₹{selectedApp["Loan Amount Requested"].toLocaleString()}
                  </span>
                </p>
              </div>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-slate-900">Document Status</h4>
              <div className="space-y-2 text-sm">
                <DocumentRow label="Income Document" submitted={selectedApp["Income Document Submitted"] === "Yes"} />
                <DocumentRow label="KYC" submitted={selectedApp["KYC Submitted"] === "Yes"} />
                <DocumentRow label="Business Proof" submitted={selectedApp["Business Proof Submitted"] === "Yes"} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function DocumentBadge({ count }: { count: number }) {
  const colors =
    count === 3
      ? "bg-green-100 text-green-700"
      : count === 0
        ? "bg-red-100 text-red-700"
        : "bg-amber-100 text-amber-700"
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors}`}>
      {count}/3
    </span>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    approved: "bg-green-100 text-green-700",
    bounce: "bg-red-100 text-red-700",
    pending: "bg-amber-100 text-amber-700",
  }

  const labels = {
    approved: "Approved",
    bounce: "At Risk",
    pending: "Under Review",
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status as keyof typeof styles]}`}
    >
      {labels[status as keyof typeof labels]}
    </span>
  )
}

function DocumentRow({
  label,
  submitted,
}: {
  label: string
  submitted: boolean
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-600">{label}</span>
      <span className={submitted ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
        {submitted ? "✓ Submitted" : "✗ Missing"}
      </span>
    </div>
  )
}
