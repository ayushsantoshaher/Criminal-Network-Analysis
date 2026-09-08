import { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, BrainCircuit, CircleAlert, Crosshair, Database, Filter, GitBranch, Loader2, Play, RefreshCw, Search, ShieldCheck, TrendingUp, Users, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { getGetGraphQueryKey, getGetOverviewQueryKey, getListActivityQueryKey, getListCasesQueryKey, getListEntitiesQueryKey, useGetGraph, useGetOverview, useListActivity, useRunCopilotQuery, useSeedDemoDataset } from '@workspace/api-client-react';
import type { GraphNode } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { Panel, SectionEyebrow, LoadingRows } from '@/components/app-shell';

function StatCard({ label, value, note, trend, icon: Icon }: { label: string; value: string | number; note: string; trend?: 'up' | 'down'; icon: LucideIcon }) {
  return (
    <div className="group rounded-xl border border-border bg-card p-4 transition-transform hover:-translate-y-0.5 hover:shadow-md sm:p-5" data-testid={`metric-${label.toLowerCase().replaceAll(' ', '-')}`}>
      <div className="flex items-start justify-between">
        <span className="mono text-[9px] uppercase tracking-[.16em] text-muted-foreground">{label}</span>
        <Icon size={15} className="text-muted-foreground/60 transition-colors group-hover:text-primary" />
      </div>
      <div className="mt-3 flex items-end gap-2">
        <span className="font-serif text-[27px] font-bold tracking-tight">{value}</span>
        {trend && <span className={`mb-1 flex items-center text-[10px] font-bold ${trend === 'up' ? 'text-[hsl(var(--chart-2))]' : 'text-primary'}`}>{trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{note}</span>}
      </div>
      {!trend && <div className="mt-1 text-[11px] text-muted-foreground">{note}</div>}
    </div>
  );
}

function GraphView({ nodes, edges, selected, onSelect, bridgesOnly, onToggleBridges, onRefresh }: { nodes: GraphNode[]; edges: { source: string; target: string; weight: number }[]; selected: string | null; onSelect: (id: string) => void; bridgesOnly: boolean; onToggleBridges: () => void; onRefresh: () => void }) {
  const viewNodes = nodes.filter((node) => !bridgesOnly || node.bridge).slice(0, 32);
  const byId = useMemo(() => new Map(viewNodes.map((node) => [node.id, node])), [viewNodes]);
  return (
    <div className="grid-paper relative h-[380px] overflow-hidden rounded-b-xl bg-[hsl(42_28%_92%)] sm:h-[480px]">
      <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-md border border-border/80 bg-card/90 px-2.5 py-1.5 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--chart-2))]" />
        <span className="mono text-[9px] uppercase tracking-[.13em] text-muted-foreground">Force layout / live</span>
      </div>
      <div className="absolute right-4 top-4 z-10 flex gap-1 rounded-md border border-border/80 bg-card/90 p-1 backdrop-blur">
        <button onClick={onToggleBridges} aria-label="Toggle bridge filter" data-testid="button-graph-filter" className={`rounded p-1.5 hover:bg-muted hover:text-foreground ${bridgesOnly ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}><Filter size={13} /></button>
        <button onClick={onRefresh} aria-label="Refresh graph" data-testid="button-graph-refresh" className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"><RefreshCw size={13} /></button>
      </div>
      <svg viewBox="0 0 900 480" className="h-full w-full" role="img" aria-label="Investigation network graph" data-testid="graph-network">
        <g opacity=".46">
          {edges.map((edge) => {
            const source = byId.get(edge.source); const target = byId.get(edge.target);
            if (!source || !target) return null;
            return <line key={edge.source + edge.target} x1={source.x * 8.3 + 30} y1={source.y * 4.2 + 18} x2={target.x * 8.3 + 30} y2={target.y * 4.2 + 18} stroke={source.community === target.community ? 'hsl(218 34% 28% / .32)' : 'hsl(8 67% 53% / .7)'} strokeWidth={Math.max(0.7, edge.weight / 3)} />;
          })}
        </g>
        {viewNodes.map((node) => {
          const cx = node.x * 8.3 + 30; const cy = node.y * 4.2 + 18; const size = Math.min(12, 4 + node.degree / 2.5);
          const color = node.bridge ? 'hsl(var(--primary))' : node.community % 3 === 1 ? 'hsl(var(--chart-2))' : node.community % 3 === 2 ? 'hsl(var(--chart-3))' : 'hsl(var(--chart-4))';
          return <g key={node.id} onClick={() => onSelect(node.id)} className="cursor-pointer" data-testid={`node-${node.id}`}>
            {node.bridge && <circle cx={cx} cy={cy} r={size + 7} fill="none" stroke={color} strokeDasharray="2 3" opacity=".7" />}
            <circle cx={cx} cy={cy} r={selected === node.id ? size + 3 : size} fill={selected === node.id ? 'hsl(var(--foreground))' : color} stroke="hsl(40 30% 97%)" strokeWidth="2" />
            {selected === node.id && <text x={cx + 12} y={cy - 8} className="fill-foreground text-[11px] font-semibold">{node.label}</text>}
          </g>;
        })}
      </svg>
      <div className="absolute bottom-4 left-4 flex flex-wrap gap-3 rounded-md border border-border/80 bg-card/90 px-3 py-2 backdrop-blur">
        {[['hsl(var(--primary))', 'Bridge'], ['hsl(var(--chart-2))', 'Community 01'], ['hsl(var(--chart-3))', 'Community 02']].map(([color, label]) => <span key={label} className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />{label}</span>)}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const queryClient = useQueryClient();
  const [month, setMonth] = useState(8);
  const [bridgesOnly, setBridgesOnly] = useState(false);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [copilotAnswer, setCopilotAnswer] = useState<{ summary: string; confidence: number; filters: string[] } | null>(null);
  const overview = useGetOverview();
  const graph = useGetGraph({ month });
  const activity = useListActivity();
  const seed = useSeedDemoDataset();
  const copilot = useRunCopilotQuery();
  const data = overview.data;
  const graphData = graph.data;
  const activities = activity.data ?? data?.recentActivity ?? [];
  const selected = graphData?.nodes.find((node) => node.id === selectedNode);

  const loadDataset = () => seed.mutate(undefined, { onSuccess: () => { queryClient.invalidateQueries({ queryKey: getGetOverviewQueryKey() }); queryClient.invalidateQueries({ queryKey: getGetGraphQueryKey({ month }) }); queryClient.invalidateQueries({ queryKey: getListEntitiesQueryKey() }); queryClient.invalidateQueries({ queryKey: getListCasesQueryKey() }); queryClient.invalidateQueries({ queryKey: getListActivityQueryKey() }); } });
  const askCopilot = () => { if (!query.trim()) return; copilot.mutate({ data: { query } }, { onSuccess: (result) => { setCopilotAnswer(result); } }); };
  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="animate-rise-in">
          <div className="mono mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[.2em] text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> Command overview</div>
          <h1 className="font-serif text-[34px] font-bold tracking-[-.04em] sm:text-[43px]">See the shape of the case.</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">A source-backed view of the people, places, and patterns moving across your investigations.</p>
        </div>
        <div className="flex items-center gap-2 animate-rise-in animate-rise-in-delay-1">
          <button onClick={loadDataset} disabled={seed.isPending} data-testid="button-load-dataset" className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2.5 text-xs font-bold hover:border-primary/50 hover:bg-primary/5 disabled:opacity-60">
            {seed.isPending ? <Loader2 size={14} className="animate-spin" /> : <Database size={14} />} {seed.isPending ? 'Indexing…' : 'Load demo dataset'}
          </button>
          <button onClick={() => queryClient.invalidateQueries()} data-testid="button-refresh-dashboard" className="rounded-lg border border-border bg-card p-2.5 text-muted-foreground hover:bg-muted hover:text-foreground"><RefreshCw size={15} /></button>
        </div>
      </div>
      {seed.isSuccess && <div className="animate-rise-in flex items-center gap-2 rounded-lg border border-[hsl(var(--chart-2)/.3)] bg-[hsl(var(--chart-2)/.08)] px-4 py-3 text-xs text-[hsl(var(--chart-2))]" data-testid="status-dataset-loaded"><ShieldCheck size={15} /> {seed.data?.message ?? 'Demo dataset indexed and available.'}</div>}
      {overview.isLoading ? <LoadingRows count={2} /> : overview.isError ? <Panel className="p-8"><div className="flex items-center gap-3 text-sm text-destructive"><CircleAlert size={18} /> Overview unavailable. <button onClick={() => overview.refetch()} className="font-bold underline" data-testid="button-retry-overview">Retry</button></div></Panel> : data && <>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6 animate-rise-in animate-rise-in-delay-1">
          <StatCard label="Active cases" value={data.caseCount} note="Across the workspace" icon={Crosshair} />
          <StatCard label="Resolved entities" value={data.entityCount} note="Identity confidence mapped" icon={Users} />
          <StatCard label="Source records" value={data.sourceCount} note="Evidence documents" icon={Database} />
          <StatCard label="Bridge subjects" value={data.bridgeCount} note="Cross-community links" icon={GitBranch} />
          <StatCard label="Corroboration" value={`${Math.round(data.corroborationRate * 100)}%`} note="of key claims" icon={ShieldCheck} />
          <StatCard label="Risk signal" value={data.riskTrend.at(-1)?.connections ?? '—'} note="Connection velocity" trend="up" icon={TrendingUp} />
        </div>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,.85fr)]">
          <Panel className="overflow-hidden animate-rise-in animate-rise-in-delay-2">
            <div className="flex flex-col gap-3 border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div><SectionEyebrow>Network topology</SectionEyebrow><h2 className="font-serif text-xl font-bold">Connections across the case file</h2></div>
              <div className="flex items-center gap-2"><span className="mono text-[10px] text-muted-foreground">MONTH {String(month).padStart(2, '0')} / 08</span><input aria-label="Graph month" data-testid="input-graph-month" type="range" min="1" max="8" value={month} onChange={(event) => setMonth(Number(event.target.value))} className="w-24 accent-[hsl(var(--primary))]" /></div>
            </div>
            {graph.isLoading ? <div className="h-[380px] animate-pulse bg-muted sm:h-[480px]" /> : graphData ? <GraphView nodes={graphData.nodes} edges={graphData.edges} selected={selectedNode} onSelect={setSelectedNode} bridgesOnly={bridgesOnly} onToggleBridges={() => setBridgesOnly((current) => !current)} onRefresh={() => graph.refetch()} /> : <div className="flex h-[380px] items-center justify-center text-sm text-muted-foreground">No graph data for this interval.</div>}
            <div className="grid grid-cols-3 divide-x border-t border-border bg-muted/30">
              <div className="p-3 text-center"><div className="mono text-[9px] text-muted-foreground">NODES</div><div className="mt-1 font-serif text-lg font-bold">{graphData?.totalNodes ?? '—'}</div></div>
              <div className="p-3 text-center"><div className="mono text-[9px] text-muted-foreground">EDGES</div><div className="mt-1 font-serif text-lg font-bold">{graphData?.totalEdges ?? '—'}</div></div>
              <div className="p-3 text-center"><div className="mono text-[9px] text-muted-foreground">FRAGMENTATION</div><div className="mt-1 font-serif text-lg font-bold">{graphData ? `${Math.round(graphData.fragmentation * 100)}%` : '—'}</div></div>
            </div>
          </Panel>
          <div className="space-y-5">
            <Panel className="animate-rise-in animate-rise-in-delay-2">
              <div className="border-b border-border px-5 py-4"><SectionEyebrow action={<Link href="/entities" className="text-[10px] font-bold text-primary hover:underline">View all</Link>}>Priority subjects</SectionEyebrow><h2 className="font-serif text-xl font-bold">Who needs a closer look?</h2></div>
              <div className="divide-y divide-border">
                {data.prioritySubjects.slice(0, 4).map((subject, index) => <div key={subject.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-muted/45" data-testid={`row-priority-${subject.id}`}>
                  <span className="mono w-4 text-[10px] text-muted-foreground/60">0{index + 1}</span><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-[11px] font-bold text-primary">{subject.name.slice(0, 2).toUpperCase()}</div><div className="min-w-0 flex-1"><div className="truncate text-xs font-bold">{subject.name}</div><div className="mt-0.5 text-[10px] text-muted-foreground">{subject.type} · {subject.connections} connections</div></div><div className="text-right"><div className="mono text-[11px] font-bold">{subject.score.toFixed(2)}</div><div className="text-[9px] text-muted-foreground">{subject.signal}</div></div>
                </div>)}
              </div>
            </Panel>
            <Panel className="bg-sidebar text-sidebar-foreground animate-rise-in animate-rise-in-delay-3">
              <div className="border-b border-sidebar-border px-5 py-4"><SectionEyebrow>Selected signal</SectionEyebrow><h2 className="font-serif text-xl font-bold text-sidebar-foreground">{selected ? selected.label : 'Select a node to inspect'}</h2></div>
              {selected ? <div className="grid grid-cols-2 gap-4 px-5 py-5">{[['DEGREE', selected.degree], ['BETWEENNESS', selected.betweenness.toFixed(2)], ['PAGE RANK', selected.pageRank.toFixed(2)], ['PRIORITY', selected.priorityScore.toFixed(2)]].map(([label, value]) => <div key={label as string}><div className="mono text-[9px] text-sidebar-foreground/40">{label}</div><div className="mt-1 font-serif text-lg font-bold">{value}</div></div>)}</div> : <div className="px-5 py-6 text-xs leading-5 text-sidebar-foreground/55">Bridge nodes are ringed in vermilion. Select one in the network to see why it matters.</div>}
            </Panel>
          </div>
        </div>
        <div className="grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
          <Panel className="p-5 sm:p-6">
            <div className="flex items-start justify-between"><div><SectionEyebrow>Analyst copilot</SectionEyebrow><h2 className="font-serif text-xl font-bold">Ask the network a question.</h2><p className="mt-1 text-xs text-muted-foreground">Every response points back to the indexed evidence graph.</p></div><BrainCircuit size={22} className="text-primary" /></div>
            <div className="mt-5 flex gap-2"><div className="relative flex-1"><Search size={15} className="absolute left-3 top-3 text-muted-foreground" /><input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') askCopilot(); }} placeholder="e.g. Which bridge subjects connect cases 04 and 07?" data-testid="input-copilot-query" className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-xs outline-none ring-primary/20 placeholder:text-muted-foreground/70 focus:ring-2" /></div><button onClick={askCopilot} disabled={copilot.isPending || !query.trim()} data-testid="button-run-copilot" className="flex h-10 items-center gap-2 rounded-lg bg-primary px-3.5 text-xs font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-50">{copilot.isPending ? <Loader2 size={14} className="animate-spin" /> : <Play size={13} />} Ask</button></div>
            {copilotAnswer && <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-4" data-testid="panel-copilot-result"><div className="flex items-center justify-between"><span className="mono text-[9px] uppercase tracking-[.16em] text-primary">Finding / {Math.round(copilotAnswer.confidence * 100)}% confidence</span><button onClick={() => setCopilotAnswer(null)} data-testid="button-dismiss-copilot"><X size={14} className="text-muted-foreground" /></button></div><p className="mt-2 text-sm leading-6">{copilotAnswer.summary}</p>{copilotAnswer.filters.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{copilotAnswer.filters.map((filter) => <span key={filter} className="rounded-full bg-card px-2 py-1 text-[10px] text-muted-foreground">{filter}</span>)}</div>}</div>}
            <div className="mt-4 flex flex-wrap gap-2">{['Find uncorroborated claims', 'Show bridge subjects', 'Compare recent activity'].map((suggestion) => <button key={suggestion} onClick={() => setQuery(suggestion)} data-testid={`button-suggestion-${suggestion.slice(0, 6).toLowerCase()}`} className="rounded-full border border-border px-2.5 py-1.5 text-[10px] text-muted-foreground hover:border-primary/50 hover:text-primary">{suggestion}</button>)}</div>
          </Panel>
          <Panel className="overflow-hidden">
            <div className="border-b border-border px-5 py-4"><SectionEyebrow action={<Link href="/audit" className="text-[10px] font-bold text-primary hover:underline">Open audit</Link>}>Recent activity</SectionEyebrow><h2 className="font-serif text-xl font-bold">What changed recently</h2></div>
            {activity.isLoading ? <div className="p-5"><LoadingRows count={4} /></div> : <div className="divide-y divide-border">{activities.slice(0, 5).map((item) => <div key={item.id} className="flex gap-3 px-5 py-3.5" data-testid={`row-activity-${item.id}`}><div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.kind === 'alert' ? 'bg-primary' : 'bg-[hsl(var(--chart-2))]'}`} /><div className="min-w-0 flex-1"><div className="text-xs font-semibold">{item.action}</div><div className="mt-0.5 truncate text-[10px] text-muted-foreground">{item.detail}</div></div><time className="mono shrink-0 text-[9px] text-muted-foreground">{new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time></div>)}</div>}
          </Panel>
        </div>
      </>}
    </div>
  );
}