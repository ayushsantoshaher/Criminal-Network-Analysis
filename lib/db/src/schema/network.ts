import { createInsertSchema } from "drizzle-zod";
import { integer, jsonb, numeric, pgTable, text, timestamp, boolean } from "drizzle-orm/pg-core";
import { z } from "zod/v4";

export const investigationCases = pgTable("investigation_cases", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  status: text("status").notNull(),
  priority: numeric("priority").notNull(),
  lastUpdated: timestamp("last_updated", { withTimezone: true }).notNull(),
});

export const entities = pgTable("network_entities", {
  id: text("id").primaryKey(),
  label: text("label").notNull(),
  type: text("type").notNull(),
  aliases: jsonb("aliases").$type<string[]>().notNull().default([]),
  community: integer("community").notNull(),
  priorityScore: numeric("priority_score").notNull(),
  bridge: boolean("bridge").notNull().default(false),
});

export const relationships = pgTable("network_relationships", {
  id: text("id").primaryKey(),
  sourceId: text("source_id").notNull(),
  targetId: text("target_id").notNull(),
  relationship: text("relationship").notNull(),
  weight: numeric("weight").notNull(),
  confidence: numeric("confidence").notNull(),
  evidenceCount: integer("evidence_count").notNull(),
  month: integer("month").notNull(),
});

export const evidence = pgTable("network_evidence", {
  id: text("id").primaryKey(),
  entityId: text("entity_id").notNull(),
  sourceType: text("source_type").notNull(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  capturedAt: timestamp("captured_at", { withTimezone: true }).notNull(),
  confidence: numeric("confidence").notNull(),
  hash: text("hash").notNull(),
});

export const auditEvents = pgTable("network_audit_events", {
  id: text("id").primaryKey(),
  action: text("action").notNull(),
  actor: text("actor").notNull(),
  detail: text("detail").notNull(),
  kind: text("kind").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull(),
});

export const insertInvestigationCaseSchema = createInsertSchema(investigationCases);
export const insertEntitySchema = createInsertSchema(entities);
export const insertRelationshipSchema = createInsertSchema(relationships);
export const insertEvidenceSchema = createInsertSchema(evidence);
export const insertAuditEventSchema = createInsertSchema(auditEvents);

export type InvestigationCase = typeof investigationCases.$inferSelect;
export type Entity = typeof entities.$inferSelect;
export type Relationship = typeof relationships.$inferSelect;
export type Evidence = typeof evidence.$inferSelect;
export type AuditEvent = typeof auditEvents.$inferSelect;
export type EntityType = z.infer<typeof insertEntitySchema>["type"];