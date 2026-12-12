import React from 'react';
import { Helmet } from 'react-helmet';
import { ArrowLeft, Clock, Mail, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contactConfig } from '@/lib/contactConfig';
import PageTransition from '@/components/PageTransition.jsx';
import AgencyNavbar from '@/components/AgencyNavbar.jsx';
import FooterSection from '@/components/FooterSection.jsx';

const sections = [
  {
    title: '1. Scope of this policy',
    body: 'This policy explains how Vardhman Creative Studio handles information when you visit vardhmancreativestudio.com, contact the studio, or enquire about a creative service. A programme, event, or application form may show its own privacy notice at the point where you provide information. That notice explains the information and uses specific to that activity.',
  },
  {
    title: '2. Information you choose to provide',
    body: 'A project enquiry may include your name and email address, and may also include a phone number, the service and budget range you select, and your project description. If you contact us directly by email, phone, or WhatsApp, we receive the details you choose to share in that conversation.',
  },
  {
    title: '3. How the enquiry form works',
    body: 'The website form creates a pre-filled WhatsApp message and opens WhatsApp for you. It does not submit the enquiry to a Vardhman Creative Studio website database. The details are included in the WhatsApp link used to pre-fill the message; WhatsApp handles that link and any message under its own terms and privacy policy. The message is delivered only if you choose to press Send in WhatsApp.',
  },
  {
    title: '4. Website analytics and cookies',
    body: 'Google Analytics is used to understand visits to public website pages. The site limits analytics fields to approved page and campaign information; it does not intentionally send enquiry form values, names, phone numbers, booking references, pass numbers, or private pass links to analytics. Analytics on the Updhan programme pages is enabled only after the page’s analytics choice is granted. Private and administrator pages are excluded. Google Analytics may use cookies or browser and device identifiers. You can manage cookies in your browser settings.',
  },
  {
    title: '5. How information is used',
    body: 'We use information you provide to answer your enquiry, discuss scope and pricing, prepare a proposal, coordinate work, provide requested services and deliverables, and handle follow-up or support. We use limited website analytics to understand public page use and improve the site. We do not use a project enquiry to add you to an unsolicited marketing list.',
  },
  {
    title: '6. Service providers and sharing',
    body: 'Information may be handled by service providers that help operate the website, measure public website traffic, or deliver a communication service you choose to use. For example, the contact form opens WhatsApp with the message you prepared. We do not sell personal information. We may also disclose information when needed to protect the service, respond to a lawful request, or meet an applicable legal obligation.',
  },
  {
    title: '7. Retention and security',
    body: 'We keep enquiry and service information for as long as it is reasonably needed to respond, provide the requested work, maintain business records, resolve a dispute, or meet an applicable legal obligation. Retention for an event or application is described in that activity’s own notice. We use reasonable safeguards for information we control, but no website or electronic transmission can be guaranteed completely secure.',
  },
  {
    title: '8. Your requests and policy updates',
    body: 'You can contact us to ask about information you have shared with the studio or to request correction or deletion. We may need to confirm your identity and may retain information where a business or legal record must be kept. We will update this page if our information practices change. The date below shows the latest revision.',
  },
];

export default function AgencyPrivacyPolicyPage() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-purple-500/30 selection:text-purple-200">
        <Helmet>
          <title>Privacy Policy | Vardhman Creative Studio</title>
          <meta name="description" content="Read how Vardhman Creative Studio handles website visits and creative project enquiries, including WhatsApp contact and analytics." />
          <link rel="canonical" href="https://vardhmancreativestudio.com/privacy-policy" />
        </Helmet>
        <AgencyNavbar />
        <main className="relative px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(168,85,247,0.07),transparent_42%)]" />
          <div className="relative mx-auto max-w-4xl">
            <Link to="/" className="mb-7 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white">
              <ArrowLeft className="h-4 w-4" /> Back to Vardhman Creative Studio
            </Link>
            <header className="mb-8 overflow-hidden rounded-3xl border border-white/10 bg-[#070d19]/90 p-7 shadow-2xl sm:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-400/10 text-purple-300">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-purple-300">Vardhman Creative Studio · Ahmedabad, Gujarat, India</p>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">Privacy Policy</h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                A clear guide to information shared through our website and creative project enquiries.
              </p>
              <p className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-gray-400">
                <Clock className="h-4 w-4" aria-hidden="true" /> Last updated: 12 December 2026
              </p>
            </header>
            <div className="rounded-3xl border border-white/10 bg-[#070d19]/75 p-6 shadow-xl sm:p-10">
              <div className="space-y-8">
                {sections.map((section, index) => (
                  <React.Fragment key={section.title}>
                    {index > 0 && <hr className="border-white/10" />}
                    <section>
                      <h2 className="text-lg font-semibold text-white sm:text-xl">{section.title}</h2>
                      <p className="mt-3 text-sm leading-7 text-gray-300 sm:text-base">{section.body}</p>
                    </section>
                  </React.Fragment>
                ))}
              </div>
              <section className="mt-9 border-t border-white/10 pt-8" aria-labelledby="privacy-contact-heading">
                <h2 id="privacy-contact-heading" className="text-lg font-semibold text-white sm:text-xl">Contact us about privacy</h2>
                <p className="mt-3 text-sm leading-7 text-gray-300">For a privacy question or request, contact Vardhman Creative Studio using either channel below.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <a href={'mailto:' + contactConfig.supportEmail} className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-gray-200 transition hover:border-purple-400/40 hover:bg-white/[0.06]">
                    <Mail className="h-5 w-5 shrink-0 text-purple-300" aria-hidden="true" />
                    <span className="break-all">{contactConfig.supportEmail}</span>
                  </a>
                  <a href={'tel:' + contactConfig.contactPhone.replace(/\s+/g, '')} className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-gray-200 transition hover:border-purple-400/40 hover:bg-white/[0.06]">
                    <Phone className="h-5 w-5 shrink-0 text-purple-300" aria-hidden="true" />
                    <span>{contactConfig.contactPhone}</span>
                  </a>
                </div>
              </section>
            </div>
          </div>
        </main>
        <FooterSection />
      </div>
    </PageTransition>
  );
}
