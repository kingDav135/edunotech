import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const team = [
  {
    name: "Godspower Olapade",
    role: "Founder",
    profile: "Godspower Olapade is a Computer Science student at Covenant University and the Founder of Eduno Tech, a growing education and innovation-driven initiative focused on raising a new generation of problem solvers across Africa. Driven by a deep conviction that education should go beyond theory, he builds systems that reposition technology as a mindset for solving real-world problems. He leads programs like ECIC, helping students transition from passive learners to active problem solvers.",
    seed: "godspower",
    image: "/About/godspower.jpg"
  },
  {
    name: "Progress Ajaini",
    role: "Finance/Human Resource Manager",
    profile: "Progress is the Head of Finance/Human Resource at Eduno Tech, where he focuses on building structures for growth and ensuring the smooth running of operations. He seeks to empower individuals with the right understanding and guide them in building systems for the practical application of that knowledge. Beyond operations, Progress is a musician and a creative storyteller who brings ideas to life visually leveraging AI-driven tools.",
    seed: "progress",
    image: null
  },
  {
    name: "Abraham Ifeoluwa Olatubosun",
    role: "Head of Media and Publicity / Operations",
    profile: "Known as Greatness, Abraham is a media strategist and operations lead with over six years of experience building high-impact digital systems. He drives the creation of media and content that embed innovation, technology, and a problem-solving mindset within the education system. He designs operational structures that enable ideas to move seamlessly from concept to execution with speed, clarity, and consistency.",
    seed: "abraham",
    image: "/About/greatness.jpg",
    objectPosition: "center top"
  },
  {
    name: "Damilola Adekunle",
    role: "Head of Mentorship & Program Facilitation",
    profile: "Damilola leads our mentorship and program facilitation efforts, ensuring that every student participant receives the guidance, support, and technical expertise needed to turn their community-focused ideas into executable real-world solutions.",
    seed: "damilola",
    image: "/About/damilola.jpg"
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand-accent selection:text-black">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-surface via-brand-bg to-brand-bg"></div>
          
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1">
                <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl mb-6">
                  Building a generation that solves.
                </h1>
                <p className="text-xl text-brand-muted leading-relaxed">
                  At our core, Eduno Tech exists to bridge a critical gap in the education system — the gap between knowledge acquisition and real-world application. While many students are taught what to learn, very few are trained on how to think, how to identify problems, and how to build solutions.
                </p>
              </div>
              <div className="flex-1">
                <img src="/About/about-image.jpg" alt="Building a generation that solves" className="w-full h-auto rounded-lg shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-24 bg-brand-surface">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <h2 className="font-mono text-sm font-semibold uppercase tracking-widest text-brand-accent mb-4">
                  [ Our Vision ]
                </h2>
                <p className="text-2xl text-white font-display leading-snug">
                  To build a generation of young people who see problems as opportunities and take responsibility for creating solutions that transform their communities and the world.
                </p>
              </div>
              <div>
                <h2 className="font-mono text-sm font-semibold uppercase tracking-widest text-brand-accent mb-4">
                  [ Our Mission ]
                </h2>
                <ul className="space-y-4 text-brand-muted text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-brand-accent mt-1">01.</span>
                    Identify real-world problems
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-accent mt-1">02.</span>
                    Think critically and creatively
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-accent mt-1">03.</span>
                    Design and implement practical solutions
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-accent mt-1">04.</span>
                    Become responsible innovators and leaders
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 bg-brand-bg">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-16">
              <h2 className="font-display text-4xl font-bold text-white sm:text-5xl mb-4">
                Meet the Team
              </h2>
              <p className="max-w-2xl text-brand-muted text-lg">
                The minds behind Eduno Tech, dedicated to redefining education through technology, innovation, and problem-solving.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
              {team.map((member, index) => (
                <div key={index} className="flex flex-col sm:flex-row gap-8 group">
                  <div className="shrink-0">
                    <div className="h-32 w-32 rounded-full overflow-hidden border border-white/10 bg-brand-surface relative">
                      <div className="absolute inset-0 bg-brand-accent mix-blend-overlay opacity-20 group-hover:opacity-0 transition-opacity z-10"></div>
                      <img 
                        src={member.image || `https://picsum.photos/seed/${member.seed}/400/400?grayscale`} 
                        alt={member.name}
                        className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        style={{ objectPosition: member.objectPosition || 'center' }}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white mb-1">{member.name}</h3>
                    <div className="font-mono text-xs text-brand-accent uppercase tracking-wider mb-4">
                      {member.role}
                    </div>
                    <p className="text-brand-muted text-sm leading-relaxed">
                      {member.profile}
                    </p>
                  </div>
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
