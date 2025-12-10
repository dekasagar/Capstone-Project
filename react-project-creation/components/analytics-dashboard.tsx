"use client"

interface Application {
  [key: string]: any
  docsSubmitted: number
  status: string
  eligibility: string
}

interface Props {
  applications: Application[]
}

export default function AnalyticsDashboard({ applications }: Props) {
  // Calculate metrics
  const metrics = {
    total: applications.length,
    approved: applications.filter((a) => a.status === "approved").length,
    bounce: applications.filter((a) => a.status === "bounce").length,
    pending: applications.filter((a) => a.status === "pending").length,
  }

  const approvalRate = ((metrics.approved / metrics.total) * 100).toFixed(1)
  const bounceRate = ((metrics.bounce / metrics.total) * 100).toFixed(1)

  // Industry breakdown
  const industryStats = applications.reduce(
    (acc, app) => {
      const industry = app["Applicant's Industry"]
      if (!acc[industry]) {
        acc[industry] = { total: 0, approved: 0, bounce: 0 }
      }
      acc[industry].total++
      if (app.status === "approved") acc[industry].approved++
      if (app.status === "bounce") acc[industry].bounce++
      return acc
    },
    {} as Record<string, any>,
  )

  // Category breakdown
  const categoryStats = applications.reduce(
    (acc, app) => {
      const category = app["Applicant's Category"]
      if (!acc[category]) {
        acc[category] = { total: 0, approved: 0, bounce: 0 }
      }
      acc[category].total++
      if (app.status === "approved") acc[category].approved++
      if (app.status === "bounce") acc[category].bounce++
      return acc
    },
    {} as Record<string, any>,
  )

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Total Applications" value={metrics.total} color="blue" />
        <MetricCard label="Approved (Complete)" value={metrics.approved} color="green" />
        <MetricCard label="Pending (Partial)" value={metrics.pending} color="amber" />
        <MetricCard label="Bounce Risk (Missing Docs)" value={metrics.bounce} color="red" />
      </div>

      {/* Approval Stats */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Application Status</h3>
          <div className="space-y-3">
            <StatRow
              label="Approval Rate"
              value={`${approvalRate}%`}
              count={metrics.approved}
              color="bg-green-100 text-green-700"
            />
            <StatRow
              label="Bounce Rate"
              value={`${bounceRate}%`}
              count={metrics.bounce}
              color="bg-red-100 text-red-700"
            />
            <StatRow
              label="Under Review"
              value={`${((metrics.pending / metrics.total) * 100).toFixed(1)}%`}
              count={metrics.pending}
              color="bg-amber-100 text-amber-700"
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">By Industry</h3>
          <div className="space-y-3">
            {Object.entries(industryStats).map(([industry, stats]: [string, any]) => (
              <div key={industry} className="flex items-center justify-between">
                <span className="text-sm text-slate-600">{industry}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-slate-500">
                    {stats.approved}/{stats.total}
                  </span>
                  <div className="h-2 w-24 rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{
                        width: `${(stats.approved / stats.total) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">By Category</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {Object.entries(categoryStats).map(([category, stats]: [string, any]) => (
            <div key={category} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-600">{category}</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{stats.total}</p>
              <div className="mt-3 flex gap-2 text-xs">
                <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-green-700">
                  ✓ {stats.approved} Complete
                </span>
                <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-1 text-red-700">
                  ✕ {stats.bounce} Bounce
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MetricCard({
  label,
  value,
  color,
}: {
  label: string
  value: number | string
  color: "blue" | "green" | "amber" | "red"
}) {
  const colors = {
    blue: "bg-blue-50 border-blue-200",
    green: "bg-green-50 border-green-200",
    amber: "bg-amber-50 border-amber-200",
    red: "bg-red-50 border-red-200",
  }

  const textColors = {
    blue: "text-blue-900",
    green: "text-green-900",
    amber: "text-amber-900",
    red: "text-red-900",
  }

  return (
    <div className={`rounded-lg border p-6 ${colors[color]}`}>
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className={`mt-2 text-3xl font-bold ${textColors[color]}`}>{value}</p>
    </div>
  )
}

function StatRow({
  label,
  value,
  count,
  color,
}: {
  label: string
  value: string
  count: number
  color: string
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-900">{label}</p>
        <p className="text-xs text-slate-500">{count} applications</p>
      </div>
      <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${color}`}>{value}</span>
    </div>
  )
}
