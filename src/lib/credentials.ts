type Credential = {
  id: string;
  title: string;
  image: string;
  issuedOn: string;
  expiresOn?: string;
};

// Public badge details from https://www.credly.com/users/jacobog/badges.
export const credentialGroups = {
  awsProfessional: [
    {
      id: 'fe03d8a2-cae3-4a12-8938-480574991dbc',
      title: 'AWS Certified Solutions Architect – Professional',
      image: '/images/certs/aws-sap.png',
      issuedOn: '2022-10-27',
      expiresOn: '2025-10-27',
    },
    {
      id: 'b6111895-dd5c-4f98-94a2-eda4dd03e445',
      title: 'AWS Certified DevOps Engineer – Professional',
      image: '/images/certs/aws-devops-pro.png',
      issuedOn: '2024-01-25',
      expiresOn: '2027-01-25',
    },
  ],
  awsSpecialty: [
    {
      id: 'eee986f6-b685-46a3-8bee-2e007cbaf3dc',
      title: 'AWS Certified Advanced Networking – Specialty',
      image: '/images/certs/aws-ans.png',
      issuedOn: '2022-06-30',
      expiresOn: '2025-06-30',
    },
    {
      id: '40145801-6a77-4201-b47e-cfcba19c7cd9',
      title: 'AWS Certified Security – Specialty',
      image: '/images/certs/aws-security.png',
      issuedOn: '2024-10-27',
      expiresOn: '2027-10-27',
    },
    {
      id: '32de43d3-1e2d-4cd6-9bcf-1d98b103655a',
      title: 'AWS Certified Machine Learning – Specialty',
      image: '/images/certs/aws-ml-specialty.png',
      issuedOn: '2025-03-06',
      expiresOn: '2028-03-06',
    },
  ],
  awsAssociate: [
    {
      id: '77fbcfc3-e1bb-472e-a2d0-e429b26f533d',
      title: 'AWS Certified Solutions Architect – Associate',
      image: '/images/certs/aws-saa.png',
      issuedOn: '2021-05-20',
      expiresOn: '2025-10-27',
    },
    {
      id: 'e750befa-4a45-4f57-994a-6d3a241ea1aa',
      title: 'AWS Certified Developer – Associate',
      image: '/images/certs/aws-developer.png',
      issuedOn: '2023-11-09',
      expiresOn: '2027-01-25',
    },
    {
      id: 'd0a09e00-d3c7-4404-a1e0-6eeee9acbef1',
      title: 'AWS Certified SysOps Administrator – Associate',
      image: '/images/certs/aws-sysops.png',
      issuedOn: '2024-08-01',
      expiresOn: '2027-08-01',
    },
    {
      id: '09914c4f-fcd4-4d5f-9eab-641d2bf8e9c3',
      title: 'AWS Certified Data Engineer – Associate',
      image: '/images/certs/aws-data-engineer.png',
      issuedOn: '2025-03-25',
      expiresOn: '2028-03-25',
    },
    {
      id: 'b6bdcdfa-c543-41f1-8815-25592149be6f',
      title: 'AWS Certified Machine Learning Engineer – Associate',
      image: '/images/certs/aws-ml-engineer.png',
      issuedOn: '2025-01-29',
      expiresOn: '2028-01-29',
    },
  ],
  awsFoundational: [
    {
      id: 'cc992dc1-e202-4b36-80fe-f9c300ff4a44',
      title: 'AWS Certified Cloud Practitioner',
      image: '/images/certs/aws-cloud-practitioner.png',
      issuedOn: '2020-12-16',
      expiresOn: '2028-03-25',
    },
    {
      id: '11222e2a-50ac-4237-b780-99cde561cf70',
      title: 'AWS Certified AI Practitioner',
      image: '/images/certs/aws-ai-practitioner.png',
      issuedOn: '2024-10-06',
      expiresOn: '2028-01-29',
    },
  ],
  awsValidations: [
    {
      id: '7da8a466-b3db-495b-ac74-2f6e07eaa7d1',
      title: 'AWS Partner: Forward Deployed Engineer (FDE) - Validated',
      image: '/images/certs/aws-partner-fde.png',
      issuedOn: '2026-12-01',
      expiresOn: '2027-12-01',
    },
    {
      id: '51ed84b0-6481-4ade-8ffc-bdf7599bb281',
      title: 'AWS Agentic AI Demonstrated',
      image: '/images/certs/aws-agentic-ai.png',
      issuedOn: '2026-11-30',
      expiresOn: '2027-11-30',
    },
    {
      id: '5e19d86c-02f1-44f1-b0ff-4dfaf6c747f7',
      title: 'AWS Databases for Agentic AI Demonstrated',
      image: '/images/certs/aws-databases-agentic-ai.png',
      issuedOn: '2026-11-30',
      expiresOn: '2027-11-30',
    },
    {
      id: 'afac682c-e8d5-4e4c-8192-37d5a4189abe',
      title: 'AWS Data Lakehouse Demonstrated',
      image: '/images/certs/aws-data-lakehouse.png',
      issuedOn: '2026-11-30',
      expiresOn: '2027-11-30',
    },
  ],
  awsEarlyAdopter: [
    {
      id: '72dc7cae-8cf6-4c2d-9685-26e8c4f09bba',
      title: 'AWS Certified Machine Learning Engineer - Associate Early Adopter',
      image: '/images/certs/aws-ml-engineer-early-adopter.png',
      issuedOn: '2025-01-29',
    },
    {
      id: '58e3e427-e0af-4965-aced-78fd2ed15e0c',
      title: 'AWS Certified AI Practitioner Early Adopter',
      image: '/images/certs/aws-ai-practitioner-early-adopter.png',
      issuedOn: '2024-10-06',
    },
  ],
  microsoft: [
    {
      id: '630305a6-83c6-4f48-870f-c852784b5eb6',
      title: 'Microsoft Certified: Azure Fundamentals',
      image: '/images/certs/azure-fundamentals.png',
      issuedOn: '2020-06-19',
    },
  ],
  cisco: [
    {
      id: '236b07cd-350f-4039-ae88-05115bb9220d',
      title: 'Cisco Certified Network Professional Enterprise (CCNP Enterprise)',
      image: '/images/certs/ccnp.png',
      issuedOn: '2018-11-07',
      expiresOn: '2023-02-07',
    },
    {
      id: '8f2b0b05-880a-4c2d-9f1b-a4a61dcccf18',
      title: 'Cisco Certified Network Professional Routing and Switching (CCNP Routing and Switching)',
      image: '/images/certs/ccnp-routing-switching.png',
      issuedOn: '2018-11-07',
      expiresOn: '2023-02-07',
    },
    {
      id: 'cf3a7fea-d36c-47bd-9554-744dcdbd15ec',
      title: 'Cisco Certified Specialist - Service Provider Core',
      image: '/images/certs/cisco-service-provider-core.png',
      issuedOn: '2019-08-07',
      expiresOn: '2023-02-07',
    },
    {
      id: 'd94a7ad9-1106-4048-a7ac-ec9f413d40de',
      title: 'Cisco Certified Specialist - Enterprise Advanced Infrastructure',
      image: '/images/certs/cisco-enterprise-advanced-infrastructure.png',
      issuedOn: '2018-11-07',
      expiresOn: '2023-02-07',
    },
    {
      id: 'f3241462-f440-4aa0-a0b1-207fe5c05439',
      title: 'Cisco Certified Specialist - Enterprise Core',
      image: '/images/certs/cisco-enterprise-core.png',
      issuedOn: '2018-10-22',
      expiresOn: '2023-02-07',
    },
    {
      id: 'a9771bd0-01f8-4233-b3e0-40ff40bf66e2',
      title: 'CCNA',
      image: '/images/certs/ccna.png',
      issuedOn: '2016-09-08',
      expiresOn: '2023-02-07',
    },
    {
      id: '670699c5-df05-427e-a4b1-5ab5d5f56ab6',
      title: 'Cisco Certified Network Associate Routing and Switching (CCNA Routing and Switching)',
      image: '/images/certs/ccna-routing-switching.png',
      issuedOn: '2016-09-08',
      expiresOn: '2023-02-07',
    },
    {
      id: 'f2b0ad15-0b92-46d9-b317-b716a612fe33',
      title: 'Cisco Certified Network Associate Routing and Switching (CCNA Routing and Switching)',
      image: '/images/certs/ccna-routing-switching.png',
      issuedOn: '2012-07-19',
      expiresOn: '2015-07-19',
    },
    {
      id: 'ee8ea956-069f-400f-9dbc-902daf03b4c6',
      title: 'Understanding of Cisco Network Devices',
      image: '/images/certs/cisco-network-devices.png',
      issuedOn: '2020-02-23',
    },
  ],
} satisfies Record<string, Credential[]>;
