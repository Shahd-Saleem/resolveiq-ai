import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { branding } from '@/lib/branding';

export default function Home() {
  return <main className="entry"><div className="entry-inner"><div className="wordmark"><span className="brand-mark" aria-hidden="true">R</span>{branding.product}</div><div className="entry-content"><p className="eyebrow">CUSTOMER OPERATIONS</p><h1>Choose where to go</h1><p className="muted">Access customer support or the employee workspace.</p><div className="entry-links"><Link href="/customer"><span><strong>Customer support</strong><small>Get help from {branding.organization}</small></span><ArrowUpRight size={18} aria-hidden="true" /></Link><Link href="/login"><span><strong>Employee sign-in</strong><small>Access the ResolveIQ workspace</small></span><ArrowUpRight size={18} aria-hidden="true" /></Link></div></div><p className="entry-footer">© {new Date().getFullYear()} {branding.product}</p></div></main>;
}
