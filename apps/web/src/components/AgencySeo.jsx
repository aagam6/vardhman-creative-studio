import React from 'react';
import { Helmet } from 'react-helmet';
import { agencyOrigin, agencyPages, agencySchema } from '@/lib/agencySeo.js';

export default function AgencySeo({ path }) {
  const page = agencyPages[path];
  return <Helmet>
    <title>{page.title}</title>
    <meta name="description" content={page.description} />
    <link rel="canonical" href={agencyOrigin + path} />
    <meta property="og:title" content={page.title} />
    <meta property="og:description" content={page.description} />
    <meta property="og:url" content={agencyOrigin + path} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Vardhman Creative Studio" />
    <meta property="og:image" content={agencyOrigin + '/assets/logo.png'} />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={page.title} />
    <meta name="twitter:description" content={page.description} />
    <meta name="twitter:image" content={agencyOrigin + '/assets/logo.png'} />
    <script type="application/ld+json">{JSON.stringify(agencySchema(path))}</script>
  </Helmet>;
}
