import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Globe, Lightbulb, Users, Zap, Sparkles, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand-accent selection:text-black">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-surface via-brand-bg to-brand-bg"></div>
          
          {/* Animated accent elements */}
          <div className="absolute top-20 right-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl -z-5 animate-pulse"></div>
          <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-brand-accent/3 rounded-full blur-3xl -z-5"></div>
          
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-accent/30 bg-brand-accent/10 px-4 py-2 text-sm text-brand-accent mb-8">
                <Sparkles className="h-4 w-4" />
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
                </span>
                Transforming Education in Nigeria
              </div>
              
              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl text-balance leading-tight mb-6">
                We are building a generation that doesn't just learn —{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-accent to-white/80 animate-pulse">
                  but solves.
                </span>
              </h1>
              
              <p className="mt-6 max-w-xl text-base text-brand-muted sm:text-lg leading-8 mb-8">
                Empower young minds to identify real problems, create innovative solutions, and drive meaningful change in their communities. Technology is a mindset.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/program/ecic-2026" className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-8 py-4 text-base font-bold text-black transition-all hover:bg-white hover:shadow-lg hover:shadow-brand-accent/50 hover:scale-105">
                  Join ECIC 2026
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/partner" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-accent/50 bg-white/5 px-8 py-4 text-base font-bold text-white transition-all hover:border-brand-accent hover:bg-brand-accent/10 backdrop-blur-sm">
                  Partner With Us
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-brand-accent shrink-0" />
                  <span className="text-sm text-white">Free for schools</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-brand-accent shrink-0" />
                  <span className="text-sm text-white">Mentorship included</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-brand-accent shrink-0" />
                  <span className="text-sm text-white">Real execution</span>
                </div>
              </div>
            </div>

            {/* Impact Stats */}
            <div className="mt-24 grid grid-cols-2 gap-6 md:grid-cols-4 border-t border-white/10 pt-16">
              <div className="group p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="font-display text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-white mb-2">750+</div>
                <div className="text-sm text-brand-muted font-mono uppercase tracking-wider">Students Engaged</div>
              </div>
              <div className="group p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="font-display text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-white mb-2">15+</div>
                <div className="text-sm text-brand-muted font-mono uppercase tracking-wider">Secondary Schools</div>
              </div>
              <div className="group p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="font-display text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-white mb-2">100%</div>
                <div className="text-sm text-brand-muted font-mono uppercase tracking-wider">Real-World Execution</div>
              </div>
              <div className="group p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="font-display text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-white mb-2">₦50M</div>
                <div className="text-sm text-brand-muted font-mono uppercase tracking-wider">Funding Deployed</div>
              </div>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-24 bg-brand-surface relative border-y border-white/5">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <h2 className="font-mono text-sm font-semibold uppercase tracking-widest text-brand-accent mb-4">
                  [ Our Initiatives ]
                </h2>
                <h3 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  Flagship Programs
                </h3>
              </div>
              <p className="max-w-md text-brand-muted">
                We design and deliver programs that integrate education, technology, innovation, and community impact.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Featured Program: ECIC */}
              <Link 
                to="/program/ecic-2026" 
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-brand-bg border border-white/10 p-8 transition-all hover:border-brand-accent/50 lg:col-span-2 lg:flex-row lg:items-center lg:p-12"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
                
                <div className="relative z-10 max-w-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="rounded-full bg-brand-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
                      Flagship
                    </span>
                    <span className="font-mono text-xs text-brand-muted">
                      School-Based Innovation
                    </span>
                  </div>
                  
                  <h4 className="font-display text-4xl font-bold text-white mb-4">
                    Eduno Tech Community Innovation Challenge (ECIC)
                  </h4>
                  <p className="text-brand-muted text-lg mb-8">
                    A structured, school-based innovation program designed to train students to identify and solve real problems within their communities. Winning ideas are supported for real-world execution.
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-sm text-white">
                      <Lightbulb className="h-4 w-4 text-brand-accent" />
                      Tech Awareness
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white">
                      <Users className="h-4 w-4 text-brand-accent" />
                      Pitch Development
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white">
                      <Zap className="h-4 w-4 text-brand-accent" />
                      Post-Event Execution
                    </div>
                  </div>
                </div>
                
                <div className="relative z-10 mt-8 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-all group-hover:bg-brand-accent group-hover:border-brand-accent lg:mt-0">
                  <ArrowUpRight className="h-6 w-6 text-white group-hover:text-black transition-colors" />
                </div>
              </Link>

              {/* Other Programs */}
              <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-brand-bg border border-white/10 p-8 transition-all hover:border-white/30">
                <div>
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10">
                    <BookOpen className="h-6 w-6 text-brand-accent" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-white mb-3">
                    Edumate Platform
                  </h4>
                  <p className="text-brand-muted">
                    Our upcoming digital learning platform designed to scale our mindset-first, skill-powered approach to education across Nigeria.
                  </p>
                </div>
                <div className="mt-12 flex items-center justify-between">
                  <span className="font-mono text-xs text-brand-muted">Status: In Development</span>
                  <ArrowUpRight className="h-5 w-5 text-white/50 group-hover:text-white transition-colors" />
                </div>
              </div>

              <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-brand-bg border border-white/10 p-8 transition-all hover:border-white/30">
                <div>
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10">
                    <Globe className="h-6 w-6 text-brand-accent" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-white mb-3">
                    Pan-African Expansion
                  </h4>
                  <p className="text-brand-muted">
                    Expanding our innovation programs beyond Nigeria to build a continent-wide network of young problem solvers.
                  </p>
                </div>
                <div className="mt-12 flex items-center justify-between">
                  <span className="font-mono text-xs text-brand-muted">Status: Future Direction</span>
                  <ArrowUpRight className="h-5 w-5 text-white/50 group-hover:text-white transition-colors" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-brand-surface relative border-y border-white/5">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-white sm:text-5xl mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-brand-muted">Everything you need to know about Eduno Tech and our programs.</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  question: "What is Eduno Tech?",
                  answer: "Eduno Tech is an education and innovation-driven organization committed to raising a new generation of problem solvers by redefining how young people engage with technology and learning."
                },
                {
                  question: "Who can participate in ECIC?",
                  answer: "ECIC is designed for secondary school students. We partner with schools to bring the program directly to students in their learning environment."
                },
                {
                  question: "How does the ECIC program work?",
                  answer: "The program consists of 4 phases: Tech Awareness Seminar, Pitch Development, Grand Finale presentation, and Post-Event Execution where winning projects receive funding and mentorship."
                },
                {
                  question: "Is there funding for winning projects?",
                  answer: "Yes, winning teams receive funding, mentorship, and support to implement their solutions in real-world environments."
                },
                {
                  question: "How can schools get involved?",
                  answer: "Schools can partner with us to bring ECIC to their students. Contact our team to learn about partnership opportunities."
                }
              ].map((faq, i) => (
                <div key={i} className="rounded-2xl border border-white/10 bg-brand-bg p-6">
                  <h3 className="font-display text-lg font-bold text-white mb-3">{faq.question}</h3>
                  <p className="text-brand-muted">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* User Reviews Section */}
        <section className="py-24 bg-brand-bg relative">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-white sm:text-5xl mb-4">
                What People Are Saying
              </h2>
              <p className="text-brand-muted">Hear from students, educators, and partners who have experienced our programs.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah Johnson",
                  role: "ECIC Participant",
                  review: "ECIC completely changed how I see technology. It's not just about coding—it's about solving real problems in my community.",
                  image: "https://picsum.photos/seed/sarah/150/150?grayscale"
                },
                {
                  name: "Mr. Adebayo",
                  role: "School Principal",
                  review: "The program has transformed our students' approach to learning. They're now active creators rather than passive consumers.",
                  image: "https://picsum.photos/seed/adebayo/150/150?grayscale"
                },
                {
                  name: "Funmi Adeolu",
                  role: "Parent",
                  review: "Watching my daughter go from shy student to confident innovator has been incredible. Eduno Tech builds character and skills.",
                  image: "https://picsum.photos/seed/funmi/150/150?grayscale"
                }
              ].map((review, i) => (
                <div key={i} className="rounded-3xl border border-white/10 bg-brand-surface p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <img 
                      src={review.image} 
                      alt={review.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{review.name}</h3>
                      <p className="text-sm text-brand-muted">{review.role}</p>
                    </div>
                  </div>
                  <p className="text-brand-muted italic">"{review.review}"</p>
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
