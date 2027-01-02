import { pagesOf } from '@marketplace/core/kinds/feature';

/** Questions and small games for a child. An agent makes them. */
export const routes = pagesOf({ domain: 'learning/exercises' }, [
  {
    page: 'own',
    name: 'exercises',
    title: 'Exercises',
    signedIn: true,
    load: async () =>
      (await import('@marketplace/learning/exercises/feature-exercises'))
        .ExercisesPage,
  },
  {
    page: 'own',
    name: 'exercise',
    title: 'Exercise',
    needsId: true,
    signedIn: true,
    load: async () =>
      (await import('@marketplace/learning/exercises/feature-exercise'))
        .ExercisePage,
  },
  {
    // For whoever has the link, on a device that nobody signs in on.
    page: 'own',
    name: 'play',
    title: 'Play',
    needsId: true,
    isAlone: true,
    load: async () =>
      (await import('@marketplace/learning/exercises/feature-play')).PlayPage,
  },
]);
