import type { Motif } from './goods';
import type { Said } from './say';

/** What the editors of a market write apart from guides. */
export interface ArticleWords {
  readonly kind:
    | 'page'
    | 'news'
    | 'press-release'
    | 'feature'
    | 'story'
    | 'help'
    | 'social';
  readonly motif: Motif;
  readonly topic: Said;
  readonly title: Said;
  readonly summary: Said;
  /** Headings and what is below them. */
  readonly parts: readonly (readonly [heading: Said, text: Said])[];
  /** Only for a story: whose it is, and what it brought them. */
  readonly customer?: string;
  readonly figures?: readonly (readonly [value: string, label: Said])[];
}

const COMPANY: Said = ['Company', 'Unternehmen', 'Empresa'];
const SERVICE: Said = ['Service', 'Service', 'Servicio'];
const NEW: Said = ['New', 'Neu', 'Novedades'];
const ORDERS: Said = ['Orders', 'Bestellungen', 'Pedidos'];
const ACCOUNT: Said = ['Your account', 'Dein Konto', 'Tu cuenta'];
const CUSTOMERS: Said = ['Customers', 'Kunden', 'Clientes'];

export const ARTICLE_WORDS: readonly ArticleWords[] = [
  {
    kind: 'page',
    motif: 'house',
    topic: COMPANY,
    title: ['About us', 'Über uns', 'Quiénes somos'],
    summary: [
      'Who is behind {name}, and what we care about.',
      'Wer hinter {name} steht und was uns wichtig ist.',
      'Quién está detrás de {name} y qué nos importa.',
    ],
    parts: [
      [
        ['How it began', 'Wie es anfing', 'Cómo empezó'],
        [
          'Two of us, one table in {city} and a list of things we wanted to do better. The table is still there.',
          'Zu zweit, ein Tisch in {city} und eine Liste mit Dingen, die wir besser machen wollten. Den Tisch gibt es noch.',
          'Éramos dos, una mesa en {city} y una lista de cosas que queríamos hacer mejor. La mesa sigue ahí.',
        ],
      ],
      [
        ['What we promise', 'Was wir versprechen', 'Lo que prometemos'],
        [
          'Somebody answers when you write. What we say about something is true. And when it goes wrong, we fix it first and talk about it later.',
          'Wenn du schreibst, antwortet jemand. Was wir über etwas sagen, stimmt. Und wenn etwas schiefgeht, bringen wir es zuerst in Ordnung.',
          'Si escribes, alguien contesta. Lo que decimos de algo es verdad. Y si sale mal, primero lo arreglamos.',
        ],
      ],
    ],
  },
  {
    kind: 'page',
    motif: 'truck',
    topic: SERVICE,
    title: [
      'Delivery and returns',
      'Versand und Rückgabe',
      'Envíos y devoluciones',
    ],
    summary: [
      'How long it takes, what it costs and how to send something back.',
      'Wie lange es dauert, was es kostet und wie du etwas zurückschickst.',
      'Cuánto tarda, cuánto cuesta y cómo devolver algo.',
    ],
    parts: [
      [
        ['On its way to you', 'Auf dem Weg zu dir', 'De camino a tu casa'],
        [
          'Most parcels arrive after two or three working days. You get a message with a link as soon as it leaves.',
          'Die meisten Pakete kommen nach zwei oder drei Werktagen an. Sobald es losgeht, bekommst du eine Nachricht mit einem Link.',
          'La mayoría de los paquetes llega en dos o tres días laborables. En cuanto sale, te enviamos un enlace.',
        ],
      ],
      [
        [
          'Not what you expected?',
          'Nicht wie erwartet?',
          '¿No es lo que esperabas?',
        ],
        [
          'You have 30 days. Open the order, choose “Send back” and take the parcel to any pick-up point.',
          'Du hast 30 Tage Zeit. Öffne die Bestellung, wähle „Zurückschicken“ und gib das Paket an einer Abholstelle ab.',
          'Tienes 30 días. Abre el pedido, elige «Devolver» y lleva el paquete a un punto de recogida.',
        ],
      ],
    ],
  },
  {
    kind: 'page',
    motif: 'camera',
    topic: COMPANY,
    title: ['Visit us', 'Besuche uns', 'Visítanos'],
    summary: [
      'Where to find us and when somebody is there.',
      'Wo du uns findest und wann jemand da ist.',
      'Dónde encontrarnos y cuándo hay alguien.',
    ],
    parts: [
      [
        ['In {city}', 'In {city}', 'En {city}'],
        [
          'Right next to the market hall. The door is wide enough for a wheelchair, and there is always coffee.',
          'Direkt neben der Markthalle. Die Tür ist breit genug für einen Rollstuhl, und Kaffee gibt es immer.',
          'Justo al lado del mercado. La puerta es ancha para una silla de ruedas y siempre hay café.',
        ],
      ],
    ],
  },
  {
    kind: 'page',
    motif: 'tool',
    topic: COMPANY,
    title: ['Working here', 'Arbeiten bei uns', 'Trabajar aquí'],
    summary: [
      'What a day looks like, and how to join.',
      'Wie ein Tag aussieht und wie du dazukommst.',
      'Cómo es un día y cómo unirte.',
    ],
    parts: [
      [
        ['A normal Tuesday', 'Ein normaler Dienstag', 'Un martes cualquiera'],
        [
          'We start together, for ten minutes. After that everybody knows what matters today, and nobody has to ask twice.',
          'Wir fangen gemeinsam an, zehn Minuten lang. Danach wissen alle, was heute zählt, und niemand muss zweimal fragen.',
          'Empezamos juntos, diez minutos. Después todos saben qué importa hoy y nadie pregunta dos veces.',
        ],
      ],
      [
        ['How to apply', 'So bewirbst du dich', 'Cómo presentarte'],
        [
          'Three sentences are enough: who you are, what you like doing and when you could start.',
          'Drei Sätze genügen: wer du bist, was du gern machst und wann du anfangen könntest.',
          'Bastan tres frases: quién eres, qué te gusta hacer y cuándo podrías empezar.',
        ],
      ],
    ],
  },
  {
    kind: 'news',
    motif: 'house',
    topic: COMPANY,
    title: ['A new place in {city}', 'Neu in {city}', 'Abrimos en {city}'],
    summary: [
      'From Saturday on you can see everything there and take it home.',
      'Ab Samstag kannst du dort alles ansehen und mitnehmen.',
      'Desde el sábado puedes verlo todo allí y llevártelo.',
    ],
    parts: [
      [
        ['Come to the opening', 'Komm zur Eröffnung', 'Ven a la inauguración'],
        [
          'There is music from two o’clock. The first fifty visitors get a bag that lasts longer than most.',
          'Ab 14 Uhr gibt es Musik. Die ersten fünfzig Gäste bekommen eine Tasche, die länger hält als die meisten.',
          'Desde las dos hay música. Las primeras cincuenta visitas se llevan una bolsa que dura más que la mayoría.',
        ],
      ],
    ],
  },
  {
    kind: 'news',
    motif: 'bicycle',
    topic: SERVICE,
    title: [
      'Parcels by bicycle in {city}',
      'Pakete per Rad in {city}',
      'Paquetes en bici en {city}',
    ],
    summary: [
      'Quieter streets, and it arrives the same evening.',
      'Leisere Straßen, und es kommt noch am selben Abend an.',
      'Calles más tranquilas, y llega la misma tarde.',
    ],
    parts: [
      [
        ['How it works', 'So funktioniert es', 'Cómo funciona'],
        [
          'Order before noon and choose “Tonight”. Four riders bring it between six and nine.',
          'Bestelle vor zwölf und wähle „Heute Abend“. Vier Leute auf Rädern bringen es zwischen sechs und neun.',
          'Pide antes de las doce y elige «Esta noche». Cuatro ciclistas lo llevan entre las seis y las nueve.',
        ],
      ],
    ],
  },
  {
    kind: 'news',
    motif: 'box',
    topic: NEW,
    title: [
      'Less air in our boxes',
      'Weniger Luft in unseren Kartons',
      'Menos aire en nuestras cajas',
    ],
    summary: [
      'Five sizes became eleven, so yours fits.',
      'Aus fünf Größen wurden elf, damit deine passt.',
      'De cinco tamaños pasamos a once, para que el tuyo encaje.',
    ],
    parts: [
      [
        [
          'What changes for you',
          'Was sich für dich ändert',
          'Qué cambia para ti',
        ],
        [
          'Nothing, apart from less paper to throw away. The boxes close without tape.',
          'Nichts, außer dass du weniger Papier wegwirfst. Die Kartons schließen ohne Klebeband.',
          'Nada, salvo menos papel que tirar. Las cajas cierran sin cinta.',
        ],
      ],
    ],
  },
  {
    kind: 'news',
    motif: 'speaker',
    topic: NEW,
    title: [
      'Three evenings, three talks',
      'Drei Abende, drei Gespräche',
      'Tres tardes, tres charlas',
    ],
    summary: [
      'People who know {what} better than anybody answer your questions.',
      'Menschen, die sich mit {what} auskennen wie sonst niemand, beantworten deine Fragen.',
      'Quienes más saben de {what} responden a tus preguntas.',
    ],
    parts: [
      [
        [
          'Bring your questions',
          'Bring deine Fragen mit',
          'Trae tus preguntas',
        ],
        [
          'There are forty chairs. Tell us that you are coming and one of them is yours.',
          'Es gibt vierzig Stühle. Sag uns, dass du kommst, und einer davon gehört dir.',
          'Hay cuarenta sillas. Dinos que vienes y una es tuya.',
        ],
      ],
    ],
  },
  {
    kind: 'press-release',
    motif: 'house',
    topic: COMPANY,
    title: [
      '{name} opens in {city}',
      '{name} eröffnet in {city}',
      '{name} abre en {city}',
    ],
    summary: [
      'Fourteen people start work at the new location.',
      'Vierzehn Menschen fangen am neuen Standort an.',
      'Catorce personas empiezan en el nuevo local.',
    ],
    parts: [
      [
        ['At a glance', 'Auf einen Blick', 'De un vistazo'],
        [
          'The location has 640 square metres. A quarter of it is a workshop where things are repaired in front of customers.',
          'Der Standort hat 640 Quadratmeter. Ein Viertel davon ist eine Werkstatt, in der vor den Augen der Kundschaft repariert wird.',
          'El local tiene 640 metros cuadrados. Una cuarta parte es un taller donde se repara a la vista de todos.',
        ],
      ],
      [
        ['The first Saturday', 'Der erste Samstag', 'El primer sábado'],
        [
          'Everybody can bring something that is broken. The team repairs it for free and explains how.',
          'Alle können etwas Kaputtes mitbringen. Das Team repariert es kostenlos und erklärt, wie es geht.',
          'Todo el mundo puede traer algo roto. El equipo lo repara gratis y explica cómo se hace.',
        ],
      ],
    ],
  },
  {
    kind: 'press-release',
    motif: 'gear',
    topic: COMPANY,
    title: [
      '{name} repairs more than it replaces',
      '{name} repariert mehr, als es ersetzt',
      '{name} repara más de lo que cambia',
    ],
    summary: [
      'For the first time six out of ten claims ended in the workshop.',
      'Zum ersten Mal endeten sechs von zehn Reklamationen in der Werkstatt.',
      'Por primera vez, seis de cada diez reclamaciones acabaron en el taller.',
    ],
    parts: [
      [
        ['Why it matters', 'Warum es zählt', 'Por qué importa'],
        [
          'A repair takes four days on average. A replacement takes three, and costs the material twice.',
          'Eine Reparatur dauert im Schnitt vier Tage. Ein Ersatz dauert drei und braucht das Material doppelt.',
          'Una reparación tarda cuatro días de media. Un cambio tarda tres y gasta el material dos veces.',
        ],
      ],
    ],
  },
  {
    kind: 'press-release',
    motif: 'ticket',
    topic: COMPANY,
    title: [
      'New management for customer service',
      'Neue Leitung im Kundenservice',
      'Nueva dirección de atención al cliente',
    ],
    summary: [
      'Noor Vale takes over in spring.',
      'Noor Vale übernimmt im Frühjahr.',
      'Noor Vale asume el cargo en primavera.',
    ],
    parts: [
      [
        ['In their words', 'In eigenen Worten', 'En sus palabras'],
        [
          '“The best conversation is the one nobody needs. For all the others we are there.”',
          '„Das beste Gespräch ist das, das niemand braucht. Für alle anderen sind wir da.“',
          '«La mejor conversación es la que nadie necesita. Para las demás estamos aquí».',
        ],
      ],
    ],
  },
  {
    kind: 'feature',
    motif: 'phone',
    topic: NEW,
    title: [
      'Know before others do',
      'Vor allen anderen wissen',
      'Entérate antes que nadie',
    ],
    summary: [
      'Save a search and get a message when something fits.',
      'Speichere eine Suche und erfahre, wenn etwas passt.',
      'Guarda una búsqueda y te avisamos cuando algo encaje.',
    ],
    parts: [
      [
        [
          'You decide how often',
          'Du bestimmst, wie oft',
          'Tú decides cada cuánto',
        ],
        [
          'At once, once a day or once a week. Every message has a link that turns it off.',
          'Sofort, einmal am Tag oder einmal in der Woche. Jede Nachricht hat einen Link zum Abschalten.',
          'Al momento, una vez al día o a la semana. Cada mensaje trae un enlace para apagarlo.',
        ],
      ],
      [
        [
          'Prices that move',
          'Preise, die sich bewegen',
          'Precios que se mueven',
        ],
        [
          'Something on your list got cheaper? You see by how much, and since when.',
          'Etwas auf deiner Liste ist günstiger geworden? Du siehst, um wie viel und seit wann.',
          '¿Algo de tu lista ha bajado? Verás cuánto y desde cuándo.',
        ],
      ],
    ],
  },
  {
    kind: 'feature',
    motif: 'camera',
    topic: NEW,
    title: [
      'Three pictures and you’re done',
      'Drei Bilder, und fertig',
      'Tres fotos y listo',
    ],
    summary: [
      'We read what is in them and fill in the rest.',
      'Wir lesen heraus, was darauf ist, und füllen den Rest aus.',
      'Leemos lo que hay en ellas y rellenamos el resto.',
    ],
    parts: [
      [
        [
          'You have the last word',
          'Du hast das letzte Wort',
          'Tú tienes la última palabra',
        ],
        [
          'Nothing goes online until you have looked at it. Change what you like.',
          'Nichts geht online, bevor du es angesehen hast. Ändere, was du möchtest.',
          'Nada se publica hasta que lo revisas. Cambia lo que quieras.',
        ],
      ],
    ],
  },
  {
    kind: 'feature',
    motif: 'watch',
    topic: SERVICE,
    title: [
      'Paid only when it’s right',
      'Bezahlt wird, wenn es stimmt',
      'Se paga cuando está bien',
    ],
    summary: [
      'Your money waits with us until you have seen what you bought.',
      'Dein Geld wartet bei uns, bis du gesehen hast, was du gekauft hast.',
      'Tu dinero espera con nosotros hasta que veas lo que has comprado.',
    ],
    parts: [
      [
        ['For both sides', 'Für beide Seiten', 'Para las dos partes'],
        [
          'Whoever sells knows that the money is there. Whoever buys knows that nobody disappears with it.',
          'Wer verkauft, weiß, dass das Geld da ist. Wer kauft, weiß, dass niemand damit verschwindet.',
          'Quien vende sabe que el dinero está. Quien compra sabe que nadie desaparece con él.',
        ],
      ],
    ],
  },
  {
    kind: 'story',
    motif: 'boat',
    topic: CUSTOMERS,
    customer: 'Pellworth Ferries',
    title: [
      'How a ferry got its lamps back',
      'Wie eine Fähre ihre Lampen zurückbekam',
      'Cómo un ferri recuperó sus lámparas',
    ],
    summary: [
      'Pellworth Ferries found parts nobody makes any more.',
      'Pellworth Ferries fand Teile, die niemand mehr herstellt.',
      'Pellworth Ferries encontró piezas que ya nadie fabrica.',
    ],
    parts: [
      [
        ['What was missing', 'Was fehlte', 'Qué faltaba'],
        [
          'Twelve brass lamps from the first ship. The company that made them closed long ago.',
          'Zwölf Messinglampen vom ersten Schiff. Die Firma, die sie gebaut hat, gibt es längst nicht mehr.',
          'Doce lámparas de latón del primer barco. La empresa que las hizo cerró hace mucho.',
        ],
      ],
      [
        ['What we did', 'Was wir gemacht haben', 'Qué hicimos'],
        [
          'A saved search, and three weeks of patience. Nine came from one cellar, the others from three sellers.',
          'Eine gespeicherte Suche und drei Wochen Geduld. Neun kamen aus einem Keller, die anderen von drei Verkäufern.',
          'Una búsqueda guardada y tres semanas de paciencia. Nueve salieron de un sótano; las demás, de tres vendedores.',
        ],
      ],
    ],
    figures: [
      ['12', ['lamps found', 'Lampen gefunden', 'lámparas encontradas']],
      ['3', ['weeks', 'Wochen', 'semanas']],
      [
        '40 %',
        [
          'cheaper than building new ones',
          'günstiger als ein Nachbau',
          'más barato que hacerlas nuevas',
        ],
      ],
    ],
  },
  {
    kind: 'story',
    motif: 'chair',
    topic: CUSTOMERS,
    customer: 'The Lantern Room',
    title: [
      'Sixty chairs, no two alike',
      'Sechzig Stühle, keiner wie der andere',
      'Sesenta sillas, ninguna igual',
    ],
    summary: [
      'How a small theatre furnished its hall in a month.',
      'Wie ein kleines Theater in einem Monat seinen Saal einrichtete.',
      'Cómo un pequeño teatro amuebló su sala en un mes.',
    ],
    parts: [
      [
        ['The idea', 'Die Idee', 'La idea'],
        [
          '“People remember where they sat. So every seat should be worth remembering.”',
          '„Die Leute wissen noch, wo sie gesessen haben. Also soll jeder Platz es wert sein.“',
          '«La gente recuerda dónde se sentó. Que cada asiento lo merezca».',
        ],
      ],
    ],
    figures: [
      ['60', ['chairs', 'Stühle', 'sillas']],
      ['31', ['sellers', 'Verkäufer', 'vendedores']],
    ],
  },
  {
    kind: 'story',
    motif: 'plant',
    topic: CUSTOMERS,
    customer: 'Eastmere Gardens',
    title: [
      'A garden that moved twice',
      'Ein Garten, der zweimal umzog',
      'Un jardín que se mudó dos veces',
    ],
    summary: [
      'Eastmere Gardens passed on everything that had grown too big.',
      'Eastmere Gardens gab alles weiter, was zu groß geworden war.',
      'Eastmere Gardens cedió todo lo que había crecido demasiado.',
    ],
    parts: [
      [
        ['Nothing on the heap', 'Nichts auf den Haufen', 'Nada al montón'],
        [
          'Two hundred pots found a new place within ten days. The rest became compost.',
          'Zweihundert Töpfe fanden in zehn Tagen einen neuen Platz. Der Rest wurde Kompost.',
          'Doscientas macetas encontraron sitio en diez días. El resto se hizo compost.',
        ],
      ],
    ],
    figures: [
      ['200', ['pots', 'Töpfe', 'macetas']],
      ['10', ['days', 'Tage', 'días']],
    ],
  },
  {
    kind: 'help',
    motif: 'box',
    topic: ORDERS,
    title: [
      'Where is my order?',
      'Wo ist meine Bestellung?',
      '¿Dónde está mi pedido?',
    ],
    summary: [
      'Every order shows where it is, step by step.',
      'Jede Bestellung zeigt Schritt für Schritt, wo sie ist.',
      'Cada pedido muestra paso a paso dónde está.',
    ],
    parts: [
      [
        ['Look it up', 'Nachsehen', 'Consúltalo'],
        [
          'Open “My orders” and choose the one you mean. No account? Use the link in the first message.',
          'Öffne „Meine Bestellungen“ und wähle die richtige aus. Kein Konto? Nimm den Link aus der ersten Nachricht.',
          'Abre «Mis pedidos» y elige el que buscas. ¿Sin cuenta? Usa el enlace del primer mensaje.',
        ],
      ],
      [
        [
          'Later than promised',
          'Später als versprochen',
          'Más tarde de lo prometido',
        ],
        [
          'If nothing moved for five days, tell us. We start a search and you don’t have to do anything else.',
          'Bewegt sich fünf Tage lang nichts, sag uns Bescheid. Wir suchen danach, und du musst nichts weiter tun.',
          'Si en cinco días no hay cambios, avísanos. Lo buscamos y no tienes que hacer nada más.',
        ],
      ],
    ],
  },
  {
    kind: 'help',
    motif: 'phone',
    topic: ACCOUNT,
    title: [
      'I can’t sign in',
      'Ich kann mich nicht anmelden',
      'No puedo iniciar sesión',
    ],
    summary: [
      'Three things to try, the quickest one first.',
      'Drei Dinge zum Ausprobieren, das schnellste zuerst.',
      'Tres cosas que probar, la más rápida primero.',
    ],
    parts: [
      [
        [
          'Ask for a new password',
          'Neues Passwort anfordern',
          'Pide otra contraseña',
        ],
        [
          'The message arrives within a minute. Look in the folder for unwanted mail as well.',
          'Die Nachricht kommt innerhalb einer Minute. Sieh auch im Spam-Ordner nach.',
          'El mensaje llega en un minuto. Mira también en el correo no deseado.',
        ],
      ],
      [
        [
          'Use another way in',
          'Einen anderen Weg nehmen',
          'Entra de otra forma',
        ],
        [
          'If you added a phone, a code by text message works too.',
          'Wenn du ein Telefon hinterlegt hast, geht auch ein Code per SMS.',
          'Si añadiste un teléfono, también sirve un código por mensaje.',
        ],
      ],
    ],
  },
  {
    kind: 'help',
    motif: 'truck',
    topic: ORDERS,
    title: [
      'Change the address of an order',
      'Die Adresse einer Bestellung ändern',
      'Cambiar la dirección de un pedido',
    ],
    summary: [
      'Possible until it is packed.',
      'Möglich, bis sie gepackt ist.',
      'Se puede hasta que se empaqueta.',
    ],
    parts: [
      [
        ['In the order', 'In der Bestellung', 'En el pedido'],
        [
          'Choose “Change address”. If the button is gone, the parcel is already closed: then ask for another pick-up point.',
          'Wähle „Adresse ändern“. Fehlt die Taste, ist das Paket schon zu: Dann wähle eine andere Abholstelle.',
          'Elige «Cambiar dirección». Si no aparece, el paquete ya está cerrado: elige otro punto de recogida.',
        ],
      ],
    ],
  },
  {
    kind: 'help',
    motif: 'ticket',
    topic: ORDERS,
    title: [
      'Get your money back',
      'Geld zurückbekommen',
      'Recuperar tu dinero',
    ],
    summary: [
      'How long it takes for each way to pay.',
      'Wie lange es je nach Zahlungsart dauert.',
      'Cuánto tarda según la forma de pago.',
    ],
    parts: [
      [
        ['When it arrives', 'Wann es ankommt', 'Cuándo llega'],
        [
          'We send it on the day your parcel is back. A card takes up to five days, a bank transfer two.',
          'Wir überweisen am Tag, an dem dein Paket zurück ist. Auf der Karte dauert es bis zu fünf Tage, auf dem Konto zwei.',
          'Lo enviamos el día en que vuelve tu paquete. Con tarjeta tarda hasta cinco días; por banco, dos.',
        ],
      ],
    ],
  },
  {
    kind: 'help',
    motif: 'book',
    topic: ACCOUNT,
    title: ['Close your account', 'Dein Konto schließen', 'Cerrar tu cuenta'],
    summary: [
      'What we delete, and what we have to keep.',
      'Was wir löschen und was wir behalten müssen.',
      'Qué borramos y qué tenemos que guardar.',
    ],
    parts: [
      [
        ['What stays', 'Was bleibt', 'Qué se queda'],
        [
          'Invoices, for as long as the law asks for it. Everything else is gone after 30 days.',
          'Rechnungen, solange das Gesetz es verlangt. Alles andere ist nach 30 Tagen weg.',
          'Las facturas, mientras lo pida la ley. Lo demás desaparece en 30 días.',
        ],
      ],
    ],
  },
  {
    kind: 'social',
    motif: 'house',
    topic: NEW,
    title: ['We’re opening', 'Wir eröffnen', 'Abrimos'],
    summary: [
      'Saturday, two o’clock, {city}. There is music, and there is cake.',
      'Samstag, 14 Uhr, {city}. Es gibt Musik, und es gibt Kuchen.',
      'Sábado, a las dos, {city}. Hay música y hay tarta.',
    ],
    parts: [],
  },
  {
    kind: 'social',
    motif: 'gear',
    topic: SERVICE,
    title: ['Repair it', 'Repariere es', 'Repáralo'],
    summary: [
      'It isn’t broken. It’s waiting for a screwdriver. Come to the workshop on Thursday.',
      'Es ist nicht kaputt. Es wartet auf einen Schraubenzieher. Komm am Donnerstag in die Werkstatt.',
      'No está roto. Espera un destornillador. Ven el jueves al taller.',
    ],
    parts: [],
  },
  {
    kind: 'social',
    motif: 'camera',
    topic: NEW,
    title: ['Your best picture', 'Dein bestes Bild', 'Tu mejor foto'],
    summary: [
      'Show us where yours ended up. The three we like best hang on our wall for a year.',
      'Zeig uns, wo deins gelandet ist. Die drei schönsten hängen ein Jahr lang bei uns an der Wand.',
      'Enséñanos dónde acabó el tuyo. Las tres mejores cuelgan un año en nuestra pared.',
    ],
    parts: [],
  },
  {
    kind: 'social',
    motif: 'box',
    topic: NEW,
    title: ['Unpacked', 'Ausgepackt', 'Desempaquetado'],
    summary: [
      'Eleven box sizes, no tape, less air. Your bin says thank you.',
      'Elf Kartongrößen, kein Klebeband, weniger Luft. Deine Tonne sagt danke.',
      'Once tamaños de caja, sin cinta, menos aire. Tu cubo te lo agradece.',
    ],
    parts: [],
  },
  {
    kind: 'social',
    motif: 'watch',
    topic: CUSTOMERS,
    title: [
      'Found after 20 years',
      'Nach 20 Jahren gefunden',
      'Encontrado tras 20 años',
    ],
    summary: [
      'It was in a drawer all along. Now it ticks again, three streets away.',
      'Sie lag die ganze Zeit in einer Schublade. Jetzt tickt sie wieder, drei Straßen weiter.',
      'Estuvo siempre en un cajón. Ahora vuelve a sonar, a tres calles.',
    ],
    parts: [],
  },
  {
    kind: 'social',
    motif: 'speaker',
    topic: NEW,
    title: ['Ask us anything', 'Frag uns alles', 'Pregúntanos lo que sea'],
    summary: [
      'Live on Wednesday at seven. No question about {what} is too small.',
      'Live am Mittwoch um sieben. Keine Frage zu {what} ist zu klein.',
      'En directo el miércoles a las siete. Ninguna pregunta sobre {what} es pequeña.',
    ],
    parts: [],
  },
  {
    kind: 'press-release',
    motif: 'coin',
    topic: COMPANY,
    title: [
      'Every fee is on one page now',
      'Alle Gebühren stehen jetzt auf einer Seite',
      'Todas las comisiones están ahora en una página',
    ],
    summary: [
      '{name} shows buyers and sellers the same numbers, also what it earns.',
      '{name} zeigt Käufern und Verkäufern dieselben Zahlen, auch die eigenen Einnahmen.',
      '{name} muestra a compradores y vendedores las mismas cifras, también lo que gana.',
    ],
    parts: [
      [
        ['What changes', 'Was sich ändert', 'Qué cambia'],
        [
          'Until now a seller saw the fee after the sale. From today it stands next to the price field while somebody types.',
          'Bisher sahen Verkäufer die Gebühr erst nach dem Verkauf. Ab heute steht sie neben dem Preisfeld, während man tippt.',
          'Hasta ahora, quien vendía veía la comisión después de la venta. Desde hoy aparece junto al precio mientras se escribe.',
        ],
      ],
      [
        ['Why now', 'Warum jetzt', 'Por qué ahora'],
        [
          'In a survey, four out of ten sellers guessed the fee wrong. Most of them guessed too high.',
          'In einer Umfrage lagen vier von zehn Verkäufern bei der Gebühr daneben. Die meisten schätzten zu hoch.',
          'En una encuesta, cuatro de cada diez vendedores se equivocaron con la comisión. La mayoría pensaba que era más alta.',
        ],
      ],
    ],
  },
  {
    kind: 'press-release',
    motif: 'person',
    topic: COMPANY,
    title: [
      'Sellers elect a council',
      'Verkäufer wählen einen Beirat',
      'Los vendedores eligen un consejo',
    ],
    summary: [
      'Twelve sellers can stop a change of the fees at {name}.',
      'Zwölf Verkäufer können bei {name} eine Änderung der Gebühren stoppen.',
      'Doce vendedores pueden frenar un cambio de comisiones en {name}.',
    ],
    parts: [
      [
        ['How it works', 'So geht es', 'Cómo funciona'],
        [
          'The council meets four times a year. If eight of its twelve members say no, everything stays as it is for a year.',
          'Der Beirat trifft sich viermal im Jahr. Sagen acht der zwölf Mitglieder nein, bleibt ein Jahr lang alles, wie es ist.',
          'El consejo se reúne cuatro veces al año. Si ocho de sus doce miembros dicen que no, todo queda igual durante un año.',
        ],
      ],
    ],
  },
  {
    kind: 'press-release',
    motif: 'box',
    topic: COMPANY,
    title: [
      'Eleven boxes instead of four',
      'Elf Kartons statt vier',
      'Once cajas en vez de cuatro',
    ],
    summary: [
      '{name} ships 31 percent less air than a year ago.',
      '{name} verschickt 31 Prozent weniger Luft als vor einem Jahr.',
      '{name} envía un 31 por ciento menos de aire que hace un año.',
    ],
    parts: [
      [
        ['In numbers', 'In Zahlen', 'En cifras'],
        [
          'A lorry now holds 940 parcels instead of 710. Damage in transit went down from 1.8 to 1.1 percent.',
          'In einen Lkw passen jetzt 940 statt 710 Pakete. Schäden auf dem Weg sanken von 1,8 auf 1,1 Prozent.',
          'En un camión caben ahora 940 paquetes en vez de 710. Los daños en el transporte bajaron del 1,8 al 1,1 por ciento.',
        ],
      ],
    ],
  },
  {
    kind: 'press-release',
    motif: 'screen',
    topic: COMPANY,
    title: [
      'What went wrong in March',
      'Was im März schiefging',
      'Qué falló en marzo',
    ],
    summary: [
      'For five hours nobody could pay. {name} explains why, and what it changed.',
      'Fünf Stunden lang konnte niemand bezahlen. {name} erklärt, warum, und was sich geändert hat.',
      'Durante cinco horas nadie pudo pagar. {name} explica por qué y qué ha cambiado.',
    ],
    parts: [
      [
        ['What happened', 'Was passiert ist', 'Qué pasó'],
        [
          'An expired certificate stopped every payment. The warning went to somebody who no longer works here.',
          'Ein abgelaufenes Zertifikat stoppte alle Zahlungen. Die Warnung ging an jemanden, der nicht mehr hier arbeitet.',
          'Un certificado caducado detuvo todos los pagos. El aviso llegó a alguien que ya no trabaja aquí.',
        ],
      ],
      [
        [
          'What is different now',
          'Was jetzt anders ist',
          'Qué es distinto ahora',
        ],
        [
          'Warnings go to a team, not to a person. Everybody who couldn’t pay that day got free delivery for their next order.',
          'Warnungen gehen an ein Team, nicht an eine Person. Wer an dem Tag nicht bezahlen konnte, bekam die nächste Lieferung geschenkt.',
          'Los avisos llegan a un equipo, no a una persona. Quien no pudo pagar ese día tuvo gratis el siguiente envío.',
        ],
      ],
    ],
  },
];
