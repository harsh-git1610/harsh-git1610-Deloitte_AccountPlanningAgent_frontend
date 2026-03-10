"use client"

import { Bot, CheckCircle2, Bell, Sparkles, Circle, ArrowRight } from "lucide-react"
import { useAccount } from "@/context/AccountContext"

export function Header() {
    const { selectedAccount, isAnalyzing, hasAnalyzed, runAnalysis, analysisLogs, showTerminal } = useAccount()

    const riskColor = selectedAccount.risk === 'High' ? 'bg-red-500' : selectedAccount.risk === 'Medium' ? 'bg-amber-500' : 'bg-green-500'

    return (
        <>
            <header className="sticky top-0 z-40 h-14 border-b border-border bg-white/95 backdrop-blur-sm flex items-center justify-between px-8">
                {/* Left: Title + Account Pill */}
                <div className="flex items-center gap-3">
                    <h2 className="text-sm font-bold text-foreground tracking-tight">Account Intelligence</h2>
                    <div className="h-4 w-px bg-slate-200" />
                    <div className="flex items-center gap-2 bg-slate-50 rounded-full px-3 py-1 border border-slate-200">
                        <span className={`h-1.5 w-1.5 rounded-full ${riskColor}`} />
                        <span className="text-[11px] font-semibold text-foreground">{selectedAccount.name}</span>
                        <span className="text-[9px] text-muted-foreground font-medium">{selectedAccount.arr}</span>
                    </div>
                    {selectedAccount.risk === 'High' && (
                        <span className="text-[9px] px-2 py-0.5 rounded-full bg-red-50 text-red-600 font-semibold border border-red-100 animate-pulse">
                            ⚠ High Risk
                        </span>
                    )}
                </div>

                {/* Right: Status + Notification + Button */}
                <div className="flex items-center gap-3">
                    {hasAnalyzed && (
                        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                            <CheckCircle2 className="h-3 w-3 text-deloitte" />
                            <span>Analyzed just now</span>
                        </div>
                    )}

                    <button className="relative p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all">
                        <Bell className="h-4 w-4" />
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border-2 border-white" />
                    </button>

                    <div className="h-4 w-px bg-slate-200" />

                    <button
                        onClick={runAnalysis}
                        disabled={isAnalyzing}
                        className={`group relative flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold transition-all overflow-hidden ${isAnalyzing
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : hasAnalyzed
                                ? 'bg-gradient-to-r from-deloitte to-green-600 text-white shadow-sm shadow-deloitte/20 hover:shadow-md hover:shadow-deloitte/30'
                                : 'bg-gradient-to-r from-primary to-blue-600 text-white shadow-sm shadow-primary/20 hover:shadow-md hover:shadow-primary/30 hover:scale-[1.02]'
                            }`}
                    >
                        {/* Shimmer effect on idle */}
                        {!isAnalyzing && (
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                        )}
                        {isAnalyzing ? (
                            <>
                                <span className="h-3.5 w-3.5 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin" />
                                <span>Processing<span className="animate-pulse">...</span></span>
                            </>
                        ) : hasAnalyzed ? (
                            <>
                                <Sparkles className="h-3.5 w-3.5" />
                                <span>Re-analyze</span>
                                <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </>
                        ) : (
                            <>
                                <Bot className="h-3.5 w-3.5" />
                                <span>Run AI Analysis</span>
                                <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </>
                        )}
                    </button>
                </div>
            </header>

            {/* Terminal Overlay */}
            {showTerminal && (
                <div className="sticky top-16 z-30 bg-slate-900 border-b border-slate-700 px-8 py-4 font-mono text-xs"
                    style={{ fontFamily: 'var(--font-dm-mono), DM Mono, monospace' }}>
                    <div className="space-y-1">
                        {analysisLogs.map((log, i) => (
                            <div key={i} className={`${log.includes('✓') ? 'text-deloitte' : 'text-slate-300'
                                } animate-[fadeIn_0.3s_ease-out]`}>
                                {log}
                            </div>
                        ))}
                        {isAnalyzing && (
                            <span className="terminal-cursor text-slate-400">{'>'} </span>
                        )}
                    </div>
                </div>
            )}
        </>
    )
}
