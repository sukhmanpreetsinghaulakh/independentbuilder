import { PanelsTopLeft, Calculator, Workflow, WandSparkles } from 'lucide-react';
const services = [
  { icon: PanelsTopLeft, n: '01', title: 'Websites for real businesses', desc: 'Clear, responsive websites that help people understand what you offer and take the next step.' },
  { icon: Calculator, n: '02', title: 'Custom tools & dashboards', desc: 'Calculators, data-entry systems and simple dashboards for tasks that should not stay manual.' },
  { icon: Workflow, n: '03', title: 'Practical automation', desc: 'Thoughtful ways to reduce repetitive work, connect information and make processes easier.' },
  { icon: WandSparkles, n: '04', title: 'AI-assisted prototypes', desc: 'Turn an early idea into a testable working prototype without overbuilding from day one.' },
];
export default function Services() {
  return <section className="section-pad services-section" id="services"><div className="container"><div className="section-heading"><div><span className="eyebrow">03 — WHAT I CAN HELP WITH</span><h2>Small solutions.<br /><em>Meaningful impact.</em></h2></div><p>Not every business needs a complicated platform. Sometimes the best solution is the simplest one that does the job well.</p></div><div className="services-list">{services.map(s => { const Icon = s.icon; return <div className="service-row" key={s.n}><span className="service-number">{s.n}</span><Icon className="service-icon" size={24} strokeWidth={1.4} /><h3>{s.title}</h3><p>{s.desc}</p><span className="service-arrow">↗</span></div>; })}</div></div></section>;
}
