import { Router, type IRouter } from "express";
import {
  GetEntityResponse,
  GetGraphQueryParams,
  GetGraphResponse,
  GetOverviewResponse,
  ListActivityResponse,
  ListCasesResponse,
  ListEntitiesQueryParams,
  ListEntitiesResponse,
  RunCopilotQueryBody,
  RunCopilotQueryResponse,
  SeedDemoDatasetResponse,
} from "@workspace/api-zod";
import {
  activities,
  cases,
  documentsByEntity,
  edges,
  entityById,
  graphFor,
  nodes,
} from "../lib/network-data";

const router: IRouter = Router();

const communityColors = ["#5eead4", "#fbbf24", "#a78bfa", "#fb7185"];

router.get("/overview", (_req, res) => {
  const payload = {
    caseCount: cases.length,
    entityCount: nodes.length,
    sourceCount: 42,
    bridgeCount: nodes.filter((node) => node.bridge).length,
    corroborationRate: 0.87,
    riskTrend: [
      { month: 1, label: "Jan", entities: 8, connections: 11 },
      { month: 2, label: "Feb", entities: 11, connections: 16 },
      { month: 3, label: "Mar", entities: 14, connections: 21 },
      { month: 4, label: "Apr", entities: 17, connections: 27 },
      { month: 5, label: "May", entities: 20, connections: 33 },
      { month: 6, label: "Jun", entities: 22, connections: 39 },
      { month: 7, label: "Jul", entities: 24, connections: 45 },
      { month: 8, label: "Aug", entities: 24, connections: 52 },
    ],
    communityBreakdown: [
      { name: "Delhi / Jaipur", count: 10, color: communityColors[0] },
      { name: "Mumbai / Pune", count: 9, color: communityColors[1] },
      { name: "Cross-community", count: 5, color: communityColors[2] },
    ],
    prioritySubjects: nodes
      .filter((node) => node.type === "Person")
      .sort((a, b) => b.priorityScore - a.priorityScore)
      .slice(0, 4)
      .map((node) => ({
        id: node.id,
        name: node.label,
        type: node.type,
        score: node.priorityScore,
        signal: node.bridge ? "Bridge candidate" : `${node.degree} direct connections`,
        connections: node.degree,
      })),
    recentActivity: activities.slice(0, 5),
  };
  res.json(GetOverviewResponse.parse(payload));
});

router.get("/graph", (req, res) => {
  const parsed = GetGraphQueryParams.parse({
    month: req.query.month ? Number(req.query.month) : undefined,
    removedNodeId: typeof req.query.removedNodeId === "string" ? req.query.removedNodeId : undefined,
  });
  const payload = graphFor(parsed.month ?? 8, parsed.removedNodeId);
  res.json(GetGraphResponse.parse(payload));
});

router.get("/entities", (req, res) => {
  const parsed = ListEntitiesQueryParams.parse({
    type: typeof req.query.type === "string" ? req.query.type : undefined,
    search: typeof req.query.search === "string" ? req.query.search : undefined,
  });
  const search = parsed.search?.toLowerCase();
  const payload = nodes
    .filter((node) => !parsed.type || node.type.toLowerCase() === parsed.type.toLowerCase())
    .filter((node) => !search || [node.label, ...node.aliases].join(" ").toLowerCase().includes(search))
    .map((node) => ({
      id: node.id,
      label: node.label,
      type: node.type,
      aliases: node.aliases,
      confidence: node.type === "Person" ? 0.92 : 0.98,
      priorityScore: node.priorityScore,
      community: node.community,
      bridge: node.bridge,
      caseIds: node.caseIds,
    }));
  res.json(ListEntitiesResponse.parse(payload));
});

router.get("/entities/:id", (req, res) => {
  const node = entityById(req.params.id);
  if (!node) {
    res.status(404).json({ error: "Entity not found" });
    return;
  }
  const relatedEntities = edges
    .filter((edge) => edge.source === node.id || edge.target === node.id)
    .map((edge) => {
      const relatedId = edge.source === node.id ? edge.target : edge.source;
      const related = entityById(relatedId);
      return related
        ? { id: related.id, label: related.label, type: related.type, relationship: edge.relationship }
        : null;
    })
    .filter((related): related is NonNullable<typeof related> => related !== null)
    .slice(0, 8);
  const payload = {
    entity: {
      id: node.id,
      label: node.label,
      type: node.type,
      aliases: node.aliases,
      confidence: node.type === "Person" ? 0.92 : 0.98,
      priorityScore: node.priorityScore,
      community: node.community,
      bridge: node.bridge,
      caseIds: node.caseIds,
    },
    documents: documentsByEntity[node.id] ?? [{
      id: `doc-${node.id}`,
      sourceType: "System",
      title: "Entity resolution record",
      timestamp: "18 Aug 2026 · 10:12",
      excerpt: "Entity is present in the resolved network and linked to corroborated source records.",
      confidence: 0.84,
      hash: "sha256:6c0a…e11d",
    }],
    corroboration: node.bridge ? 0.88 : 0.81,
    lastSeen: "18 Aug 2026 · 22:14",
    relatedEntities,
  };
  res.json(GetEntityResponse.parse(payload));
});

router.get("/cases", (_req, res) => {
  res.json(ListCasesResponse.parse(cases));
});

router.get("/activity", (_req, res) => {
  res.json(ListActivityResponse.parse(activities));
});

router.post("/demo/seed", (_req, res) => {
  res.json(SeedDemoDatasetResponse.parse({
    message: "SIH demo dataset loaded and graph analytics refreshed.",
    cases: cases.length,
    entities: nodes.length,
    sources: 42,
  }));
});

router.post("/copilot/query", (req, res) => {
  const { query } = RunCopilotQueryBody.parse(req.body);
  const normalized = query.toLowerCase();
  let matches = nodes;
  const filters: string[] = [];
  if (normalized.includes("bridge") || normalized.includes("bridging")) {
    matches = matches.filter((node) => node.bridge);
    filters.push("bridge candidates");
  } else if (normalized.includes("person")) {
    matches = matches.filter((node) => node.type === "Person");
    filters.push("people");
  } else if (normalized.includes("phone")) {
    matches = matches.filter((node) => node.type === "Phone");
    filters.push("phone records");
  }
  if (normalized.includes("high") || normalized.includes("priority")) {
    matches = matches.filter((node) => node.priorityScore >= 70);
    filters.push("priority score ≥ 70");
  }
  if (filters.length === 0) {
    const tokens = normalized.split(/\s+/).filter((token) => token.length > 3);
    const tokenMatches = nodes.filter((node) => tokens.some((token) => node.label.toLowerCase().includes(token)));
    if (tokenMatches.length > 0) matches = tokenMatches;
  }
  const payload = {
    summary: matches.length
      ? `Found ${matches.length} network ${matches.length === 1 ? "signal" : "signals"} matching your query.`
      : "No matching signals found in the current graph.",
    nodeIds: matches.slice(0, 12).map((node) => node.id),
    filters,
    confidence: filters.includes("bridge candidates") ? 0.96 : 0.82,
  };
  res.json(RunCopilotQueryResponse.parse(payload));
});

export default router;