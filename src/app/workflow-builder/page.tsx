"use client"
import { useAccount } from "@/context/AccountContext"
import { Card } from "@/components/ui/card"
import { Database, FileText, BarChart3, DollarSign, Headphones, Bot, Shield, Search, TrendingUp, BookOpen, Play, MoreHorizontal, Zap, AlertTriangle, Activity } from "lucide-react"

// ─── Compact Node ────────────────────────────────────────────────────────────
function Node({ title, icon: Icon, color, borderColor, code, badge, style }: {
    title: string; icon: any; color: string; borderColor: string;
    code?: string[]; badge?: string; style: React.CSSProperties;
}) {
    return (
        <div className="absolute" style={{ ...style, width: 200 }}>
            <div className={`bg-white rounded-lg border ${borderColor} shadow-sm hover:shadow-md transition-shadow`}>
                <div className={`flex items-center justify-between px-2.5 py-1.5 border-b ${borderColor}`}>
                    <div className="flex items-center gap-1.5">
                        <div className={`p-0.5 rounded ${color}`}><Icon className="h-3 w-3" /></div>
                        <span className="text-[10px] font-semibold text-foreground">{title}</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                        <Play className="h-2.5 w-2.5 text-slate-400" />
                        <MoreHorizontal className="h-2.5 w-2.5 text-slate-400" />
                    </div>
                </div>
                {code && (
                    <div className="px-2 py-1.5">
                        <div className="bg-slate-900 rounded px-2 py-1.5 font-mono text-[8px] text-slate-300 leading-[1.4]"
                            style={{ fontFamily: 'var(--font-dm-mono), DM Mono, monospace' }}>
                            {code.map((line, i) => (
                                <div key={i} className="flex gap-1.5">
                                    <span className="text-slate-600 select-none w-2 text-right">{i + 1}</span>
                                    <CodeLine text={line} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {badge && (
                    <div className="px-2 pb-1.5">
                        <span className="text-[7px] px-1 py-0.5 rounded-full bg-blue-50 text-primary font-medium border border-blue-100">{badge}</span>
                    </div>
                )}
            </div>
            {/* Ports */}
            <div className="absolute -left-1 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white border-[1.5px] border-slate-300" />
            <div className="absolute -right-1 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white border-[1.5px] border-slate-300" />
        </div>
    )
}

// ─── Syntax Highlighting ─────────────────────────────────────────────────────
const kw = new Set(['SELECT', 'FROM', 'WHERE', 'GET', 'function', 'return', 'const'])
function CodeLine({ text }: { text: string }) {
    const tokens = text.split(/(\s+|[(){}=,;.]|'[^']*'|"[^"]*"|\S+)/g).filter(Boolean)
    return (
        <span>
            {tokens.map((t, i) => {
                if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"')))
                    return <span key={i} style={{ color: '#86BC25' }}>{t}</span>
                if (kw.has(t)) return <span key={i} style={{ color: '#7dd3fc' }}>{t}</span>
                if (/^\d+\.?\d*%?$/.test(t)) return <span key={i} style={{ color: '#fbbf24' }}>{t}</span>
                if ('→✓'.includes(t)) return <span key={i} style={{ color: '#86BC25' }}>{t}</span>
                return <span key={i}>{t}</span>
            })}
        </span>
    )
}

// ─── Output Chip ─────────────────────────────────────────────────────────────
function OutputChip({ title, icon: Icon, color, style }: { title: string; icon: any; color: string; style: React.CSSProperties }) {
    return (
        <div className="absolute" style={{ ...style, width: 130 }}>
            <div className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-dashed border-slate-300 bg-white`}>
                <div className={`p-1 rounded ${color}`}><Icon className="h-3 w-3 text-white" /></div>
                <span className="text-[9px] font-semibold text-foreground">{title}</span>
            </div>
            <div className="absolute -left-1 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white border-[1.5px] border-slate-300" />
        </div>
    )
}

// ─── SVG Connector ───────────────────────────────────────────────────────────
function Conn({ x1, y1, x2, y2, active }: { x1: number; y1: number; x2: number; y2: number; active?: boolean }) {
    const dx = Math.abs(x2 - x1) * 0.5
    const d = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`
    return <path d={d} fill="none" stroke={active ? "#1d4ed8" : "#cbd5e1"} strokeWidth="1.5"
        strokeDasharray={active ? "5 3" : "none"} className={active ? "animate-flow" : ""} />
}

function Badge({ x, y, n }: { x: number; y: number; n: number }) {
    return (
        <g>
            <circle cx={x} cy={y} r={7} fill="#1d4ed8" />
            <text x={x} y={y + 3} textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">{n}</text>
        </g>
    )
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function WorkflowBuilderPage() {
    const { isAnalyzing } = useAccount()
    const a = isAnalyzing

    return (
        <div className="space-y-3">
            <div>
                <h1 className="text-xl font-bold text-foreground">How This System Works</h1>
                <p className="text-xs text-muted-foreground mt-0.5">Built on GenW.AI — visual multi-agent intelligence pipeline</p>
                <span className="inline-block mt-1 text-[9px] px-1.5 py-0.5 rounded-full bg-blue-50 text-primary font-medium border border-blue-100">Powered by GenW.AI Agent Builder</span>
            </div>

            <Card className="bg-[#f8fafc] border border-border shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="flex items-center justify-between px-3 py-1.5 border-b border-border bg-white">
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                        <span className="font-medium text-foreground">GenW.AI</span><span>›</span>
                        <span>Workflows</span><span>›</span>
                        <span className="font-semibold text-foreground">Account Intelligence Pipeline</span>
                    </div>
                    <div className="flex items-center gap-2 text-[9px] text-muted-foreground">
                        {a && <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-deloitte animate-pulse" />Running</span>}
                        <span>Updated: just now</span>
                    </div>
                </div>

                {/* Canvas — fits in single view */}
                <div className="relative" style={{ height: 460 }}>
                    {/* Grid */}
                    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="wfgrid" width="20" height="20" patternUnits="userSpaceOnUse">
                                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.4" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#wfgrid)" />

                        {/* Row 1: Start → Ingest → Signal Agg */}
                        <Conn x1={88} y1={55} x2={118} y2={55} active={a} />
                        <Badge x={105} y={55} n={0} />
                        <Conn x1={318} y1={55} x2={358} y2={55} active={a} />
                        <Badge x={340} y={55} n={1} />

                        {/* Row 1 → Row 2: Signal Agg → Contract Intel, Signal Agg → Risk Detection */}
                        <Conn x1={558} y1={55} x2={118} y2={200} active={a} />
                        <Badge x={340} y={128} n={2} />
                        <Conn x1={558} y1={55} x2={458} y2={200} active={a} />

                        {/* Row 2 → Row 3: Contract → Opportunity, Risk → Opportunity */}
                        <Conn x1={318} y1={200} x2={198} y2={350} active={a} />
                        <Badge x={260} y={275} n={3} />
                        <Conn x1={658} y1={200} x2={398} y2={350} active={a} />
                        <Badge x={530} y={275} n={4} />

                        {/* Row 3: Opportunity → Outputs */}
                        <Conn x1={398} y1={350} x2={118} y2={425} active={a} />
                        <Conn x1={398} y1={350} x2={298} y2={425} active={a} />
                        <Conn x1={398} y1={350} x2={478} y2={425} active={a} />
                    </svg>

                    {/* ── ROW 1: Start → Data Ingestion → Signal Aggregation ── */}
                    {/* Start */}
                    <div className="absolute" style={{ left: 30, top: 40 }}>
                        <div className="flex items-center gap-1.5">
                            <div className="h-8 w-8 rounded-full bg-deloitte/10 border-2 border-deloitte flex items-center justify-center">
                                <Zap className="h-4 w-4 text-deloitte" />
                            </div>
                            <span className="text-[10px] font-bold text-foreground">Start</span>
                        </div>
                        <div className="absolute -right-1 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-deloitte" />
                    </div>

                    {/* Data Ingestion */}
                    <Node title="Data Ingestion" icon={Database}
                        color="bg-blue-100 text-blue-700" borderColor="border-blue-200"
                        code={["SELECT interactions, scores", "FROM crm, tickets, finance", "WHERE account = 'selected'"]}
                        badge="Agent Builder"
                        style={{ left: 120, top: 18 }}
                    />

                    {/* Signal Aggregation */}
                    <Node title="Signal Aggregation" icon={Bot}
                        color="bg-indigo-100 text-indigo-700" borderColor="border-indigo-200"
                        code={["function aggregate() {", "  return normalize(crm,", "    sla, tickets, finance)", "}"]}
                        badge="Agent Builder"
                        style={{ left: 360, top: 18 }}
                    />

                    {/* ── ROW 2: Contract Intelligence + Risk Detection ── */}
                    <Node title="Contract Intelligence" icon={Search}
                        color="bg-purple-100 text-purple-700" borderColor="border-purple-200"
                        code={["GET realm.ai/extract", "→ clauses, dates, risk"]}
                        badge="Realm AI"
                        style={{ left: 120, top: 165 }}
                    />

                    <Node title="Risk Detection" icon={Shield}
                        color="bg-amber-100 text-amber-700" borderColor="border-amber-200"
                        code={["function scoreRisk() {", "  churn = weighted_score(", "    engagement, sla, tix)", "}"]}
                        badge="Agent Builder"
                        style={{ left: 460, top: 165 }}
                    />

                    {/* ── ROW 3: Opportunity Detection ── */}
                    <Node title="Opportunity Detection" icon={TrendingUp}
                        color="bg-green-100 text-green-700" borderColor="border-green-200"
                        code={["function detect() {", "  return crossRef(", "    crm, news, contracts)", "}"]}
                        badge="Agent Builder"
                        style={{ left: 200, top: 310 }}
                    />

                    {/* ── ROW 4: Outputs ── */}
                    <OutputChip title="Health Score" icon={Activity} color="bg-blue-600" style={{ left: 120, top: 410 }} />
                    <OutputChip title="Risk Alerts" icon={AlertTriangle} color="bg-red-600" style={{ left: 300, top: 410 }} />
                    <OutputChip title="Playbook" icon={BookOpen} color="bg-green-600" style={{ left: 480, top: 410 }} />
                </div>

                {/* Bottom Bar */}
                <div className="flex items-center justify-between px-3 py-1.5 border-t border-border bg-white text-[9px] text-muted-foreground">
                    <span>🔍 100% · 7 nodes · 8 connections</span>
                    <span>GenW.AI Agent Builder · Visual Workflow Editor</span>
                </div>
            </Card>
        </div>
    )
}
