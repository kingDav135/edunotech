import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, ChevronRight, Clock, Lightbulb, MapPin, Mic, Presentation, Trophy, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ProgramDetails() {
  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand-accent selection:text-black">
      <Navbar />
      
      <main className="pt-20">
        {/* Breadcrumbs & Back */}
        <div className="border-b border-white/10 bg-brand-bg/50 backdrop-blur-sm sticky top-20 z-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-sm text-brand-muted hover:text-white transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Programs
            </Link>
            
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-brand-muted">
              <span>Initiatives</span>
              <ChevronRight className="h-3 w-3" />
              <span>Programs</span>
              <ChevronRight className="h-3 w-3" />
              <span className="text-white">ECIC</span>
            </div>
          </div>
        </div>

        {/* Program Hero */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 -z-20">
            <img
              src="/ECICPage/ecic-background.jpg"
              alt="ECIC background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-brand-bg/80 backdrop-blur-sm"></div>
          </div>
          <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-brand-accent/10 to-transparent blur-3xl opacity-50"></div>
          
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="rounded-full bg-brand-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
                    Flagship Program
                  </span>
                  <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white">
                    School-Based
                  </span>
                </div>
                
                <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl mb-6">
                  Eduno Tech Community Innovation Challenge
                </h1>
                
                <p className="text-xl text-brand-muted mb-10 leading-relaxed text-balance">
                  A structured, school-based innovation program designed to train students to identify and solve real problems within their communities.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition-all hover:bg-brand-accent">
                    Partner Your School
                  </button>
                  <button className="rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-medium text-white transition-all hover:bg-white/10">
                    Sponsor ECIC
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-3xl bg-brand-surface border border-white/5 p-8 flex flex-col justify-center">
                  <Users className="h-8 w-8 text-brand-accent mb-4" />
                  <div className="font-display text-4xl font-bold text-white mb-1">750+</div>
                  <div className="text-sm text-brand-muted">Students Engaged</div>
                </div>
                <div className="rounded-3xl bg-brand-surface border border-white/5 p-8 flex flex-col justify-center">
                  <Presentation className="h-8 w-8 text-brand-accent mb-4" />
                  <div className="font-display text-4xl font-bold text-white mb-1">15+</div>
                  <div className="text-sm text-brand-muted">Secondary Schools</div>
                </div>
                <div className="rounded-3xl bg-brand-surface border border-white/5 p-8 flex flex-col justify-center">
                  <Lightbulb className="h-8 w-8 text-brand-accent mb-4" />
                  <div className="font-display text-4xl font-bold text-white mb-1">4</div>
                  <div className="text-sm text-brand-muted">Program Phases</div>
                </div>
                <div className="rounded-3xl bg-brand-surface border border-white/5 p-8 flex flex-col justify-center">
                  <Trophy className="h-8 w-8 text-brand-accent mb-4" />
                  <div className="font-display text-4xl font-bold text-white mb-1">100%</div>
                  <div className="text-sm text-brand-muted">Real-World Execution</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Program Details */}
        <section className="py-24 bg-brand-surface border-t border-white/5">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              
              <div className="lg:col-span-2 space-y-16">
                <div>
                  <h2 className="font-display text-3xl font-bold text-white mb-6">About the Program</h2>
                  <div className="prose prose-lg text-brand-muted">
                    <p>
                      The Eduno Tech Community Innovation Challenge (ECIC) is our flagship initiative. It is not just another competition; it is a comprehensive training ground for the next generation of problem solvers.
                    </p>
                    <p className="mt-4">
                      Unlike typical competitions, ECIC goes beyond recognition — winning ideas are supported for real-world execution. We believe that technology is not just a skill, but a mindset for solving problems. By engaging secondary school students, we are shifting mindsets from passive learning to active creation and impact.
                    </p>
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-3xl font-bold text-white mb-6">Our Methodology</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                      "Awareness – Helping students understand problems",
                      "Thinking – Developing critical and creative thinking",
                      "Creation – Building practical solutions",
                      "Impact – Applying solutions in real environments",
                      "Mentorship and guidance provided",
                      "Funding for winning projects"
                    ].map((benefit, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="h-6 w-6 text-brand-accent shrink-0" />
                        <span className="text-white">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                <div className="rounded-3xl bg-brand-bg border border-white/10 p-8">
                  <h3 className="font-display text-xl font-bold text-white mb-6">ECIC Structure</h3>
                  <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                    
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-4 h-4 rounded-full border border-brand-accent bg-brand-bg shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                      </div>
                      <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-white/10 bg-white/5">
                        <div className="font-mono text-xs text-brand-accent mb-1">Phase 1</div>
                        <div className="text-sm text-white font-medium mb-1">Tech Awareness Seminar</div>
                        <div className="text-xs text-brand-muted">Introduction to tech as a problem-solving mindset & foundation building.</div>
                      </div>
                    </div>

                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                      <div className="flex items-center justify-center w-4 h-4 rounded-full border border-white/20 bg-brand-bg shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                      <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-transparent">
                        <div className="font-mono text-xs text-brand-muted mb-1">Phase 2</div>
                        <div className="text-sm text-brand-muted font-medium mb-1">Pitch Development</div>
                        <div className="text-xs text-brand-muted/70">Students form teams, develop problem statements, and create pitch decks.</div>
                      </div>
                    </div>

                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                      <div className="flex items-center justify-center w-4 h-4 rounded-full border border-white/20 bg-brand-bg shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                      <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-transparent">
                        <div className="font-mono text-xs text-brand-muted mb-1">Phase 3</div>
                        <div className="text-sm text-brand-muted font-medium mb-1">Grand Finale</div>
                        <div className="text-xs text-brand-muted/70">Finalists present solutions before judges based on impact and feasibility.</div>
                      </div>
                    </div>

                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                      <div className="flex items-center justify-center w-4 h-4 rounded-full border border-white/20 bg-brand-bg shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                      <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-transparent">
                        <div className="font-mono text-xs text-brand-muted mb-1">Phase 4</div>
                        <div className="text-sm text-brand-muted font-medium mb-1">Post-Event Execution</div>
                        <div className="text-xs text-brand-muted/70">Winning project receives funding, mentorship, and real-world implementation.</div>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="rounded-3xl bg-brand-surface border border-white/10 p-8 text-white">
                  <h3 className="font-display text-xl font-bold mb-2">Bring ECIC to Your School</h3>
                  <p className="text-sm mb-6 text-brand-muted">We are actively partnering with secondary schools and educational institutions.</p>
                  <button className="w-full rounded-full bg-brand-accent px-4 py-3 text-sm font-bold text-black transition-all hover:bg-white hover:text-black">
                    Contact Our Team
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ECIC Finale Event Section */}
        <section className="py-24 bg-brand-bg relative border-t border-white/5">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-accent/30 bg-brand-accent/10 px-4 py-1.5 text-sm font-medium text-brand-accent mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
                </span>
                Phase 3: Grand Finale
              </div>
              
              <h2 className="font-display text-4xl font-bold text-white sm:text-5xl mb-4">
                ECIC <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30">FINALE</span>
              </h2>
              
              <p className="mx-auto max-w-2xl text-xl text-brand-muted mb-10">
                Join us as the brightest young minds present their community-focused tech solutions. The culmination of the 2026 Eduno Tech Community Innovation Challenge.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
                <div className="flex items-center gap-2 text-white">
                  <Calendar className="h-5 w-5 text-brand-accent" />
                  <span className="font-mono">June 19, 2026</span>
                </div>
                <div className="hidden sm:block text-white/20">•</div>
                <div className="flex items-center gap-2 text-white">
                  <Clock className="h-5 w-5 text-brand-accent" />
                  <span className="font-mono">09:00 AM - 06:00 PM</span>
                </div>
                <div className="hidden sm:block text-white/20">•</div>
                <div className="flex items-center gap-2 text-white">
                  <MapPin className="h-5 w-5 text-brand-accent" />
                  <span className="font-mono">Innovation Hub, Lagos</span>
                </div>
              </div>

              <button className="group inline-flex items-center gap-2 rounded-full bg-brand-accent px-8 py-4 text-sm font-bold text-black transition-all hover:bg-white hover:scale-105">
                Reserve Your Seat
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </section>

        {/* Event Schedule Section */}
        <section className="py-24 bg-brand-surface">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h3 className="font-display text-4xl font-bold text-white sm:text-5xl mb-4">
                Event Schedule
              </h3>
              <p className="text-brand-muted">A full day of pitches, networking, and innovation.</p>
            </div>

            <div className="space-y-0">
              {[
                { time: "09:00 AM", title: "Welcome & Keynote Address", desc: "Opening remarks by Godspower Olapade on the future of problem-solving education." },
                { time: "10:30 AM", title: "Top 10 Team Pitches (Part 1)", desc: "The first 5 finalist teams present their community solutions to the judges." },
                { time: "12:30 PM", title: "Networking Lunch", desc: "Connect with innovators, educators, and industry leaders." },
                { time: "02:00 PM", title: "Top 10 Team Pitches (Part 2)", desc: "The final 5 teams present their solutions." },
                { time: "04:00 PM", title: "Judges Deliberation & Panel", desc: "Expert panel discussion on scaling youth-led innovation while judges deliberate." },
                { time: "05:30 PM", title: "Awards Ceremony", desc: "Announcement of the ECIC 2026 winners and funding distribution." }
              ].map((item, i) => (
                <div key={i} className="group relative grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 border-b border-white/10 py-8 transition-colors hover:bg-white/5 px-6 -mx-6 rounded-2xl">
                  <div className="font-mono text-xl text-brand-accent pt-1">
                    {item.time}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-brand-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Speakers & Judges Section */}
        <section className="py-24 bg-brand-bg">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <h3 className="font-display text-4xl font-bold text-white sm:text-5xl mb-4">
                  Featured Speakers & Judges
                </h3>
                <p className="max-w-xl text-brand-muted">
                  Industry leaders and tech pioneers evaluating the next generation of solutions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: "Godspower Olapade", role: "Founder, Eduno Tech", seed: "godspower", image: "/About/godspower.jpg", objectPosition: 'center 15%' },
                { name: "Mr Ajayi Rapheal Temitope (ART)", role: "3x startup founder, digital mentor", seed: "sarah", image: "/FeaturedSpeakers/ajayi-rapheal.jpg", objectPosition: 'center 15%' },
                { name: "Mr Wonderful Adebagbo", role: "Researcher, science graduate, and education advocate", seed: "michael", image: "/FeaturedSpeakers/wonderful.jpg", objectPosition: 'center 10%', objectScale: 1.08 }
              ].map((speaker, i) => (
                <div key={i} className="rounded-3xl border border-white/10 bg-brand-surface p-6">
                  <div className="h-48 w-full rounded-2xl overflow-hidden bg-brand-bg mb-6">
                    <img 
                      src={speaker.image || `https://picsum.photos/seed/${speaker.seed}/600/400?grayscale`} 
                      alt={speaker.name}
                      className="h-full w-full object-cover object-center opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-500"
                      style={{ objectPosition: speaker.objectPosition || 'center', transform: speaker.objectScale ? `scale(${speaker.objectScale})` : undefined }}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Mic className="h-4 w-4 text-brand-accent" />
                    <h3 className="font-display text-xl font-bold text-white">{speaker.name}</h3>
                  </div>
                  <p className="font-mono text-xs text-brand-muted uppercase tracking-wider">{speaker.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
