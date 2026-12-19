import { notFound } from 'next/navigation';
import { AdminShell, adminPages } from '@/components/admin-shell';
export function generateStaticParams() { return adminPages.filter(page => page.slug).map(page => ({ section: page.slug })); }
export default async function Page({ params }: { params: Promise<{ section: string }> }) { const { section } = await params; if (!adminPages.some(page => page.slug === section && page.slug !== '')) notFound(); return <AdminShell slug={section} />; }
