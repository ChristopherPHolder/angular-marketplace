import type { InEveryLanguage } from './languages';

type Section = readonly [heading: string, text: string];

/** What editors write. `{what}` is several of what is sold, `{city}` a city. */
export interface GuideWords {
  /** Goes with every sort of goods. */
  readonly articles: readonly (readonly [
    title: string,
    kind: 'article' | 'checklist' | 'video',
    topic: string,
  ])[];
  /** Makes a second article of the same sort another one. */
  readonly visit: string;
  readonly summary: string;
  readonly sections: readonly Section[];
  /** What events are called: things, places, services, and what has events of its own. */
  readonly events: Readonly<
    Record<
      'thing' | 'place' | 'service' | 'music' | 'art' | 'learning',
      readonly string[]
    >
  >;
  readonly eventTopic: string;
  readonly eventSummary: string;
  readonly eventSections: readonly Section[];
  readonly venue: string;
}

export const GUIDE_WORDS: InEveryLanguage<GuideWords> = {
  en: {
    articles: [
      ['How to choose {what}', 'article', 'Buying'],
      ['Ten questions about {what} before you say yes', 'checklist', 'Buying'],
      ['What {what} cost, and why', 'article', 'Prices'],
      ['{what} in pictures: what to show', 'video', 'Selling'],
      ['Five mistakes with {what}', 'article', 'Buying'],
      ['Offering {what} without stress', 'checklist', 'Selling'],
    ],
    visit: '{title}: a visit to {city}',
    summary: 'What to look at, what to ask and when to walk away.',
    sections: [
      [
        'Start with what you need',
        'Write down what it has to do, and what would only be nice. It keeps you calm when something shiny comes along.',
      ],
      [
        'Look closely',
        'Ask for a picture of the part you are unsure about. Somebody with nothing to hide sends it the same day.',
      ],
      [
        'Agree on everything in writing',
        'Price, day and place. A short message is enough, and both of you can find it again.',
      ],
    ],
    events: {
      thing: [
        'Sunday market in {city}: {what} and coffee',
        'Open house in {city}: {what} up close',
        'Live from {city}: your questions about {what}',
        'After work in {city}: {what} to see and try',
        'Swap day in {city}: bring one, take one',
      ],
      place: [
        'Open doors in {city}: ten {what} in one afternoon',
        'Buying or renting? An evening of answers in {city}',
        'New in {city}: meet the neighbours',
        'Live from {city}: your questions about {what}',
        'A walk through {city}: {what} and their stories',
      ],
      service: [
        'Open evening in {city}: ask what you like',
        'Do-it-yourself day in {city}',
        'Live from {city}: your questions about {what}',
        'Who does what in {city}? A get-together',
        'Breakfast in {city}: who works here',
      ],
      music: [
        'Late set in {city}: four bands, one stage',
        'First night of the season in {city}',
        'Open rehearsal in {city}: bring a friend',
        '{city} sings: the big open stage',
        'Records and tea: listening together in {city}',
      ],
      art: [
        'Viewing day in {city}: before the hammer falls',
        'Drawing by lamplight in {city}',
        'Studio visits: meet the painters of {city}',
        '{city} after dark: galleries open until midnight',
        'What is it worth? Valuation day in {city}',
      ],
      learning: [
        'Open day in {city}: sit in on a lesson',
        'First loaf, first stitch: try-out day in {city}',
        'What we made: end-of-course show in {city}',
        'Ask the teachers: an evening in {city}',
        'Bring something broken: repair café in {city}',
      ],
    },
    eventTopic: 'Events',
    eventSummary:
      'Come by, look around and ask what you always wanted to know. Admission is free.',
    eventSections: [
      [
        'What happens',
        'We open the doors half an hour before the start. After a short welcome there is plenty of time to look and talk.',
      ],
      [
        'Good to know',
        'You don’t need to know anything beforehand. The entrance has no steps, and children are welcome.',
      ],
    ],
    venue: 'The Green Door, {city}',
  },
  de: {
    articles: [
      ['{what}: So wählen Sie richtig', 'article', 'Kaufen'],
      ['{what}: zehn Fragen, bevor Sie zusagen', 'checklist', 'Kaufen'],
      ['Was {what} kosten, und warum', 'article', 'Preise'],
      ['{what} im Bild: Das sollte zu sehen sein', 'video', 'Verkaufen'],
      ['{what}: fünf Fehler, die sich vermeiden lassen', 'article', 'Kaufen'],
      ['{what} anbieten, ganz ohne Stress', 'checklist', 'Verkaufen'],
    ],
    visit: '{title} – zu Besuch in {city}',
    summary:
      'Worauf Sie achten, was Sie fragen und wann Sie besser weitersuchen.',
    sections: [
      [
        'Am Anfang steht, was Sie brauchen',
        'Schreiben Sie auf, was unbedingt sein muss und was nur schön wäre. Das hilft, wenn etwas Glänzendes dazwischenkommt.',
      ],
      [
        'Genau hinsehen',
        'Bitten Sie um ein Bild von der Stelle, bei der Sie unsicher sind. Wer nichts zu verbergen hat, schickt es noch am selben Tag.',
      ],
      [
        'Alles schriftlich festhalten',
        'Preis, Tag und Ort. Eine kurze Nachricht genügt, und beide finden sie wieder.',
      ],
    ],
    events: {
      thing: [
        'Sonntagsmarkt in {city}: {what} und Kaffee',
        'Offenes Haus in {city}: {what} aus der Nähe',
        'Live aus {city}: Ihre Fragen zum Thema {what}',
        'Feierabend in {city}: {what} ansehen und ausprobieren',
        'Tauschtag in {city}: eins bringen, eins mitnehmen',
      ],
      place: [
        'Offene Türen in {city}: zehn {what} an einem Nachmittag',
        'Kaufen oder mieten? Ein Abend voller Antworten in {city}',
        'Neu in {city}: die Nachbarschaft kennenlernen',
        'Live aus {city}: Ihre Fragen zum Thema {what}',
        'Spaziergang durch {city}: {what} und ihre Geschichten',
      ],
      service: [
        'Offener Abend in {city}: Fragen Sie, was Sie möchten',
        'Selbermachtag in {city}',
        'Live aus {city}: Ihre Fragen zum Thema {what}',
        'Wer macht was in {city}? Ein Treffen',
        'Frühstück in {city}: Wer arbeitet hier?',
      ],
      music: [
        'Spätkonzert in {city}: vier Bands, eine Bühne',
        'Saisoneröffnung in {city}',
        'Offene Probe in {city}: Bringen Sie jemanden mit',
        '{city} singt: die große offene Bühne',
        'Platten und Tee: gemeinsam hören in {city}',
      ],
      art: [
        'Besichtigungstag in {city}: bevor der Hammer fällt',
        'Zeichnen bei Lampenlicht in {city}',
        'Atelierbesuche: Malerei aus {city}',
        '{city} nach Einbruch der Dunkelheit: Galerien bis Mitternacht offen',
        'Was ist es wert? Schätztag in {city}',
      ],
      learning: [
        'Tag der offenen Tür in {city}: eine Stunde mitmachen',
        'Erstes Brot, erste Naht: Schnuppertag in {city}',
        'Selbst gemacht: Abschlussausstellung in {city}',
        'Fragen an die Lehrenden: ein Abend in {city}',
        'Bringen Sie etwas Kaputtes mit: Reparaturcafé in {city}',
      ],
    },
    eventTopic: 'Veranstaltungen',
    eventSummary:
      'Kommen Sie vorbei, sehen Sie sich um und fragen Sie, was Sie schon immer wissen wollten. Der Eintritt ist frei.',
    eventSections: [
      [
        'So läuft es ab',
        'Einlass ist eine halbe Stunde vor Beginn. Nach einer kurzen Begrüßung bleibt viel Zeit zum Schauen und Reden.',
      ],
      [
        'Gut zu wissen',
        'Vorkenntnisse brauchen Sie nicht. Der Eingang ist stufenlos, und Kinder sind willkommen.',
      ],
    ],
    venue: 'Zur Grünen Tür, {city}',
  },
  es: {
    articles: [
      ['Cómo elegir {what}', 'article', 'Comprar'],
      [
        'Diez preguntas sobre {what} antes de decir que sí',
        'checklist',
        'Comprar',
      ],
      ['{what}: cuánto cuestan y por qué', 'article', 'Precios'],
      ['Fotos de {what}: qué enseñar', 'video', 'Vender'],
      ['Cinco errores con {what}', 'article', 'Comprar'],
      ['Ofrecer {what} sin estrés', 'checklist', 'Vender'],
    ],
    visit: '{title}: de visita en {city}',
    summary: 'En qué fijarte, qué preguntar y cuándo seguir buscando.',
    sections: [
      [
        'Empieza por lo que necesitas',
        'Apunta lo imprescindible y lo que solo estaría bien. Ayuda a mantener la calma cuando aparece algo que brilla.',
      ],
      [
        'Mira de cerca',
        'Pide una foto de la parte que te haga dudar. Quien no tiene nada que esconder la manda el mismo día.',
      ],
      [
        'Todo por escrito',
        'Precio, día y lugar. Basta un mensaje corto, y así siempre se puede volver a encontrar.',
      ],
    ],
    events: {
      thing: [
        'Mercado del domingo en {city}: {what} y café',
        'Puertas abiertas en {city}: {what} de cerca',
        'En directo desde {city}: tus preguntas sobre {what}',
        'Al salir del trabajo en {city}: {what} para ver y probar',
        'Día del trueque en {city}: trae algo, llévate algo',
      ],
      place: [
        'Puertas abiertas en {city}: diez {what} en una tarde',
        '¿Comprar o alquilar? Una tarde de respuestas en {city}',
        'Recién llegados a {city}: conoce a tu vecindario',
        'En directo desde {city}: tus preguntas sobre {what}',
        'Paseo por {city}: {what} con historia',
      ],
      service: [
        'Tarde abierta en {city}: pregunta lo que quieras',
        'Día del hazlo tú mismo en {city}',
        'En directo desde {city}: tus preguntas sobre {what}',
        '¿Quién hace qué en {city}? Un encuentro',
        'Desayuno en {city}: ¿quién trabaja aquí?',
      ],
      music: [
        'Concierto de noche en {city}: cuatro grupos, un escenario',
        'Primera noche de la temporada en {city}',
        'Ensayo abierto en {city}: trae compañía',
        '{city} canta: el gran escenario abierto',
        'Vinilos y té: escuchar en compañía en {city}',
      ],
      art: [
        'Día de visita en {city}: antes de que caiga el martillo',
        'Dibujar a la luz de una lámpara en {city}',
        'De taller en taller: la pintura de {city}',
        '{city} de noche: galerías abiertas hasta las doce',
        '¿Cuánto vale? Día de tasación en {city}',
      ],
      learning: [
        'Puertas abiertas en {city}: prueba una clase',
        'Primer pan, primera costura: día de prueba en {city}',
        'Hecho en clase: exposición de fin de curso en {city}',
        'Pregunta al profesorado: una tarde en {city}',
        'Trae algo roto: café de reparación en {city}',
      ],
    },
    eventTopic: 'Eventos',
    eventSummary:
      'Pásate, mira con calma y pregunta lo que siempre quisiste saber. La entrada es gratuita.',
    eventSections: [
      [
        'Cómo será',
        'Abrimos media hora antes. Tras una breve bienvenida queda mucho tiempo para mirar y conversar.',
      ],
      [
        'Conviene saber',
        'No hace falta saber nada de antemano. La entrada no tiene escalones y la infancia es bienvenida.',
      ],
    ],
    venue: 'La Puerta Verde, {city}',
  },
};
