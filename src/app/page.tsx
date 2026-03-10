"use client"
import { useAccount } from "@/context/AccountContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, DollarSign, Clock, AlertTriangle, TrendingDown, TrendingUp, Minus, Building2, MapPin, User, Calendar } from "lucide-react"
import { LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid, Legend } from "recharts"

export default function DashboardPage() {
  const { selectedAccount: acc, hasAnalyzed } = useAccount()

  const riskColor = acc.risk === 'High' ? 'text-risk-red' : acc.risk === 'Medium' ? 'text-risk-amber' : 'text-risk-green'
  const riskBg = acc.risk === 'High' ? 'bg-red-50 border-red-200' : acc.risk === 'Medium' ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200'
  const TrendIcon = acc.trend === 'Declining' ? TrendingDown : acc.trend === 'Growing' ? TrendingUp : Minus

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Account Health Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Comprehensive overview of {acc.name} — health, signals, and insights.</p>
        <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-primary font-medium border border-blue-100">Powered by GenW.AI Playground</span>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-white border border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Account Health Score</CardTitle>
            <Activity className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold font-mono-dm ${riskColor} ${hasAnalyzed ? 'animate-score-glow' : ''}`}>
              {acc.healthScore}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium border ${riskBg} ${riskColor}`}>{acc.risk} Risk</span>
              <TrendIcon className={`h-3 w-3 ${riskColor}`} />
              <span className="text-[10px] text-muted-foreground">{acc.trend}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Annual Recurring Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono-dm text-foreground">{acc.arr}</div>
            <p className="text-[10px] text-muted-foreground mt-1">{acc.industry} · {acc.region}</p>
          </CardContent>
        </Card>

        <Card className={`bg-white border shadow-sm ${acc.renewalDays < 120 ? 'border-risk-amber' : 'border-border'}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Days to Renewal</CardTitle>
            <Clock className={`h-4 w-4 ${acc.renewalDays < 120 ? 'text-risk-amber' : 'text-slate-400'}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold font-mono-dm ${acc.renewalDays < 120 ? 'text-risk-amber' : 'text-foreground'}`}>
              {acc.renewalDays}
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">
              {acc.renewalDays < 120 ? '⚠ Renewal approaching' : 'Contract end: ' + acc.contractEnd}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Open Support Tickets</CardTitle>
            <AlertTriangle className={`h-4 w-4 ${acc.openTickets > 10 ? 'text-risk-red' : 'text-slate-400'}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold font-mono-dm ${acc.openTickets > 10 ? 'text-risk-red' : 'text-foreground'}`}>
              {acc.openTickets}
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">Engagement: {acc.engagement}</p>
          </CardContent>
        </Card>
      </div>

      {/* Health Score Breakdown */}
      <Card className="bg-white border border-border shadow-sm">
        <CardHeader>
          <CardTitle className="text-sm font-semibold text-foreground">Health Score Breakdown</CardTitle>
          <p className="text-xs text-muted-foreground">How the AI calculates the account health score — 5 weighted signal inputs</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {acc.healthBreakdown.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="w-44 text-xs text-slate-600 flex-shrink-0">
                  {item.label} <span className="text-muted-foreground">({item.weight}%)</span>
                </div>
                <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${item.score >= 80 ? 'bg-risk-green' : item.score >= 60 ? 'bg-risk-amber' : 'bg-risk-red'
                      }`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
                <span className={`font-mono-dm text-xs font-semibold w-8 text-right ${item.score >= 80 ? 'text-risk-green' : item.score >= 60 ? 'text-risk-amber' : 'text-risk-red'
                  }`}>{item.score}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-border text-[10px] text-muted-foreground">
            Weighted Score = Σ (Sub-score × Weight) → <span className="font-mono-dm font-semibold text-foreground">{acc.healthScore}/100</span>
          </div>
        </CardContent>
      </Card>

      {/* Charts Row 1: Revenue + Radar */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-white border border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Revenue Trend (12 Months)</CardTitle>
            <p className="text-xs text-muted-foreground">Actual vs target revenue (in $K)</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={acc.revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #e2e8f0' }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="actual" stroke="#1d4ed8" strokeWidth={2} dot={{ r: 2 }} name="Actual" />
                <Line type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 5" dot={false} name="Target" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-white border border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">AI Account Health Radar</CardTitle>
            <p className="text-xs text-muted-foreground">Multi-dimensional account analysis</p>
          </CardHeader>
          <CardContent className="flex justify-center">
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={acc.radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="axis" tick={{ fontSize: 10, fill: '#475569' }} />
                <PolarRadiusAxis tick={{ fontSize: 9, fill: '#94a3b8' }} domain={[0, 100]} />
                <Radar dataKey="value" stroke="#1d4ed8" fill="#1d4ed8" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2: Engagement + Tickets */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-white border border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Engagement Trend (6 Months)</CardTitle>
            <p className="text-xs text-muted-foreground">Score vs industry benchmark (dashed)</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={acc.engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} domain={[0, 100]} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #e2e8f0' }} />
                <Line type="monotone" dataKey="score" stroke="#1d4ed8" strokeWidth={2} dot={{ r: 3 }} name="Engagement" />
                <Line type="monotone" dataKey="benchmark" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 5" dot={false} name="Benchmark" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-white border border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Support Ticket Volume (6 Months)</CardTitle>
            <p className="text-xs text-muted-foreground">Monthly tickets — red if above SLA threshold</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={acc.ticketData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #e2e8f0' }} />
                <ReferenceLine y={acc.ticketData[0]?.threshold || 10} stroke="#dc2626" strokeDasharray="3 3" label={{ value: 'SLA Threshold', fontSize: 9, fill: '#dc2626' }} />
                <Bar dataKey="count" name="Tickets" radius={[4, 4, 0, 0]}
                  fill="#1d4ed8"
                  // Color bars red if above threshold
                  shape={(props: any) => {
                    const { x, y, width, height, payload } = props
                    const isAbove = payload.count > payload.threshold
                    return <rect x={x} y={y} width={width} height={height} rx={4} ry={4} fill={isAbove ? '#dc2626' : '#1d4ed8'} />
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Account Summary */}
      <Card className="bg-white border border-border shadow-sm">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Account Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Building2, label: 'Industry', value: acc.industry },
              { icon: MapPin, label: 'Region', value: acc.region },
              { icon: User, label: 'Account Manager', value: acc.accountManager },
              { icon: Calendar, label: 'Account Since', value: acc.accountSince },
              { icon: Calendar, label: 'Contract Start', value: acc.contractStart },
              { icon: Calendar, label: 'Contract End', value: acc.contractEnd },
              { icon: DollarSign, label: 'ARR', value: acc.arr },
              { icon: Activity, label: 'Engagement', value: acc.engagement },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <item.icon className="h-3.5 w-3.5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-[10px] text-muted-foreground">{item.label}</p>
                  <p className="text-xs font-medium text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
