"use client"
import { useAccount } from "@/context/AccountContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, TrendingUp, DollarSign, Zap, ArrowRight } from "lucide-react"

export default function OpportunitiesPage() {
    const { selectedAccount: acc, hasAnalyzed } = useAccount()

    const totalRevenue = acc.opportunities.reduce((sum, o) => {
        const num = parseFloat(o.revenue.replace(/[^0-9.]/g, ''))
        return sum + num
    }, 0)

    const best = acc.opportunities.reduce((a, b) => a.probability > b.probability ? a : b)

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-foreground">Opportunity Intelligence</h1>
                <p className="text-sm text-muted-foreground mt-1">AI-identified cross-sell and upsell opportunities for {acc.name}</p>
                <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-primary font-medium border border-blue-100">Powered by GenW.AI Agent Builder + Playground</span>
            </div>

            {/* Pipeline Summary */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-white border border-border shadow-sm">
                    <CardContent className="pt-5">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-blue-50"><Lightbulb className="h-5 w-5 text-primary" /></div>
                            <div>
                                <p className="text-[10px] text-muted-foreground">Identified Opportunities</p>
                                <p className="text-2xl font-bold font-mono-dm text-foreground">{acc.opportunities.length}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-white border border-border shadow-sm">
                    <CardContent className="pt-5">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-green-50"><DollarSign className="h-5 w-5 text-risk-green" /></div>
                            <div>
                                <p className="text-[10px] text-muted-foreground">Total Estimated Revenue</p>
                                <p className="text-2xl font-bold font-mono-dm text-foreground">${totalRevenue}K</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-white border border-border shadow-sm">
                    <CardContent className="pt-5">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-amber-50"><TrendingUp className="h-5 w-5 text-risk-amber" /></div>
                            <div>
                                <p className="text-[10px] text-muted-foreground">Highest Confidence</p>
                                <p className="text-lg font-bold text-foreground">{best.service}</p>
                                <p className="text-[10px] font-mono-dm text-primary font-semibold">{best.probability}% win probability</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Opportunity Cards */}
            <div className="space-y-4">
                {acc.opportunities.map((opp, i) => (
                    <Card key={i} className="bg-white border border-border shadow-sm">
                        <CardContent className="pt-5">
                            <div className="grid md:grid-cols-[1fr_200px] gap-6">
                                <div className="space-y-4">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="text-base font-semibold text-foreground">{opp.service}</h3>
                                            <div className="flex items-center gap-3 mt-1.5">
                                                <span className="text-sm font-bold font-mono-dm text-primary">{opp.revenue}</span>
                                                <span className="text-[10px] text-muted-foreground">estimated revenue</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Win Probability Bar */}
                                    <div>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-[10px] text-muted-foreground">Win Probability</span>
                                            <span className={`text-xs font-bold font-mono-dm ${opp.probability >= 70 ? 'text-risk-green' : opp.probability >= 50 ? 'text-risk-amber' : 'text-risk-red'}`}>{opp.probability}%</span>
                                        </div>
                                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div className={`h-full rounded-full ${opp.probability >= 70 ? 'bg-risk-green' : opp.probability >= 50 ? 'bg-risk-amber' : 'bg-risk-red'}`} style={{ width: `${opp.probability}%` }} />
                                        </div>
                                    </div>

                                    {/* AI Reasoning */}
                                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                        <p className="text-[10px] font-semibold text-foreground mb-1 flex items-center gap-1"><Zap className="h-3 w-3 text-primary" /> Why AI Flagged This</p>
                                        <p className="text-[11px] text-slate-600 leading-relaxed">{opp.reasoning}</p>
                                    </div>

                                    {/* Trigger Signal */}
                                    <div className="flex items-center gap-2 text-[10px]">
                                        <span className="text-muted-foreground">Triggered by:</span>
                                        <span className="px-2 py-0.5 bg-blue-50 text-primary rounded-full font-medium border border-blue-100">{opp.trigger}</span>
                                    </div>
                                </div>

                                {/* Action Panel */}
                                <div className="flex flex-col justify-center items-center border-l border-border pl-6">
                                    <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg text-xs font-semibold hover:bg-blue-800 transition-colors w-full justify-center">
                                        {opp.action} <ArrowRight className="h-3 w-3" />
                                    </button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* AI Opportunity Explanation Panel */}
            <Card className="bg-blue-50 border border-blue-100 shadow-sm">
                <CardContent className="pt-5">
                    <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-white border border-blue-100"><Brain className="h-5 w-5 text-primary" /></div>
                        <div>
                            <h3 className="text-sm font-semibold text-primary mb-2">AI Multi-Signal Reasoning</h3>
                            <p className="text-xs text-slate-700 leading-relaxed">
                                The AI identified these opportunities by cross-referencing {acc.name}&apos;s CRM interaction history, contract clause analysis (via Realm AI), public signals (LinkedIn, industry news), and internal service delivery patterns. The top opportunity ({best.service}) was flagged because multiple independent signals converged: {best.trigger}. This multi-source approach reduces false positives and ensures recommendations are actionable.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

function Brain(props: any) { return <Lightbulb {...props} /> }
