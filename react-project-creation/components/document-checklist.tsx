"use client"

import { useState } from "react"

interface Application {
  [key: string]: any
  docsSubmitted: number
  status: string
}

interface Props {
  applications: Application[]
}

export default function DocumentChecklist({ applications }: Props) {
  const [expandedCategory, setExpandedCategory] = useState("Services")

  // Group by industry
  const grouped = applications.reduce(
    (acc, app) => {
      const industry = app["Applicant's Industry"]
      if (!acc[industry]) {
        acc[industry] = { complete: [], incomplete: [], bounce: [] }
      }
      if (app.docsSubmitted === 3) acc[industry].complete.push(app)
      else if (app.docsSubmitted === 0) acc[industry].bounce.push(app)
      else acc[industry].incomplete.push(app)
      return acc
    },
    {} as Record<string, any>,
  )

  return (
    <div className="space-y-4">
      {["Services", "Trading", "Manufacturing"].map((industry) => (
        <div key={industry} className="rounded-lg border border-slate-200 bg-white overflow-hidden">
          {/* Header */}
          <button
            onClick={() => setExpandedCategory(expandedCategory === industry ? "" : industry)}
            className="w-full flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg font-semibold text-slate-900">{industry}</span>
              <span className="text-sm text-slate-600">
                ({grouped[industry]?.complete?.length || 0} Complete, {grouped[industry]?.incomplete?.length || 0}{" "}
                Partial, {grouped[industry]?.bounce?.length || 0} Missing)
              </span>
            </div>
            <span className="text-slate-600">{expandedCategory === industry ? "▼" : "▶"}</span>
          </button>

          {/* Content */}
          {expandedCategory === industry && (
            <div className="border-t border-slate-200 bg-slate-50 p-6">
              <div className="grid gap-6">
                {/* Complete */}
                {grouped[industry]?.complete?.length > 0 && (
                  <ChecklistSection title="Complete Applications" apps={grouped[industry].complete} status="complete" />
                )}

                {/* Incomplete */}
                {grouped[industry]?.incomplete?.length > 0 && (
                  <ChecklistSection
                    title="Pending - Missing Documents"
                    apps={grouped[industry].incomplete}
                    status="incomplete"
                  />
                )}

                {/* Bounce */}
                {grouped[industry]?.bounce?.length > 0 && (
                  <ChecklistSection
                    title="At Risk - All Documents Missing"
                    apps={grouped[industry].bounce}
                    status="bounce"
                  />
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function ChecklistSection({
  title,
  apps,
  status,
}: {
  title: string
  apps: Application[]
  status: "complete" | "incomplete" | "bounce"
}) {
  const colors = {
    complete: "bg-green-50 border-green-200",
    incomplete: "bg-amber-50 border-amber-200",
    bounce: "bg-red-50 border-red-200",
  }

  const titleColors = {
    complete: "text-green-900",
    incomplete: "text-amber-900",
    bounce: "text-red-900",
  }

  return (
    <div className={`rounded-lg border p-4 ${colors[status]}`}>
      <h4 className={`mb-3 font-semibold ${titleColors[status]}`}>{title}</h4>
      <div className="space-y-2">
        {apps.slice(0, 5).map((app) => (
          <div key={app["Applicant ID"]} className="text-sm">
            <p className="font-medium text-slate-900">{app["Applicant ID"]}</p>
            <div className="mt-1 flex flex-wrap gap-2">
              <Doc label="Income" submitted={app["Income Document Submitted"] === "Yes"} />
              <Doc label="KYC" submitted={app["KYC Submitted"] === "Yes"} />
              <Doc label="Business" submitted={app["Business Proof Submitted"] === "Yes"} />
            </div>
          </div>
        ))}
        {apps.length > 5 && <p className="text-xs text-slate-600">+{apps.length - 5} more applications</p>}
      </div>
    </div>
  )
}

function Doc({ label, submitted }: { label: string; submitted: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-1 text-xs font-medium ${
        submitted ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
      }`}
    >
      {submitted ? "✓" : "✗"} {label}
    </span>
  )
}
