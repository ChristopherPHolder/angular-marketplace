import type { FormQuestion } from '@marketplace/core/forms/util';
import type { Said } from './say';

type Settings = Omit<
  FormQuestion,
  'name' | 'label' | 'type' | 'options' | 'ends' | 'page' | 'help'
>;
export interface QuestionWords {
  readonly name: string;
  readonly type: FormQuestion['type'];
  readonly label: Said;
  readonly options?: readonly (readonly [value: string, label: Said])[];
  readonly ends?: readonly [Said, Said];
  readonly page?: Said;
  readonly help?: Said;
  readonly settings?: Settings;
}
export interface FormWords {
  readonly kind: 'form' | 'survey' | 'poll' | 'content-type';
  readonly name: Said;
  readonly intro?: Said;
  readonly button: Said;
  readonly thanks: Said;
  /** How many people answered. */
  readonly answers: number;
  readonly questions: readonly QuestionWords[];
}

const SEND: Said = ['Send', 'Abschicken', 'Enviar'];
const THANKS: Said = [
  'Thank you! We read every answer.',
  'Danke! Wir lesen jede Antwort.',
  '¡Gracias! Leemos todas las respuestas.',
];
const NAME: QuestionWords = {
  name: 'name',
  type: 'text',
  label: ['Your name', 'Dein Name', 'Tu nombre'],
  settings: { required: true },
};
const EMAIL: QuestionWords = {
  name: 'email',
  type: 'email',
  label: ['Email', 'E-Mail', 'Correo electrónico'],
  settings: { required: true },
};
const NEVER_ALWAYS = [
  ['Not at all', 'Gar nicht', 'Nada'],
  ['Very much', 'Sehr', 'Muchísimo'],
] as const satisfies readonly [Said, Said];
const YES = { value: 'yes' };

