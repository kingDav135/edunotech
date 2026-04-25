import { Mail, MapPin, Phone, Send } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand-accent selection:text-black">
      <Navbar />
      
      <main className="pt-20">
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-surface via-brand-bg to-brand-bg"></div>
          
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              {/* Contact Info */}
              <div>
                <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                  Get in Touch
                </h1>
                <p className="text-xl text-brand-muted leading-relaxed mb-12">
                  Have questions about our programs, want to partner, or just want to say hello? We'd love to hear from you.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-surface border border-white/10">
                      <Mail className="h-5 w-5 text-brand-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white">Email Us</h3>
                      <p className="mt-1 text-brand-muted">For general inquiries and partnerships.</p>
                      <a href="mailto:hello@edunotech.com" className="mt-2 inline-block text-brand-accent hover:text-white transition-colors">hello@edunotech.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-surface border border-white/10">
                      <Phone className="h-5 w-5 text-brand-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white">Call Us</h3>
                      <p className="mt-1 text-brand-muted">Mon-Fri from 9am to 5pm.</p>
                      <a href="tel:+2340000000000" className="mt-2 inline-block text-brand-accent hover:text-white transition-colors">+234 (0) 000 000 0000</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-surface border border-white/10">
                      <MapPin className="h-5 w-5 text-brand-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white">Visit Us</h3>
                      <p className="mt-1 text-brand-muted">Come say hello at our office.</p>
                      <p className="mt-2 text-brand-accent">Innovation Hub, Lagos, Nigeria</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="rounded-3xl border border-white/10 bg-brand-surface p-8 lg:p-12">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-medium text-white">First Name</label>
                      <input 
                        type="text" 
                        id="firstName" 
                        className="w-full rounded-xl border border-white/10 bg-brand-bg px-4 py-3 text-white placeholder:text-brand-muted/50 focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent"
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-medium text-white">Last Name</label>
                      <input 
                        type="text" 
                        id="lastName" 
                        className="w-full rounded-xl border border-white/10 bg-brand-bg px-4 py-3 text-white placeholder:text-brand-muted/50 focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-white">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full rounded-xl border border-white/10 bg-brand-bg px-4 py-3 text-white placeholder:text-brand-muted/50 focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-white">Subject</label>
                    <select 
                      id="subject" 
                      className="w-full rounded-xl border border-white/10 bg-brand-bg px-4 py-3 text-white focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent appearance-none"
                    >
                      <option>General Inquiry</option>
                      <option>Partnership</option>
                      <option>School Registration</option>
                      <option>Press & Media</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-white">Message</label>
                    <textarea 
                      id="message" 
                      rows={4}
                      className="w-full rounded-xl border border-white/10 bg-brand-bg px-4 py-3 text-white placeholder:text-brand-muted/50 focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent resize-none"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>
                  
                  <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-accent px-8 py-4 text-sm font-bold text-black transition-all hover:bg-white">
                    Send Message
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </form>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
