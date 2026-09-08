export type EntityKind =
  | "Person"
  | "Phone"
  | "Location"
  | "Vehicle"
  | "Bank account"
  | "Case";

export type NetworkNode = {
  id: string;
  label: string;
  type: EntityKind;
  x: number;
  y: number;
  degree: number;
  betweenness: number;
  pageRank: number;
  priorityScore: number;
  community: number;
  bridge: boolean;
  aliases: string[];
  caseIds: string[];
};

export type NetworkEdge = {
  id: string;
  source: string;
  target: string;
  relationship: string;
  weight: number;
  confidence: number;
  evidenceCount: number;
  month: number;
};

const people: NetworkNode[] = [
  { id: "person-x", label: "Person X", type: "Person", x: 51, y: 49, degree: 11, betweenness: 0.98, pageRank: 0.21, priorityScore: 94, community: 0, bridge: true, aliases: ["Unknown intermediary", "PX-01"], caseIds: ["101", "102", "103", "104"] },
  { id: "person-rajesh", label: "Rajesh Kumar", type: "Person", x: 28, y: 28, degree: 6, betweenness: 0.42, pageRank: 0.12, priorityScore: 81, community: 1, bridge: false, aliases: ["R. Kumar", "Raj Kumar"], caseIds: ["101", "102"] },
  { id: "person-meera", label: "Meera Shah", type: "Person", x: 75, y: 27, degree: 5, betweenness: 0.38, pageRank: 0.11, priorityScore: 76, community: 2, bridge: false, aliases: ["M. Shah"], caseIds: ["103", "104"] },
  { id: "person-amit", label: "Amit Verma", type: "Person", x: 17, y: 67, degree: 5, betweenness: 0.24, pageRank: 0.08, priorityScore: 66, community: 1, bridge: false, aliases: ["A. Verma"], caseIds: ["101"] },
  { id: "person-nadia", label: "Nadia Khan", type: "Person", x: 82, y: 67, degree: 4, betweenness: 0.22, pageRank: 0.07, priorityScore: 64, community: 2, bridge: false, aliases: ["N. Khan"], caseIds: ["104"] },
  { id: "person-vikram", label: "Vikram Joshi", type: "Person", x: 36, y: 82, degree: 3, betweenness: 0.16, pageRank: 0.05, priorityScore: 53, community: 1, bridge: false, aliases: ["V. Joshi"], caseIds: ["102"] },
];

const otherNodes: NetworkNode[] = [
  { id: "phone-4471", label: "+91 98•••4471", type: "Phone", x: 17, y: 22, degree: 3, betweenness: 0.08, pageRank: 0.04, priorityScore: 37, community: 1, bridge: false, aliases: ["CDR-4471"], caseIds: ["101"] },
  { id: "phone-2278", label: "+91 97•••2278", type: "Phone", x: 35, y: 18, degree: 3, betweenness: 0.11, pageRank: 0.05, priorityScore: 41, community: 1, bridge: false, aliases: ["CDR-2278"], caseIds: ["101", "102"] },
  { id: "phone-8842", label: "+91 99•••8842", type: "Phone", x: 66, y: 18, degree: 3, betweenness: 0.1, pageRank: 0.05, priorityScore: 44, community: 2, bridge: false, aliases: ["CDR-8842"], caseIds: ["103"] },
  { id: "phone-6610", label: "+91 96•••6610", type: "Phone", x: 90, y: 31, degree: 3, betweenness: 0.09, pageRank: 0.04, priorityScore: 39, community: 2, bridge: false, aliases: ["CDR-6610"], caseIds: ["103", "104"] },
  { id: "loc-delhi", label: "South Delhi", type: "Location", x: 10, y: 45, degree: 3, betweenness: 0.06, pageRank: 0.04, priorityScore: 28, community: 1, bridge: false, aliases: ["DEL-S"], caseIds: ["101"] },
  { id: "loc-jaipur", label: "Jaipur", type: "Location", x: 39, y: 39, degree: 3, betweenness: 0.12, pageRank: 0.05, priorityScore: 35, community: 1, bridge: false, aliases: ["JPR"], caseIds: ["102"] },
  { id: "loc-mumbai", label: "Navi Mumbai", type: "Location", x: 62, y: 39, degree: 3, betweenness: 0.14, pageRank: 0.06, priorityScore: 42, community: 2, bridge: false, aliases: ["N-MUM"], caseIds: ["103"] },
  { id: "loc-pune", label: "Pune", type: "Location", x: 90, y: 49, degree: 3, betweenness: 0.11, pageRank: 0.05, priorityScore: 34, community: 2, bridge: false, aliases: ["PUN"], caseIds: ["104"] },
  { id: "vehicle-up14", label: "UP14 AB 2219", type: "Vehicle", x: 23, y: 82, degree: 2, betweenness: 0.04, pageRank: 0.03, priorityScore: 26, community: 1, bridge: false, aliases: ["White Innova"], caseIds: ["101"] },
  { id: "vehicle-rj27", label: "RJ27 CK 9081", type: "Vehicle", x: 49, y: 83, degree: 3, betweenness: 0.08, pageRank: 0.04, priorityScore: 31, community: 1, bridge: false, aliases: ["Grey Swift"], caseIds: ["102"] },
  { id: "vehicle-mh12", label: "MH12 QX 3102", type: "Vehicle", x: 77, y: 83, degree: 3, betweenness: 0.07, pageRank: 0.04, priorityScore: 29, community: 2, bridge: false, aliases: ["Black Fortuner"], caseIds: ["104"] },
  { id: "bank-1184", label: "•••• 1184", type: "Bank account", x: 7, y: 73, degree: 2, betweenness: 0.03, pageRank: 0.03, priorityScore: 25, community: 1, bridge: false, aliases: ["Axis ending 1184"], caseIds: ["101"] },
  { id: "bank-7312", label: "•••• 7312", type: "Bank account", x: 42, y: 62, degree: 4, betweenness: 0.19, pageRank: 0.07, priorityScore: 58, community: 0, bridge: true, aliases: ["HDFC ending 7312"], caseIds: ["102", "103"] },
  { id: "bank-9208", label: "•••• 9208", type: "Bank account", x: 92, y: 75, degree: 2, betweenness: 0.04, pageRank: 0.03, priorityScore: 27, community: 2, bridge: false, aliases: ["ICICI ending 9208"], caseIds: ["104"] },
  { id: "case-101", label: "Case #101", type: "Case", x: 5, y: 17, degree: 3, betweenness: 0.02, pageRank: 0.02, priorityScore: 18, community: 1, bridge: false, aliases: ["FIR 101/24"], caseIds: ["101"] },
  { id: "case-102", label: "Case #102", type: "Case", x: 34, y: 57, degree: 4, betweenness: 0.03, pageRank: 0.03, priorityScore: 22, community: 1, bridge: false, aliases: ["FIR 102/24"], caseIds: ["102"] },
  { id: "case-103", label: "Case #103", type: "Case", x: 67, y: 57, degree: 4, betweenness: 0.04, pageRank: 0.03, priorityScore: 24, community: 2, bridge: false, aliases: ["FIR 103/24"], caseIds: ["103"] },
  { id: "case-104", label: "Case #104", type: "Case", x: 96, y: 58, degree: 4, betweenness: 0.02, pageRank: 0.02, priorityScore: 19, community: 2, bridge: false, aliases: ["FIR 104/24"], caseIds: ["104"] },
];

