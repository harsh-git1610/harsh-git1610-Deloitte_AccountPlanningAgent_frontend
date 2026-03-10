"use client"

import { Bot, Play, CheckCircle2, Bell } from "lucide-react"
import { useAccount } from "@/context/AccountContext"

export function Header() {
    const { selectedAccount, isAnalyzing, hasAnalyzed, runAnalysis, analysisLogs, showTerminal } = useAccount()

    return (
        <>
            {/* Top Bar */}
            <header className="sticky top-0 z-40 h-14 border-b border-border bg-white flex items-center justify-between px-6">
                <div className="flex items-center gap-4">
                    <h2 className="text-sm font-bold text-foreground">Account Intelligence</h2>
                    <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-1.5 border border-border">
                        <span className="text-[10px] text-muted-foreground">Client:</span>
                        <span className="text-xs font-semibold text-foreground">{selectedAccount.name}</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {hasAnalyzed && (
                        <span className="text-[10px] text-muted-foreground">
                            Last analysis: just now
                        </span>
                    )}
                    <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
                        <Bell className="h-4 w-4" />
                        <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-risk-red"></span>
                    </button>
                    <button
                        onClick={runAnalysis}
                        disabled={isAnalyzing}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${isAnalyzing
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                : hasAnalyzed
                                    ? 'bg-deloitte text-white hover:bg-deloitte-dark'
                                    : 'bg-primary text-white hover:bg-blue-800'
                            }`}
                    >
                        {isAnalyzing ? (
                            <>
                                <span className="h-3 w-3 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin"></span>
                                Processing...
                            </>
                        ) : hasAnalyzed ? (
                            <>
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Analysis Complete
                            </>
                        ) : (
                            <>
                                <Bot className="h-3.5 w-3.5" />
                                Run AI Analysis
                            </>
                        )}
                    </button>
                </div>
            </header>

            {/* Terminal Overlay */}
            {showTerminal && (
                <div className="sticky top-14 z-30 bg-slate-900 border-b border-slate-700 px-6 py-4 font-mono text-xs"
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
