export interface AgentFeature {
  title: string;
  description: string;
}

export interface Agent {
  slug: string;
  name: string;
  role: string;
  description: string;
  longDescription: string;
  price: number;
  icon: string;
  color: string;
  features: AgentFeature[];
}

export const agents: Agent[] = [
  {
    slug: "secretaire",
    name: "Clara",
    role: "Secrétaire",
    description: "Gestion d'agenda, emails, et organisation administrative automatisée.",
    longDescription: "Clara est votre assistante administrative IA. Elle gère vos emails, organise votre agenda, rédige des comptes-rendus, et automatise toutes vos tâches administratives répétitives. Disponible 24h/24, elle ne manque jamais un rendez-vous.",
    price: 49,
    icon: "📋",
    color: "#8b5cf6",
    features: [
      { title: "Gestion d'agenda", description: "Planification et rappels automatiques" },
      { title: "Tri des emails", description: "Filtrage intelligent et réponses suggérées" },
      { title: "Rédaction", description: "Comptes-rendus et courriers professionnels" },
      { title: "Organisation", description: "Classement de documents et archivage" },
    ],
  },
  {
    slug: "comptable",
    name: "Marc",
    role: "Comptable",
    description: "Suivi financier, facturation et analyses comptables en temps réel.",
    longDescription: "Marc analyse vos finances en continu. Il génère des factures, suit vos dépenses, prépare vos déclarations fiscales et vous alerte sur les anomalies. Un expert-comptable virtuel qui ne dort jamais.",
    price: 79,
    icon: "📊",
    color: "#06b6d4",
    features: [
      { title: "Facturation", description: "Génération et suivi automatique des factures" },
      { title: "Analyse financière", description: "Tableaux de bord en temps réel" },
      { title: "Déclarations", description: "Préparation des obligations fiscales" },
      { title: "Alertes", description: "Détection d'anomalies et rappels d'échéances" },
    ],
  },
  {
    slug: "developpeur",
    name: "Alex",
    role: "Développeur",
    description: "Développement, review de code et debugging assisté par IA.",
    longDescription: "Alex est votre développeur IA. Il écrit du code propre, fait des reviews, debug vos applications et propose des optimisations. Il maîtrise les principaux langages et frameworks du marché.",
    price: 99,
    icon: "💻",
    color: "#10b981",
    features: [
      { title: "Code generation", description: "Génération de code dans 20+ langages" },
      { title: "Code review", description: "Analyse qualité et suggestions d'amélioration" },
      { title: "Debugging", description: "Détection et correction automatique de bugs" },
      { title: "Documentation", description: "Génération automatique de documentation" },
    ],
  },
  {
    slug: "rh",
    name: "Sophie",
    role: "Ressources Humaines",
    description: "Recrutement, onboarding et gestion des talents automatisés.",
    longDescription: "Sophie gère tout votre processus RH. Du tri des candidatures à l'onboarding des nouvelles recrues, en passant par le suivi des performances et la gestion des congés.",
    price: 69,
    icon: "👥",
    color: "#f59e0b",
    features: [
      { title: "Recrutement", description: "Tri et analyse automatique des candidatures" },
      { title: "Onboarding", description: "Parcours d'intégration personnalisé" },
      { title: "Suivi RH", description: "Gestion des congés et performances" },
      { title: "Formation", description: "Plans de développement individualisés" },
    ],
  },
  {
    slug: "marketing",
    name: "Léa",
    role: "Marketing",
    description: "Stratégie digitale, création de contenu et analyse de campagnes.",
    longDescription: "Léa conçoit vos stratégies marketing, rédige du contenu engageant, gère vos réseaux sociaux et analyse les performances de vos campagnes. Votre directrice marketing disponible 24/7.",
    price: 59,
    icon: "📢",
    color: "#ec4899",
    features: [
      { title: "Contenu", description: "Rédaction de posts, articles et newsletters" },
      { title: "Réseaux sociaux", description: "Publication et community management" },
      { title: "SEO", description: "Optimisation du référencement naturel" },
      { title: "Analytics", description: "Rapports de performance détaillés" },
    ],
  },
  {
    slug: "juridique",
    name: "Thomas",
    role: "Juridique",
    description: "Analyse de contrats, veille juridique et conformité réglementaire.",
    longDescription: "Thomas analyse vos contrats, assure une veille juridique permanente et vérifie la conformité de vos processus. Un assistant juridique qui connaît la loi sur le bout des doigts.",
    price: 89,
    icon: "⚖️",
    color: "#6366f1",
    features: [
      { title: "Contrats", description: "Analyse et rédaction de contrats types" },
      { title: "Veille juridique", description: "Suivi des évolutions réglementaires" },
      { title: "Conformité", description: "Audit RGPD et compliance" },
      { title: "Conseil", description: "Recommandations juridiques contextualisées" },
    ],
  },
];