export const nodes: NetworkNode[] = [...people, ...otherNodes];

export const edges: NetworkEdge[] = [
  ["e1", "person-x", "person-rajesh", "observed with", 5, 0.96, 4, 2],
  ["e2", "person-x", "person-meera", "financial link", 4, 0.91, 3, 5],
  ["e3", "person-x", "bank-7312", "account access", 5, 0.94, 5, 4],
  ["e4", "person-x", "case-101", "named in", 2, 0.79, 2, 2],
  ["e5", "person-x", "case-102", "named in", 2, 0.82, 2, 4],
  ["e6", "person-x", "case-103", "named in", 2, 0.84, 2, 5],
  ["e7", "person-x", "case-104", "named in", 2, 0.77, 2, 7],
  ["e8", "person-rajesh", "phone-4471", "subscriber", 3, 0.99, 3, 1],
  ["e9", "person-rajesh", "phone-2278", "called", 4, 0.95, 8, 2],
  ["e10", "person-rajesh", "loc-delhi", "seen near", 2, 0.88, 3, 2],
  ["e11", "person-rajesh", "vehicle-up14", "registered to", 2, 0.93, 2, 3],
  ["e12", "person-rajesh", "case-101", "subject of", 2, 0.98, 5, 1],
  ["e13", "person-amit", "phone-4471", "called", 3, 0.89, 4, 2],
  ["e14", "person-amit", "bank-1184", "beneficiary", 3, 0.92, 3, 3],
  ["e15", "person-amit", "case-101", "subject of", 2, 0.98, 5, 1],
  ["e16", "person-vikram", "phone-2278", "called", 3, 0.86, 4, 4],
  ["e17", "person-vikram", "loc-jaipur", "seen near", 2, 0.83, 3, 4],
  ["e18", "person-vikram", "vehicle-rj27", "observed in", 2, 0.9, 2, 4],
  ["e19", "person-vikram", "case-102", "subject of", 2, 0.97, 5, 4],
  ["e20", "person-meera", "phone-8842", "subscriber", 3, 0.98, 3, 5],
  ["e21", "person-meera", "loc-mumbai", "seen near", 2, 0.9, 4, 5],
  ["e22", "person-meera", "case-103", "subject of", 2, 0.96, 5, 5],
  ["e23", "person-nadia", "phone-6610", "subscriber", 3, 0.98, 3, 7],
  ["e24", "person-nadia", "vehicle-mh12", "observed in", 2, 0.9, 2, 7],
  ["e25", "person-nadia", "bank-9208", "beneficiary", 2, 0.88, 3, 7],
  ["e26", "person-nadia", "case-104", "subject of", 2, 0.96, 4, 7],
  ["e27", "bank-7312", "case-102", "transaction", 4, 0.95, 7, 4],
  ["e28", "bank-7312", "case-103", "transaction", 4, 0.93, 6, 5],
  ["e29", "person-meera", "case-104", "mentioned in", 2, 0.74, 2, 7],
].map(([id, source, target, relationship, weight, confidence, evidenceCount, month]) => ({
  id: String(id),
  source: String(source),
  target: String(target),
  relationship: String(relationship),
  weight: Number(weight),
  confidence: Number(confidence),
  evidenceCount: Number(evidenceCount),
  month: Number(month),
}));

