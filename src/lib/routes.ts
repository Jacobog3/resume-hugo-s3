export const localizedRoutes = {
  home: { en: '/', es: '/es/' },
  portfolioCase: {
    en: '/projects/aws-portfolio/',
    es: '/es/projects/aws-portfolio/',
  },
} as const;

export type PageId = keyof typeof localizedRoutes;
export type Language = keyof typeof localizedRoutes.home;
