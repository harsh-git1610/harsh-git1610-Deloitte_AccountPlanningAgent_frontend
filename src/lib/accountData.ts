// ─── Account Data Layer ────────────────────────────────────────────────────
export interface Account {
    id: string; name: string; industry: string; region: string; arr: string; arrNum: number;
    healthScore: number; risk: 'High' | 'Medium' | 'Low'; trend: 'Declining' | 'Stable' | 'Growing';
    renewalDays: number; openTickets: number; engagement: 'Low' | 'Medium' | 'High';
    accountManager: string; contractStart: string; contractEnd: string; accountSince: string;
    upsell: { service: string; revenue: string; confidence: number };
    healthBreakdown: { label: string; weight: number; score: number }[];
    revenueData: { month: string; actual: number; target: number }[];
    radarData: { axis: string; value: number }[];
    engagementData: { month: string; score: number; benchmark: number }[];
    ticketData: { month: string; count: number; threshold: number }[];
    agents: {
        engagement: { meetingFreq: string; lastContact: number; sentiment: number; insight: string; confidence: number };
        contract: { name: string; startDate: string; renewalDate: string; noticePeriod: string; keyClauses: string[]; insight: string; confidence: number };
        risk: { churnProb: number; indicators: { label: string; status: 'green' | 'amber' | 'red' }[]; topFactors: string[]; confidence: number };
    };
    opportunities: { service: string; probability: number; revenue: string; reasoning: string; trigger: string; action: string }[];
    playbook: {
        immediate: { title: string; rationale: string; owner: string; priority: 'P1' | 'P2' | 'P3'; due: string }[];
        growth: { title: string; rationale: string; owner: string; priority: 'P1' | 'P2' | 'P3'; due: string }[];
        riskMit: { title: string; rationale: string; owner: string; priority: 'P1' | 'P2' | 'P3'; due: string }[];
        aiReasoning: string;
    };
    contract: {
        type: string; startDate: string; renewalDate: string; noticePeriod: string; autoRenewal: string;
        priceEscalation: string; governingLaw: string; dataResidency: string; slaThreshold: string; penaltyClause: string;
        riskClauses: { severity: 'High' | 'Medium' | 'Low'; clause: string; explanation: string; action: string }[];
        aiSummary: string;
    };
    chatResponses: Record<string, string>;
}

const months6 = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
const months12 = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];

