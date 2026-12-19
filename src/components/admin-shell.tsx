import Link from 'next/link';
import { BarChart3, CheckSquare, Clock3, FileText, LayoutDashboard, Settings } from 'lucide-react';
import { branding } from '@/lib/branding';

export const adminPages = [
  { slug: '', label: 'Overview', icon: LayoutDashboard, description: 'A workspace for monitoring complaint operations.' },
  { slug: 'complaints', label: 'Complaints', icon: FileText, description: 'Review and manage customer complaints.' },
  { slug: 'approvals', label: 'Approvals', icon: CheckSquare, description: 'Review responses awaiting human approval.' },
  { slug: 'sla', label: 'SLA Monitor', icon: Clock3, description: 'Monitor service levels and escalation status.' },
  { slug: 'insights', label: 'Insights', icon: BarChart3, description: 'Explore recurring issues and complaint trends.' },
  { slug: 'settings', label: 'Settings', icon: Settings, description: 'Manage workspace and organization settings.' },
] as const;
export function AdminShell({ slug }: { slug: string }) {
  const page = adminPages.find(item => item.slug === slug) ?? adminPages[0];
  return <div className="admin-shell"><aside className="sidebar"><Link href="/admin" className="wordmark"><span className="brand-mark" aria-hidden="true">R</span>{branding.product}</Link><div className="org-label"><span className="org-avatar">A</span><span><small>ORGANIZATION</small><strong>{branding.organization}</strong></span></div><div className="nav-label">WORKSPACE</div><nav aria-label="Workspace navigation">{adminPages.map(item => { const Icon = item.icon; return <Link key={item.label} href={item.slug ? `/admin/${item.slug}` : '/admin'} className={item.slug === slug ? 'active' : ''} aria-current={item.slug === slug ? 'page' : undefined}><Icon size={17} strokeWidth={1.7} /><span>{item.label}</span></Link>; })}</nav><div className="sidebar-foot">Phase 1 preview</div></aside><div className="admin-body"><header className="admin-header"><span>{branding.organization}</span><span className="header-divider">/</span><strong>{page.label}</strong><span className="preview-label">Preview</span></header><main className="admin-main"><div className="page-heading"><div><p className="eyebrow">WORKSPACE</p><h1>{page.label}</h1><p className="muted">{page.description}</p></div></div><section className="empty-state"><div className="empty-rule" /><h2>Not connected yet</h2><p>This section is a foundation for a future release. No live data or actions are available in this preview.</p></section></main></div></div>;
}
