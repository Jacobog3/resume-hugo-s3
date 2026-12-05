import { credentialGroups } from '../lib/credentials';
import type { SiteContent } from './en';

export const es: SiteContent = {
  lang: 'es',
  nav: {
    about: 'Acerca de',
    experience: 'Experiencia',
    certifications: 'Certificaciones',
    projects: 'Proyectos',
    contact: 'Contacto',
    langSwitch: 'English',
    langSwitchTitle: 'Cambiar a inglés',
    themeToggle: 'Cambiar el tema oscuro',
    mobileMenu: 'Menú de navegación',
  },
  hero: {
    location: 'Guatemala',
    name: 'Jacobo Gonzalez',
    subtitle: 'Arquitectura AWS y DevOps.',
    description: 'Diseño plataformas en AWS y construyo con Terraform, contenedores y CI/CD la infraestructura que los equipos necesitan para operarlas.',
    cta: 'Ver proyectos',
    ctaUrl: '#projects',
    ctaSecondary: 'Ver currículum',
    ctaSecondaryUrl: 'https://www.kickresume.com/cv/3L5o80/',
    goldenJacketLabel: 'AWS Golden Jacket',
    goldenJacketSub: '12 certificaciones AWS obtenidas',
  },
  about: {
    title: 'Acerca de',
    content: `Soy ingeniero de cloud y DevOps con más de una década de experiencia práctica en infraestructura, redes y operaciones de TI.

Hoy ayudo a organizaciones a modernizarse en AWS mediante la construcción de landing zones, infraestructura como código, pipelines de CI/CD y plataformas de contenedores que sean confiables en producción y realistas para que los equipos operen.

Disfruto convertir restricciones técnicas complejas en planes de ejecución claros, mentorear a otros y construir sistemas que sigan funcionando bien después del lanzamiento. Basado en Guatemala, colaboro cómodamente con equipos distribuidos en las Américas.`,
    skillsTitle: 'Áreas principales:',
    skills: [
      'Arquitectura AWS',
      'Terraform',
      'Automatización CI/CD',
      'Contenedores y Kubernetes',
      'Migraciones Cloud',
      'Observabilidad',
      'Redes',
      'Confiabilidad de Plataformas',
    ],
  },
  experience: {
    title: 'Experiencia',
    items: [
      {
        job: 'Ingeniero Cloud y DevOps',
        company: 'Triumph Tech',
        companyUrl: 'https://www.triumphtech.com',
        date: 'Abr 2022 – Presente',
        content: [
          'Diseño e implemento infraestructura como código, pipelines de CI/CD, flujos de trabajo con contenedores y arquitecturas AWS alineadas a objetivos de negocio.',
          'Guío esfuerzos de migración con énfasis en confiabilidad, repetibilidad y simplicidad operacional.',
          'Actúo como puente técnico entre stakeholders, equipos de ingeniería y ejecución práctica.',
        ],
      },
      {
        job: 'Coordinador de Redes e Ingeniería',
        company: 'Innova Telco',
        companyUrl: 'https://innovatelco.net/',
        date: 'Jul 2021 – Abr 2022',
        content: [
          'Construí la primera iniciativa DevOps para cargas de trabajo web, migrando entornos on-prem hacia AWS, Terraform, contenedores y EKS.',
          'Mejoré la resiliencia de la plataforma y la madurez de despliegue introduciendo infraestructura como código y patrones de alta disponibilidad.',
          'Contribuí al diseño y lanzamiento de la red central MPLS utilizada para servicios L3VPN.',
        ],
      },
      {
        job: 'Ingeniero L2',
        company: 'ITS Infocom',
        companyUrl: 'https://www.itsinfocom.com',
        date: 'Sep 2019 – Nov 2020',
        content: [
          'Gestioné escalaciones, solución de problemas y coordinación entre equipos para restaurar servicios rápidamente.',
          'Investigué problemas de conectividad e infraestructura en múltiples capas del stack.',
          'Fortalecí la disciplina operacional mediante documentación, análisis de causa raíz y seguimiento continuo.',
        ],
      },
      {
        job: 'Ingeniero de Auditoría de Redes',
        company: 'Conduent',
        companyUrl: 'https://www.conduent.com/',
        date: 'Sep 2017 – Ago 2019',
        content: [
          'Revisé configuraciones, alineación de estándares, inventarios y calidad de implementación en entornos de infraestructura.',
          'Identifiqué riesgos y brechas de documentación antes de que se convirtieran en problemas de entrega o soporte.',
          'Ayudé a crear líneas base técnicas más claras para operaciones continuas y gobernanza.',
        ],
      },
      {
        job: 'Ingeniero Senior de Redes',
        company: 'Allied Global',
        companyUrl: 'https://alliedglobal.com/',
        date: 'Ene 2016 – Sep 2017',
        content: [
          'Gestioné switching, routing, WAN y trabajo de resolución de problemas en entornos de producción.',
          'Serví como punto de escalación senior para incidentes de infraestructura y planificación de implementaciones.',
          'Mantuve la conectividad alineada con el ritmo de crecimiento del negocio y la demanda operacional.',
        ],
      },
      {
        job: 'Ingeniero Pre Ventas y Post Ventas',
        company: 'Tigo',
        companyUrl: 'https://www.tigo.com.gt',
        date: 'Feb 2012 – Dic 2015',
        content: [
          'Apoyé el diseño de soluciones, planificación de implementaciones y seguimiento post-venta para clientes empresariales.',
          'Traduje necesidades comerciales en enfoques técnicos viables y expectativas de entrega.',
          'Construí una sólida base en comunicación con clientes, alcance y redes de grado operador.',
        ],
      },
    ],
  },
  education: {
    title: 'Educación',
    items: [
      {
        title: 'MBA, Minor en Finanzas',
        school: 'Universidad Francisco Marroquín',
        schoolUrl: 'https://ufm.edu',
        date: '2017 – 2018',
        gpa: '93 / 100',
        notes: ['Distinción Magna Cum Laude.'],
      },
      {
        title: 'Maestría en Tecnología de la Información',
        school: 'Universidad Galileo',
        schoolUrl: 'https://galileo.edu',
        date: '2011 – 2012',
        gpa: '92 / 100',
        notes: ['Distinción Magna Cum Laude.'],
      },
      {
        title: 'Posgrado en Seguridad de la Información',
        school: 'Universidad Galileo',
        schoolUrl: 'https://galileo.edu',
        date: '2012',
        gpa: '97 / 100',
        notes: ['Estudio avanzado en fundamentos de seguridad y protección de infraestructura aplicada.'],
      },
      {
        title: 'Ingeniería en Telecomunicaciones',
        school: 'Universidad Galileo',
        schoolUrl: 'https://galileo.edu',
        date: '2007 – 2010',
        gpa: '80 / 100',
        notes: [
          'Becado por excelencia académica.',
          'Trabajé como desarrollador junior en el sitio web de la universidad.',
        ],
      },
    ],
  },
  certifications: {
    title: 'Certificaciones e insignias',
    goldenJacketNote: 'Obtuve las 12 certificaciones AWS del portafolio Golden Jacket. Aquí también figuran las credenciales que ya vencieron.',
    credlyProfileLabel: 'Ver mi perfil de Credly',
    expiredLabel: 'Vencida',
    categories: [
      { label: 'AWS Profesional', items: credentialGroups.awsProfessional },
      { label: 'AWS Especialidad', items: credentialGroups.awsSpecialty },
      { label: 'AWS Asociado', items: credentialGroups.awsAssociate },
      { label: 'AWS Fundacional', items: credentialGroups.awsFoundational },
      { label: 'Validaciones y demostraciones de AWS', items: credentialGroups.awsValidations },
      { label: 'Insignias AWS Early Adopter', items: credentialGroups.awsEarlyAdopter },
      { label: 'Microsoft', items: credentialGroups.microsoft },
      { label: 'Cisco', items: credentialGroups.cisco },
    ],
  },
  projects: {
    title: 'Proyectos y publicaciones',
    portfolio: {
      kind: 'Caso de estudio',
      title: 'Cómo desplegué este portafolio en AWS',
      content: 'Un sitio bilingüe con Astro, despliegues automatizados, alojamiento estático en S3 y distribución con CloudFront.',
      cta: 'Leer el caso técnico',
    },
    containerGuide: {
      kind: 'Guía de arquitectura',
      title: '¿Amazon ECS o EKS?',
      content: 'Cómo evalúo la carga de trabajo, la experiencia del equipo y las responsabilidades operativas para elegir una plataforma de contenedores.',
      cta: 'Leer la guía de decisión',
    },
    servicesTitle: 'Consultoría con GuatCloud',
    items: [
      {
        title: 'Fundamentos para Migraciones Cloud',
        content: 'Landing zones, líneas base de IAM, infraestructura reutilizable y planes de lanzamiento para equipos que migran desde on-prem o configuraciones cloud ad-hoc a entornos AWS mantenibles.',
        cta: 'Ver consultoría AWS',
        ctaUrl: 'https://guatcloud.com/es/services/aws-consulting',
      },
      {
        title: 'Automatización de Plataformas y CI/CD',
        content: 'Flujos de entrega que reducen pasos manuales y ayudan a los equipos a publicar de forma consistente, desde el aprovisionamiento de infraestructura hasta el despliegue de aplicaciones.',
        cta: 'Ver automatización con Terraform',
        ctaUrl: 'https://guatcloud.com/es/services/infrastructure-as-code',
      },
    ],
  },
  contact: {
    footerConsulting: 'Consultoría AWS y DevOps en',
    footerConsultingUrl: 'https://guatcloud.com/es',
    footerBuiltWith: 'Creado con',
    footerHostedOn: 'y desplegado en AWS',
    title: 'Construyamos algo confiable',
    content: 'Si estás planificando una migración, mejorando tus fundamentos en AWS o optimizando tu automatización de entrega, me encantaría saber qué estás construyendo.',
    email: 'me@jacobogonzalez.com',
    btnName: 'Escríbeme',
    links: [
      { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/jacobog/' },
      { icon: 'github', label: 'GitHub', url: 'https://github.com/Jacobog3' },
      { icon: 'x', label: 'X', url: 'https://twitter.com/itsme_jacobo' },
    ],
  },
};
