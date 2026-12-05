import { credentialGroups } from '../lib/credentials';

export const en = {
  lang: 'en',
  nav: {
    about: 'About',
    experience: 'Experience',
    certifications: 'Certifications',
    projects: 'Projects',
    contact: 'Contact',
    langSwitch: 'Español',
    langSwitchTitle: 'Switch to Spanish',
    themeToggle: 'Toggle dark mode',
    mobileMenu: 'Navigation menu',
  },
  hero: {
    greeting: 'Cloud Architecture & DevOps from Guatemala',
    name: 'Jacobo Gonzalez',
    subtitle: 'I design resilient AWS platforms and delivery pipelines that help teams ship with confidence.',
    description: 'I work across cloud architecture, automation, and infrastructure delivery with a strong networking foundation. My focus is building systems that are scalable, practical to operate, and clear for teams to own after launch.',
    badges: ['10+ years in infrastructure', 'AWS architecture & Terraform', 'DevOps + networking depth'],
    cta: 'View projects',
    ctaUrl: '#projects',
    ctaSecondary: 'View résumé',
    ctaSecondaryUrl: 'https://www.kickresume.com/cv/3L5o80/',
    goldenJacketLabel: 'AWS Golden Jacket',
    goldenJacketSub: 'Earned all 12 AWS certifications in the AWS Golden Jacket portfolio.',
  },
  about: {
    title: 'About',
    content: `I am a cloud and DevOps engineer with more than a decade of hands-on experience across infrastructure, networking, and IT operations.

Today I help organizations modernize on AWS by shaping landing zones, infrastructure as code, CI/CD pipelines, and container platforms that are reliable in production and realistic for teams to operate.

I enjoy turning messy technical constraints into clear execution plans, mentoring others, and building systems that keep working well after launch. Based in Guatemala, I collaborate comfortably with distributed teams across the Americas.`,
    skillsTitle: 'Core areas I work in:',
    skills: [
      'AWS Architecture',
      'Terraform',
      'CI/CD Automation',
      'Containers & Kubernetes',
      'Cloud Migrations',
      'Observability',
      'Networking',
      'Platform Reliability',
    ],
  },
  experience: {
    title: 'Experience',
    items: [
      {
        job: 'Cloud & DevOps Engineer',
        company: 'Triumph Tech',
        companyUrl: 'https://www.triumphtech.com',
        date: 'Apr 2022 – Present',
        content: [
          'Design and implement infrastructure as code, CI/CD pipelines, container workflows, and AWS architectures aligned to business goals.',
          'Guide migration efforts with an emphasis on reliability, repeatability, and operational simplicity.',
          'Act as a technical bridge between stakeholders, engineering teams, and practical execution.',
        ],
      },
      {
        job: 'Network & Engineering Coordinator',
        company: 'Innova Telco',
        companyUrl: 'https://innovatelco.net/',
        date: 'Jul 2021 – Apr 2022',
        content: [
          'Built the first DevOps initiative for web workloads, moving on-prem environments toward AWS, Terraform, containers, and EKS.',
          'Improved platform resilience and deployment maturity by introducing infrastructure as code and highly available patterns.',
          'Contributed to the design and rollout of the MPLS core network used for L3VPN services.',
        ],
      },
      {
        job: 'L2 Engineer',
        company: 'ITS Infocom',
        companyUrl: 'https://www.itsinfocom.com',
        date: 'Sep 2019 – Nov 2020',
        content: [
          'Handled escalations, troubleshooting, and cross-team coordination to restore services quickly.',
          'Investigated connectivity and infrastructure issues across multiple layers of the stack.',
          'Strengthened operational discipline through documentation, root cause analysis, and continuous follow-through.',
        ],
      },
      {
        job: 'Network Audit Engineer',
        company: 'Conduent',
        companyUrl: 'https://www.conduent.com/',
        date: 'Sep 2017 – Aug 2019',
        content: [
          'Reviewed configurations, standards alignment, inventories, and implementation quality across infrastructure environments.',
          'Identified risks and documentation gaps before they became delivery or support problems.',
          'Helped create clearer technical baselines for ongoing operations and governance.',
        ],
      },
      {
        job: 'Senior Network Engineer',
        company: 'Allied Global',
        companyUrl: 'https://alliedglobal.com/',
        date: 'Jan 2016 – Sep 2017',
        content: [
          'Managed switching, routing, WAN, and troubleshooting work across production environments.',
          'Served as a senior escalation point for infrastructure incidents and implementation planning.',
          'Helped keep connectivity aligned with the pace of business growth and operational demand.',
        ],
      },
      {
        job: 'Pre Sales and Post Sales Engineer',
        company: 'Tigo',
        companyUrl: 'https://www.tigo.com.gt',
        date: 'Feb 2012 – Dec 2015',
        content: [
          'Supported solution design, implementation planning, and post-sales follow-through for business customers.',
          'Translated commercial needs into viable technical approaches and delivery expectations.',
          'Built a strong foundation in customer communication, scoping, and carrier-grade networking.',
        ],
      },
    ],
  },
  education: {
    title: 'Education',
    items: [
      {
        title: 'MBA, Minor in Finance',
        school: 'Universidad Francisco Marroquín',
        schoolUrl: 'https://ufm.edu',
        date: '2017 – 2018',
        gpa: '93 / 100',
        notes: ['Magna Cum Laude distinction.'],
      },
      {
        title: "Master's in Information Technology",
        school: 'Universidad Galileo',
        schoolUrl: 'https://galileo.edu',
        date: '2011 – 2012',
        gpa: '92 / 100',
        notes: ['Magna Cum Laude distinction.'],
      },
      {
        title: 'Postgraduate Studies in Information Security',
        school: 'Universidad Galileo',
        schoolUrl: 'https://galileo.edu',
        date: '2012',
        gpa: '97 / 100',
        notes: ['Advanced study focused on security fundamentals and applied infrastructure protection.'],
      },
      {
        title: 'BSc in Telecommunications Engineering',
        school: 'Universidad Galileo',
        schoolUrl: 'https://galileo.edu',
        date: '2007 – 2010',
        gpa: '80 / 100',
        notes: [
          'Earned an academic scholarship for excellence.',
          'Worked as a junior developer on the university website.',
        ],
      },
    ],
  },
  certifications: {
    title: 'Certifications and badges',
    goldenJacketNote: 'I earned all 12 AWS certifications in the Golden Jacket portfolio. This section also records credentials that have since expired.',
    credlyProfileLabel: 'View my Credly profile',
    expiredLabel: 'Expired',
    categories: [
      { label: 'AWS Professional', items: credentialGroups.awsProfessional },
      { label: 'AWS Specialty', items: credentialGroups.awsSpecialty },
      { label: 'AWS Associate', items: credentialGroups.awsAssociate },
      { label: 'AWS Foundational', items: credentialGroups.awsFoundational },
      { label: 'AWS Skill Validations and Demonstrations', items: credentialGroups.awsValidations },
      { label: 'AWS Early Adopter Badges', items: credentialGroups.awsEarlyAdopter },
      { label: 'Microsoft', items: credentialGroups.microsoft },
      { label: 'Cisco', items: credentialGroups.cisco },
    ],
  },
  projects: {
    title: 'What I Deliver',
    items: [
      {
        title: 'Cloud Migration Foundations',
        badges: ['AWS', 'Landing Zones', 'IaC'],
        content: 'Landing zones, IAM baselines, reusable infrastructure, and rollout paths for teams moving from on-prem or ad-hoc cloud setups into maintainable AWS environments.',
        cta: 'Explore AWS consulting',
        ctaUrl: 'https://guatcloud.com/en/services/aws-consulting',
      },
      {
        title: 'Platform Automation & CI/CD',
        badges: ['Terraform', 'Pipelines', 'Containers'],
        content: 'Delivery workflows that reduce manual steps and help teams ship consistently, from infrastructure provisioning to application deployment and ongoing operations.',
        cta: 'Explore DevOps services',
        ctaUrl: 'https://guatcloud.com/en/services/infrastructure-as-code',
      },
      {
        title: 'This Portfolio on AWS',
        badges: ['Astro', 'S3', 'Route 53', 'GitHub Actions'],
        content: 'A lightweight personal site deployed as static infrastructure with automated delivery and global distribution.',
        cta: 'Read the case study',
        ctaUrl: '/projects/aws-portfolio/',
      },
    ],
  },
  contact: {
    footerBuiltWith: 'Built with',
    footerHostedOn: 'and deployed on AWS',
    title: "Let's build something reliable",
    content: "If you're planning a migration, improving your AWS foundations, or tightening delivery automation, I'd be happy to hear what you're building.",
    email: 'me@jacobogonzalez.com',
    btnName: 'Email me',
    links: [
      { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/jacobog/' },
      { icon: 'github', label: 'GitHub', url: 'https://github.com/Jacobog3' },
    ],
  },
};

export type SiteContent = typeof en;
