import { COUNSELLOR_ID, PRACTICE, SITE_ORIGIN } from '../site-routes.js';

export function organizationSchema() {
  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: PRACTICE.name,
    description: PRACTICE.description,
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/assets/unravel-logo.webp`,
    email: PRACTICE.email,
    address: { '@type': 'PostalAddress', ...PRACTICE.address },
    areaServed: { '@type': 'AdministrativeArea', name: PRACTICE.areaServed },
    founder: { '@id': COUNSELLOR_ID }
  };
  const sameAs = Object.values(PRACTICE.social);
  if (sameAs.length) organization.sameAs = sameAs;
  if (PRACTICE.knowledgeGraphMid) organization.identifier = { '@type': 'PropertyValue', propertyID: 'Google Knowledge Graph MID', value: PRACTICE.knowledgeGraphMid };
  // A telephone is asserted only once it exists in site-routes.js. LocalBusiness
  // is deliberately not emitted: Google requires a published physical address for
  // those results, and a half-populated local entity is worse than none.
  if (PRACTICE.telephone) {
    organization.telephone = PRACTICE.telephone;
    organization.contactPoint = { '@type': 'ContactPoint', contactType: 'customer support', telephone: PRACTICE.telephone, email: PRACTICE.email, availableLanguage: 'en', areaServed: organization.areaServed };
  }
  return organization;
}
