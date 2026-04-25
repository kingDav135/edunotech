import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-bg pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3">
              <Logo className="h-8 w-auto" />
              <span className="font-display text-3xl font-bold tracking-tight text-white">
                Eduno<span className="text-brand-accent">tech</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-muted">
              An education and innovation-driven organization committed to raising a new generation of problem solvers by redefining how young people engage with technology and learning.
            </p>
            <p className="mt-4 text-xs text-brand-muted">
              Founded by Godspower Olapade
            </p>
          </div>
          
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">Initiatives</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/program/ecic-2026" className="text-sm text-brand-muted hover:text-brand-accent">ECIC</Link></li>
              <li><Link to="/" className="text-sm text-brand-muted hover:text-brand-accent">Edumate Platform</Link></li>
              <li><Link to="/" className="text-sm text-brand-muted hover:text-brand-accent">Pan-African Expansion</Link></li>
              <li><Link to="/volunteer" className="text-sm text-brand-muted hover:text-brand-accent">Volunteer</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">Connect</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/partner" className="text-sm text-brand-muted hover:text-white">Partner With Us</Link></li>
              <li><Link to="/contact" className="text-sm text-brand-muted hover:text-white">Contact Us</Link></li>
              <li><a href="#" className="text-sm text-brand-muted hover:text-white">Twitter / X</a></li>
              <li><a href="#" className="text-sm text-brand-muted hover:text-white">LinkedIn</a></li>
              <li><a href="#" className="text-sm text-brand-muted hover:text-white">Instagram</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-20 flex flex-col items-center justify-between border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-brand-muted">
            &copy; 2026 Eduno Tech. All rights reserved.
          </p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <Link to="/" className="text-xs text-brand-muted hover:text-white">Privacy Policy</Link>
            <Link to="/" className="text-xs text-brand-muted hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
