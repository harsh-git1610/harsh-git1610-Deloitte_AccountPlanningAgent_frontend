"use client"
import { useState } from "react"
import { useAccount } from "@/context/AccountContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileSearch, Upload, FileText, AlertTriangle, CheckCircle2, Clock, Info } from "lucide-react"

export default function DocumentIntelligencePage() {
    const { selectedAccount: acc } = useAccount()
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [hasAnalyzed, setHasAnalyzed] = useState(false)
    const [progress, setProgress] = useState('')

    const contractFile = `${acc.id}_msa_2024.pdf`

    const simulate = () => {
        if (isAnalyzing) return
        setIsAnalyzing(true)
        setHasAnalyzed(false)

        const steps = [
            'Realm AI reading document...',
            'Extracting clauses...',
            'Identifying obligations...',
            'Analyzing risk factors...',
            'Complete',
        ]

        steps.forEach((step, i) => {
            setTimeout(() => {
                setProgress(step)
                if (i === steps.length - 1) {
                    setTimeout(() => {
                        setIsAnalyzing(false)
                        setHasAnalyzed(true)
                    }, 500)
                }
            }, (i + 1) * 800)
        })
    }

    const severityColor: Record<string, string> = {
        High: 'border-red-200 bg-red-50',
        Medium: 'border-amber-200 bg-amber-50',
        Low: 'border-green-200 bg-green-50',
    }
    const severityText: Record<string, string> = {
        High: 'text-red-700',
        Medium: 'text-amber-700',
        Low: 'text-green-700',
    }

    // Calculate timeline percentages
    const totalDays = 365 * 3 // rough contract duration
    const elapsed = totalDays - acc.renewalDays
    const noticeStart = totalDays - parseInt(acc.agents.contract.noticePeriod)
    const currentPct = Math.min(95, (elapsed / totalDays) * 100)
    const noticePct = Math.min(95, (noticeStart / totalDays) * 100)

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-foreground">Contract Intelligence</h1>
                <p className="text-sm text-muted-foreground mt-1">Realm AI Document Analysis for {acc.name}</p>
                <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 font-medium border border-indigo-100">Powered by GenW.AI Realm AI</span>
            </div>

            <div className="grid gap-6 md:grid-cols-[380px_1fr]">
                {/* Left: Upload Simulator */}
                <div className="space-y-4">
                    <Card className="bg-white border border-border shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-sm font-semibold">Document Upload</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center hover:border-primary/40 transition-colors cursor-pointer">
                                <Upload className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                                <p className="text-xs text-muted-foreground">Drag & drop or click to upload</p>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                <FileText className="h-8 w-8 text-red-500" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-medium text-foreground truncate">{contractFile}</p>
                                    <p className="text-[10px] text-muted-foreground">2.4 MB · PDF</p>
                                </div>
                                <CheckCircle2 className="h-4 w-4 text-risk-green flex-shrink-0" />
                            </div>

                            <button
                                onClick={simulate}
                                disabled={isAnalyzing}
                                className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all ${isAnalyzing ? 'bg-slate-100 text-slate-400' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                    }`}
                            >
                                {isAnalyzing ? (
                                    <>
                                        <span className="h-3 w-3 border-2 border-slate-300 border-t-indigo-500 rounded-full animate-spin" />
                                        {progress}
                                    </>
                                ) : (
                                    <>
                                        <FileSearch className="h-3.5 w-3.5" />
                                        Analyze with Realm AI
                                    </>
                                )}
                            </button>
                        </CardContent>
                    </Card>

                    {/* Renewal Timeline */}
                    {hasAnalyzed && (
                        <Card className="bg-white border border-border shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-sm font-semibold">Renewal Timeline</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="relative h-8 bg-slate-100 rounded-full overflow-hidden">
                                    {/* Elapsed portion */}
                                    <div className="absolute inset-y-0 left-0 bg-blue-100 rounded-l-full" style={{ width: `${currentPct}%` }} />
                                    {/* Danger zone (after notice deadline if passed) */}
                                    {currentPct > noticePct && (
                                        <div className="absolute inset-y-0 bg-red-100" style={{ left: `${noticePct}%`, width: `${currentPct - noticePct}%` }} />
                                    )}
                                    {/* Current marker */}
                                    <div className="absolute inset-y-0 w-0.5 bg-primary" style={{ left: `${currentPct}%` }}>
                                        <div className="absolute -top-5 -translate-x-1/2 text-[8px] font-semibold text-primary whitespace-nowrap">Today</div>
                                    </div>
                                    {/* Notice deadline marker */}
                                    <div className="absolute inset-y-0 w-0.5 bg-risk-amber" style={{ left: `${noticePct}%` }}>
                                        <div className="absolute -bottom-5 -translate-x-1/2 text-[8px] font-semibold text-risk-amber whitespace-nowrap">Notice</div>
                                    </div>
                                </div>
                                <div className="flex justify-between mt-6 text-[9px] text-muted-foreground">
                                    <span>Start: {acc.contractStart}</span>
                                    <span>Renewal: {acc.contractEnd}</span>
                                </div>
                                {currentPct > noticePct && (
                                    <p className="text-[10px] text-risk-red font-medium mt-2">⚠ Notice deadline has passed</p>
                                )}
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Right: Extracted Intelligence */}
                <div className="space-y-4">
                    {!hasAnalyzed && !isAnalyzing && (
                        <div className="flex items-center justify-center h-64 text-center">
                            <div>
                                <FileSearch className="h-12 w-12 text-slate-200 mx-auto mb-3" />
                                <p className="text-sm text-muted-foreground">Click &quot;Analyze with Realm AI&quot; to extract contract intelligence</p>
                            </div>
                        </div>
                    )}

                    {hasAnalyzed && (
                        <>
                            {/* Key Contract Fields */}
                            <Card className="bg-white border border-border shadow-sm">
                                <CardHeader>
                                    <CardTitle className="text-sm font-semibold">Key Contract Fields</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-xs">
                                        {[
                                            ['Contract Type', acc.contract.type],
                                            ['Start Date', acc.contract.startDate],
                                            ['Renewal Date', acc.contract.renewalDate],
                                            ['Notice Period', acc.contract.noticePeriod],
                                            ['Auto-Renewal', acc.contract.autoRenewal],
                                            ['Price Escalation', acc.contract.priceEscalation],
                                            ['Governing Law', acc.contract.governingLaw],
                                            ['Data Residency', acc.contract.dataResidency],
                                            ['SLA Threshold', acc.contract.slaThreshold],
                                            ['Penalty Clause', acc.contract.penaltyClause],
                                        ].map(([label, value]) => (
                                            <div key={label} className="flex justify-between py-1.5 border-b border-slate-50">
                                                <span className="text-muted-foreground">{label}</span>
                                                <span className="font-medium text-foreground text-right max-w-[55%]">{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* AI-Flagged Risk Clauses */}
                            <Card className="bg-white border border-border shadow-sm">
                                <CardHeader>
                                    <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                        <AlertTriangle className="h-4 w-4 text-risk-amber" />
                                        AI-Flagged Risk Clauses
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    {acc.contract.riskClauses.map((clause, i) => (
                                        <div key={i} className={`rounded-lg border p-3 ${severityColor[clause.severity]}`}>
                                            <div className="flex items-center justify-between mb-1.5">
                                                <span className="text-[10px] font-mono-dm font-semibold text-foreground">{clause.clause}</span>
                                                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${severityText[clause.severity]} bg-white border`}>{clause.severity}</span>
                                            </div>
                                            <p className="text-[11px] text-slate-600 mb-2">{clause.explanation}</p>
                                            <p className="text-[10px] font-medium text-foreground">→ {clause.action}</p>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>

                            {/* AI Summary */}
                            <Card className="bg-indigo-50 border border-indigo-100 shadow-sm">
                                <CardContent className="pt-5">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-white border border-indigo-100"><FileSearch className="h-5 w-5 text-indigo-600" /></div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-indigo-700 mb-2">Realm AI Contract Summary</h3>
                                            <p className="text-xs text-slate-700 leading-relaxed">{acc.contract.aiSummary}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