export const FORM_WORDS: readonly FormWords[] = [
  {
    kind: 'form',
    answers: 14,
    button: SEND,
    name: ['Get in touch', 'Schreib uns', 'Escríbenos'],
    intro: [
      'We answer within a day.',
      'Wir antworten innerhalb eines Tages.',
      'Contestamos en un día.',
    ],
    thanks: [
      'Got it. You hear from us tomorrow at the latest.',
      'Angekommen. Spätestens morgen hörst du von uns.',
      'Recibido. Te contestamos mañana como muy tarde.',
    ],
    questions: [
      {
        name: 'about',
        type: 'choice',
        label: ['What is it about?', 'Worum geht es?', '¿De qué se trata?'],
        settings: { required: true },
        options: [
          ['order', ['An order', 'Eine Bestellung', 'Un pedido']],
          ['listing', ['Something for sale', 'Ein Angebot', 'Un anuncio']],
          ['other', ['Something else', 'Etwas anderes', 'Otra cosa']],
        ],
      },
      {
        name: 'order',
        type: 'text',
        label: ['Order number', 'Bestellnummer', 'Número de pedido'],
        help: ['It starts with H.', 'Sie beginnt mit H.', 'Empieza por H.'],
        settings: { when: { question: 'about', is: 'is', value: 'order' } },
      },
      {
        name: 'message',
        type: 'long-text',
        label: ['Your message', 'Deine Nachricht', 'Tu mensaje'],
        settings: { required: true },
      },
      {
        ...NAME,
        page: [
          'How we reach you',
          'Wie wir dich erreichen',
          'Cómo contactarte',
        ],
      },
      EMAIL,
      {
        name: 'call',
        type: 'yes-no',
        label: [
          'Call me instead',
          'Ruft mich lieber an',
          'Prefiero que me llamen',
        ],
      },
      {
        name: 'phone',
        type: 'phone',
        label: ['Phone', 'Telefon', 'Teléfono'],
        settings: {
          required: true,
          when: { question: 'call', is: 'is', ...YES },
        },
      },
    ],
  },
  {
    kind: 'survey',
    answers: 64,
    button: [
      'Send my answers',
      'Antworten abschicken',
      'Enviar mis respuestas',
    ],
    thanks: THANKS,
    name: [
      'How was your order?',
      'Wie war deine Bestellung?',
      '¿Qué tal tu pedido?',
    ],
    intro: [
      'Six questions, two minutes.',
      'Sechs Fragen, zwei Minuten.',
      'Seis preguntas, dos minutos.',
    ],
    questions: [
      {
        name: 'recommend',
        type: 'scale',
        label: [
          'Would you recommend us to a friend?',
          'Würdest du uns weiterempfehlen?',
          '¿Nos recomendarías a un amigo?',
        ],
        ends: NEVER_ALWAYS,
        settings: { required: true, min: 0, max: 10 },
      },
      {
        name: 'missing',
        type: 'long-text',
        label: [
          'What went wrong?',
          'Was ist schiefgegangen?',
          '¿Qué salió mal?',
        ],
        settings: {
          when: { question: 'recommend', is: 'less-than', value: '7' },
        },
      },
      {
        name: 'arrived',
        type: 'choice',
        label: ['When did it arrive?', 'Wann kam es an?', '¿Cuándo llegó?'],
        options: [
          [
            'early',
            [
              'Earlier than promised',
              'Früher als versprochen',
              'Antes de lo prometido',
            ],
          ],
          ['on-time', ['On the day', 'Am genannten Tag', 'El día previsto']],
          ['late', ['Too late', 'Zu spät', 'Tarde']],
        ],
      },
      {
        name: 'liked',
        type: 'choices',
        label: [
          'What did you like?',
          'Was hat dir gefallen?',
          '¿Qué te gustó?',
        ],
        options: [
          ['price', ['The price', 'Der Preis', 'El precio']],
          ['choice', ['The choice', 'Die Auswahl', 'La variedad']],
          ['packaging', ['The packaging', 'Die Verpackung', 'El embalaje']],
          ['people', ['The people', 'Die Menschen', 'Las personas']],
        ],
      },
      {
        name: 'matters',
        type: 'ranking',
        label: [
          'What matters most to you?',
          'Was ist dir am wichtigsten?',
          '¿Qué te importa más?',
        ],
        options: [
          ['price', ['Price', 'Preis', 'Precio']],
          ['speed', ['Speed', 'Tempo', 'Rapidez']],
          ['advice', ['Advice', 'Beratung', 'Asesoramiento']],
          ['nature', ['Nature', 'Umwelt', 'Medio ambiente']],
        ],
      },
      {
        name: 'more',
        type: 'long-text',
        label: ['Anything else?', 'Noch etwas?', '¿Algo más?'],
      },
    ],
  },
  {
    kind: 'survey',
    answers: 38,
    button: [
      'Send my answers',
      'Antworten abschicken',
      'Enviar mis respuestas',
    ],
    thanks: THANKS,
    name: [
      'How is it to sell here?',
      'Wie verkauft es sich hier?',
      '¿Qué tal es vender aquí?',
    ],
    intro: [
      'For everybody who sold something this year.',
      'Für alle, die in diesem Jahr etwas verkauft haben.',
      'Para quienes han vendido algo este año.',
    ],
    questions: [
      {
        name: 'effort',
        type: 'scale',
        label: [
          'How easy is it to put something online?',
          'Wie leicht ist es, etwas einzustellen?',
          '¿Es fácil publicar algo?',
        ],
        ends: NEVER_ALWAYS,
        settings: { required: true, min: 1, max: 5 },
      },
      {
        name: 'hours',
        type: 'number',
        label: [
          'Hours a week you spend on it',
          'Stunden pro Woche, die du dafür brauchst',
          'Horas a la semana que le dedicas',
        ],
        settings: { min: 0, max: 80 },
      },
      {
        name: 'payout',
        type: 'yes-no',
        label: [
          'The money arrives when I expect it',
          'Das Geld kommt, wann ich es erwarte',
          'El dinero llega cuando lo espero',
        ],
      },
      {
        name: 'wish',
        type: 'choices',
        label: [
          'What should we build next?',
          'Was sollen wir als Nächstes bauen?',
          '¿Qué deberíamos hacer ahora?',
        ],
        options: [
          [
            'labels',
            [
              'Labels for many parcels',
              'Etiketten für viele Pakete',
              'Etiquetas para muchos paquetes',
            ],
          ],
          ['numbers', ['Better numbers', 'Bessere Zahlen', 'Mejores cifras']],
          [
            'team',
            [
              'Several people in one shop',
              'Mehrere Leute in einem Shop',
              'Varias personas en una tienda',
            ],
          ],
        ],
      },
      {
        name: 'why',
        type: 'long-text',
        label: ['Why that?', 'Warum das?', '¿Por qué?'],
        settings: { when: { question: 'wish', is: 'answered' } },
      },
    ],
  },
  {
    kind: 'poll',
    answers: 46,
    button: ['Vote', 'Abstimmen', 'Votar'],
    thanks: [
      'Thank you! We tell you how it ended.',
      'Danke! Wir sagen dir, wie es ausging.',
      '¡Gracias! Te contaremos el resultado.',
    ],
    name: [
      'Which day for the market?',
      'Welcher Tag für den Markt?',
      '¿Qué día hacemos el mercado?',
    ],
    questions: [
      {
        name: 'day',
        type: 'choice',
        label: [
          'When do you have time?',
          'Wann hast du Zeit?',
          '¿Cuándo tienes tiempo?',
        ],
        settings: { required: true },
        options: [
          [
            'friday',
            ['Friday evening', 'Freitagabend', 'Viernes por la tarde'],
          ],
          ['saturday', ['Saturday', 'Samstag', 'Sábado']],
          ['sunday', ['Sunday', 'Sonntag', 'Domingo']],
        ],
      },
    ],
  },
  {
    kind: 'form',
    answers: 12,
    button: ['Save my chair', 'Stuhl sichern', 'Reservar mi silla'],
    thanks: [
      'One chair is yours.',
      'Ein Stuhl gehört dir.',
      'Una silla es tuya.',
    ],
    name: [
      'Sign up for the evening',
      'Zum Abend anmelden',
      'Apúntate a la charla',
    ],
    intro: [
      'There are forty chairs.',
      'Es gibt vierzig Stühle.',
      'Hay cuarenta sillas.',
    ],
    questions: [
      NAME,
      EMAIL,
      {
        name: 'guests',
        type: 'number',
        label: [
          'How many of you are coming?',
          'Wie viele kommen mit?',
          '¿Cuántos venís?',
        ],
        settings: { required: true, min: 1, max: 4 },
      },
      {
        name: 'food',
        type: 'choices',
        label: ['What do you eat?', 'Was esst ihr?', '¿Qué coméis?'],
        options: [
          ['everything', ['Everything', 'Alles', 'De todo']],
          ['vegetarian', ['Vegetarian', 'Vegetarisch', 'Vegetariano']],
          ['vegan', ['Vegan', 'Vegan', 'Vegano']],
        ],
      },
    ],
  },
  {
    kind: 'form',
    answers: 8,
    button: ['Apply', 'Bewerben', 'Presentarme'],
    thanks: [
      'Thank you! Expect a call this week.',
      'Danke! Diese Woche rufen wir an.',
      '¡Gracias! Te llamamos esta semana.',
    ],
    name: ['Work with us', 'Bewirb dich', 'Trabaja con nosotros'],
    intro: [
      'Three sentences are enough.',
      'Drei Sätze genügen.',
      'Bastan tres frases.',
    ],
    questions: [
      NAME,
      EMAIL,
      {
        name: 'start',
        type: 'date',
        label: [
          'When could you start?',
          'Wann könntest du anfangen?',
          '¿Cuándo podrías empezar?',
        ],
        page: ['About you', 'Über dich', 'Sobre ti'],
      },
      {
        name: 'licence',
        type: 'yes-no',
        label: [
          'I can drive a van',
          'Ich darf einen Transporter fahren',
          'Puedo conducir una furgoneta',
        ],
      },
      {
        name: 'like',
        type: 'long-text',
        label: [
          'What do you like doing?',
          'Was machst du gern?',
          '¿Qué te gusta hacer?',
        ],
        settings: { required: true },
      },
    ],
  },
  {
    kind: 'survey',
    answers: 0,
    button: SEND,
    thanks: THANKS,
    name: ['Why are you leaving?', 'Warum gehst du?', '¿Por qué te vas?'],
    questions: [
      {
        name: 'reason',
        type: 'choice',
        label: [
          'The main reason',
          'Der wichtigste Grund',
          'El motivo principal',
        ],
        settings: { required: true },
        options: [
          [
            'unused',
            [
              'I don’t need it any more',
              'Ich brauche es nicht mehr',
              'Ya no lo necesito',
            ],
          ],
          [
            'mail',
            [
              'Too many messages',
              'Zu viele Nachrichten',
              'Demasiados mensajes',
            ],
          ],
          [
            'trust',
            ['Something happened', 'Es ist etwas passiert', 'Pasó algo'],
          ],
        ],
      },
      {
        name: 'what',
        type: 'long-text',
        label: ['What happened?', 'Was ist passiert?', '¿Qué pasó?'],
        settings: { when: { question: 'reason', is: 'is', value: 'trust' } },
      },
      {
        name: 'back',
        type: 'scale',
        label: [
          'Would you come back?',
          'Würdest du wiederkommen?',
          '¿Volverías?',
        ],
        ends: NEVER_ALWAYS,
        settings: { min: 0, max: 10 },
      },
    ],
  },
  {
    kind: 'content-type',
    answers: 0,
    button: SEND,
    thanks: THANKS,
    name: ['Recipe', 'Rezept', 'Receta'],
    questions: [
      {
        name: 'dish',
        type: 'text',
        label: ['Dish', 'Gericht', 'Plato'],
        settings: { required: true },
      },
      {
        name: 'minutes',
        type: 'number',
        label: ['Minutes', 'Minuten', 'Minutos'],
        settings: { min: 1, max: 600 },
      },
      {
        name: 'level',
        type: 'choice',
        label: ['How hard is it?', 'Wie schwer ist es?', '¿Es difícil?'],
        options: [
          ['easy', ['Easy', 'Leicht', 'Fácil']],
          ['medium', ['Some practice', 'Mit etwas Übung', 'Con práctica']],
          ['hard', ['Hard', 'Schwer', 'Difícil']],
        ],
      },
      {
        name: 'steps',
        type: 'long-text',
        label: ['Steps', 'Schritte', 'Pasos'],
        settings: { required: true },
      },
    ],
  },
  {
    kind: 'content-type',
    answers: 0,
    button: SEND,
    thanks: THANKS,
    name: ['Member of the team', 'Teammitglied', 'Miembro del equipo'],
    questions: [
      NAME,
      {
        name: 'job',
        type: 'text',
        label: ['What they do', 'Was sie machen', 'A qué se dedica'],
      },
      {
        name: 'since',
        type: 'date',
        label: ['Here since', 'Dabei seit', 'Aquí desde'],
      },
      {
        name: 'quote',
        type: 'long-text',
        label: [
          'One sentence of theirs',
          'Ein Satz von ihnen',
          'Una frase suya',
        ],
      },
    ],
  },
];

