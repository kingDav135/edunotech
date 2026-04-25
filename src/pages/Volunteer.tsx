import { ArrowRight, BookOpen, Heart, Lightbulb, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Volunteer() {
  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand-accent selection:text-black">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-surface via-brand-bg to-brand-bg"></div>
          
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <div className="mx-auto max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-accent/30 bg-brand-accent/10 px-3 py-1 text-sm text-brand-accent mb-6">
                Join the Movement
              </div>
              <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl mb-6">
                Volunteer with Eduno Tech
              </h1>
              <p className="text-xl text-brand-muted leading-relaxed mb-10">
                Are you passionate about education, technology, and youth empowerment? Join our community of volunteers and help us shape the next generation of problem solvers.
              </p>
              
              <a 
                href="#roles"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition-all hover:bg-brand-accent"
              >
                View Open Roles
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Why Volunteer */}
        <section className="py-24 bg-brand-surface">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-bg border border-white/10">
                  <Heart className="h-8 w-8 text-brand-accent" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">Make an Impact</h3>
                <p className="text-brand-muted">Directly influence the lives and mindsets of young students, helping them realize their potential to solve real problems.</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-bg border border-white/10">
                  <Users className="h-8 w-8 text-brand-accent" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">Join a Network</h3>
                <p className="text-brand-muted">Connect with like-minded professionals, educators, and tech enthusiasts who share your passion for innovation.</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-bg border border-white/10">
                  <Lightbulb className="h-8 w-8 text-brand-accent" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">Gain Experience</h3>
                <p className="text-brand-muted">Develop leadership, mentoring, and event management skills while contributing to high-impact educational programs.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Volunteer Roles */}
        <section id="roles" className="py-24 bg-brand-bg">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-16">
              <h2 className="font-display text-4xl font-bold text-white sm:text-5xl mb-4">
                Volunteer Roles
              </h2>
              <p className="max-w-2xl text-brand-muted text-lg">
                We have various opportunities depending on your skills, availability, and interests.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-3xl border border-white/10 bg-brand-surface p-8 flex flex-col">
                <div className="mb-4 flex items-center gap-3">
                  <BookOpen className="h-6 w-6 text-brand-accent" />
                  <h3 className="font-display text-2xl font-bold text-white">Technical Mentors</h3>
                </div>
                <p className="text-brand-muted mb-6 flex-grow">
                  Guide student teams during the ECIC program. Help them refine their ideas, understand technical feasibility, and build prototypes.
                </p>
                <ul className="mb-8 space-y-2 text-sm text-brand-muted">
                  <li>• Commitment: 2-4 hours/week during program phase</li>
                  <li>• Requirement: Experience in tech, design, or business</li>
                </ul>
                <button className="w-full rounded-full border border-white/20 bg-transparent px-5 py-3 text-sm font-medium text-white transition-all hover:bg-white/5">
                  Apply as Mentor
                </button>
              </div>

              <div className="rounded-3xl border border-white/10 bg-brand-surface p-8 flex flex-col">
                <div className="mb-4 flex items-center gap-3">
                  <Users className="h-6 w-6 text-brand-accent" />
                  <h3 className="font-display text-2xl font-bold text-white">Event Volunteers</h3>
                </div>
                <p className="text-brand-muted mb-6 flex-grow">
                  Help us run smooth and impactful events like the ECIC Finale. Roles include registration, ushering, stage management, and media.
                </p>
                <ul className="mb-8 space-y-2 text-sm text-brand-muted">
                  <li>• Commitment: Event days only (e.g., ECIC Finale)</li>
                  <li>• Requirement: Enthusiasm and good organization skills</li>
                </ul>
                <button className="w-full rounded-full border border-white/20 bg-transparent px-5 py-3 text-sm font-medium text-white transition-all hover:bg-white/5">
                  Apply for Events
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
