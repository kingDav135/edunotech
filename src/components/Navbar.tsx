import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-brand-bg/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3">
              <Logo className="h-10 w-auto" />
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                Eduno<span className="text-brand-accent">tech</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden items-center gap-8 md:flex">
            <Link to="/" className="text-sm font-medium text-brand-muted transition-colors hover:text-white">
              Initiatives
            </Link>
            <Link to="/program/ecic-2026" className="text-sm font-medium text-brand-muted transition-colors hover:text-white">
              ECIC
            </Link>
            <Link to="/about" className="text-sm font-medium text-brand-muted transition-colors hover:text-white">
              About Us
            </Link>
          </div>

          <div className="hidden md:block">
            <button 
              onClick={() => navigate('/partner')}
              className="group flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-all hover:bg-brand-accent"
            >
              Partner With Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <button className="md:hidden text-white">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
