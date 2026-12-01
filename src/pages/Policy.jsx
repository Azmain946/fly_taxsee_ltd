import { Link, Navigate, useParams } from 'react-router-dom';
import PageBanner from '../components/sections/PageBanner';
import { POLICIES } from '../data/content';

export default function Policy() {
  const { slug } = useParams();
  const policy = POLICIES[slug];
  if (!policy) return <Navigate to="/404" replace />;

  return (
    <>
      <PageBanner crumbs={[policy.title]} title={policy.title} text={`Last updated ${policy.updated}`} />
      <section className="container-site grid grid-cols-1 gap-8 py-12 lg:grid-cols-4">
        <nav className="flex flex-row flex-wrap gap-2 lg:flex-col" aria-label="Policies">
          {Object.entries(POLICIES).map(([key, p]) => (
            <Link
              key={key}
              to={`/policy/${key}`}
              className={`rounded-lg px-4 py-2.5 text-[13px] font-semibold transition ${
                key === slug ? 'bg-navy text-white' : 'bg-white text-ink shadow-card hover:bg-surface-low'
              }`}
            >
              {p.title}
            </Link>
          ))}
        </nav>
        <article className="card flex flex-col gap-6 p-6 sm:p-8 lg:col-span-3">
          {policy.sections.map(([h, t]) => (
            <div key={h}>
              <h2 className="mb-1.5 text-lg font-bold">{h}</h2>
              <p className="text-sm leading-relaxed text-subtle">{t}</p>
            </div>
          ))}
        </article>
      </section>
    </>
  );
}