export const accounts: Account[] = [
    {
        id: 'techcorp', name: 'TechCorp Global', industry: 'Enterprise Software', region: 'APAC',
        arr: '$4.2M', arrNum: 4200000, healthScore: 58, risk: 'High', trend: 'Declining',
        renewalDays: 87, openTickets: 14, engagement: 'Low',
        accountManager: 'Sarah Chen', contractStart: '2022-04-01', contractEnd: '2026-06-05', accountSince: '2019',
        upsell: { service: 'Cloud Advisory', revenue: '$800K', confidence: 74 },
        healthBreakdown: [
            { label: 'Customer Engagement', weight: 30, score: 42 },
            { label: 'Service SLA Performance', weight: 25, score: 61 },
            { label: 'Contract Status', weight: 20, score: 55 },
            { label: 'Financial Health', weight: 15, score: 78 },
            { label: 'Support Ticket Trend', weight: 10, score: 38 },
        ],
        revenueData: months12.map((m, i) => ({ month: m, actual: [340, 355, 360, 350, 345, 330, 320, 310, 315, 325, 335, 350][i], target: [350, 355, 360, 365, 370, 375, 380, 385, 390, 395, 400, 405][i] })),
        radarData: [
            { axis: 'Engagement', value: 42 }, { axis: 'Revenue Growth', value: 65 },
            { axis: 'SLA Performance', value: 61 }, { axis: 'Contract Risk', value: 45 }, { axis: 'Expansion Potential', value: 74 },
        ],
        engagementData: months6.map((m, i) => ({ month: m, score: [68, 62, 55, 48, 41, 38][i], benchmark: 60 })),
        ticketData: months6.map((m, i) => ({ month: m, count: [6, 8, 9, 11, 13, 14][i], threshold: 10 })),
        agents: {
            engagement: { meetingFreq: '1.2/month (↓ from 3.1)', lastContact: 45, sentiment: 42, insight: 'Executive engagement has dropped 62% over 90 days. Last QBR was skipped. Key stakeholder (VP Engineering) has gone silent since budget review.', confidence: 87 },
            contract: { name: 'TechCorp MSA 2024', startDate: '2022-04-01', renewalDate: '2026-06-05', noticePeriod: '60 days', keyClauses: ['Auto-renewal with 60-day notice', 'SLA penalty at <85% uptime', 'Scope expansion clause 7.2'], insight: 'CRITICAL: 60-day notice window has already passed. Client is in auto-renewal period but engagement signals suggest they may be evaluating alternatives.', confidence: 91 },
            risk: { churnProb: 41, indicators: [{ label: 'Engagement Drop', status: 'red' }, { label: 'SLA Breach Risk', status: 'red' }, { label: 'Ticket Escalation', status: 'amber' }, { label: 'Payment History', status: 'green' }], topFactors: ['Executive engagement down 62% — no QBR in 90 days', 'SLA performance at 78.4%, below 85% contractual threshold', 'Support ticket volume up 40% with 6 tickets >30 days unresolved'], confidence: 89 },
        },
        opportunities: [
            { service: 'Cloud Migration Advisory', probability: 74, revenue: '$800K', reasoning: 'Detected 3 cloud migration RFIs in CRM activity + LinkedIn signals show new CTO hire with cloud-first background + contract clause 7.2 allows scope expansion without re-tendering.', trigger: '3 cloud RFI requests detected in CRM + new CTO LinkedIn activity', action: 'Schedule cloud readiness assessment' },
            { service: 'Cybersecurity Posture Assessment', probability: 68, revenue: '$450K', reasoning: 'Recent board minutes mention "security transformation" as FY26 priority. Two competitor breaches in the same vertical triggered RFP activity. Current contract includes security audit provisions.', trigger: 'Board minutes keyword match + industry breach alerts', action: 'Propose security maturity assessment' },
        ],
        playbook: {
            immediate: [
                { title: 'Schedule Executive QBR', rationale: 'No executive touchpoint in 45 days. VP Engineering unresponsive. Need to re-establish relationship before renewal window.', owner: 'Account Manager', priority: 'P1', due: '5 days' },
                { title: 'Resolve Critical Support Tickets', rationale: '6 tickets older than 30 days unresolved. SLA performance at 78.4% — below 85% threshold. Risk of penalty clause activation.', owner: 'Delivery Lead', priority: 'P1', due: '7 days' },
                { title: 'Prepare Renewal Defense Package', rationale: '60-day notice window passed. Need retention offer ready before client initiates formal review.', owner: 'Partner', priority: 'P1', due: '10 days' },
            ],
            growth: [
                { title: 'Pitch Cloud Migration Advisory', rationale: '3 cloud RFIs detected. New CTO has cloud-first mandate. $800K opportunity with 74% win probability.', owner: 'Account Manager', priority: 'P2', due: '30 days' },
                { title: 'Propose Security Assessment', rationale: 'Board prioritizing security transformation. Competitor breaches creating urgency. $450K opportunity.', owner: 'Partner', priority: 'P2', due: '45 days' },
            ],
            riskMit: [
                { title: 'Implement Weekly SLA Monitoring', rationale: 'SLA trending below threshold. Need proactive monitoring to prevent penalty clause activation.', owner: 'Delivery Lead', priority: 'P1', due: 'Ongoing' },
                { title: 'Establish Executive Sponsor Program', rationale: 'Single-threaded relationship is a churn risk. Need multi-level engagement.', owner: 'Partner', priority: 'P2', due: 'Ongoing' },
            ],
            aiReasoning: 'Health score declined 12pts over 90 days + 14 open tickets (6 >30 days) + SLA at 78.4% + renewal in 87 days + 60-day notice window passed → Priority 1: Immediate executive re-engagement and support remediation before client triggers formal evaluation.',
        },
        contract: {
            type: 'Master Service Agreement', startDate: '2022-04-01', renewalDate: '2026-06-05', noticePeriod: '60 days',
            autoRenewal: 'Yes — annual', priceEscalation: '3% annually', governingLaw: 'Singapore',
            dataResidency: 'APAC (Singapore, Tokyo)', slaThreshold: '85% uptime', penaltyClause: '2% monthly fee credit per SLA breach',
            riskClauses: [
                { severity: 'High', clause: 'Clause 14.2 — Termination for Convenience', explanation: 'Client may terminate with 60-day written notice without cause. Notice window has already passed — client is currently in auto-renewal.', action: 'Confirm client intent before auto-renewal triggers.' },
                { severity: 'High', clause: 'Clause 8.1 — SLA Penalty', explanation: 'Service uptime below 85% triggers automatic 2% monthly fee credit. Current performance at 78.4% means penalties are active.', action: 'Escalate SLA remediation to delivery leadership immediately.' },
                { severity: 'Medium', clause: 'Clause 7.2 — Scope Expansion', explanation: 'Allows adding new service lines without re-tendering, up to 25% of contract value. Creates upsell opportunity.', action: 'Leverage for cloud advisory pitch — avoids procurement delays.' },
            ],
            aiSummary: 'This contract is in a critical state. The 60-day notice period has passed, meaning TechCorp is entering auto-renewal. However, SLA penalties are active due to 78.4% uptime (below 85% threshold). Immediate action required: resolve SLA breaches and re-engage executive sponsors before the client initiates a formal contract review.',
        },
        chatResponses: {
            'risk': "TechCorp's health score has dropped 12 points over the last 90 days, driven by three compounding signals:\n\n1. **Customer engagement fell 62%** — last executive touchpoint was 45 days ago with no QBR scheduled. VP Engineering has gone silent.\n2. **Support ticket volume increased 40%** with 6 tickets older than 30 days unresolved.\n3. **SLA performance dipped to 78.4%**, below the 85% contractual threshold, triggering penalty clauses.\n\nThe combination of service underperformance and low engagement is the primary churn risk driver. The 60-day notice window has already passed.\n\n**Recommended immediate action:** Schedule executive alignment call this week and escalate all aged tickets to delivery leadership.",
            'pitch': "Based on signal analysis, two high-confidence opportunities exist for TechCorp:\n\n1. **Cloud Migration Advisory ($800K, 74% confidence)** — 3 cloud migration RFIs detected in CRM. The newly hired CTO has a cloud-first background (LinkedIn signal). Contract clause 7.2 allows scope expansion without re-tendering.\n\n2. **Cybersecurity Assessment ($450K, 68% confidence)** — Board minutes reference 'security transformation' as FY26 priority. Two competitor breaches in their vertical have triggered RFP activity.\n\n**Recommended approach:** Lead with Cloud Advisory as the relationship repair vehicle — it addresses the client's stated needs while demonstrating ongoing value ahead of renewal.",
            'renewal': "TechCorp's contract renews on June 5, 2026 — **87 days from now**. Critical details:\n\n- **Notice period:** 60 days (already passed on April 6)\n- **Auto-renewal:** Active — the contract will auto-renew unless the client files written notice\n- **SLA penalties:** Currently active — 78.4% uptime vs 85% threshold\n- **Price escalation:** 3% annual increase applies\n\n**Risk assessment:** While auto-renewal protects us technically, the combination of declining engagement and active SLA penalties means the client may push for renegotiation or termination at renewal. Prepare a retention package with SLA remediation commitments.",
            'compare': "Comparing TechCorp Global vs FinServ Ltd:\n\n| Metric | TechCorp | FinServ |\n|--------|----------|--------|\n| Health Score | 58 (High Risk) | 72 (Medium Risk) |\n| ARR | $4.2M | $1.8M |\n| Renewal | 87 days | 142 days |\n| Engagement | Low (↓62%) | Medium (stable) |\n| Churn Probability | 41% | 23% |\n\n**TechCorp** requires immediate intervention — engagement has collapsed and SLA penalties are active. **FinServ** is more stable but needs proactive attention: the new executive sponsor hasn't been formally engaged yet.\n\n**Priority:** TechCorp this week, FinServ stakeholder mapping within 10 days.",
            'total_risk': "Across your portfolio, 2 accounts require immediate attention:\n\n1. **TechCorp Global** — renewal in 87 days, health score 58 (HIGH risk). 60-day notice window passed. ARR at risk: $4.2M\n2. **Apex Logistics** — renewal in 178 days, health score 68 (MEDIUM risk, declining). ARR at risk: $950K\n\n**Combined ARR at risk: $5.15M**\n\nFinServ Ltd (142 days, score 72) requires monitoring but is not immediate. Meridian Health and CloudBase Inc. are healthy.\n\n**Recommended prioritization:** TechCorp this week (executive QBR + SLA remediation), Apex within 2 weeks (delivery review).",
        },
    },
    {
        id: 'finserv', name: 'FinServ Ltd', industry: 'Financial Services', region: 'NA',
        arr: '$1.8M', arrNum: 1800000, healthScore: 72, risk: 'Medium', trend: 'Stable',
        renewalDays: 142, openTickets: 6, engagement: 'Medium',
        accountManager: 'Michael Torres', contractStart: '2023-01-15', contractEnd: '2026-07-30', accountSince: '2021',
        upsell: { service: 'Regulatory Compliance Module', revenue: '$450K', confidence: 68 },
        healthBreakdown: [
            { label: 'Customer Engagement', weight: 30, score: 65 },
            { label: 'Service SLA Performance', weight: 25, score: 82 },
            { label: 'Contract Status', weight: 20, score: 70 },
            { label: 'Financial Health', weight: 15, score: 74 },
            { label: 'Support Ticket Trend', weight: 10, score: 68 },
        ],
        revenueData: months12.map((m, i) => ({ month: m, actual: [145, 148, 150, 152, 150, 149, 151, 153, 150, 148, 150, 152][i], target: [150, 152, 154, 156, 158, 160, 162, 164, 166, 168, 170, 172][i] })),
        radarData: [
            { axis: 'Engagement', value: 65 }, { axis: 'Revenue Growth', value: 55 },
            { axis: 'SLA Performance', value: 82 }, { axis: 'Contract Risk', value: 60 }, { axis: 'Expansion Potential', value: 68 },
        ],
        engagementData: months6.map((m, i) => ({ month: m, score: [62, 60, 63, 61, 64, 65][i], benchmark: 60 })),
        ticketData: months6.map((m, i) => ({ month: m, count: [5, 4, 6, 7, 5, 6][i], threshold: 10 })),
        agents: {
            engagement: { meetingFreq: '2.1/month (stable)', lastContact: 18, sentiment: 65, insight: 'Engagement is stable but a new CFO was appointed 6 weeks ago and has not yet been formally onboarded as executive sponsor. Risk of relationship gap at decision-maker level.', confidence: 78 },
            contract: { name: 'FinServ Professional Services Agreement', startDate: '2023-01-15', renewalDate: '2026-07-30', noticePeriod: '90 days', keyClauses: ['90-day notice required', 'Regulatory compliance addendum', 'Data sovereignty clause'], insight: 'Contract is stable with 142 days to renewal. Notice period of 90 days means the decision window opens in 52 days. New CFO should be engaged before then.', confidence: 82 },
            risk: { churnProb: 23, indicators: [{ label: 'Engagement Level', status: 'amber' }, { label: 'SLA Compliance', status: 'green' }, { label: 'Sponsor Change', status: 'amber' }, { label: 'Payment History', status: 'green' }], topFactors: ['New CFO not yet formally engaged as executive sponsor', 'Regulatory compliance requirements increasing — may need expanded scope', 'Competitor (Accenture) spotted in recent industry event with FinServ team'], confidence: 80 },
        },
        opportunities: [
            { service: 'Regulatory Compliance Module', probability: 68, revenue: '$450K', reasoning: 'New SEC/FINRA reporting requirements effective Q3 2026. FinServ internal audit flagged 3 compliance gaps. Current engagement includes foundational compliance work that can be expanded.', trigger: 'Regulatory change alert + internal audit findings', action: 'Propose compliance gap assessment' },
            { service: 'AI-Powered Fraud Detection', probability: 55, revenue: '$600K', reasoning: 'Industry reports show 34% increase in financial fraud attempts. FinServ competitor implemented similar solution last quarter. CFO background includes fintech AI adoption.', trigger: 'Industry fraud trend + competitor intelligence', action: 'Schedule fraud risk workshop' },
        ],
        playbook: {
            immediate: [
                { title: 'Onboard New CFO as Executive Sponsor', rationale: 'New CFO appointed 6 weeks ago, not yet formally engaged. Decision window opens in 52 days.', owner: 'Partner', priority: 'P1', due: '10 days' },
                { title: 'Deliver Q1 Performance Review', rationale: 'Proactive performance reporting builds trust ahead of renewal discussion.', owner: 'Account Manager', priority: 'P2', due: '14 days' },
            ],
            growth: [
                { title: 'Pitch Regulatory Compliance Module', rationale: 'New SEC requirements + audit gaps create urgent need. $450K at 68% confidence.', owner: 'Account Manager', priority: 'P1', due: '30 days' },
                { title: 'Explore AI Fraud Detection Opportunity', rationale: 'Industry tailwinds + new CFO fintech background. $600K at 55% confidence.', owner: 'Partner', priority: 'P3', due: '60 days' },
            ],
            riskMit: [
                { title: 'Monitor Competitor Activity', rationale: 'Accenture spotted at industry event with FinServ leadership.', owner: 'Account Manager', priority: 'P2', due: 'Ongoing' },
                { title: 'Strengthen Multi-Level Relationships', rationale: 'Single sponsor change created risk — need broader relationship map.', owner: 'Partner', priority: 'P2', due: 'Ongoing' },
            ],
            aiReasoning: 'New CFO not yet engaged + renewal decision window in 52 days + competitor activity detected + regulatory compliance opportunity → Priority 1: Executive onboarding before notice period begins, combined with proactive compliance pitch.',
        },
        contract: {
            type: 'Professional Services Agreement', startDate: '2023-01-15', renewalDate: '2026-07-30', noticePeriod: '90 days',
            autoRenewal: 'No — requires active renewal', priceEscalation: '2.5% annually', governingLaw: 'New York, USA',
            dataResidency: 'US (East Coast)', slaThreshold: '95% uptime', penaltyClause: '1.5% fee credit per breach incident',
            riskClauses: [
                { severity: 'Medium', clause: 'Clause 12.4 — Executive Sponsor Requirement', explanation: 'Contract requires named executive sponsor from both parties. Current client sponsor (former CFO) has departed.', action: 'Formalize new CFO as named sponsor within 30 days.' },
                { severity: 'Medium', clause: 'Clause 9.1 — Regulatory Compliance Addendum', explanation: 'Client must maintain regulatory compliance. New requirements may require expanded scope which could trigger pricing renegotiation.', action: 'Propose compliance expansion as contract amendment.' },
            ],
            aiSummary: 'FinServ contract is in reasonable shape but two risks need attention: the executive sponsor gap (new CFO not formally engaged) and upcoming regulatory changes that may require scope expansion. The 90-day notice period means the decision window opens in 52 days — executive engagement should be prioritized now.',
        },
        chatResponses: {
            'risk': "FinServ's health score is 72 (Medium Risk), which has remained stable over the past quarter. Key considerations:\n\n1. **New CFO appointed 6 weeks ago** — not yet formally engaged as executive sponsor. This creates a relationship gap at the decision-maker level.\n2. **Competitor activity detected** — Accenture team spotted at an industry event with FinServ leadership.\n3. **Regulatory changes** — New SEC/FINRA requirements effective Q3 2026 may create both opportunity and complexity.\n\n**The account is not in crisis**, but the combination of sponsor change and competitor presence requires proactive attention within the next 2 weeks.",
            'pitch': "For FinServ, the strongest pitch is the **Regulatory Compliance Module ($450K, 68% confidence)**:\n\n- New SEC/FINRA reporting requirements take effect Q3 2026\n- Internal audit flagged 3 compliance gaps\n- Current engagement already covers foundational compliance work\n\nSecondary opportunity: **AI Fraud Detection ($600K, 55% confidence)** — the new CFO has a fintech background and industry fraud is up 34%.\n\n**Recommended approach:** Lead with compliance (urgent, regulatory-driven) and introduce fraud detection as a strategic conversation with the new CFO.",
            'renewal': "FinServ's contract renews on July 30, 2026 — **142 days away**.\n\n- **Notice period:** 90 days (decision window opens in 52 days)\n- **Auto-renewal:** No — requires active renewal agreement\n- **Current SLA:** Compliant at 96.2% (threshold: 95%)\n\n**Key risk:** This contract does NOT auto-renew. The new CFO needs to actively approve renewal. Engage the CFO now to ensure continuity.",
            'compare': "See TechCorp's compare response for the full comparison table.",
            'total_risk': "See TechCorp's total risk response for the full portfolio view.",
        },
    },
    {
        id: 'meridian', name: 'Meridian Health', industry: 'Healthcare', region: 'EU',
        arr: '$3.1M', arrNum: 3100000, healthScore: 91, risk: 'Low', trend: 'Growing',
        renewalDays: 310, openTickets: 2, engagement: 'High',
        accountManager: 'Elena Vasquez', contractStart: '2021-09-01', contractEnd: '2027-01-15', accountSince: '2018',
        upsell: { service: 'AI Diagnostics Platform', revenue: '$1.2M', confidence: 81 },
        healthBreakdown: [
            { label: 'Customer Engagement', weight: 30, score: 94 },
            { label: 'Service SLA Performance', weight: 25, score: 97 },
            { label: 'Contract Status', weight: 20, score: 88 },
            { label: 'Financial Health', weight: 15, score: 85 },
            { label: 'Support Ticket Trend', weight: 10, score: 92 },
        ],
        revenueData: months12.map((m, i) => ({ month: m, actual: [240, 248, 255, 260, 268, 275, 280, 288, 292, 298, 305, 310][i], target: [245, 250, 255, 260, 265, 270, 275, 280, 285, 290, 295, 300][i] })),
        radarData: [
            { axis: 'Engagement', value: 94 }, { axis: 'Revenue Growth', value: 88 },
            { axis: 'SLA Performance', value: 97 }, { axis: 'Contract Risk', value: 85 }, { axis: 'Expansion Potential', value: 81 },
        ],
        engagementData: months6.map((m, i) => ({ month: m, score: [88, 90, 91, 92, 93, 94][i], benchmark: 60 })),
        ticketData: months6.map((m, i) => ({ month: m, count: [3, 2, 3, 2, 1, 2][i], threshold: 10 })),
        agents: {
            engagement: { meetingFreq: '4.2/month (↑ trending)', lastContact: 3, sentiment: 94, insight: 'Excellent engagement trajectory. CTO personally involved in quarterly reviews. Recently invited our team to their annual innovation summit — strong partnership signal.', confidence: 95 },
            contract: { name: 'Meridian Health Digital Transformation MSA', startDate: '2021-09-01', renewalDate: '2027-01-15', noticePeriod: '120 days', keyClauses: ['Multi-year commitment with annual review', 'Innovation partnership clause', 'HIPAA compliance framework'], insight: 'Contract is healthy with 310 days to renewal. The innovation partnership clause enables joint R&D initiatives — ideal for AI diagnostics pitch.', confidence: 93 },
            risk: { churnProb: 6, indicators: [{ label: 'Engagement Level', status: 'green' }, { label: 'SLA Compliance', status: 'green' }, { label: 'Sponsor Stability', status: 'green' }, { label: 'Payment History', status: 'green' }], topFactors: ['No significant risk factors identified', 'Minor: EU data regulation changes may require compliance review', 'Long-term: budget pressure from healthcare industry consolidation'], confidence: 96 },
        },
        opportunities: [
            { service: 'AI Diagnostics Platform', probability: 81, revenue: '$1.2M', reasoning: 'CTO expressed interest in AI-assisted diagnostics at last QBR. Hospital network expanding to 3 new facilities. Innovation partnership clause enables joint development. HIPAA-compliant AI framework already in place.', trigger: 'CTO verbal commitment + facility expansion + existing partnership clause', action: 'Submit joint development proposal' },
            { service: 'Data Analytics Center of Excellence', probability: 72, revenue: '$750K', reasoning: 'Clinical data volumes growing 45% YoY. Current analytics capabilities are fragmented across departments. CTO vision includes centralized analytics platform.', trigger: 'Data growth metrics + CTO strategic vision alignment', action: 'Propose CoE assessment workshop' },
        ],
        playbook: {
            immediate: [
                { title: 'Submit AI Diagnostics Joint Proposal', rationale: 'CTO expressed strong interest. Innovation clause enables this. $1.2M opportunity at 81% confidence.', owner: 'Partner', priority: 'P1', due: '14 days' },
            ],
            growth: [
                { title: 'Propose Data Analytics CoE', rationale: 'Data volumes growing 45% YoY. CTO wants centralized analytics. $750K opportunity.', owner: 'Account Manager', priority: 'P2', due: '45 days' },
                { title: 'Explore New Facility Onboarding', rationale: '3 new facilities being added — each needs IT infrastructure and compliance setup.', owner: 'Delivery Lead', priority: 'P2', due: '60 days' },
            ],
            riskMit: [
                { title: 'Monitor EU Regulation Changes', rationale: 'New EU health data regulations may require compliance framework updates.', owner: 'Delivery Lead', priority: 'P3', due: 'Ongoing' },
            ],
            aiReasoning: 'Health score 91 (strong) + growing engagement + CTO partnership + innovation clause in contract + 3 facility expansions → Focus on growth capture: AI diagnostics and analytics CoE represent $1.95M expansion opportunity.',
        },
        contract: {
            type: 'Digital Transformation MSA', startDate: '2021-09-01', renewalDate: '2027-01-15', noticePeriod: '120 days',
            autoRenewal: 'Yes — with annual review gate', priceEscalation: '2% annually', governingLaw: 'Netherlands (EU)',
            dataResidency: 'EU (Frankfurt, Amsterdam)', slaThreshold: '99.5% uptime', penaltyClause: 'Service credits for downtime >4hrs',
            riskClauses: [
                { severity: 'Low', clause: 'Clause 15.1 — Innovation Partnership', explanation: 'Enables joint R&D initiatives with shared IP. Positive clause that supports upsell of AI diagnostics platform.', action: 'Leverage for AI diagnostics proposal — positions as partnership, not procurement.' },
                { severity: 'Medium', clause: 'Clause 11.3 — HIPAA/GDPR Compliance', explanation: 'Requires continuous compliance with both HIPAA and GDPR frameworks. New EU health data regulations may require addendum.', action: 'Proactively assess compliance impact of upcoming EU regulations.' },
            ],
            aiSummary: 'Meridian Health is a model account. The contract is healthy, engagement is excellent, and the innovation partnership clause creates a clear path for AI diagnostics expansion. The only watch item is upcoming EU health data regulation changes that may require compliance framework updates.',
        },
        chatResponses: {
            'risk': "Meridian Health is your **strongest account** with a health score of 91 (Low Risk, Growing trend).\n\n- Engagement: Excellent (4.2 meetings/month, CTO personally involved)\n- SLA: 99.7% uptime (well above 99.5% threshold)\n- Churn probability: Only 6%\n\n**No immediate risks.** Minor watch items: EU health data regulation changes and long-term healthcare industry consolidation pressure.\n\n**Focus here should be on growth capture**, not risk mitigation.",
            'pitch': "Meridian Health has two strong expansion opportunities:\n\n1. **AI Diagnostics Platform ($1.2M, 81% confidence)** — CTO expressed direct interest at last QBR. Their innovation partnership clause enables joint development. 3 new facilities create immediate demand.\n\n2. **Data Analytics CoE ($750K, 72% confidence)** — Clinical data growing 45% YoY, CTO wants centralized analytics.\n\n**Total pipeline: $1.95M.** Lead with AI Diagnostics — the CTO is already bought in.",
            'renewal': "Meridian renews January 15, 2027 — **310 days away**. No urgency, but worth noting:\n\n- Notice period: 120 days\n- Auto-renewal with annual review gate\n- SLA performance: Excellent (99.7%)\n- Relationship: CTO personally engaged\n\nThis is a **growth conversation**, not a retention conversation. Use the renewal as an opportunity to expand scope.",
            'compare': "Meridian Health is the portfolio benchmark — 91 health score, growing trend, 6% churn probability. Use as a model for account management practices.",
            'total_risk': "See TechCorp's total risk response for the full portfolio view.",
        },
    },
    {
        id: 'apex', name: 'Apex Logistics', industry: 'Supply Chain', region: 'APAC',
        arr: '$950K', arrNum: 950000, healthScore: 68, risk: 'Medium', trend: 'Declining',
        renewalDays: 178, openTickets: 9, engagement: 'Medium',
        accountManager: 'David Park', contractStart: '2023-06-01', contractEnd: '2026-09-05', accountSince: '2022',
        upsell: { service: 'Predictive Fleet Analytics', revenue: '$300K', confidence: 61 },
        healthBreakdown: [
            { label: 'Customer Engagement', weight: 30, score: 58 },
            { label: 'Service SLA Performance', weight: 25, score: 72 },
            { label: 'Contract Status', weight: 20, score: 65 },
            { label: 'Financial Health', weight: 15, score: 70 },
            { label: 'Support Ticket Trend', weight: 10, score: 55 },
        ],
        revenueData: months12.map((m, i) => ({ month: m, actual: [82, 84, 83, 81, 80, 78, 77, 76, 78, 79, 79, 80][i], target: [80, 82, 84, 86, 88, 90, 92, 94, 96, 98, 100, 102][i] })),
        radarData: [
            { axis: 'Engagement', value: 58 }, { axis: 'Revenue Growth', value: 45 },
            { axis: 'SLA Performance', value: 72 }, { axis: 'Contract Risk', value: 55 }, { axis: 'Expansion Potential', value: 61 },
        ],
        engagementData: months6.map((m, i) => ({ month: m, score: [70, 66, 63, 60, 58, 56][i], benchmark: 60 })),
        ticketData: months6.map((m, i) => ({ month: m, count: [5, 6, 7, 7, 8, 9][i], threshold: 10 })),
        agents: {
            engagement: { meetingFreq: '1.8/month (↓ from 2.5)', lastContact: 22, sentiment: 58, insight: 'Engagement declining gradually. Operations Director has reduced meeting frequency. Last feedback survey scored 3.2/5 — below benchmark of 4.0.', confidence: 79 },
            contract: { name: 'Apex Logistics IT Services Agreement', startDate: '2023-06-01', renewalDate: '2026-09-05', noticePeriod: '90 days', keyClauses: ['Performance-based pricing tier', 'Fleet data integration clause', '90-day termination notice'], insight: 'Contract has 178 days to renewal. Performance-based pricing means revenue could decrease if utilization drops. Need to demonstrate value to maintain current tier.', confidence: 84 },
            risk: { churnProb: 28, indicators: [{ label: 'Engagement Drop', status: 'amber' }, { label: 'SLA Compliance', status: 'green' }, { label: 'Satisfaction Score', status: 'amber' }, { label: 'Payment History', status: 'green' }], topFactors: ['Engagement declining — meeting frequency down 28%', 'Customer satisfaction survey below benchmark (3.2 vs 4.0)', 'Ticket volume trending upward — 9 open tickets'], confidence: 81 },
        },
        opportunities: [
            { service: 'Predictive Fleet Analytics', probability: 61, revenue: '$300K', reasoning: 'Apex managing 2,400 vehicles with basic GPS tracking. Industry shift to predictive maintenance could reduce fleet downtime 23%. CTO mentioned "data-driven logistics" in last industry interview.', trigger: 'Fleet size growth + CTO public statements on data strategy', action: 'Demo predictive analytics POC' },
            { service: 'Supply Chain Visibility Dashboard', probability: 52, revenue: '$200K', reasoning: 'Recent supply chain disruptions highlighted gaps in real-time visibility. 3 of their top 5 clients have requested better tracking capabilities.', trigger: 'Client demand signals + supply chain disruption events', action: 'Propose visibility assessment' },
        ],
        playbook: {
            immediate: [
                { title: 'Schedule Delivery Performance Review', rationale: 'Satisfaction score 3.2/5 — need to understand pain points before relationship deteriorates further.', owner: 'Delivery Lead', priority: 'P1', due: '7 days' },
                { title: 'Address Ticket Backlog', rationale: '9 open tickets trending upward. Proactive resolution prevents satisfaction score from dropping further.', owner: 'Delivery Lead', priority: 'P1', due: '10 days' },
            ],
            growth: [
                { title: 'Pitch Predictive Fleet Analytics', rationale: '2,400 vehicles with basic tracking. Industry moving to predictive. $300K opportunity at 61%.', owner: 'Account Manager', priority: 'P2', due: '30 days' },
            ],
            riskMit: [
                { title: 'Improve Customer Satisfaction Score', rationale: 'Score 3.2/5 vs 4.0 benchmark. Schedule monthly check-ins with Operations Director.', owner: 'Account Manager', priority: 'P1', due: 'Ongoing' },
            ],
            aiReasoning: 'Satisfaction declining (3.2/5) + engagement down 28% + ticket volume increasing + 178 days to renewal → Priority 1: Service delivery review and satisfaction recovery before decline becomes irreversible.',
        },
        contract: {
            type: 'IT Services Agreement', startDate: '2023-06-01', renewalDate: '2026-09-05', noticePeriod: '90 days',
            autoRenewal: 'No', priceEscalation: 'Performance-based tiers', governingLaw: 'Australia',
            dataResidency: 'APAC (Sydney)', slaThreshold: '90% uptime', penaltyClause: 'Tier downgrade if utilization <70%',
            riskClauses: [
                { severity: 'Medium', clause: 'Clause 6.1 — Performance-Based Pricing', explanation: 'Revenue tied to utilization metrics. If engagement drops, revenue automatically decreases.', action: 'Ensure utilization stays above 70% threshold to maintain current pricing tier.' },
                { severity: 'Low', clause: 'Clause 10.2 — Fleet Data Integration', explanation: 'Provides access to fleet telemetry data. Positive clause — enables predictive analytics upsell.', action: 'Leverage for fleet analytics pitch.' },
            ],
            aiSummary: 'Apex Logistics is a smaller account showing early warning signs of disengagement. The performance-based pricing model means declining engagement directly impacts revenue. Focus should be on service delivery improvement and demonstrating value through fleet analytics.',
        },
        chatResponses: {
            'risk': "Apex Logistics has a health score of 68 (Medium Risk, Declining trend). Warning signs:\n\n1. **Engagement down 28%** — Operations Director reduced meeting frequency\n2. **Satisfaction score 3.2/5** — below 4.0 benchmark\n3. **Ticket volume trending up** — 9 open tickets\n\nThis isn't critical yet, but the declining trend needs attention within the next 2 weeks.",
            'pitch': "For Apex, the primary opportunity is **Predictive Fleet Analytics ($300K, 61%)**:\n\n- 2,400 vehicles using basic GPS tracking\n- Industry shift to predictive maintenance (23% downtime reduction potential)\n- CTO mentioned 'data-driven logistics' publicly\n\nThis is a value-demonstration play — show ROI to rebuild engagement.",
            'renewal': "Apex renews September 5, 2026 — **178 days away**.\n\n- Notice period: 90 days (opens in 88 days)\n- No auto-renewal — requires active decision\n- Performance-based pricing at risk if utilization drops\n\nNeed to improve satisfaction scores before the renewal decision window opens.",
            'compare': "Apex is a mid-tier account requiring attention. Not critical like TechCorp, but the declining trend needs intervention.",
            'total_risk': "See TechCorp's total risk response for the full portfolio view.",
        },
    },
    {
        id: 'cloudbase', name: 'CloudBase Inc.', industry: 'SaaS', region: 'NA',
        arr: '$2.3M', arrNum: 2300000, healthScore: 84, risk: 'Low', trend: 'Growing',
        renewalDays: 260, openTickets: 3, engagement: 'High',
        accountManager: 'Rachel Kim', contractStart: '2022-08-01', contractEnd: '2026-11-28', accountSince: '2020',
        upsell: { service: 'DevSecOps Consulting', revenue: '$600K', confidence: 77 },
        healthBreakdown: [
            { label: 'Customer Engagement', weight: 30, score: 88 },
            { label: 'Service SLA Performance', weight: 25, score: 90 },
            { label: 'Contract Status', weight: 20, score: 80 },
            { label: 'Financial Health', weight: 15, score: 78 },
            { label: 'Support Ticket Trend', weight: 10, score: 85 },
        ],
        revenueData: months12.map((m, i) => ({ month: m, actual: [185, 188, 192, 195, 198, 200, 204, 208, 212, 218, 222, 230][i], target: [190, 193, 196, 199, 202, 205, 208, 211, 214, 217, 220, 225][i] })),
        radarData: [
            { axis: 'Engagement', value: 88 }, { axis: 'Revenue Growth', value: 82 },
            { axis: 'SLA Performance', value: 90 }, { axis: 'Contract Risk', value: 75 }, { axis: 'Expansion Potential', value: 77 },
        ],
        engagementData: months6.map((m, i) => ({ month: m, score: [78, 80, 82, 84, 86, 88][i], benchmark: 60 })),
        ticketData: months6.map((m, i) => ({ month: m, count: [4, 3, 4, 3, 2, 3][i], threshold: 10 })),
        agents: {
            engagement: { meetingFreq: '3.5/month (↑ trending)', lastContact: 5, sentiment: 88, insight: 'Strong and growing engagement. VP Engineering is a champion — actively advocating for expanded partnership. Recently referred us to their sister company.', confidence: 92 },
            contract: { name: 'CloudBase Platform Services MSA', startDate: '2022-08-01', renewalDate: '2026-11-28', noticePeriod: '90 days', keyClauses: ['Multi-year with expansion option', 'Security compliance requirement', 'Referral incentive clause'], insight: 'Contract is healthy. VP Engineering is championing expansion. The expansion option clause enables adding DevSecOps without re-procurement.', confidence: 88 },
            risk: { churnProb: 9, indicators: [{ label: 'Engagement Level', status: 'green' }, { label: 'SLA Compliance', status: 'green' }, { label: 'Sponsor Stability', status: 'green' }, { label: 'Payment History', status: 'green' }], topFactors: ['No significant risk factors', 'Minor: rapid growth may strain current service capacity', 'Watch: competitor (McKinsey Digital) has adjacent engagement'], confidence: 91 },
        },
        opportunities: [
            { service: 'DevSecOps Consulting', probability: 77, revenue: '$600K', reasoning: 'CloudBase deploying 40+ releases/month with minimal security gates. Recent SOC2 audit flagged 5 gaps. VP Engineering explicitly requested security pipeline recommendations at last QBR.', trigger: 'SOC2 audit findings + VP Engineering verbal request + release velocity data', action: 'Submit DevSecOps maturity assessment proposal' },
            { service: 'Platform Scalability Architecture', probability: 64, revenue: '$400K', reasoning: 'User base growing 35% QoQ. Current architecture showing latency spikes during peak hours. Engineering team spending 30% of time on scaling issues.', trigger: 'Performance monitoring data + engineering time allocation analysis', action: 'Propose architecture review engagement' },
        ],
        playbook: {
            immediate: [
                { title: 'Submit DevSecOps Proposal', rationale: 'VP Engineering requested this directly. SOC2 gaps create urgency. $600K at 77% confidence.', owner: 'Account Manager', priority: 'P1', due: '7 days' },
            ],
            growth: [
                { title: 'Propose Platform Architecture Review', rationale: 'User growth 35% QoQ causing scaling issues. $400K opportunity.', owner: 'Delivery Lead', priority: 'P2', due: '30 days' },
                { title: 'Explore Referral to Sister Company', rationale: 'VP Engineering offered introduction. New account potential.', owner: 'Partner', priority: 'P2', due: '45 days' },
            ],
            riskMit: [
                { title: 'Plan Capacity for Growth', rationale: 'Rapid client growth may strain our delivery capacity. Need to plan resourcing ahead.', owner: 'Delivery Lead', priority: 'P2', due: 'Ongoing' },
            ],
            aiReasoning: 'Health score 84 (strong) + VP Engineering champion + SOC2 gaps + direct request for DevSecOps + referral opportunity → Focus on growth: DevSecOps is a near-certain win, plus sister company referral.',
        },
        contract: {
            type: 'Platform Services MSA', startDate: '2022-08-01', renewalDate: '2026-11-28', noticePeriod: '90 days',
            autoRenewal: 'Yes — annual', priceEscalation: '3% annually', governingLaw: 'California, USA',
            dataResidency: 'US (West Coast, Multi-AZ)', slaThreshold: '99.9% uptime', penaltyClause: 'Service credits for downtime >1hr',
            riskClauses: [
                { severity: 'Low', clause: 'Clause 8.4 — Expansion Option', explanation: 'Enables adding new service lines at pre-negotiated rates. Positive — supports DevSecOps and architecture expansion.', action: 'Use for DevSecOps proposal — faster procurement path.' },
                { severity: 'Low', clause: 'Clause 16.2 — Referral Incentive', explanation: 'Provides 5% fee reduction for successful referrals. VP Engineering referral to sister company could activate this.', action: 'Coordinate referral process to activate incentive clause.' },
            ],
            aiSummary: 'CloudBase is a healthy, growing account with a strong internal champion. The contract supports expansion through pre-negotiated rates, and the VP Engineering has actively requested DevSecOps support. This is an ideal account for growth investment — low risk, high expansion potential.',
        },
        chatResponses: {
            'risk': "CloudBase is a **healthy account** — health score 84, Low Risk, Growing trend.\n\n- Engagement: Strong (3.5 meetings/month, VP Engineering is a champion)\n- SLA: 99.8% uptime\n- Churn probability: 9%\n\n**No immediate risk.** Minor watch: McKinsey Digital has an adjacent engagement, and rapid user growth may strain delivery capacity.\n\nFocus on **growth capture**, not risk mitigation.",
            'pitch': "CloudBase has a near-certain opportunity:\n\n1. **DevSecOps Consulting ($600K, 77%)** — VP Engineering *directly requested* this. SOC2 audit flagged 5 gaps. 40+ releases/month with minimal security gates.\n\n2. **Platform Scalability Architecture ($400K, 64%)** — User base growing 35% QoQ, latency spikes during peak.\n\n**Total pipeline: $1.0M.** DevSecOps is practically won — submit the proposal this week.",
            'renewal': "CloudBase renews November 28, 2026 — **260 days away**. Well positioned:\n\n- Auto-renewal: Yes\n- SLA: Excellent (99.8%)\n- Champion: VP Engineering actively advocating for expansion\n- Expansion clause allows adding services at pre-negotiated rates\n\nUse renewal as a **multi-year extension conversation** bundled with DevSecOps.",
            'compare': "CloudBase is the second strongest account after Meridian Health. Low risk, strong champion, active growth pipeline.",
            'total_risk': "See TechCorp's total risk response for the full portfolio view.",
        },
    },
];
