// All translated text on the site. Each language has the same keys.
// To change a sentence, edit it here in all three languages.

export const languages = {
  en: { label: 'EN', name: 'English', path: '/' },
  es: { label: 'ES', name: 'Español', path: '/es/' },
  it: { label: 'IT', name: 'Italiano', path: '/it/' }
};

export const ui = {
  en: {
    meta: {
      title: 'Lucas Cubile | IT Support & Networking',
      description:
        'Lucas Cubile, Systems student in Neuquén, Argentina, focused on IT support and networking. Preparing for the CCNA and building a hands-on homelab. Open to remote work and relocation.'
    },
    nav: { about: 'About', skills: 'Skills', certs: 'Certifications', labs: 'Labs', contact: 'Contact' },
    theme: 'Toggle light/dark mode',
    hero: {
      status: 'status: open to work',
      where: 'Neuquén, AR · remote or relocation',
      role: 'IT Support & Networking',
      lead:
        "I'm a third-year Systems student focused on help desk and network infrastructure. I'm preparing for the CCNA and building a physical homelab to practice what I study.",
      email: 'Email me',
      cv: 'Download CV'
    },
    about: {
      title: 'About',
      p1: 'Before IT, I spent more than ten years teaching English. That taught me the part of support that is not technical: listening carefully, explaining things clearly to people who are not technical, and staying patient until the problem is actually solved.',
      p2: 'I have also built full-stack web applications with React and Node.js, so I am comfortable reading logs, configs and code when I need to find out why something is not working.',
      facts: [
        ['Studying', 'Licenciatura en Sistemas, 3rd year'],
        ['Languages', 'Spanish (native), English C2, Italian B2'],
        ['Based in', 'Neuquén, Argentina, open to remote work and relocation']
      ]
    },
    skills: {
      title: 'Skills',
      networking: 'Networking · studying for CCNA',
      systems: 'Systems & tools',
      dev: 'Development',
      languages: 'Languages',
      langNames: { spanish: 'Spanish (native)', english: 'English (C2)', italian: 'Italian (B2)' }
    },
    certs: { title: 'Certifications', earned: 'Earned', 'in-progress': 'In progress', verify: 'Verify' },
    labs: {
      title: 'Labs',
      intro: 'Hands-on projects, each written up as: the problem, what I built, and what I learned.',
      homelabTitle: 'Homelab',
      homelabStatus: 'In progress',
      homelabText:
        'A physical lab with Cisco switches and MikroTik routers to practice VLANs, VRRP and EtherChannel, alongside the self-hosted services I already run at home. Write-ups will be published here as each part is finished.',
      read: 'Read write-up'
    },
    dev: {
      title: 'Also built',
      intro: 'Earlier web development work.',
      repo: 'Code',
      live: 'Live site',
      glamour: 'Full-stack marketplace with payments, notifications, authentication and an admin panel.',
      emigrando: 'Website for an agency that helps people with migration, foreign citizenship and documentation.'
    },
    contact: {
      title: 'Contact',
      text: 'Looking for a help desk or IT support role: remote, in Neuquén, or with relocation. The fastest way to reach me is email.'
    },
    footer: 'Built with Astro, hosted on Vercel.',
    lab: { back: 'Back to home', updated: 'Updated', note: 'This write-up is in English.' }
  },

  es: {
    meta: {
      title: 'Lucas Cubile | Soporte IT y Redes',
      description:
        'Lucas Cubile, estudiante de Sistemas en Neuquén, Argentina, enfocado en soporte IT y redes. Preparando el CCNA y armando un homelab práctico. Disponible para trabajo remoto y reubicación.'
    },
    nav: { about: 'Sobre mí', skills: 'Habilidades', certs: 'Certificaciones', labs: 'Labs', contact: 'Contacto' },
    theme: 'Cambiar modo claro/oscuro',
    hero: {
      status: 'estado: buscando trabajo',
      where: 'Neuquén, AR · remoto o reubicación',
      role: 'Soporte IT y Redes',
      lead:
        'Soy estudiante de tercer año de la Licenciatura en Sistemas, enfocado en help desk e infraestructura de redes. Estoy preparando el CCNA y armando un homelab físico para practicar lo que estudio.',
      email: 'Escribime',
      cv: 'Descargar CV'
    },
    about: {
      title: 'Sobre mí',
      p1: 'Antes de IT, pasé más de diez años enseñando inglés. Ahí aprendí la parte del soporte que no es técnica: escuchar con atención, explicar con claridad a personas que no son técnicas y tener paciencia hasta que el problema queda realmente resuelto.',
      p2: 'También desarrollé aplicaciones web full-stack con React y Node.js, así que me siento cómodo leyendo logs, configuraciones y código cuando necesito entender por qué algo no funciona.',
      facts: [
        ['Estudio', 'Licenciatura en Sistemas, 3.er año'],
        ['Idiomas', 'Español (nativo), inglés C2, italiano B2'],
        ['Ubicación', 'Neuquén, Argentina, disponible para remoto y reubicación']
      ]
    },
    skills: {
      title: 'Habilidades',
      networking: 'Redes · preparando el CCNA',
      systems: 'Sistemas y herramientas',
      dev: 'Desarrollo',
      languages: 'Idiomas',
      langNames: { spanish: 'Español (nativo)', english: 'Inglés (C2)', italian: 'Italiano (B2)' }
    },
    certs: { title: 'Certificaciones', earned: 'Obtenida', 'in-progress': 'En curso', verify: 'Verificar' },
    labs: {
      title: 'Labs',
      intro: 'Proyectos prácticos, cada uno documentado así: el problema, qué armé y qué aprendí.',
      homelabTitle: 'Homelab',
      homelabStatus: 'En curso',
      homelabText:
        'Un laboratorio físico con switches Cisco y routers MikroTik para practicar VLANs, VRRP y EtherChannel, junto a los servicios self-hosted que ya tengo en casa. Voy a publicar la documentación acá a medida que termine cada parte.',
      read: 'Leer'
    },
    dev: {
      title: 'También desarrollé',
      intro: 'Trabajos anteriores de desarrollo web.',
      repo: 'Código',
      live: 'Sitio',
      glamour: 'Marketplace full-stack con pagos, notificaciones, autenticación y panel de administración.',
      emigrando: 'Sitio web para una agencia que asesora sobre migración, ciudadanías extranjeras y documentación.'
    },
    contact: {
      title: 'Contacto',
      text: 'Busco un puesto de help desk o soporte IT: remoto, en Neuquén o con reubicación. La forma más rápida de contactarme es por email.'
    },
    footer: 'Hecho con Astro, alojado en Vercel.',
    lab: { back: 'Volver al inicio', updated: 'Actualizado', note: 'Esta documentación está en inglés.' }
  },

  it: {
    meta: {
      title: 'Lucas Cubile | Supporto IT e Reti',
      description:
        "Lucas Cubile, studente di Sistemi a Neuquén, Argentina, specializzato in supporto IT e reti. In preparazione per il CCNA e al lavoro su un homelab pratico. Disponibile per lavoro da remoto e trasferimento."
    },
    nav: { about: 'Chi sono', skills: 'Competenze', certs: 'Certificazioni', labs: 'Lab', contact: 'Contatti' },
    theme: 'Cambia modalità chiara/scura',
    hero: {
      status: 'stato: in cerca di lavoro',
      where: 'Neuquén, AR · remoto o trasferimento',
      role: 'Supporto IT e Reti',
      lead:
        "Sono uno studente del terzo anno di Sistemi, concentrato su help desk e infrastruttura di rete. Mi sto preparando per il CCNA e sto costruendo un homelab fisico per mettere in pratica ciò che studio.",
      email: 'Scrivimi',
      cv: 'Scarica il CV'
    },
    about: {
      title: 'Chi sono',
      p1: "Prima dell'IT ho insegnato inglese per più di dieci anni. Lì ho imparato la parte del supporto che non è tecnica: ascoltare con attenzione, spiegare in modo chiaro a chi non è tecnico e avere pazienza finché il problema non è davvero risolto.",
      p2: 'Ho anche sviluppato applicazioni web full-stack con React e Node.js, quindi so leggere log, configurazioni e codice quando devo capire perché qualcosa non funziona.',
      facts: [
        ['Studi', 'Licenciatura en Sistemas, 3° anno'],
        ['Lingue', 'Spagnolo (madrelingua), inglese C2, italiano B2'],
        ['Sede', 'Neuquén, Argentina, disponibile da remoto e al trasferimento']
      ]
    },
    skills: {
      title: 'Competenze',
      networking: 'Reti · in preparazione per il CCNA',
      systems: 'Sistemi e strumenti',
      dev: 'Sviluppo',
      languages: 'Lingue',
      langNames: { spanish: 'Spagnolo (madrelingua)', english: 'Inglese (C2)', italian: 'Italiano (B2)' }
    },
    certs: { title: 'Certificazioni', earned: 'Ottenuta', 'in-progress': 'In corso', verify: 'Verifica' },
    labs: {
      title: 'Lab',
      intro: 'Progetti pratici, ognuno documentato così: il problema, cosa ho costruito e cosa ho imparato.',
      homelabTitle: 'Homelab',
      homelabStatus: 'In corso',
      homelabText:
        'Un laboratorio fisico con switch Cisco e router MikroTik per esercitarmi con VLAN, VRRP ed EtherChannel, insieme ai servizi self-hosted che già gestisco a casa. Pubblicherò qui la documentazione man mano che completo ogni parte.',
      read: 'Leggi'
    },
    dev: {
      title: 'Ho anche sviluppato',
      intro: 'Lavori precedenti di sviluppo web.',
      repo: 'Codice',
      live: 'Sito',
      glamour: 'Marketplace full-stack con pagamenti, notifiche, autenticazione e pannello di amministrazione.',
      emigrando: "Sito web per un'agenzia che offre consulenza su migrazione, cittadinanze estere e documentazione."
    },
    contact: {
      title: 'Contatti',
      text: "Cerco un ruolo di help desk o supporto IT: da remoto, a Neuquén o con trasferimento. Il modo più rapido per contattarmi è l'email."
    },
    footer: 'Realizzato con Astro, ospitato su Vercel.',
    lab: { back: 'Torna alla home', updated: 'Aggiornato', note: 'Questa documentazione è in inglese.' }
  }
};
