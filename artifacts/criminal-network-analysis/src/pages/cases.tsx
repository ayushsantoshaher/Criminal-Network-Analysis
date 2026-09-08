import { useState } from 'react';
import { CircleAlert, ExternalLink, FileSearch, GitBranch, ListFilter, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useListCases } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { Panel, SectionEyebrow, LoadingRows } from '@/components/app-shell';

export default function Cases() {
  const cases = useListCases();
  const rows = cases.data ?? [];
  const [priorityOnly, setPriorityOnly] = useState(false);
  const visibleRows = priorityOnly ? rows.filter((item) => item.priority >= .7) : rows;
  const caseStats: Array<[string, number, LucideIcon]> = [
    ['OPEN CASES', rows.filter((item) => item.status.toLowerCase() === 'open').length, FileSearch],
    ['TOTAL SOURCES', rows.reduce((sum, item) => sum + item.sourceCount, 0), ShieldCheck],
    ['SHARED ENTITIES', rows.reduce((sum, item) => sum + item.entityCount, 0), GitBranch],
    ['HIGH PRIORITY', rows.filter((item) => item.priority >= .7).length, CircleAlert],
  ];
  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="mono mb-2 text-[10px] uppercase tracking-[.2em] text-primary">Interconnected investigations</div><h1 className="font-serif text-[34px] font-bold tracking-[-.04em]">Case room</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">See where investigations overlap, share sources, and surface the subjects that move between them.</p></div><button onClick={() => setPriorityOnly((current) => !current)} data-testid="button-filter-cases" className={`flex items-center gap-2 self-start rounded-lg border px-3.5 py-2.5 text-xs font-bold hover:bg-muted ${priorityOnly ? 'border-primary/40 bg-primary/5 text-primary' : 'border-border bg-card'}`}><ListFilter size={14} /> {priorityOnly ? 'Priority only' : 'Filter view'}</button></div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {caseStats.map(([label, value, Icon]) => <div key={label} className="rounded-xl border border-border bg-card p-4"><Icon size={15} className="text-muted-foreground" /><div className="mt-3 font-serif text-2xl font-bold">{value}</div><div className="mono mt-1 text-[9px] tracking-[.13em] text-muted-foreground">{label}</div></div>)}
      </div>
      <Panel className="overflow-hidden">
        <div className="border-b border-border px-5 py-4"><SectionEyebrow>Case index</SectionEyebrow><h2 className="font-serif text-xl font-bold">All interconnected cases</h2></div>
        {cases.isLoading ? <div className="p-5"><LoadingRows count={6} /></div> : cases.isError ? <div className="p-8 text-sm text-destructive">Cases could not be loaded. <button onClick={() => cases.refetch()} className="font-bold underline" data-testid="button-retry-cases">Retry</button></div> : visibleRows.length === 0 ? <div className="p-12 text-center text-sm text-muted-foreground">No cases in the current workspace.</div> : <div className="divide-y divide-border">{visibleRows.map((item, index) => <div key={item.id} className="grid gap-3 px-5 py-5 transition-colors hover:bg-muted/35 sm:grid-cols-[minmax(0,1.4fr)_120px_110px_100px_auto] sm:items-center" data-testid={`row-case-${item.id}`}><div className="flex items-start gap-3"><div className="mono mt-0.5 text-[10px] text-muted-foreground/60">0{index + 1}</div><div><div className="flex items-center gap-2"><h3 className="text-sm font-bold">{item.title}</h3>{item.priority >= .7 && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}</div><div className="mono mt-1 text-[9px] uppercase tracking-[.12em] text-muted-foreground">{item.id}</div></div></div><div><div className="mono text-[9px] text-muted-foreground">STATUS</div><div className="mt-1 inline-flex rounded-full bg-secondary px-2 py-1 text-[10px] font-bold">{item.status}</div></div><div><div className="mono text-[9px] text-muted-foreground">ENTITIES</div><div className="mt-1 text-xs font-bold">{item.entityCount}</div></div><div><div className="mono text-[9px] text-muted-foreground">UPDATED</div><div className="mt-1 text-xs font-bold">{new Date(item.lastUpdated).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</div></div><Link href={`/entities?case=${item.id}`} data-testid={`link-case-entities-${item.id}`} className="flex items-center gap-1 text-[10px] font-bold text-primary hover:underline">Explore <ExternalLink size={12} /></Link></div>)}</div>}
      </Panel>
      <div className="flex items-center gap-2 rounded-xl border border-[hsl(var(--chart-2)/.25)] bg-[hsl(var(--chart-2)/.06)] px-4 py-3 text-xs text-muted-foreground"><ShieldCheck size={15} className="text-[hsl(var(--chart-2))]" /> Case totals are computed from source-backed records and update as the graph is re-indexed.</div>
    </div>
  );
}