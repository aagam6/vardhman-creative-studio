import React from 'react';
import { Link } from 'react-router-dom';
import AgencyNavbar from '@/components/AgencyNavbar.jsx';
import FooterSection from '@/components/FooterSection.jsx';
import AgencySeo from '@/components/AgencySeo.jsx';
import { agencyPages } from '@/lib/agencySeo.js';

export default function BriefChecklistPage() {
  const page = agencyPages['/project-brief-checklist'];
  return <div className="min-h-screen bg-background text-foreground">
    <AgencySeo path="/project-brief-checklist" />
    <AgencyNavbar />
    <main className="max-w-4xl mx-auto px-5 pt-36 pb-24">
      <p className="text-purple-300 text-sm uppercase tracking-widest mb-5">Studio resources</p>
      <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-7">{page.heading}</h1>
      <p className="text-lg text-muted-foreground leading-relaxed mb-8">{page.introduction}</p>
      <a href="/creative-project-brief-template.md" download className="inline-block rounded-full bg-purple-500 px-6 py-3 text-white font-semibold hover:bg-purple-600">Download the free brief template</a>
      <div className="space-y-6 my-14">{page.sections.map((section, index) => <section key={section.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <p className="text-purple-300 text-sm mb-3">STEP {index + 1}</p>
        <h2 className="text-2xl font-semibold mb-4">{section.title}</h2>
        <p className="text-muted-foreground leading-relaxed">{section.text}</p>
      </section>)}</div>
      <section className="border-t border-white/10 pt-8">
        <h2 className="text-2xl font-semibold mb-4">Turn the brief into a conversation</h2>
        <p className="text-muted-foreground leading-relaxed mb-5">A brief is a starting point. Review open questions with your creative partner before agreeing on scope, price and the launch date.</p>
        <Link to="/services" className="text-purple-300 underline underline-offset-4 mr-6">Explore our services</Link>
        <Link to="/#contact" className="text-purple-300 underline underline-offset-4">Discuss your project</Link>
      </section>
    </main>
    <FooterSection />
  </div>;
}
