import Link from "next/link";

export function Brand({ compact = false, href = "/" }: { compact?: boolean; href?: string }) {
  return <Link href={href} className="brand-lockup" aria-label="Niramaya AI home">
    <span className="brand-symbol" aria-hidden="true"><span /><span /><span /></span>
    {!compact && <span className="brand-wordmark">niramaya<span>ai</span></span>}
  </Link>;
}
