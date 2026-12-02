export const SITE = 'https://softwaredefidelizacion.com';
export const NOMBRE = 'CRM sin Rodeos';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»; en rutas anidadas, el último tramo).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '').split('/').pop() || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=softwaredefidelizacion.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/elige-tu-crm/', label: 'Elige tu CRM' },
  { href: '/que-es-un-crm/', label: 'Qué es un CRM' },
  { href: '/crm-gratis/', label: 'CRM gratis' },
  { href: '/glosario-crm/', label: 'Glosario' },
];

export const GUIAS = [
  { href: '/que-es-un-crm/', t: 'Qué es un CRM', d: 'Para qué sirve, qué tipos hay y cuándo no lo necesitas.' },
  { href: '/crm-gratis/', t: 'CRM gratis', d: 'Qué suelen limitar los planes gratis y cómo detectarlo antes de registrarte.' },
  { href: '/crm-en-espanol/', t: 'CRM en español', d: 'Soporte, idioma y factura local: qué revisar de verdad.' },
  { href: '/crm-para-pequenas-empresas/', t: 'CRM para pequeñas empresas', d: 'Cuándo vale la pena y cómo elegir sin pagar de más.' },
  { href: '/crm-vs-tarjeta-de-lealtad/', t: 'CRM o tarjeta de lealtad', d: 'Para un negocio de mostrador: qué resuelve cada uno.' },
  { href: '/glosario-crm/', t: 'Glosario de CRM', d: 'Las palabras del vendedor, traducidas.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { n: string; t: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.n, text: s.t })),
});
