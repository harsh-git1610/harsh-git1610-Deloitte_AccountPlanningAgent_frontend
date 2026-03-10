"use client"
import { useState } from "react"
import { useAccount } from "@/context/AccountContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, CheckCircle2, Clock, Pause, ArrowUpRight, ChevronDown, ChevronUp, Zap } from "lucide-react"

type ActionStatus = 'pending' | 'complete' | 'snoozed' | 'escalated'

function ActionCard({ action, index }: { action: any; index: number }) {
    const [status, setStatus] = useState<ActionStatus>('pending')

    const priorityColor: Record<string, string> = {
        P1: 'bg-red-50 text-red-700 border-red-200',
        P2: 'bg-amber-50 text-amber-700 border-amber-200',
        P3: 'bg-blue-50 text-blue-700 border-blue-200',
    }

    return (
        <div className={`rounded-lg border p-4 transition-all ${status === 'complete' ? 'bg-green-50 border-green-200 opacity-80' :
                status === 'snoozed' ? 'bg-slate-50 border-slate-200 opacity-60' :
                    status === 'escalated' ? 'bg-red-50 border-red-200' :
                        'bg-white border-border'
            }`}>
            <div className="flex items-start justify-between mb-2">
                <h4 className="text-xs font-semibold text-foreground leading-snug">{action.title}</h4>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold border ${priorityColor[action.priority]}`}>{action.priority}</span>
            </div>
            <p className="text-[10px] text-slate-600 leading-relaxed mb-3">{action.rationale}</p>
            <div className="flex items-center gap-3 text-[10px] text-muted-foreground mb-3">
                <span>👤 {action.owner}</span>
                <span>📅 {action.due}</span>
            </div>

            {/* Action Outcome Tracker */}
            <div className="flex items-center gap-1.5 pt-2 border-t border-border/50">
                <button
                    onClick={() => setStatus(status === 'complete' ? 'pending' : 'complete')}
                    className={`flex items-center gap-1 px-2 py-1 rounded text-[9px] font-medium transition-all ${status === 'complete' ? 'bg-green-100 text-green-700' : 'bg-slate-50 text-slate-500 hover:bg-green-50 hover:text-green-700'
                        }`}
                >
                    <CheckCircle2 className="h-3 w-3" /> {status === 'complete' ? 'Done ✓' : 'Complete'}
                </button>
                <button
                    onClick={() => setStatus(status === 'snoozed' ? 'pending' : 'snoozed')}
                    className={`flex items-center gap-1 px-2 py-1 rounded text-[9px] font-medium transition-all ${status === 'snoozed' ? 'bg-slate-200 text-slate-600' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                        }`}
                >
                    <Pause className="h-3 w-3" /> Snooze
                </button>
                <button
                    onClick={() => setStatus(status === 'escalated' ? 'pending' : 'escalated')}
                    className={`flex items-center gap-1 px-2 py-1 rounded text-[9px] font-medium transition-all ${status === 'escalated' ? 'bg-red-100 text-red-700' : 'bg-slate-50 text-slate-500 hover:bg-red-50 hover:text-red-600'
                        }`}
                >
                    <ArrowUpRight className="h-3 w-3" /> Escalate
                </button>
            </div>
        </div>
    )
}

export default function PlaybooksPage() {
    const { selectedAccount: acc } = useAccount()
    const [showReasoning, setShowReasoning] = useState(false)

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-foreground">Strategic Playbook — {acc.name}</h1>
                <p className="text-sm text-muted-foreground mt-1">AI-generated action plan with outcome tracking</p>
                <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-primary font-medium border border-blue-100">Powered by GenW.AI App Maker</span>
            </div>

            {/* 3-Column Playbook Layout */}
            <div className="grid gap-4 md:grid-cols-3">
                {/* Immediate Actions */}
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <div className="h-2 w-2 rounded-full bg-risk-red"></div>
                        <h3 className="text-sm font-semibold text-foreground">Immediate Actions</h3>
                        <span className="text-[10px] text-muted-foreground">Next 14 days</span>
                    </div>
                    <div className="space-y-3">
                        {acc.playbook.immediate.map((action, i) => (
                            <ActionCard key={i} action={action} index={i} />
                        ))}
                    </div>
                </div>

                {/* Growth Strategy */}
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <div className="h-2 w-2 rounded-full bg-primary"></div>
                        <h3 className="text-sm font-semibold text-foreground">Growth Strategy</h3>
                        <span className="text-[10px] text-muted-foreground">Next quarter</span>
                    </div>
                    <div className="space-y-3">
                        {acc.playbook.growth.map((action, i) => (
                            <ActionCard key={i} action={action} index={i} />
                        ))}
                    </div>
                </div>

                {/* Risk Mitigation */}
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <div className="h-2 w-2 rounded-full bg-risk-amber"></div>
                        <h3 className="text-sm font-semibold text-foreground">Risk Mitigation</h3>
                        <span className="text-[10px] text-muted-foreground">Ongoing</span>
                    </div>
                    <div className="space-y-3">
                        {acc.playbook.riskMit.map((action, i) => (
                            <ActionCard key={i} action={action} index={i} />
                        ))}
                    </div>
                </div>
            </div>

            {/* AI Reasoning Panel */}
            <Card className="bg-white border border-border shadow-sm">
                <button
                    onClick={() => setShowReasoning(!showReasoning)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                    <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-primary" />
                        <span className="text-sm font-semibold text-foreground">How AI Generated This Playbook</span>
                    </div>
                    {showReasoning ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
                </button>
                {showReasoning && (
                    <CardContent className="pt-0 pb-5">
                        <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                            <p className="text-xs text-slate-600 leading-relaxed">{acc.playbook.aiReasoning}</p>
                        </div>
                    </CardContent>
                )}
            </Card>
        </div>
    )
}
