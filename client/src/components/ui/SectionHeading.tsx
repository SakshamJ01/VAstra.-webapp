import { ArrowUpRight } from 'lucide-react';

type SectionHeadingProps = { eyebrow: string; title: string; action?: { label: string; href: string } };

export function SectionHeading({ eyebrow, title, action }: SectionHeadingProps) {
  return <div className="section-head"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{action ? <a className="text-link" href={action.href}>{action.label} <ArrowUpRight size={16}/></a> : null}</div>;
}
