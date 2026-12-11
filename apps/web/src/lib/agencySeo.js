export const agencyOrigin = 'https://vardhmancreativestudio.com';

export const briefChecklist = [
  { title: 'Define the business goal', text: 'Write one outcome the project should support: a qualified enquiry, a product explanation, an event registration or a consistent brand identity. Decide how you will measure that outcome before choosing a format.' },
  { title: 'Describe the audience and message', text: 'Identify who needs the work, what they already know and what they should understand next. Choose one primary message, the language and the action you want them to take.' },
  { title: 'List the deliverables', text: 'Specify each asset, its platform, dimensions, length and file format. For video, include aspect ratios, captions and voice-over needs. For websites, list pages, forms, integrations and the content owner.' },
  { title: 'Prepare source material and permissions', text: 'Collect the approved logo, brand colours, copy, product details and original images. Confirm permission to use photographs, music, footage and testimonials. Mark any facts that still need approval.' },
  { title: 'Set the schedule, budget and approvals', text: 'Work backwards from the launch date. Include time for content collection, the first draft, consolidated feedback, revisions and final checks. Name one person who can approve the work and state the budget range.' },
  { title: 'Agree on delivery and handover', text: 'Confirm whether editable source files are included, who owns accounts and domains, and what support is needed after launch. Check links, contact details, spelling, mobile layouts and export sizes before signing off.' },
];

export const agencyPages = {
  '/': {
    title: 'Vardhman Creative Studio | Creative Agency Ahmedabad',
    description: 'Video editing, graphic design, branding and website development in Ahmedabad. Explore Vardhman Creative Studio services and digital projects.',
    heading: 'Creative design, video and web services in Ahmedabad',
    introduction: 'Vardhman Creative Studio creates visual identities, video content and websites for brands, products and events.',
    sections: [
      { title: 'Creative services', text: 'Explore cinematic video production, visual identity and branding, web design and development, and creative launch campaigns.' },
      { title: 'Digital projects', text: 'Our portfolio includes Acadexa school ERP, Vardhman Flow and event websites. Explore the products and contact the studio to discuss your project.' },
    ],
  },
  '/about': {
    title: 'About Vardhman Creative Studio | Ahmedabad',
    description: 'Meet Vardhman Creative Studio, an Ahmedabad creative team working on video production, brand identity, website design and digital campaigns.',
    heading: 'About Vardhman Creative Studio',
    introduction: 'We are a creative team in Ahmedabad combining visual storytelling, design and technology.',
    sections: [
      { title: 'Our vision', text: 'We aim to connect creative art and modern technology to help brands communicate.' },
      { title: 'Our work', text: 'Our work spans visual media, website design and digital campaign workflows, with attention to detail and clear communication.' },
    ],
  },
  '/services': {
    title: 'Video, Branding & Web Design Services | Vardhman Creative Studio',
    description: 'Explore video production, graphic design, brand identity, website development and creative launch campaign services from our Ahmedabad studio.',
    heading: 'Creative services for brands and events',
    introduction: 'Plan a video, brand identity, website or launch campaign with Vardhman Creative Studio.',
    sections: [
      { title: 'Cinematic video production', text: 'Scripting, storyboarding, shoot direction, editing, visual effects and motion graphics.' },
      { title: 'Visual identity and branding', text: 'Logo design, typography, brand guides, packaging and marketing collateral.' },
      { title: 'Web design and development', text: 'Responsive websites, custom forms, lead capture and search engine optimization.' },
      { title: 'Creative launch campaigns', text: 'Event digital setup, livestream routing, social graphics and campaign copy.' },
    ],
  },
  '/project-brief-checklist': {
    title: 'Creative Project Brief Checklist & Template | Vardhman Creative Studio',
    description: 'Use this practical project brief checklist for video, branding and website projects. Download a free template to organize scope, assets, approvals and handover.',
    heading: 'A clearer brief. A smoother creative project.',
    introduction: 'Use this checklist before commissioning a video, brand identity or website. A useful brief makes the goal, scope and decisions clear enough for everyone to work from the same information.',
    sections: briefChecklist,
  },
};

export function agencySchema(path) {
  const page = agencyPages[path];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': agencyOrigin + '/#organization', name: 'Vardhman Creative Studio', url: agencyOrigin + '/', logo: agencyOrigin + '/assets/logo.png', telephone: '+91 79901 06225', email: 'vardhmancreativestudio@gmail.com' },
      { '@type': 'WebSite', '@id': agencyOrigin + '/#website', name: 'Vardhman Creative Studio', url: agencyOrigin + '/', publisher: { '@id': agencyOrigin + '/#organization' } },
      { '@type': path === '/about' ? 'AboutPage' : 'WebPage', '@id': agencyOrigin + path + '#webpage', url: agencyOrigin + path, name: page.title, description: page.description, isPartOf: { '@id': agencyOrigin + '/#website' }, about: { '@id': agencyOrigin + '/#organization' } },
    ],
  };
}
