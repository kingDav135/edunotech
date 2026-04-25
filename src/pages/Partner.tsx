import { ArrowRight, CheckCircle2, MessageCircle, TrendingUp, Users, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Partner() {
  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand-accent selection:text-black">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-surface via-brand-bg to-brand-bg"></div>
          
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-accent/30 bg-brand-accent/10 px-3 py-1 text-sm text-brand-accent mb-6">
                Partner With Us
              </div>
              <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl mb-6">
                Invest in the next generation of problem solvers.
              </h1>
              <p className="text-xl text-brand-muted leading-relaxed mb-10">
                Join Eduno Tech in our mission to bridge the gap between knowledge and real-world application. Together, we can empower students to build solutions that transform communities.
              </p>
              
              <a 
                href="https://wa.me/2340000000000?text=Hello%20Eduno%20Tech!%20I%20would%20like%20to%20partner%20and%20make%20a%20donation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm font-bold text-white transition-all hover:bg-[#128C7E] hover:scale-105"
              >
                <MessageCircle className="h-5 w-5" />
                Message us on WhatsApp to Donate
              </a>
            </div>
          </div>
        </section>

        {/* What You Get Section */}
        <section className="py-24 bg-brand-surface">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-16">
              <h2 className="font-display text-4xl font-bold text-white sm:text-5xl mb-4">
                What You Get
              </h2>
              <p className="max-w-2xl text-brand-muted text-lg">
                Partnering with Eduno Tech is more than philanthropy; it's a strategic investment in the future of innovation and your brand's legacy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: TrendingUp,
                  title: "Brand Visibility & CSR Impact",
                  desc: "Showcase your commitment to education and youth empowerment. Get premium logo placement across our events, platforms, and media campaigns."
                },
                {
                  icon: Users,
                  title: "Access to Top Talent",
                  desc: "Connect early with the brightest young minds. Build a pipeline of future innovators, interns, and leaders who are already trained to solve real problems."
                },
                {
                  icon: Zap,
                  title: "Measurable Community Impact",
                  desc: "Directly fund solutions that solve local challenges. Receive detailed impact reports showing exactly how your contribution is changing lives."
                },
                {
                  icon: CheckCircle2,
                  title: "Exclusive Networking",
                  desc: "Join our network of industry leaders, educators, and tech pioneers at exclusive events like the ECIC Finale and VIP dinners."
                }
              ].map((item, i) => (
                <div key={i} className="rounded-3xl border border-white/10 bg-brand-bg p-8 transition-all hover:border-brand-accent/50">
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10">
                    <item.icon className="h-6 w-6 text-brand-accent" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-brand-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partnership Tiers */}
        <section className="py-24 bg-brand-bg">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-white sm:text-5xl mb-4">
                Ways to Partner
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="rounded-3xl border border-white/10 bg-brand-surface p-8 flex flex-col">
                <h3 className="font-display text-2xl font-bold text-white mb-2">Financial Sponsor</h3>
                <p className="text-brand-muted mb-8 flex-grow">Fund our programs, student projects, and operational expansion.</p>
                <a href="https://wa.me/2340000000000?text=I%20want%20to%20become%20a%20Financial%20Sponsor" target="_blank" rel="noopener noreferrer" className="w-full rounded-full border border-white/20 bg-transparent px-5 py-3 text-sm font-medium text-white transition-all hover:bg-white/5 text-center">
                  Discuss Sponsorship
                </a>
              </div>
              <div className="rounded-3xl border border-brand-accent bg-brand-accent/5 p-8 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-brand-accent text-black text-xs font-bold px-3 py-1 rounded-bl-lg">Most Needed</div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">Resource Partner</h3>
                <p className="text-brand-muted mb-8 flex-grow">Provide tools, software, venues, or technical mentorship for our students.</p>
                <a href="https://wa.me/2340000000000?text=I%20want%20to%20become%20a%20Resource%20Partner" target="_blank" rel="noopener noreferrer" className="w-full rounded-full bg-brand-accent px-5 py-3 text-sm font-bold text-black transition-all hover:bg-white text-center">
                  Offer Resources
                </a>
              </div>
              <div className="rounded-3xl border border-white/10 bg-brand-surface p-8 flex flex-col">
                <h3 className="font-display text-2xl font-bold text-white mb-2">School Partner</h3>
                <p className="text-brand-muted mb-8 flex-grow">Bring the ECIC program and our innovation curriculum to your school.</p>
                <a href="https://wa.me/2340000000000?text=I%20want%20to%20become%20a%20School%20Partner" target="_blank" rel="noopener noreferrer" className="w-full rounded-full border border-white/20 bg-transparent px-5 py-3 text-sm font-medium text-white transition-all hover:bg-white/5 text-center">
                  Register School
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
