"use client"

import React, { createContext, useContext, useState, ReactNode } from "react"

interface AIAnalysisContextType {
    isAnalyzing: boolean
    hasAnalyzed: boolean
    runAnalysis: () => void
}

const AIAnalysisContext = createContext<AIAnalysisContextType | undefined>(undefined)

export function AIAnalysisProvider({ children }: { children: ReactNode }) {
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [hasAnalyzed, setHasAnalyzed] = useState(false)

    const runAnalysis = () => {
        setIsAnalyzing(true)
        setHasAnalyzed(false)

        // Simulate API call / agent processing time
        setTimeout(() => {
            setIsAnalyzing(false)
            setHasAnalyzed(true)
        }, 3500) // 3.5 seconds of "processing"
    }

    return (
        <AIAnalysisContext.Provider value={{ isAnalyzing, hasAnalyzed, runAnalysis }}>
            {children}
        </AIAnalysisContext.Provider>
    )
}

export function useAIAnalysis() {
    const context = useContext(AIAnalysisContext)
    if (context === undefined) {
        throw new Error("useAIAnalysis must be used within an AIAnalysisProvider")
    }
    return context
}
