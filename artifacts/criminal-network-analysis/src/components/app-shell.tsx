import { Bell, ChevronRight, CircleHelp, Database, FileSearch, Fingerprint, GitBranch, LayoutDashboard, ListChecks, ShieldCheck, Users } from 'lucide-react';
import { Link, useLocation } from 'wouter';

const navItems = [
  { href: '/', label: 'Overview', icon: LayoutDashboard },
  { href: '/entities', label: 'Entities', icon: Users },
  { href: '/cases', label: 'Cases', icon: FileSearch },
  { href: '/audit', label: 'Audit log', icon: ShieldCheck },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[236px] flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-[82px] items-center gap-3 border-b border-sidebar-border px-6">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            <Fingerprint size={20} strokeWidth={2.4} />
            <span className="pulse-dot absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[hsl(var(--chart-3))]" />
          </div>
          <div>
            <div className="font-serif text-[15px] font-bold tracking-tight">Criminal Network</div>
            <div className="mono mt-0.5 text-[9px] uppercase tracking-[.18em] text-sidebar-foreground/50">Analysis / 01</div>
          </div>
        </div>
        <div className="px-4 pt-7">
          <div className="mono px-3 text-[9px] uppercase tracking-[.2em] text-sidebar-foreground/35">Workspace</div>
          <nav className="mt-3 space-y-1">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = location === href;
              return (
                <Link
                  href={href}
                  key={href}
                  data-testid={`link-nav-${label.toLowerCase().replace(' ', '-')}`}
                  className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-semibold ${active ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-sidebar-foreground/60 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground'}`}
                >
                  {active && <span className="absolute bottom-2 left-0 top-2 w-0.5 rounded-full bg-primary" />}
                  <Icon size={16} strokeWidth={active ? 2.3 : 1.8} />
                  <span>{label}</span>
                  {label === 'Overview' && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[hsl(var(--chart-3))]" />}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto p-4">
          <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/60 p-3.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-sidebar-foreground/80">
              <Database size={14} className="text-[hsl(var(--chart-3))]" /> Dataset status
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[hsl(var(--chart-3))]" />
              <span className="mono text-[10px] text-sidebar-foreground/55">LIVE / ENCRYPTED</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-sidebar-foreground/10">
              <div className="h-full w-[78%] rounded-full bg-[hsl(var(--chart-3))]" />
            </div>
            <p className="mt-2 text-[10px] leading-4 text-sidebar-foreground/40">Last indexed 4 minutes ago</p>
          </div>
          <div className="mt-5 flex items-center gap-2.5 border-t border-sidebar-border pt-4">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[hsl(var(--chart-2))] text-[10px] font-bold text-sidebar">AS</div>
            <div className="min-w-0">
              <div className="truncate text-[11px] font-semibold">A. Shaw</div>
              <div className="mono text-[9px] text-sidebar-foreground/40">INVESTIGATIONS</div>
            </div>
            <CircleHelp size={14} className="ml-auto text-sidebar-foreground/35" />
          </div>
        </div>
      </aside>
      <main className="lg:pl-[236px]">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-border/80 bg-background/90 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="mono hidden text-[10px] uppercase tracking-[.16em] sm:inline">OPS ROOM</span>
            <ChevronRight size={13} className="hidden sm:block" />
            <span className="font-semibold text-foreground">{navItems.find((item) => item.href === location)?.label ?? 'Overview'}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--chart-3))]" />
              <span className="mono text-[9px] uppercase tracking-[.14em] text-muted-foreground">System nominal</span>
            </div>
            <Link href="/audit" aria-label="Open audit notifications" data-testid="link-notifications" className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Bell size={17} />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
            </Link>
          </div>
        </header>
        <div className="mx-auto max-w-[1500px] px-5 py-7 sm:px-8 sm:py-9">
          <nav className="mb-6 flex gap-1 overflow-x-auto border-b border-border pb-2 lg:hidden" aria-label="Mobile workspace navigation">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link href={href} key={href} data-testid={`link-mobile-nav-${label.toLowerCase().replace(' ', '-')}`} className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-bold ${location === href ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                <Icon size={14} /> {label}
              </Link>
            ))}
          </nav>
          {children}
        </div>
      </main>
    </div>
  );
}

export function SectionEyebrow({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <div className="mono text-[10px] font-medium uppercase tracking-[.18em] text-muted-foreground">{children}</div>
      {action}
    </div>
  );
}

export function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-border bg-card shadow-[0_8px_30px_hsl(218_34%_16%/.035)] ${className}`}>{children}</section>;
}

export function LoadingRows({ count = 3 }: { count?: number }) {
  return <div className="space-y-3">{Array.from({ length: count }).map((_, index) => <div key={index} className="h-10 animate-pulse rounded-lg bg-muted" />)}</div>;
}