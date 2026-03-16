/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Cloud, 
  Cpu, 
  ShieldCheck, 
  Terminal, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X,
  ChevronRight,
  Github,
  Linkedin,
  Mail
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => setFormStatus('success'), 1000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2 group">
            <div className={`w-8 h-8 rounded bg-brand-accent flex items-center justify-center text-white font-bold transition-transform group-hover:scale-110`}>
              P
            </div>
            <span className={`text-xl font-bold tracking-tight ${!scrolled && 'text-white'} transition-colors`}>
              PGDT
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-accent ${
                  scrolled ? 'text-brand-primary' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                scrolled 
                  ? 'bg-brand-primary text-white hover:bg-brand-primary/90' 
                  : 'bg-white text-brand-primary hover:bg-white/90'
              }`}
            >
              Consultation
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className={`md:hidden p-2 ${scrolled ? 'text-brand-primary' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium text-brand-primary hover:text-brand-accent"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative bg-brand-dark pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-accent/5 to-transparent pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
                  Reliable cloud infrastructure, engineered for the real world.
                </h1>
                <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                  PGDT helps you design, build, and operate pragmatic Azure and hybrid environments—secure, observable, and automated from day one.
                </p>
                
                <ul className="space-y-4 mb-10">
                  {[
                    "Cost-aware Azure and hybrid architectures.",
                    "Automation-first: Terraform, CI/CD, GitOps.",
                    "Hands-on troubleshooting and incident reduction."
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 className="text-brand-accent" size={20} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-4">
                  <a 
                    href="#contact" 
                    className="px-8 py-4 bg-brand-accent text-white rounded-lg font-bold hover:bg-brand-accent/90 transition-all flex items-center gap-2"
                  >
                    Schedule a consultation <ArrowRight size={18} />
                  </a>
                  <a 
                    href="#services" 
                    className="px-8 py-4 border border-slate-700 text-white rounded-lg font-bold hover:bg-slate-800 transition-all"
                  >
                    View capabilities
                  </a>
                </div>
              </motion.div>

              {/* Hero Visual - Code/Architecture Panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="hidden md:block"
              >
                <div className="glass-panel rounded-xl p-1 shadow-2xl">
                  <div className="bg-slate-900/80 rounded-lg overflow-hidden border border-slate-800">
                    <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-800">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                      </div>
                      <span className="text-xs text-slate-500 font-mono ml-2">main.tf — pgdt-azure-lz</span>
                    </div>
                    <div className="p-6 font-mono text-sm leading-relaxed">
                      <div className="code-line text-brand-accent">resource "azurerm_resource_group" "main" &#123;</div>
                      <div className="code-line pl-4 text-slate-300">name     = "rg-prod-connectivity"</div>
                      <div className="code-line pl-4 text-slate-300">location = "West Europe"</div>
                      <div className="code-line text-brand-accent">&#125;</div>
                      <div className="code-line mt-4 text-brand-accent">module "vnet_hub" &#123;</div>
                      <div className="code-line pl-4 text-slate-400">source = "./modules/network"</div>
                      <div className="code-line pl-4 text-slate-300">address_space = ["10.0.0.0/16"]</div>
                      <div className="code-line pl-4 text-slate-300">subnets = &#123;</div>
                      <div className="code-line pl-8 text-slate-300">gateway = "10.0.1.0/24"</div>
                      <div className="code-line pl-8 text-slate-300">firewall = "10.0.2.0/24"</div>
                      <div className="code-line pl-4 text-slate-300">&#125;</div>
                      <div className="code-line text-brand-accent">&#125;</div>
                      <div className="code-line mt-4 text-slate-500 italic"># Infrastructure as Code: Reliable, Repeatable, Pragmatic.</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-16">
              <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-4">Services</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-brand-primary mb-6">
                Expertise focused on reliability and craftsmanship.
              </h3>
              <p className="text-lg text-brand-secondary">
                PGDT focuses on a small, deep set of services around cloud infrastructure, automation, and operations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Cloud Architecture & Migration",
                  icon: <Cloud className="text-brand-accent" />,
                  desc: "Azure, hybrid, landing zones, network topology, and security boundaries.",
                  bullets: [
                    "Design or review Azure landing zones and hub-spoke networks",
                    "Plan phased migrations with minimal downtime",
                    "Align architecture with compliance and security requirements"
                  ]
                },
                {
                  title: "Infrastructure as Code & Automation",
                  icon: <Terminal className="text-brand-accent" />,
                  desc: "Terraform, pipelines, and Git-based workflows for repeatable environments.",
                  bullets: [
                    "Terraform modules for repeatable environments",
                    "CI/CD pipelines for infra changes and application releases",
                    "Guardrails: policy-as-code, approvals, drift detection"
                  ]
                },
                {
                  title: "Kubernetes & Platform Engineering",
                  icon: <Cpu className="text-brand-accent" />,
                  desc: "AKS and container-based platforms designed for scale and observability.",
                  bullets: [
                    "AKS cluster design, upgrades, and cost-conscious sizing",
                    "Ingress, certificates, and traffic management",
                    "Logging, metrics, and alerting wired into your tools"
                  ]
                },
                {
                  title: "Operations, Reliability & Advisory",
                  icon: <ShieldCheck className="text-brand-accent" />,
                  desc: "Troubleshooting, observability, and long-term guidance for engineering leaders.",
                  bullets: [
                    "Incident investigation and root cause analysis",
                    "Performance and cost optimization reviews",
                    "On-demand technical advisory for engineering leadership"
                  ]
                }
              ].map((service, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all"
                >
                  <div className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center mb-6">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                  <p className="text-brand-secondary mb-6 leading-relaxed">{service.desc}</p>
                  <ul className="space-y-3">
                    {service.bullets.map((bullet, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-brand-primary">
                        <ChevronRight size={16} className="text-brand-accent mt-0.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How We Work (Process) */}
        <section id="process" className="py-24 bg-brand-light">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-4">How We Work</h2>
              <h3 className="text-3xl font-bold text-brand-primary">A pragmatic approach to delivery.</h3>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Understand", desc: "We start with a focused discovery session to map your current architecture, constraints, and goals." },
                { step: "02", title: "Design", desc: "We propose a pragmatic architecture and delivery plan—no huge rewrites, just clear steps and trade-offs." },
                { step: "03", title: "Implement", desc: "We work with your team to roll out infrastructure, automation, and observability incrementally." },
                { step: "04", title: "Support", desc: "We stay available for reviews, troubleshooting, and mentoring as your platform evolves." }
              ].map((item, i) => (
                <div key={i} className="relative step-item">
                  <div className="mb-6 flex items-center">
                    <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold relative z-10 step-line">
                      {item.step}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                  <p className="text-brand-secondary leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expertise & Stack */}
        <section id="expertise" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-4">Expertise & Stack</h2>
                <h3 className="text-3xl font-bold text-brand-primary mb-6">Battle-tested tools for modern infrastructure.</h3>
                <p className="text-lg text-brand-secondary leading-relaxed mb-8">
                  PGDT is rooted in hands-on engineering. We prefer well-understood, battle-tested tools, with clear documentation and a path to automation.
                </p>
                <div className="p-6 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="italic text-brand-primary font-medium">
                    "Infrastructure should be boring and reliable. We choose tools that allow you to sleep better at night."
                  </p>
                </div>
              </div>

              <div className="grid gap-8">
                {[
                  { category: "Cloud & Platforms", items: ["Microsoft Azure", "Hybrid networking", "Azure AD / Entra ID"] },
                  { category: "Infrastructure & Automation", items: ["Terraform", "Bicep", "Azure DevOps", "GitHub Actions", "CI/CD"] },
                  { category: "Containers & Orchestration", items: ["AKS", "Docker", "Ingress controllers", "Certificates & TLS"] },
                  { category: "Observability & Operations", items: ["Metrics & logging", "Dashboards & alerts", "Incident response"] },
                  { category: "Security & Governance", items: ["Network security groups", "Policy-as-code", "Least-privilege access"] }
                ].map((cat, i) => (
                  <div key={i}>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">{cat.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map((item, j) => (
                        <span key={j} className="px-3 py-1.5 bg-slate-100 text-brand-primary text-sm font-medium rounded-md border border-slate-200">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Selected Use Cases */}
        <section id="work" className="py-24 bg-brand-light">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-4">Selected Use Cases</h2>
              <h3 className="text-3xl font-bold text-brand-primary">Real-world outcomes.</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  label: "SaaS startup — Azure migration",
                  problem: "A growing SaaS product was running on a fragile mix of VMs and manual deployments.",
                  outcome: "We designed a hub-spoke Azure landing zone, introduced Terraform and automated deployments, **reducing release time from days to under an hour**."
                },
                {
                  label: "Retail company — AKS platform",
                  problem: "A retail business needed a stable platform for multiple backend services with rolling updates.",
                  outcome: "We deployed AKS with blue-green releases, centralized logging, and dashboards, **improving deployment reliability and visibility** across teams."
                },
                {
                  label: "SMB — Cost and reliability review",
                  problem: "A small business faced rising cloud bills and recurring outages.",
                  outcome: "We performed an infrastructure review, right-sized resources, hardened monitoring and backup policies, and **helped cut monthly costs while improving uptime**."
                }
              ].map((caseStudy, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                  <span className="text-xs font-bold text-brand-accent uppercase tracking-wider mb-4">{caseStudy.label}</span>
                  <p className="text-brand-primary font-medium mb-4">{caseStudy.problem}</p>
                  <p className="text-brand-secondary text-sm leading-relaxed mt-auto" dangerouslySetInnerHTML={{ 
                    __html: caseStudy.outcome.replace(/\*\*(.*?)\*\*/g, '<strong class="text-brand-primary">$1</strong>') 
                  }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About PGDT */}
        <section id="about" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-4xl">
              <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-4">About PGDT</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-brand-primary mb-8 leading-tight">
                Senior, hands-on consulting for teams that value maintainability.
              </h3>
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6 text-lg text-brand-secondary leading-relaxed">
                  <p>
                    PGDT is a boutique cloud and IT consulting practice focused on infrastructure, automation, and operations. We bring hands-on experience from real-world platforms—Azure, Kubernetes, hybrid networks—and invest heavily in documentation so your team stays in control after each engagement.
                  </p>
                  <p>
                    We prefer collaborating closely with in-house teams, not replacing them. Our goal is to leave your infrastructure better than we found it, with clear artifacts and a team that understands how to operate it.
                  </p>
                </div>
                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                  <h4 className="font-bold mb-6 text-brand-primary">What clients appreciate</h4>
                  <ul className="space-y-4">
                    {[
                      "Direct access to senior engineers",
                      "No oversized teams or hidden agendas",
                      "Clear, written recommendations and artifacts",
                      "Focus on long-term maintainability"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-brand-primary font-medium">
                        <CheckCircle2 className="text-brand-accent" size={18} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-brand-primary text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-4">Let's talk</h2>
                <h3 className="text-4xl font-bold mb-6">Ready to engineer for reliability?</h3>
                <p className="text-slate-400 text-lg mb-10">
                  If you need a pragmatic partner for your cloud and infrastructure work, let's start with a short conversation.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                      <Mail className="text-brand-accent" size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Email us</p>
                      <p className="text-lg font-medium">hello@pgdt.io</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                      <Linkedin className="text-brand-accent" size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Connect</p>
                      <p className="text-lg font-medium">linkedin.com/company/pgdt</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 md:p-10 text-brand-primary shadow-2xl">
                {formStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h4 className="text-2xl font-bold mb-2">Message Sent</h4>
                    <p className="text-brand-secondary">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                    <button 
                      onClick={() => setFormStatus('idle')}
                      className="mt-8 text-brand-accent font-bold hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Name</label>
                        <input 
                          required 
                          type="text" 
                          placeholder="Jane Doe"
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Company</label>
                        <input 
                          type="text" 
                          placeholder="Acme Corp"
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Email</label>
                      <input 
                        required 
                        type="email" 
                        placeholder="jane@acme.com"
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">What do you need help with?</label>
                      <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all bg-white">
                        <option>Cloud architecture / migration</option>
                        <option>Infrastructure as Code / automation</option>
                        <option>Kubernetes / AKS</option>
                        <option>Operations / troubleshooting</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Project Context</label>
                      <textarea 
                        required 
                        rows={4}
                        placeholder="Tell us about your current situation and needs..."
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all resize-none"
                      />
                    </div>
                    <button 
                      disabled={formStatus === 'submitting'}
                      className="w-full py-4 bg-brand-accent text-white rounded-lg font-bold hover:bg-brand-accent/90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {formStatus === 'submitting' ? 'Sending...' : 'Send message'}
                      <ArrowRight size={18} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 bg-slate-50 border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-brand-primary flex items-center justify-center text-white text-xs font-bold">
                P
              </div>
              <span className="font-bold tracking-tight text-brand-primary">PGDT</span>
              <span className="text-slate-400 mx-2">|</span>
              <span className="text-sm text-brand-secondary">Pragmatic Cloud & IT Engineering.</span>
            </div>
            
            <div className="flex items-center gap-8 text-sm font-medium text-brand-secondary">
              <a href="#" className="hover:text-brand-accent transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-brand-accent transition-colors">Email</a>
              <a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a>
            </div>

            <div className="text-sm text-slate-400">
              © {new Date().getFullYear()} PGDT. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
