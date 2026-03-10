"use client"
import { useState, useRef, useEffect, useCallback } from "react"
import { useAccount } from "@/context/AccountContext"
import { Card } from "@/components/ui/card"
import { Send, Bot, User, Sparkles } from "lucide-react"

interface Message {
    role: 'user' | 'assistant'
    content: string
    isStreaming?: boolean
}

const starters = [
    { label: "Why is the health score declining?", key: "risk" },
    { label: "What should I pitch next?", key: "pitch" },
    { label: "What's the renewal status?", key: "renewal" },
    { label: "Compare risk levels across accounts", key: "compare" },
    { label: "Total revenue at risk?", key: "total_risk" },
]

function matchResponseKey(input: string): string {
    const lower = input.toLowerCase()
    if (lower.includes('risk') && (lower.includes('total') || lower.includes('revenue') || lower.includes('all') || lower.includes('portfolio'))) return 'total_risk'
    if (lower.includes('compare')) return 'compare'
    if (lower.includes('renewal') || lower.includes('contract')) return 'renewal'
    if (lower.includes('pitch') || lower.includes('sell') || lower.includes('opportunity') || lower.includes('service')) return 'pitch'
    if (lower.includes('health') || lower.includes('risk') || lower.includes('declin') || lower.includes('score') || lower.includes('churn')) return 'risk'
    return 'risk' // default
}

export default function CopilotPage() {
    const { selectedAccount: acc } = useAccount()
    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const bottomRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    // Reset chat when account changes
    useEffect(() => {
        setMessages([])
    }, [acc.id])

    const streamResponse = useCallback((content: string) => {
        setIsTyping(true)
        setMessages(prev => [...prev, { role: 'assistant', content: '', isStreaming: true }])

        const words = content.split(' ')
        let current = 0

        const timer = setInterval(() => {
            if (current < words.length) {
                const chunk = words.slice(0, current + 1).join(' ')
                setMessages(prev => {
                    const updated = [...prev]
                    updated[updated.length - 1] = { role: 'assistant', content: chunk, isStreaming: current < words.length - 1 }
                    return updated
                })
                current++
            } else {
                clearInterval(timer)
                setIsTyping(false)
                setMessages(prev => {
                    const updated = [...prev]
                    updated[updated.length - 1] = { ...updated[updated.length - 1], isStreaming: false }
                    return updated
                })
            }
        }, 30) // Fast streaming
    }, [])

    const handleSend = useCallback((text?: string) => {
        const msg = text || input.trim()
        if (!msg || isTyping) return

        setMessages(prev => [...prev, { role: 'user', content: msg }])
        setInput('')

        const key = matchResponseKey(msg)
        const response = acc.chatResponses[key] || acc.chatResponses['risk']

        // Simulate thinking delay
        setTimeout(() => streamResponse(response), 1200)
    }, [input, isTyping, acc, streamResponse])

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)]">
            <div className="mb-4">
                <h1 className="text-2xl font-bold text-foreground">AI Copilot Chat</h1>
                <p className="text-sm text-muted-foreground mt-1">Ask questions about {acc.name} — powered by multi-agent intelligence</p>
                <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-primary font-medium border border-blue-100">Powered by GenW.AI Agent Builder</span>
            </div>

            {/* Chat Area */}
            <Card className="flex-1 bg-white border border-border shadow-sm flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <div className="p-3 rounded-2xl bg-blue-50 mb-4"><Bot className="h-8 w-8 text-primary" /></div>
                            <h3 className="text-sm font-semibold text-foreground mb-1">Account Intelligence Copilot</h3>
                            <p className="text-xs text-muted-foreground max-w-sm mb-6">
                                Ask anything about {acc.name}'s health, risks, opportunities, or strategy. I have access to all account data and AI-generated insights.
                            </p>
                            <div className="flex flex-wrap gap-2 justify-center max-w-lg">
                                {starters.map((s) => (
                                    <button
                                        key={s.key}
                                        onClick={() => handleSend(s.label)}
                                        className="text-[11px] px-3 py-1.5 rounded-full bg-slate-50 text-slate-600 border border-border hover:bg-blue-50 hover:text-primary hover:border-blue-200 transition-all"
                                    >
                                        {s.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {messages.map((msg, i) => (
                        <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.role === 'assistant' && (
                                <div className="flex-shrink-0 p-1.5 rounded-lg bg-blue-50 h-fit">
                                    <Bot className="h-4 w-4 text-primary" />
                                </div>
                            )}
                            <div className={`max-w-[70%] rounded-xl px-4 py-3 text-xs leading-relaxed ${msg.role === 'user'
                                    ? 'bg-primary text-white'
                                    : 'bg-slate-50 border border-slate-100 text-slate-700'
                                }`}>
                                {msg.content.split('\n').map((line, j) => (
                                    <p key={j} className={`${j > 0 ? 'mt-2' : ''} ${line.startsWith('**') ? 'font-semibold text-foreground' : ''}`}>
                                        {line.replace(/\*\*/g, '')}
                                    </p>
                                ))}
                                {msg.isStreaming && <span className="inline-block w-1.5 h-3.5 bg-primary ml-0.5 animate-pulse rounded-sm" />}
                            </div>
                            {msg.role === 'user' && (
                                <div className="flex-shrink-0 p-1.5 rounded-lg bg-slate-100 h-fit">
                                    <User className="h-4 w-4 text-slate-500" />
                                </div>
                            )}
                        </div>
                    ))}

                    {isTyping && messages[messages.length - 1]?.content === '' && (
                        <div className="flex gap-3">
                            <div className="flex-shrink-0 p-1.5 rounded-lg bg-blue-50 h-fit">
                                <Bot className="h-4 w-4 text-primary" />
                            </div>
                            <div className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3">
                                <div className="flex items-center gap-1.5">
                                    <Sparkles className="h-3 w-3 text-primary animate-pulse" />
                                    <span className="text-[10px] text-muted-foreground">GenW.AI Agent thinking</span>
                                    <span className="flex gap-0.5">
                                        <span className="h-1 w-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <span className="h-1 w-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <span className="h-1 w-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={bottomRef} />
                </div>

                {/* Input */}
                <div className="border-t border-border p-4">
                    {messages.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                            {starters.map((s) => (
                                <button
                                    key={s.key}
                                    onClick={() => handleSend(s.label)}
                                    disabled={isTyping}
                                    className="text-[9px] px-2 py-1 rounded-full bg-slate-50 text-slate-500 border border-border hover:bg-blue-50 hover:text-primary transition-all disabled:opacity-50"
                                >
                                    {s.label}
                                </button>
                            ))}
                        </div>
                    )}
                    <div className="flex items-center gap-3">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder={`Ask about ${acc.name}...`}
                            disabled={isTyping}
                            className="flex-1 bg-slate-50 border border-border rounded-lg px-4 py-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50"
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={isTyping || !input.trim()}
                            className="p-2.5 bg-primary text-white rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send className="h-4 w-4" />
                        </button>
                    </div>
                    <p className="text-[9px] text-muted-foreground mt-2 text-center">Powered by GenW.AI Agent Builder · Context: {acc.name}</p>
                </div>
            </Card>
        </div>
    )
}
