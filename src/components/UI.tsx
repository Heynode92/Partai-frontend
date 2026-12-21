import { ArrowRight, ArrowUpRight, ChevronRight, Inbox } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { groups } from '../data/navigation';
import { programs } from '../data/content';

type Introduction = { tag: string; title: string; description: string };
type Entry = { title: string; body: string; url: string; label: string };

export function Page({ tag, title, description, children }: Introduction & { children: ReactNode }) {
  return <>
    <div className="intro">
      <div className="wrap">
        <div className="crumb"><Link to="/">Beranda</Link><ChevronRight size={14} />{tag}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
    <div className="wrap spread block-space">
      <div data-reveal>{children}</div>
      <aside>
        <h2 className="kicker">Informasi lain</h2>
        {groups.map(group => <details key={group.title}>
          <summary>{group.title}</summary>
          {group.links.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
        </details>)}
      </aside>
    </div>
  </>;
}

export function Sources({ entries }: { entries: Entry[] }) {
  return <div className="records">{entries.map(entry => <article key={entry.title}>
    <h2>{entry.title}</h2>
    <p>{entry.body}</p>
    <a className="inline-action" href={entry.url} target="_blank" rel="noopener noreferrer">
      {entry.label}<ArrowUpRight size={16} /><span className="sr-only"> (tab baru)</span>
    </a>
  </article>)}</div>;
}

export function Publication({ data }: { data: Introduction & { entries: Entry[] } }) {
  return <Page {...data}><Sources entries={data.entries} /></Page>;
}

export function Topics() {
  return <div className="topics">{programs.map(topic =>
    <Link key={topic.slug} to={'/program/' + topic.slug}>
      <topic.icon strokeWidth={1.5} size={27} />
      <div><strong>{topic.title}</strong><p>{topic.focus.join(' · ')}</p></div>
      <ArrowUpRight size={18} />
    </Link>)}</div>;
}

export function EmptyState({ title, description, to, action }: Omit<Introduction, 'tag'> & { to: string; action: string }) {
  return <div className="wrap empty">
    <Inbox size={42} strokeWidth={1.2} />
    <h1>{title}</h1><p>{description}</p>
    <Link to={to} className="button">{action}<ArrowRight size={18} /></Link>
  </div>;
}
