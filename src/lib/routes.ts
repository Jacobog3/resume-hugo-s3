export const localizedRoutes = {
  home: { en: '/', es: '/es/' },
  portfolioCase: {
    en: '/projects/aws-portfolio/',
    es: '/es/projects/aws-portfolio/',
  },
  containerGuide: {
    en: '/projects/ecs-vs-eks/',
    es: '/es/projects/ecs-vs-eks/',
  },
} as const;

export type PageId = keyof typeof localizedRoutes;
export type Language = keyof typeof localizedRoutes.home;
