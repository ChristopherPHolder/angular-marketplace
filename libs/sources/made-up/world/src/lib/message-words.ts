import type { Said } from './say';

export interface MessageWords {
  /** When it is sent. */
  readonly topic: string;
  readonly purpose: 'order' | 'account' | 'reminder' | 'news';
  readonly name: Said;
  readonly subject: Said;
  readonly preview: Said;
  readonly text: Said;
  readonly button?: readonly [label: Said, link: string];
  /** A box below the text. */
  readonly note?: readonly [title: Said, text: Said];
  /** What fits on the screen of a phone that is locked. Without it, it is only an email. */
  readonly short?: Said;
}

const LOOK: Said = ['Have a look', 'Ansehen', 'Ver'];
const TO_ORDER: Said = ['To my order', 'Zu meiner Bestellung', 'Ver mi pedido'];

/** Words such as `{firstName}` stay: whoever sends it fills them in. */
export const MESSAGE_WORDS: readonly MessageWords[] = [
  {
    topic: 'order.paid',
    purpose: 'order',
    name: ['Order received', 'Bestellung erhalten', 'Pedido recibido'],
    subject: [
      'Thank you, {firstName}. We’re packing',
      'Danke, {firstName}. Wir packen',
      'Gracias, {firstName}. Estamos empaquetando',
    ],
    preview: [
      'Order {orderNumber} is with us.',
      'Bestellung {orderNumber} ist bei uns.',
      'Tenemos tu pedido {orderNumber}.',
    ],
    text: [
      'We have your order {orderNumber} and start packing today. You get another message as soon as it leaves.',
      'Deine Bestellung {orderNumber} ist da, und wir packen noch heute. Sobald sie losgeht, melden wir uns wieder.',
      'Tenemos tu pedido {orderNumber} y empezamos a empaquetar hoy. Te avisamos en cuanto salga.',
    ],
    button: [TO_ORDER, '/orders/{orderId}'],
    note: [
      ['Changed your mind?', 'Doch anders?', '¿Has cambiado de idea?'],
      [
        'Until it is packed you can change the address or cancel.',
        'Bis sie gepackt ist, kannst du die Adresse ändern oder stornieren.',
        'Hasta que esté empaquetado puedes cambiar la dirección o cancelar.',
      ],
    ],
    short: [
      'We have your order {orderNumber} and start packing today.',
      'Deine Bestellung {orderNumber} ist da. Wir packen noch heute.',
      'Tenemos tu pedido {orderNumber}. Hoy lo empaquetamos.',
    ],
  },
  {
    topic: 'order.shipped',
    purpose: 'order',
    name: ['Parcel on its way', 'Paket unterwegs', 'Paquete en camino'],
    subject: [
      'Your parcel has left',
      'Dein Paket ist unterwegs',
      'Tu paquete ha salido',
    ],
    preview: ['It arrives on {day}.', 'Es kommt am {day}.', 'Llega el {day}.'],
    text: [
      'Hello {firstName}, your parcel has just left us. It arrives on {day}. Somebody has to be there, or you choose a place where it can wait.',
      'Hallo {firstName}, dein Paket ist gerade losgefahren. Es kommt am {day}. Jemand sollte da sein, oder du wählst einen Ort, an dem es warten kann.',
      'Hola, {firstName}: tu paquete acaba de salir. Llega el {day}. Alguien debe estar en casa, o elige un lugar donde dejarlo.',
    ],
    button: [
      ['Follow the parcel', 'Paket verfolgen', 'Seguir el paquete'],
      '/shipping/{orderId}',
    ],
    short: [
      'Your parcel is on its way and arrives on {day}.',
      'Dein Paket ist unterwegs und kommt am {day}.',
      'Tu paquete está en camino y llega el {day}.',
    ],
  },
  {
    topic: 'order.delivered',
    purpose: 'order',
    name: ['How was it?', 'Wie war es?', '¿Qué tal?'],
    subject: [
      'Did everything arrive well?',
      'Ist alles gut angekommen?',
      '¿Llegó todo bien?',
    ],
    preview: [
      'Two minutes that help others.',
      'Zwei Minuten, die anderen helfen.',
      'Dos minutos que ayudan a otros.',
    ],
    text: [
      'You have had it for a week now. How is it? Others who think about buying it would love to know.',
      'Du hast es jetzt seit einer Woche. Wie ist es? Andere, die gerade überlegen, wüssten es gern.',
      'Ya lo tienes desde hace una semana. ¿Qué tal? A quienes lo están pensando les gustaría saberlo.',
    ],
    button: [
      ['Say what you think', 'Meinung sagen', 'Dar mi opinión'],
      '/reviews/write/{orderId}',
    ],
  },
  {
    topic: 'order.returned',
    purpose: 'order',
    name: [
      'Money is on its way',
      'Geld ist unterwegs',
      'Tu dinero va de camino',
    ],
    subject: [
      'We sent you {amount}',
      'Wir haben dir {amount} überwiesen',
      'Te hemos enviado {amount}',
    ],
    preview: [
      'Your parcel is back.',
      'Dein Paket ist zurück.',
      'Tu paquete ha vuelto.',
    ],
    text: [
      'Your parcel is back and everything is fine. We sent you {amount} today. It takes up to five days to arrive.',
      'Dein Paket ist zurück, und alles ist in Ordnung. Wir haben dir heute {amount} überwiesen. Es dauert bis zu fünf Tage.',
      'Tu paquete ha vuelto y todo está bien. Hoy te hemos enviado {amount}. Tarda hasta cinco días en llegar.',
    ],
    short: [
      '{amount} is on its way back to you.',
      '{amount} sind auf dem Weg zu dir.',
      '{amount} va de camino a tu cuenta.',
    ],
  },
  {
    topic: 'account.created',
    purpose: 'account',
    name: ['Welcome', 'Willkommen', 'Te damos la bienvenida'],
    subject: [
      'Good to have you, {firstName}',
      'Schön, dass du da bist, {firstName}',
      'Qué bien que estés aquí, {firstName}',
    ],
    preview: [
      'One click and you’re done.',
      'Ein Klick, und du bist fertig.',
      'Un clic y listo.',
    ],
    text: [
      'Please confirm that this address is yours. After that you can save what you like, ask questions and sell something yourself.',
      'Bitte bestätige, dass diese Adresse dir gehört. Danach kannst du dir Dinge merken, Fragen stellen und selbst etwas verkaufen.',
      'Confirma que esta dirección es tuya. Después puedes guardar lo que te guste, preguntar y vender.',
    ],
    button: [
      ['Yes, it’s mine', 'Ja, das bin ich', 'Sí, es mía'],
      '/account/confirm/{code}',
    ],
  },
  {
    topic: 'account.password',
    purpose: 'account',
    name: ['New password', 'Neues Passwort', 'Nueva contraseña'],
    subject: [
      'Choose a new password',
      'Wähle ein neues Passwort',
      'Elige una contraseña nueva',
    ],
    preview: [
      'The link works for one hour.',
      'Der Link gilt eine Stunde.',
      'El enlace vale una hora.',
    ],
    text: [
      'Somebody asked for a new password for this address. If it was you, choose one now. The link works for one hour.',
      'Jemand möchte ein neues Passwort für diese Adresse. Wenn du es warst, wähle jetzt eins. Der Link gilt eine Stunde.',
      'Alguien pidió una contraseña nueva para esta dirección. Si fuiste tú, elígela ahora. El enlace vale una hora.',
    ],
    button: [
      ['Choose a password', 'Passwort wählen', 'Elegir contraseña'],
      '/account/password/{code}',
    ],
    note: [
      ['It wasn’t you?', 'Du warst es nicht?', '¿No fuiste tú?'],
      [
        'Then you don’t have to do anything. Nobody gets in without this link.',
        'Dann musst du nichts tun. Ohne diesen Link kommt niemand hinein.',
        'Entonces no tienes que hacer nada. Sin este enlace no entra nadie.',
      ],
    ],
  },
  {
    topic: 'account.code',
    purpose: 'account',
    name: ['Code to sign in', 'Code zum Anmelden', 'Código para entrar'],
    subject: [
      'Your code is {code}',
      'Dein Code ist {code}',
      'Tu código es {code}',
    ],
    preview: [
      'It works for ten minutes.',
      'Er gilt zehn Minuten.',
      'Vale diez minutos.',
    ],
    text: [
      'Your code is {code}. It works for ten minutes. We never ask for it on the phone.',
      'Dein Code ist {code}. Er gilt zehn Minuten. Wir fragen nie am Telefon danach.',
      'Tu código es {code}. Vale diez minutos. Nunca lo pedimos por teléfono.',
    ],
    short: [
      '{code} is your code. We never ask for it.',
      '{code} ist dein Code. Wir fragen nie danach.',
      '{code} es tu código. Nunca lo pedimos.',
    ],
  },
  {
    topic: 'search.match',
    purpose: 'reminder',
    name: [
      'Something fits your search',
      'Etwas passt zu deiner Suche',
      'Algo encaja con tu búsqueda',
    ],
    subject: [
      'New for “{search}”',
      'Neu zu „{search}“',
      'Novedades para «{search}»',
    ],
    preview: [
      'Since yesterday, and near you.',
      'Seit gestern und in deiner Nähe.',
      'Desde ayer y cerca de ti.',
    ],
    text: [
      'Something new fits “{search}”. The best ones are usually gone within a day.',
      'Etwas Neues passt zu „{search}“. Die besten sind meistens nach einem Tag weg.',
      'Hay algo nuevo para «{search}». Lo mejor suele desaparecer en un día.',
    ],
    button: [LOOK, '/search/saved/{searchId}'],
    short: [
      'New for “{search}”: have a look before others do.',
      'Neu zu „{search}“: Sieh es dir an, bevor es andere tun.',
      'Novedades para «{search}»: míralas antes que nadie.',
    ],
  },
  {
    topic: 'cart.left',
    purpose: 'reminder',
    name: ['Still in your cart', 'Noch im Warenkorb', 'Sigue en tu cesta'],
    subject: [
      'You left something behind',
      'Du hast etwas liegen lassen',
      'Te has dejado algo',
    ],
    preview: [
      'We kept it for you.',
      'Wir haben es dir aufgehoben.',
      'Te lo hemos guardado.',
    ],
    text: [
      '{title} is still in your cart. We can’t reserve it, but we can remind you.',
      '{title} liegt noch in deinem Warenkorb. Reservieren können wir es nicht, aber erinnern.',
      '{title} sigue en tu cesta. No podemos reservarlo, pero sí recordártelo.',
    ],
    button: [['To my cart', 'Zum Warenkorb', 'Ir a la cesta'], '/cart'],
  },
  {
    topic: 'price.dropped',
    purpose: 'reminder',
    name: [
      'The price went down',
      'Der Preis ist gefallen',
      'Ha bajado de precio',
    ],
    subject: [
      '{title} costs less now',
      '{title} kostet jetzt weniger',
      '{title} ahora cuesta menos',
    ],
    preview: [
      '{before} before, {amount} now.',
      'Vorher {before}, jetzt {amount}.',
      'Antes {before}, ahora {amount}.',
    ],
    text: [
      'You saved {title}. It was {before} and costs {amount} since today.',
      'Du hast dir {title} gemerkt. Vorher {before}, seit heute {amount}.',
      'Guardaste {title}. Costaba {before} y desde hoy cuesta {amount}.',
    ],
    button: [LOOK, '/listings/{listingId}'],
    short: [
      '{title}: {amount} instead of {before}.',
      '{title}: {amount} statt {before}.',
      '{title}: {amount} en lugar de {before}.',
    ],
  },
  {
    topic: 'visit.tomorrow',
    purpose: 'reminder',
    name: [
      'Your appointment tomorrow',
      'Dein Termin morgen',
      'Tu cita de mañana',
    ],
    subject: [
      'See you tomorrow at {time}',
      'Bis morgen um {time}',
      'Hasta mañana a las {time}',
    ],
    preview: ['{place}', '{place}', '{place}'],
    text: [
      'We see each other tomorrow at {time}, {place}. If something came up, choose another time. That takes ten seconds.',
      'Wir sehen uns morgen um {time}, {place}. Falls etwas dazwischenkommt, wähle eine andere Zeit. Das dauert zehn Sekunden.',
      'Nos vemos mañana a las {time}, {place}. Si te surge algo, elige otra hora. Son diez segundos.',
    ],
    button: [
      ['Change the time', 'Zeit ändern', 'Cambiar la hora'],
      '/services/bookings/{bookingId}',
    ],
    short: [
      'Tomorrow at {time}, {place}.',
      'Morgen um {time}, {place}.',
      'Mañana a las {time}, {place}.',
    ],
  },
  {
    topic: 'newsletter',
    purpose: 'news',
    name: ['News of the month', 'Neues im Monat', 'Novedades del mes'],
    subject: [
      'Three good things from {market}',
      'Drei gute Dinge von {market}',
      'Tres cosas buenas de {market}',
    ],
    preview: [
      'A new place, less air and one evening.',
      'Ein neuer Ort, weniger Luft und ein Abend.',
      'Un sitio nuevo, menos aire y una tarde.',
    ],
    text: [
      'We opened a new place, our boxes fit better, and there is an evening where you can ask everything. Read on, or come by.',
      'Wir haben einen neuen Ort eröffnet, unsere Kartons passen besser, und es gibt einen Abend, an dem du alles fragen kannst. Lies weiter oder komm vorbei.',
      'Hemos abierto un sitio nuevo, nuestras cajas encajan mejor y hay una tarde para preguntarlo todo. Sigue leyendo o ven a vernos.',
    ],
    button: [
      ['Read more', 'Weiterlesen', 'Seguir leyendo'],
      '/discovery/guides',
    ],
    note: [
      ['Too much?', 'Zu viel?', '¿Demasiado?'],
      [
        'You decide what we write about, and how often.',
        'Du entscheidest, worüber wir schreiben und wie oft.',
        'Tú decides de qué escribimos y cada cuánto.',
      ],
    ],
  },
  {
    topic: 'customer.quiet',
    purpose: 'news',
    name: ['Long time no see', 'Lange nicht gesehen', 'Cuánto tiempo'],
    subject: [
      'What happened since you were here',
      'Was seit deinem letzten Besuch geschah',
      'Qué ha pasado desde tu última visita',
    ],
    preview: [
      'Quite a lot, in fact.',
      'Eine ganze Menge.',
      'Bastante, la verdad.',
    ],
    text: [
      'It has been a while, {firstName}. In the meantime a lot of {what} arrived. If you like, we show you only what is new.',
      'Es ist eine Weile her, {firstName}. Inzwischen ist viel dazugekommen. Wenn du magst, zeigen wir dir nur, was neu ist.',
      'Hace tiempo, {firstName}. Mientras tanto ha llegado mucho nuevo. Si quieres, te enseñamos solo eso.',
    ],
    button: [LOOK, '/search?sort=newest'],
  },
];
