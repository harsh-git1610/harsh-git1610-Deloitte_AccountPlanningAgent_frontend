"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    BarChart3, Brain, Lightbulb, BookOpen, MessageSquare, Workflow, FileSearch, Circle
} from "lucide-react"
import { useAccount } from "@/context/AccountContext"

const navItems = [
    { title: "Account Dashboard", href: "/", icon: BarChart3, module: "Playground" },
    { title: "AI Insight Engine", href: "/insight-engine", icon: Brain, module: "Agent Builder" },
    { title: "Opportunities", href: "/opportunities", icon: Lightbulb, module: "Agent Builder" },
    { title: "Strategic Playbooks", href: "/playbooks", icon: BookOpen, module: "App Maker" },
    { title: "AI Copilot Chat", href: "/copilot", icon: MessageSquare, module: "Agent Builder" },
    { title: "Workflow Builder", href: "/workflow-builder", icon: Workflow, module: "Agent Builder" },
    { title: "Document Intelligence", href: "/document-intelligence", icon: FileSearch, module: "Realm AI" },
]

const riskColor: Record<string, string> = {
    High: 'bg-risk-red', Medium: 'bg-risk-amber', Low: 'bg-risk-green',
}

export function Sidebar() {
    const pathname = usePathname()
    const { selectedAccount, setSelectedAccountById, allAccounts } = useAccount()

    return (
        <aside className="fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-white flex flex-col">
            {/* Logo */}
            <div className="px-5 py-5 border-b border-border">
                <div className="flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-deloitte"></span>
                    <h1 className="text-sm font-bold text-foreground leading-tight">Account Intelligence<br />Copilot</h1>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1 pl-4">Powered by GenW.AI</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">Navigation</p>
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link key={item.href} href={item.href} className="block">
                            <div className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${isActive
                                    ? "bg-blue-50 text-primary border border-blue-100"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                }`}>
                                <item.icon className={`h-4 w-4 flex-shrink-0 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
                                <span className="flex-1 truncate">{item.title}</span>
                                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${isActive ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
                                    }`}>{item.module}</span>
                            </div>
                        </Link>
                    )
                })}

                {/* Account List */}
                <div className="mt-6">
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">Accounts</p>
                    {allAccounts.map((acc) => (
                        <button
                            key={acc.id}
                            onClick={() => setSelectedAccountById(acc.id)}
                            className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all text-left ${selectedAccount.id === acc.id
                                    ? 'bg-slate-100 text-slate-900 font-medium'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                                }`}
                        >
                            <Circle className={`h-2.5 w-2.5 fill-current ${acc.risk === 'High' ? 'text-risk-red' : acc.risk === 'Medium' ? 'text-risk-amber' : 'text-risk-green'
                                }`} />
                            <span className="truncate flex-1">{acc.name}</span>
                            <span className="font-mono-dm text-[10px] text-slate-400">{acc.healthScore}</span>
                        </button>
                    ))}
                </div>
            </nav>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-border">
                <p className="text-[10px] text-muted-foreground text-center">
                    Built on GenW.AI · Deloitte Hacksplosion 2026
                </p>
            </div>
        </aside>
    )
}
