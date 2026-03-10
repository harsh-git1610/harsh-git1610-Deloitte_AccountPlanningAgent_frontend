"use client"
import { useAccount } from "@/context/AccountContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, FileSearch, AlertTriangle, CheckCircle2, Clock, Shield } from "lucide-react"

const pipelineStages = [
    { name: 'Data Ingestion', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    { name: 'Signal Analysis', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
    { name: 'Risk Detection', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    { name: 'Opportunity Scan', color: 'bg-green-100 text-green-700 border-green-200' },
    { name: 'Playbook Gen', color: 'bg-purple-100 text-purple-700 border-purple-200' },
]

export default function InsightEnginePage() {
    const { selectedAccount: acc, isAnalyzing, hasAnalyzed } = useAccount()

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-foreground">AI Insight Engine</h1>
                <p className="text-sm text-muted-foreground mt-1">Multi-agent AI analysis pipeline for {acc.name}</p>
                <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-primary font-medium border border-blue-100">Powered by GenW.AI Agent Builder</span>
            </div>

            {/* Agent Pipeline Visualization */}
            <Card className="bg-white border border-border shadow-sm">
                <CardHeader>
                    <CardTitle className="text-sm font-semibold">Multi-Agent Workflow Pipeline</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between gap-2">
                        {pipelineStages.map((stage, i) => (
                            <div key={stage.name} className="flex items-center flex-1">
                                <div className={`relative flex-1 text-center px-3 py-3 rounded-lg border text-xs font-semibold ${stage.color} ${isAnalyzing && i <= 2 ? 'ring-2 ring-primary/30' : ''
                                    }`}>
                                    {stage.name}
                                    {isAnalyzing && i === Math.min(2, pipelineStages.length - 1) && (
                                        <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-primary animate-pulse-dot" />
                                    )}
                                </div>
                                {i < pipelineStages.length - 1 && (
                                    <svg width="24" height="12" className="flex-shrink-0 mx-1">
                                        <path d="M0 6 L18 6 M14 2 L18 6 L14 10" stroke="#94a3b8" strokeWidth="1.5" fill="none" />
                                    </svg>
                                )}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Three Agent Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                {/* Agent 1: Engagement Analyzer */}
                <Card className="bg-white border border-border shadow-sm">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-lg bg-blue-50"><Brain className="h-4 w-4 text-primary" /></div>
                                <CardTitle className="text-sm font-semibold">Engagement Analyzer</CardTitle>
                            </div>
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-blue-50 text-primary font-medium">CRM Data</span>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="space-y-2 text-xs">
                            <div className="flex justify-between"><span className="text-muted-foreground">Meeting Frequency</span><span className="font-medium font-mono-dm">{acc.agents.engagement.meetingFreq}</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Last Contact</span><span className="font-medium font-mono-dm">{acc.agents.engagement.lastContact} days ago</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Sentiment Score</span><span className={`font-medium font-mono-dm ${acc.agents.engagement.sentiment < 50 ? 'text-risk-red' : acc.agents.engagement.sentiment < 70 ? 'text-risk-amber' : 'text-risk-green'}`}>{acc.agents.engagement.sentiment}%</span></div>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                            <p className="text-[11px] text-slate-600 leading-relaxed"><span className="font-semibold text-foreground">AI Insight:</span> {acc.agents.engagement.insight}</p>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border">
                            <span className="text-[10px] text-muted-foreground"><Clock className="h-3 w-3 inline mr-1" />Last run: {hasAnalyzed ? 'just now' : '2 hours ago'}</span>
                            <span className="text-[10px] font-mono-dm font-semibold text-primary">Confidence: {acc.agents.engagement.confidence}%</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Agent 2: Contract Intelligence */}
                <Card className="bg-white border border-border shadow-sm">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-lg bg-indigo-50"><FileSearch className="h-4 w-4 text-indigo-600" /></div>
                                <CardTitle className="text-sm font-semibold">Contract Intelligence</CardTitle>
                            </div>
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 font-medium">Realm AI</span>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="space-y-2 text-xs">
                            <div className="flex justify-between"><span className="text-muted-foreground">Contract</span><span className="font-medium truncate max-w-[140px]">{acc.agents.contract.name}</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Start Date</span><span className="font-medium font-mono-dm">{acc.agents.contract.startDate}</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Renewal Date</span><span className={`font-medium font-mono-dm ${acc.renewalDays < 120 ? 'text-risk-amber' : ''}`}>{acc.agents.contract.renewalDate}</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Notice Period</span><span className="font-medium font-mono-dm">{acc.agents.contract.noticePeriod}</span></div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                            {acc.agents.contract.keyClauses.map((c, i) => (
                                <span key={i} className="text-[9px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded-full">{c}</span>
                            ))}
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                            <p className="text-[11px] text-slate-600 leading-relaxed"><span className="font-semibold text-foreground">AI Insight:</span> {acc.agents.contract.insight}</p>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border">
                            <span className="text-[10px] text-muted-foreground"><Clock className="h-3 w-3 inline mr-1" />Last run: {hasAnalyzed ? 'just now' : '2 hours ago'}</span>
                            <span className="text-[10px] font-mono-dm font-semibold text-indigo-600">Confidence: {acc.agents.contract.confidence}%</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Agent 3: Risk Detection */}
                <Card className="bg-white border border-border shadow-sm">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-lg bg-amber-50"><AlertTriangle className="h-4 w-4 text-amber-600" /></div>
                                <CardTitle className="text-sm font-semibold">Risk Detection</CardTitle>
                            </div>
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 font-medium">ML Agent</span>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="text-center py-2">
                            <div className={`text-3xl font-bold font-mono-dm ${acc.agents.risk.churnProb > 30 ? 'text-risk-red' : acc.agents.risk.churnProb > 15 ? 'text-risk-amber' : 'text-risk-green'}`}>
                                {acc.agents.risk.churnProb}%
                            </div>
                            <p className="text-[10px] text-muted-foreground">Churn Probability</p>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {acc.agents.risk.indicators.map((ind, i) => (
                                <span key={i} className={`text-[9px] px-2 py-1 rounded-full font-medium border ${ind.status === 'red' ? 'bg-red-50 text-red-700 border-red-200' :
                                        ind.status === 'amber' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                            'bg-green-50 text-green-700 border-green-200'
                                    }`}>{ind.label}</span>
                            ))}
                        </div>
                        <div className="space-y-1.5">
                            <p className="text-[10px] font-semibold text-foreground">Top Risk Factors:</p>
                            {acc.agents.risk.topFactors.map((f, i) => (
                                <p key={i} className="text-[10px] text-slate-600 pl-3 border-l-2 border-red-200">{f}</p>
                            ))}
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border">
                            <span className="text-[10px] text-muted-foreground"><Clock className="h-3 w-3 inline mr-1" />Last run: {hasAnalyzed ? 'just now' : '2 hours ago'}</span>
                            <span className="text-[10px] font-mono-dm font-semibold text-amber-600">Confidence: {acc.agents.risk.confidence}%</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
