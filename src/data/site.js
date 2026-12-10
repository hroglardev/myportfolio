// Everything about you that is NOT translated lives here.
// Edit this file to change links, certifications or projects.

export const SITE_URL = 'https://lucas-cubile.vercel.app';

export const person = {
  name: 'Lucas Cubile',
  fullName: 'Lucas Martín Cubile',
  email: 'cubilelucas@gmail.com',
  location: 'Neuquén, Argentina',
  photo: '/img/lucas.webp',
  // Put your CV in /public (for example /public/cv-lucas-cubile.pdf) and set the path here.
  // While this is null, the "Download CV" button is hidden.
  cvUrl: null
};

export const links = {
  linkedin: 'https://www.linkedin.com/in/lucas-martin-cubile/',
  github: 'https://github.com/hroglardev'
};

// status: 'earned' or 'in-progress'. Add `url` with your credential link (e.g. Credly) if you have one.
export const certifications = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', status: 'earned', url: null },
  { name: 'CCNA', issuer: 'Cisco', status: 'in-progress', url: null }
];

// Skill names are not translated; group titles are (see src/i18n/ui.js).
export const skills = {
  networking: ['TCP/IP & subnetting', 'VLANs', 'VRRP', 'EtherChannel', 'Cisco IOS', 'MikroTik RouterOS'],
  systems: ['Linux', 'Docker', 'Pi-hole (self-hosted)', 'Jellyfin (self-hosted)', 'AWS fundamentals', 'Git'],
  dev: ['JavaScript / TypeScript', 'React', 'Node.js', 'SQL & MongoDB'],
  languages: ['spanish', 'english', 'italian']
};

// Older web development work, shown in the smaller "Also built" section.
export const devProjects = [
  {
    key: 'glamour',
    name: 'Glamour Glow',
    image: '/img/Glamour.webp',
    repo: 'https://github.com/hroglardev/Glamour-Glow',
    live: 'https://glamour-glow.vercel.app/'
  },
  {
    key: 'emigrando',
    name: 'Emigrando Hoy',
    image: '/img/EmigrandoHoy.webp',
    repo: 'https://github.com/hroglardev/Emigrando-Hoy',
    live: 'https://hroglardev.github.io/Emigrando-Hoy/'
  }
];
