"use client"
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { accounts, Account } from '@/lib/accountData';

interface AccountContextType {
    selectedAccount: Account;
    setSelectedAccountById: (id: string) => void;
    allAccounts: Account[];
    isAnalyzing: boolean;
    hasAnalyzed: boolean;
    runAnalysis: () => void;
    analysisLogs: string[];
    showTerminal: boolean;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export function AccountProvider({ children }: { children: ReactNode }) {
    const [selectedId, setSelectedId] = useState(accounts[0].id);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [hasAnalyzed, setHasAnalyzed] = useState(false);
    const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);
    const [showTerminal, setShowTerminal] = useState(false);

    const selectedAccount = accounts.find(a => a.id === selectedId) || accounts[0];

    const setSelectedAccountById = (id: string) => {
        setSelectedId(id);
        setHasAnalyzed(false);
    };

    const runAnalysis = () => {
        if (isAnalyzing) return;
        setIsAnalyzing(true);
        setShowTerminal(true);
        setAnalysisLogs([]);

        const acc = accounts.find(a => a.id === selectedId) || accounts[0];
        const logs = [
            '> Initializing GenW.AI Agent Builder workflow...',
            `> Connecting to CRM data source · ${acc.name} · 847 interaction records loaded`,
            `> Realm AI processing contract: ${acc.agents.contract.name} · 47 pages analyzed`,
            '> Signal Aggregation Agent: normalizing 5 data sources...',
            `> Engagement Analyzer: score trend ${acc.trend === 'Declining' ? '↓' : acc.trend === 'Growing' ? '↑' : '→'} ${acc.agents.engagement.sentiment}% detected`,
            `> Risk Detection Agent: churn probability calculated · ${acc.agents.risk.churnProb}%`,
            `> Opportunity Agent: ${acc.opportunities.length} cross-sell signals identified`,
            `> Strategic Recommendation Agent: playbook generated · ${acc.playbook.immediate.length + acc.playbook.growth.length + acc.playbook.riskMit.length} actions`,
            `> ✓ Analysis complete · Health Score: ${acc.healthScore} · Dashboard refreshed`,
        ];

        logs.forEach((log, i) => {
            setTimeout(() => {
                setAnalysisLogs(prev => [...prev, log]);
                if (i === logs.length - 1) {
                    setTimeout(() => {
                        setIsAnalyzing(false);
                        setHasAnalyzed(true);
                        setTimeout(() => setShowTerminal(false), 2000);
                    }, 800);
                }
            }, (i + 1) * 400);
        });
    };

    return (
        <AccountContext.Provider value={{
            selectedAccount, setSelectedAccountById, allAccounts: accounts,
            isAnalyzing, hasAnalyzed, runAnalysis, analysisLogs, showTerminal,
        }}>
            {children}
        </AccountContext.Provider>
    );
}

export function useAccount() {
    const ctx = useContext(AccountContext);
    if (!ctx) throw new Error('useAccount must be used within AccountProvider');
    return ctx;
}