export const cases = [
  { id: "101", title: "Interstate logistics & extortion", status: "Active", lastUpdated: "2026-08-18", entityCount: 9, sourceCount: 14, priority: 82 },
  { id: "102", title: "Jaipur financial conduit", status: "Active", lastUpdated: "2026-08-16", entityCount: 8, sourceCount: 11, priority: 76 },
  { id: "103", title: "Navi Mumbai shell accounts", status: "Monitoring", lastUpdated: "2026-08-12", entityCount: 7, sourceCount: 9, priority: 71 },
  { id: "104", title: "Pune vehicle network", status: "Review", lastUpdated: "2026-08-09", entityCount: 7, sourceCount: 8, priority: 65 },
];

export const activities = [
  { id: "a1", action: "Network expanded", actor: "Analyst desk", timestamp: "08:42", detail: "3 new links corroborated across Case #102 and Case #103", kind: "network" },
  { id: "a2", action: "Entity match confirmed", actor: "A. Rao", timestamp: "08:15", detail: "Rajesh Kumar / R. Kumar · 92% confidence", kind: "match" },
  { id: "a3", action: "Evidence ingested", actor: "System", timestamp: "Yesterday", detail: "CDR batch 2026-08-17 · 184 records parsed", kind: "ingest" },
  { id: "a4", action: "Bridge candidate flagged", actor: "System", timestamp: "Yesterday", detail: "Person X connects 3 distinct communities", kind: "alert" },
  { id: "a5", action: "Integrity check complete", actor: "System", timestamp: "Aug 16", detail: "Evidence hashes verified · 100% match", kind: "security" },
];

export const documentsByEntity: Record<string, Array<{ id: string; sourceType: string; title: string; timestamp: string; excerpt: string; confidence: number; hash: string }>> = {
  "person-x": [
    { id: "doc-1", sourceType: "CDR", title: "CDR extract · batch 2026-08-17", timestamp: "17 Aug 2026 · 22:14", excerpt: "Number cluster shows recurring contact with subscribers tied to Case #101 and Case #103.", confidence: 0.94, hash: "sha256:8af4…c12e" },
    { id: "doc-2", sourceType: "Financial", title: "Transaction ledger · account 7312", timestamp: "12 Aug 2026 · 09:38", excerpt: "Three transfers route through a common beneficiary before dispersing to two case clusters.", confidence: 0.91, hash: "sha256:4c92…a008" },
    { id: "doc-3", sourceType: "Surveillance", title: "Surveillance note · Jaipur", timestamp: "04 Aug 2026 · 18:52", excerpt: "Subject observed near vehicle RJ27 CK 9081; image match remains pending analyst review.", confidence: 0.76, hash: "sha256:18ed…9b31" },
  ],
  "person-rajesh": [
    { id: "doc-4", sourceType: "FIR", title: "FIR 101/24 · witness statement", timestamp: "02 Aug 2026 · 14:09", excerpt: "Alias R. Kumar appears in the source narrative and aligns with the phone subscriber record.", confidence: 0.92, hash: "sha256:3d17…1a90" },
    { id: "doc-5", sourceType: "CDR", title: "CDR extract · 4471", timestamp: "28 Jul 2026 · 07:26", excerpt: "Eight calls connect to a second handset later associated with the Jaipur cluster.", confidence: 0.88, hash: "sha256:9a61…2f0b" },
  ],
};

export function entityById(id: string) {
  return nodes.find((node) => node.id === id);
}

export function graphFor(month = 8, removedNodeId?: string | null) {
  const visibleEdges = edges.filter((edge) => edge.month <= month && edge.source !== removedNodeId && edge.target !== removedNodeId);
  const visibleIds = new Set<string>();
  visibleEdges.forEach((edge) => {
    visibleIds.add(edge.source);
    visibleIds.add(edge.target);
  });
  const visibleNodes = nodes.filter((node) => visibleIds.has(node.id) && node.id !== removedNodeId);
  const communities = new Set(visibleNodes.map((node) => node.community)).size;
  const fragmentation = removedNodeId ? Math.min(0.82, 0.22 + (visibleEdges.length < edges.length ? 0.16 : 0)) : 0.08;
  return { nodes: visibleNodes, edges: visibleEdges, month, totalNodes: visibleNodes.length, totalEdges: visibleEdges.length, communities, fragmentation };
}