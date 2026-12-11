import { COUNSELLOR_ID, PRACTICE, SITE_ORIGIN } from '../site-routes.js';

export function organizationSchema() {
  const organization = {
    // The same entity, type and @id the hand-built pages describe.
    '@type': 'LocalBusiness',
    '@id': `${SITE_ORIGIN}/#practice`,
    name: PRACTICE.name,
    description: PRACTICE.description,
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/assets/unravel-logo.webp`,
    email: PRACTICE.email,
    priceRange: `${PRACTICE.currency} $${Math.min(...PRACTICE.sessions.map(session => session.price))}–$${Math.max(...PRACTICE.sessions.map(session => session.price))}`,
    address: { '@type': 'PostalAddress', ...PRACTICE.address },
    areaServed: { '@type': 'AdministrativeArea', name: PRACTICE.areaServed },
    founder: { '@id': COUNSELLOR_ID }
  };
  const sameAs = Object.values(PRACTICE.social);
  if (sameAs.length) organization.sameAs = sameAs;
  if (PRACTICE.knowledgeGraphMid) organization.identifier = { '@type': 'PropertyValue', propertyID: 'Google Knowledge Graph MID', value: PRACTICE.knowledgeGraphMid };
  // A telephone is asserted only once it exists in site-routes.js.
  if (PRACTICE.telephone) {
    organization.telephone = PRACTICE.telephone;
    organization.contactPoint = { '@type': 'ContactPoint', contactType: 'customer support', telephone: PRACTICE.telephone, email: PRACTICE.email, availableLanguage: 'en', areaServed: organization.areaServed };
  }
  return organization;
}
