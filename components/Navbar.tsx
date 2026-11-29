'use client';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
const links = [{ href: '#work', label: 'Work' }, { href: '#about', label: 'About' }, { href: '#services', label: 'What I do' }, { href: '#contact', label: 'Contact' }];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="nav-wrap" id="top"><nav className="nav container"><a className="wordmark" href="#top"><span className="wordmark-dot" />SUKHMAN AULAKH<span className="wordmark-sub"> / DIGITAL BUILDER</span></a><div className="nav-links">{links.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}</div><a className="nav-cta" href="#contact">Have a problem to solve? <ArrowUpRight size={15} /></a><button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></nav>{open && <div className="mobile-links">{links.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}</div>}</header>;
}