/** What people write into empty lines, by how content they are. */
export const SAID_IN_FORMS: Readonly<
  Record<'good' | 'bad' | 'any', readonly Said[]>
> = {
  good: [
    [
      'Quick, friendly and well packed.',
      'Schnell, freundlich und gut verpackt.',
      'Rápido, amable y bien embalado.',
    ],
    [
      'I would do it again tomorrow.',
      'Ich würde es morgen wieder tun.',
      'Lo repetiría mañana mismo.',
    ],
    [
      'The advice on the phone was excellent.',
      'Die Beratung am Telefon war ausgezeichnet.',
      'El asesoramiento por teléfono fue excelente.',
    ],
    [
      'Even the box was beautiful.',
      'Sogar der Karton war schön.',
      'Hasta la caja era bonita.',
    ],
  ],
  bad: [
    [
      'It came three days late and nobody told me.',
      'Es kam drei Tage zu spät, und niemand hat etwas gesagt.',
      'Llegó tres días tarde y nadie me avisó.',
    ],
    ['One part was missing.', 'Ein Teil hat gefehlt.', 'Faltaba una pieza.'],
    [
      'The parcel was open when I got it.',
      'Das Paket war offen, als ich es bekam.',
      'El paquete llegó abierto.',
    ],
    [
      'Too expensive for what it is.',
      'Zu teuer für das, was es ist.',
      'Demasiado caro para lo que es.',
    ],
  ],
  any: [
    [
      'Could you deliver on Saturdays?',
      'Könntet ihr samstags liefern?',
      '¿Podríais entregar los sábados?',
    ],
    [
      'More pictures from the back, please.',
      'Bitte mehr Bilder von hinten.',
      'Más fotos de la parte de atrás, por favor.',
    ],
    [
      'I like to know what happens to my old one.',
      'Ich möchte gern wissen, was mit meinem alten passiert.',
      'Me gustaría saber qué pasa con el viejo.',
    ],
    ['Write less often.', 'Schreibt seltener.', 'Escribid menos.'],
    ['Nothing, thank you.', 'Nichts, danke.', 'Nada, gracias.'],
  ],
};
