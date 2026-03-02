export interface PurchasedAgent {
    id: string;
    slug: string;
    name: string;
    role: string;
    icon: string;
    color: string;
    status: "deploying" | "active" | "stopped";
    deployStep: number; // 0-4
    apiKey: string;
    creditsUsed: number;
    creditsTotal: number;
    purchasedAt: string;
}

export interface CreditTransaction {
    id: string;
    date: string;
    description: string;
    amount: number;
    type: "purchase" | "usage";
}

export interface CreditPack {
    id: string;
    name: string;
    credits: number;
    price: number;
    popular?: boolean;
}

export const deploymentSteps = [
    "Préparation de l'environnement",
    "Pull de l'image Docker",
    "Configuration de l'agent",
    "Lancement du service",
    "Agent opérationnel",
];

export const purchasedAgents: PurchasedAgent[] = [
    {
        id: "pa-001",
        slug: "secretaire",
        name: "Clara",
        role: "Secrétaire",
        icon: "📋",
        color: "#8b5cf6",
        status: "active",
        deployStep: 4,
        apiKey: "sk-oc-a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
        creditsUsed: 1250,
        creditsTotal: 5000,
        purchasedAt: "2026-02-15",
    },
    {
        id: "pa-002",
        slug: "developpeur",
        name: "Alex",
        role: "Développeur",
        icon: "💻",
        color: "#10b981",
        status: "deploying",
        deployStep: 2,
        apiKey: "sk-oc-q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2",
        creditsUsed: 0,
        creditsTotal: 5000,
        purchasedAt: "2026-03-01",
    },
];

export const creditTransactions: CreditTransaction[] = [
    { id: "ct-001", date: "2026-03-01", description: "Achat pack Pro", amount: 5000, type: "purchase" },
    { id: "ct-002", date: "2026-02-28", description: "Clara — Traitement emails", amount: -150, type: "usage" },
    { id: "ct-003", date: "2026-02-27", description: "Clara — Rédaction CR", amount: -300, type: "usage" },
    { id: "ct-004", date: "2026-02-25", description: "Clara — Organisation agenda", amount: -200, type: "usage" },
    { id: "ct-005", date: "2026-02-20", description: "Achat pack Starter", amount: 1000, type: "purchase" },
    { id: "ct-006", date: "2026-02-18", description: "Clara — Tri courrier", amount: -100, type: "usage" },
];

export const creditPacks: CreditPack[] = [
    { id: "pack-starter", name: "Starter", credits: 1000, price: 10 },
    { id: "pack-pro", name: "Pro", credits: 5000, price: 25, popular: true },
    { id: "pack-enterprise", name: "Enterprise", credits: 15000, price: 50 },
];

export const totalCredits = 5000;
export const usedCredits = 1250;
