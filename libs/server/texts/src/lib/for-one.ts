import type { Words } from './words';

/**
 * What is said differently when there is only one: in English, German and
 * Spanish. The key is the text in the code with the 1 already in it. Texts that
 * are right either way, such as `1 left`, aren't here.
 */
const FOR_ONE: Readonly<
  Record<string, readonly [english: string, german: string, spanish: string]>
> = {
  '1 applicants': ['1 applicant', '1 Bewerbung', '1 solicitud'],
  '1 attempts': ['1 attempt', '1 Versuch', '1 intento'],
  '1 bids': ['1 bid', '1 Gebot', '1 puja'],
  '1 days': ['1 day', '1 Tag', '1 día'],
  '1 entries': ['1 entry', '1 Buchung', '1 asiento'],
  '1 events': ['1 event', '1 Veranstaltung', '1 evento'],
  '1 hours': ['1 hour', '1 Stunde', '1 hora'],
  '1 items': ['1 item', '1 Artikel', '1 artículo'],
  '1 jobs': ['1 job', '1 Stelle', '1 puesto'],
  '1 lessons': ['1 lesson', '1 Lektion', '1 lección'],
  '1 listings': ['1 listing', '1 Angebot', '1 anuncio'],
  '1 lots': ['1 lot', '1 Los', '1 lote'],
  '1 minutes': ['1 minute', '1 Minute', '1 minuto'],
  '1 months': ['1 month', '1 Monat', '1 mes'],
  '1 nights': ['1 night', '1 Nacht', '1 noche'],
  '1 orders': ['1 order', '1 Bestellung', '1 pedido'],
  '1 other offers': ['1 other offer', '1 anderes Angebot', '1 oferta más'],
  '1 parcels': ['1 parcel', '1 Paket', '1 paquete'],
  '1 people': ['1 person', '1 Person', '1 persona'],
  '1 permissions': ['1 permission', '1 Berechtigung', '1 permiso'],
  '1 pictures': ['1 picture', '1 Bild', '1 foto'],
  '1 pieces': ['1 piece', '1 Stück', '1 pieza'],
  '1 places': ['1 place', '1 Platz', '1 sitio'],
  '1 points': ['1 point', '1 Punkt', '1 punto'],
  '1 prices': ['1 price', '1 Preis', '1 precio'],
  '1 purchases': ['1 purchase', '1 Kauf', '1 compra'],
  '1 questions': ['1 question', '1 Frage', '1 pregunta'],
  '1 ratings': ['1 rating', '1 Bewertung', '1 valoración'],
  '1 reviews': ['1 review', '1 Bewertung', '1 opinión'],
  '1 stars': ['1 star', '1 Stern', '1 estrella'],
  '1 subscribers': ['1 subscriber', '1 Abonnent', '1 suscriptor'],
  '1 things': ['1 thing', '1 Artikel', '1 artículo'],
  '1 tickets': ['1 ticket', '1 Ticket', '1 entrada'],
  '1 tries': ['1 try', '1 Versuch', '1 intento'],
  '1 versions': ['1 version', '1 Version', '1 versión'],
  '1 views': ['1 view', '1 Aufruf', '1 visita'],
  '1 years': ['1 year', '1 Jahr', '1 año'],

  '1 new': ['1 new', '1 neu', '1 nuevo'],
  '1 found': ['1 found', '1 gefunden', '1 encontrado'],
  '1 chosen': ['1 chosen', '1 ausgewählt', '1 elegido'],
  '1 selected': ['1 selected', '1 ausgewählt', '1 seleccionado'],
  '1 read': ['1 read', '1 gelesen', '1 leído'],
  '1 redeemed': ['1 redeemed', '1 eingelöst', '1 canjeado'],
  '1 more': ['1 more', '1 weiteres', '1 más'],
  'and 1 more': ['and 1 more', 'und 1 weiteres', 'y 1 más'],
  'And 1 more': ['And 1 more', 'Und 1 weiteres', 'Y 1 más'],
  'Show 1 more': ['Show 1 more', '1 weiteres zeigen', 'Mostrar 1 más'],
  '1 left': ['1 left', 'Noch 1', 'Queda 1'],
  'There are only 1 left': [
    'There is only 1 left',
    'Es ist nur noch 1 da',
    'Solo queda 1',
  ],
  'The seller has only 1 of them. Ask for more': [
    'The seller has only 1 of them. Ask for more',
    'Es gibt nur 1 davon. Fragen Sie nach mehr',
    'Solo queda 1. Pregunta si hay más',
  ],
  'Show all 1 pictures': ['Show the picture', 'Das Bild zeigen', 'Ver la foto'],
  'There are 1 photos of it': [
    'There is 1 photo of it',
    'Es gibt Fotos davon: 1',
    'Hay fotos: 1',
  ],

  '1 days left to apply': [
    '1 day left to apply',
    'Noch 1 Tag zum Bewerben',
    'Queda 1 día para solicitarlo',
  ],
  '1 days and {hours} hours left': [
    '1 day and {hours} hours left',
    'Noch 1 Tag und {hours} Stunden',
    'Quedan 1 día y {hours} horas',
  ],
  '{days} days and 1 hours left': [
    '{days} days and 1 hour left',
    'Noch {days} Tage und 1 Stunde',
    'Quedan {days} días y 1 hora',
  ],
  '1 days and 1 hours left': [
    '1 day and 1 hour left',
    'Noch 1 Tag und 1 Stunde',
    'Quedan 1 día y 1 hora',
  ],
  '1 hours and {minutes} minutes left': [
    '1 hour and {minutes} minutes left',
    'Noch 1 Stunde und {minutes} Minuten',
    'Quedan 1 hora y {minutes} minutos',
  ],
  '{hours} hours and 1 minutes left': [
    '{hours} hours and 1 minute left',
    'Noch {hours} Stunden und 1 Minute',
    'Quedan {hours} horas y 1 minuto',
  ],
  '1 hours and 1 minutes left': [
    '1 hour and 1 minute left',
    'Noch 1 Stunde und 1 Minute',
    'Quedan 1 hora y 1 minuto',
  ],
  '1 hours a week': [
    '1 hour a week',
    '1 Stunde pro Woche',
    '1 hora a la semana',
  ],
  '1 minutes to read': [
    '1 minute to read',
    '1 Minute zu lesen',
    '1 minuto de lectura',
  ],
  '1 more days': ['1 more day', '1 Tag mehr', '1 día más'],
  '1 more days for {listing}': [
    '1 more day for {listing}',
    '1 Tag mehr für {listing}',
    '1 día más para {listing}',
  ],
  'Another 1 days': ['Another day', 'Noch 1 Tag', 'Queda 1 día'],
  'Every 1 hours': ['Every hour', 'Jede Stunde', 'Cada hora'],
  'Every 1 days at {time}': [
    'Every day at {time}',
    'Jeden Tag um {time}',
    'Cada día a las {time}',
  ],
  'On 1 days a week at {time}': [
    'On 1 day a week at {time}',
    'An 1 Tag in der Woche um {time}',
    '1 día a la semana a las {time}',
  ],
  'Waits 1 hours at most': [
    'Waits 1 hour at most',
    'Wartet höchstens 1 Stunde',
    'Espera 1 hora como máximo',
  ],
  'Usually answers within 1 hours': [
    'Usually answers within an hour',
    'Antwortet meist innerhalb einer Stunde',
    'Suele responder en una hora',
  ],
  'You hear from us within 1 days, also when it is a no.': [
    'You hear from us within a day, also when it is a no.',
    'Sie hören innerhalb eines Tages von uns, auch wenn es eine Absage ist.',
    'Le respondemos en un día, también si es un no.',
  ],
  'You usually buy it every 1 days': [
    'You usually buy it every day',
    'Sie kaufen es sonst jeden Tag',
    'Sueles comprarlo cada día',
  ],
  'They wrote 1 days after it arrived, and had 30.': [
    'They wrote 1 day after it arrived, and had 30.',
    'Die Nachricht kam 1 Tag nach der Zustellung, möglich waren 30.',
    'Escribió 1 día después de la entrega y tenía 30.',
  ],
  'They wrote 1 days after it arrived. They have 30.': [
    'They wrote 1 day after it arrived. They have 30.',
    'Die Nachricht kam 1 Tag nach der Zustellung. Möglich sind 30.',
    'Escribió 1 día después de la entrega. Tiene 30.',
  ],

  'After 1 years': ['After 1 year', 'Nach 1 Jahr', 'Después de 1 año'],
  'Lasts about 1 years': [
    'Lasts about 1 year',
    'Hält noch etwa 1 Jahr',
    'Dura 1 año más, más o menos',
  ],
  'Not paid off within 1 years': [
    'Not paid off within 1 year',
    'Macht sich auch in 1 Jahr nicht bezahlt',
    'No se amortiza en 1 año',
  ],
  'Paid off after about 1 years': [
    'Paid off after about 1 year',
    'Macht sich nach etwa 1 Jahr bezahlt',
    'Se amortiza en 1 año, más o menos',
  ],
  'Nothing was written down for 1 months before': [
    'Nothing was written down for 1 month before',
    'Davor wurde 1 Monat lang nichts eingetragen',
    'Antes de esto no se anotó nada durante 1 mes',
  ],
  'Nothing was written down for 1 years before': [
    'Nothing was written down for 1 year before',
    'Davor wurde 1 Jahr lang nichts eingetragen',
    'Antes de esto no se anotó nada durante 1 año',
  ],
  'You are done 1 months earlier and save {saved}.': [
    'You are done 1 month earlier and save {saved}.',
    'Sie sind 1 Monat früher fertig und sparen {saved}.',
    'Termina 1 mes antes y ahorra {saved}.',
  ],
  'from 1 years': ['from 1 year', 'ab 1 Jahr', 'desde 1 año'],
  'up to 1 years': ['up to 1 year', 'bis 1 Jahr', 'hasta 1 año'],

  'from 1 reviews': ['from 1 review', 'aus 1 Bewertung', 'de 1 reseña'],
  '{name} gave 1 stars': [
    '{name} gave 1 star',
    '{name} gab 1 Stern',
    '{name} dio 1 estrella',
  ],
  '1 stars and up': ['1 star and up', 'Ab 1 Stern', '1 estrella o más'],
  'The newest with 1 stars or more': [
    'The newest with 1 star or more',
    'Die neuesten mit mindestens 1 Stern',
    'Las más recientes con 1 estrella o más',
  ],

  '1 changes': ['1 change', '1 Änderung', '1 cambio'],
  '1 days left': ['1 day left', '1 Tag übrig', 'Queda 1 día'],
  '1 months left': ['1 month left', '1 Monat übrig', 'Queda 1 mes'],
  '1 pieces in all': [
    '1 piece in all',
    'Insgesamt 1 Stück',
    '1 pieza en total',
  ],

  '1 details are missing': [
    '1 detail is missing',
    '1 Angabe fehlt',
    'Falta 1 dato',
  ],
  '1 things are still missing': [
    '1 thing is still missing',
    '1 Ding fehlt noch',
    'Todavía falta 1 cosa',
  ],
  '1 things chosen': [
    '1 thing chosen',
    '1 Ding ausgewählt',
    '1 elemento elegido',
  ],
  '1 steps so far': ['1 step so far', '1 Schritt bisher', '1 paso hasta ahora'],
  '1 letters left': ['1 letter left', 'Noch 1 Zeichen', 'Queda 1 letra'],
  '1 places left': ['1 place left', 'Noch 1 Platz', 'Queda 1 plaza'],
  '1 times in this tree': [
    'Once in this tree',
    '1-mal in diesem Stammbaum',
    '1 vez en este árbol',
  ],
  'Bought 1 times, last on {day}': [
    'Bought once, on {day}',
    '1-mal gekauft, am {day}',
    'Comprado 1 vez, el {day}',
  ],
  '1 didn’t work. They are still here, so you can try them again.': [
    '1 didn’t work. It is still here, so you can try it again.',
    '1 hat nicht geklappt. Es ist noch da, Sie können es also noch einmal versuchen.',
    '1 no ha funcionado. Sigue aquí, así que puedes intentarlo otra vez.',
  ],
  '1 of them wait for an answer for too long.': [
    '1 of them waits for an answer for too long.',
    '1 Person wartet zu lange auf eine Antwort.',
    '1 persona lleva demasiado tiempo esperando respuesta.',
  ],
  '1 waiting': ['1 waiting', '1 wartet', '1 esperando'],
  'Answer 1 more questions people ask first': [
    'Answer 1 more question people ask first',
    'Beantworten Sie noch 1 Frage, die alle zuerst stellen',
    'Responde 1 pregunta más que todos hacen primero',
  ],
  'It takes at least 1 pictures': [
    'It takes at least 1 picture',
    'Es braucht mindestens 1 Bild',
    'Hace falta al menos 1 imagen',
  ],
  'Print 1 labels': [
    'Print 1 label',
    '1 Etikett drucken',
    'Imprimir 1 etiqueta',
  ],
  'Write at least 1 characters': [
    'Write at least 1 character',
    'Mindestens 1 Zeichen schreiben',
    'Escribe al menos 1 carácter',
  ],
  'You have 1 recovery codes left.': [
    'You have 1 recovery code left.',
    'Sie haben noch 1 Notfallcode.',
    'Te queda 1 código de recuperación.',
  ],
  'You keep 1 points.': [
    'You keep 1 point.',
    'Es bleibt Ihnen 1 Punkt.',
    'Te queda 1 punto.',
  ],
  '1 more points and it’s yours': [
    '1 more point and it’s yours',
    'Noch 1 Punkt, dann gehört es Ihnen',
    '1 punto más y es tuyo',
  ],
  '1 more points until “{level}”': [
    '1 more point until “{level}”',
    'Noch 1 Punkt bis „{level}“',
    'Falta 1 punto para «{level}»',
  ],
  'Your last 1 changes are sent when you are back.': [
    'Your last change is sent when you are back.',
    'Ihre letzte Änderung wird gesendet, sobald Sie wieder da sind.',
    'Tu último cambio se enviará cuando vuelvas.',
  ],
  'With 1 photos, people see enough to decide': [
    'With 1 photo, people see enough to decide',
    'Mit 1 Foto sieht man genug, um sich zu entscheiden',
    'Con 1 foto se ve lo suficiente para decidir',
  ],
};

const wordsAt = (place: 0 | 1 | 2): Words =>
  Object.fromEntries(
    Object.entries(FOR_ONE).map(([key, said]) => [key, said[place]]),
  );

export const forOne = { en: wordsAt(0), de: wordsAt(1), es: wordsAt(2) };
