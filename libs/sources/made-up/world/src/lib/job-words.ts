import type { InEveryLanguage } from './languages';

/** What a job says about itself, in the language of the market. */
export interface JobWords {
  readonly title: string;
  readonly summary: string;
  readonly about: string;
  readonly tasks: readonly string[];
  readonly skills: readonly string[];
}

const job = (
  title: string,
  summary: string,
  about: string,
  tasks: string,
  skills: string,
): JobWords => ({
  title,
  summary,
  about,
  tasks: tasks.split(' | '),
  skills: skills.split(' | '),
});

/** In the same order in every language: `JOB_FACTS` in marketing.ts goes with it. */
export const JOB_WORDS: InEveryLanguage<readonly JobWords[]> = {
  en: [
    job(
      'Warehouse lead',
      'You make sure that every parcel leaves on the day it should.',
      'You lead a team of eight, plan the week with them and know where everything is. When the lorry is late, people come to you first, because you stay calm.',
      'Plan shifts and holidays with the team | Keep the way from the shelf to the lorry short | Teach new people how we pack',
      'You have led people before | You notice when something stands in the wrong place | You are fine with starting at six',
    ),
    job(
      'Product designer',
      'You make buying from a stranger feel safe.',
      'You work with two developers and somebody from customer care. You talk to people who buy and sell every week, and draw what you learned the same day.',
      'Watch people use what we made | Draw, try and throw away | Look after our shared components with the developers',
      'You can show work and say why it is like that | You write short sentences | You know what a keyboard is for',
    ),
    job(
      'Customer care, evenings',
      'You are the one who answers when something went wrong.',
      'Most people who write to us are worried about their money. You find out what happened, say it plainly and decide what we do about it, without asking anybody first.',
      'Answer messages and calls | Decide on refunds up to a limit | Tell the product team what keeps coming back',
      'You write kindly and to the point | You can listen without interrupting | You like working from three to nine',
    ),
    job(
      'Backend developer',
      'You keep payments, orders and stock in step.',
      'Our systems talk to a dozen others, and all of them break at some point. You build what notices it and carries on, and you explain it so that the next person can change it.',
      'Build and run services for orders and payments | Write tests that fail for the right reason | Take your turn when something breaks at night, about once in two months',
      'You have run something that people depended on | You read other people’s code patiently | You say so when you don’t know',
    ),
    job(
      'Bookkeeper',
      'You know what we earned before the month is over.',
      'You match payments with orders, talk to our auditors and make sure that sellers get their money on time. You also throw out one form a year.',
      'Close the month | Check payouts to sellers | Prepare the yearly report',
      'You have closed a few years already | You find a missing cent | You can explain numbers to people who don’t like them',
    ),
    job(
      'Store assistant',
      'You help people find what they came for, or something better.',
      'Our store is small and has regulars. You open up, hand over orders, take things back and know the names of their dogs.',
      'Advise people | Hand over and take back orders | Keep the shop window interesting',
      'You like talking to people | You can carry a few heavy things | You have time on Saturdays',
    ),
    job(
      'Campaign manager',
      'You bring people to us who stay.',
      'You plan what we say, where and when, and look at what came of it. We don’t invent countdowns or shortages, so you need better ideas than that.',
      'Plan campaigns from the idea to the numbers | Work with creators and partners | Stop what doesn’t work',
      'You have planned campaigns before | You can calculate what a new customer may cost | You write texts yourself',
    ),
    job(
      'Recruiter',
      'You find people we would never have thought of.',
      'You are the first person applicants talk to and the one who calls when it is a no. Everybody gets an answer within ten days. That is on you.',
      'Write job ads that say what the job is | Lead first interviews | Make sure nobody waits for an answer',
      'You have hired people before | You can say no kindly | You question what a job ad demands',
    ),
    job(
      'Apprenticeship in logistics',
      'You learn everything between ordering and unpacking.',
      'In three years you work in goods in, dispatch, planning and purchasing. Somebody is there for you the whole time, and we want to keep you afterwards.',
      'Get to know each part of the warehouse | Plan a delivery route yourself | Look after a small project each year',
      'You have finished school or are about to | You are curious | You like working with others',
    ),
    job(
      'Quality inspector',
      'You decide whether something is what it says it is.',
      'You look at things before they go to buyers: is it real, is it complete, is it as described? You write down what you see so that others can follow it.',
      'Check and describe incoming things | Take pictures of damage | Train new inspectors',
      'You have an eye for details | You know a field very well | You stick to it when somebody insists',
    ),
    job(
      'Data analyst',
      'You answer questions that nobody has asked properly yet.',
      'Half of the work is finding out what somebody wants to know. The other half is saying it in one sentence and one chart.',
      'Work out questions with the teams | Keep the numbers everybody uses right | Say when we don’t know something',
      'You query data in your sleep | You draw charts people understand | You doubt your own results first',
    ),
    job(
      'Working student, content',
      'You write what people read before they buy.',
      'You write guides, check texts and take pictures now and then. You choose your hours, and exams come first.',
      'Write and update guides | Interview sellers | Find texts that nobody understands',
      'You study, whatever it is | You like writing | You ask until you have understood',
    ),
  ],
  de: [
    job(
      'Lagerleitung',
      'Sie sorgen dafür, dass jedes Paket an dem Tag losgeht, an dem es soll.',
      'Sie leiten ein achtköpfiges Team, planen mit ihm die Woche und wissen, wo alles steht. Wenn der Lkw zu spät kommt, kommen alle zuerst zu Ihnen, weil Sie ruhig bleiben.',
      'Schichten und Urlaub mit dem Team planen | Den Weg vom Regal zum Lkw kurz halten | Neuen zeigen, wie wir packen',
      'Sie haben schon Menschen geführt | Sie merken, wenn etwas am falschen Platz steht | Um sechs anzufangen ist für Sie in Ordnung',
    ),
    job(
      'Produktdesign',
      'Sie machen es sicher, bei Fremden zu kaufen.',
      'Sie arbeiten mit zwei Leuten aus der Entwicklung und einer Person aus dem Kundendienst. Jede Woche sprechen Sie mit Menschen, die kaufen und verkaufen, und zeichnen noch am selben Tag, was Sie gelernt haben.',
      'Zusehen, wie Menschen nutzen, was wir gebaut haben | Zeichnen, ausprobieren, wegwerfen | Unsere gemeinsamen Komponenten mit der Entwicklung pflegen',
      'Sie können Arbeiten zeigen und begründen | Sie schreiben kurze Sätze | Sie wissen, wozu eine Tastatur da ist',
    ),
    job(
      'Kundendienst am Abend',
      'Sie antworten, wenn etwas schiefgegangen ist.',
      'Die meisten, die uns schreiben, sorgen sich um ihr Geld. Sie finden heraus, was passiert ist, sagen es verständlich und entscheiden selbst, was wir tun.',
      'Nachrichten und Anrufe beantworten | Über Erstattungen bis zu einer Grenze entscheiden | Dem Produktteam sagen, was immer wieder vorkommt',
      'Sie schreiben freundlich und kommen auf den Punkt | Sie können zuhören, ohne zu unterbrechen | Sie arbeiten gern von drei bis neun',
    ),
    job(
      'Backend-Entwicklung',
      'Sie halten Zahlungen, Bestellungen und Bestand im Takt.',
      'Unsere Systeme sprechen mit einem Dutzend anderer, und jedes fällt irgendwann aus. Sie bauen, was das merkt und weitermacht, und erklären es so, dass andere es ändern können.',
      'Dienste für Bestellungen und Zahlungen bauen und betreiben | Tests schreiben, die aus dem richtigen Grund scheitern | Etwa alle zwei Monate nachts erreichbar sein',
      'Sie haben etwas betrieben, worauf sich andere verlassen haben | Sie lesen fremden Code geduldig | Sie sagen, wenn Sie etwas nicht wissen',
    ),
    job(
      'Buchhaltung',
      'Sie wissen, was wir verdient haben, bevor der Monat vorbei ist.',
      'Sie ordnen Zahlungen den Bestellungen zu, sprechen mit der Wirtschaftsprüfung und sorgen dafür, dass Verkäufer pünktlich ihr Geld bekommen. Und Sie schaffen jedes Jahr ein Formular ab.',
      'Den Monat abschließen | Auszahlungen an Verkäufer prüfen | Den Jahresbericht vorbereiten',
      'Sie haben schon einige Jahre abgeschlossen | Sie finden den fehlenden Cent | Sie erklären Zahlen auch Leuten, die sie nicht mögen',
    ),
    job(
      'Verkauf im Laden',
      'Sie helfen Leuten zu finden, was sie suchen, oder etwas Besseres.',
      'Unser Laden ist klein und hat Stammgäste. Sie sperren auf, geben Bestellungen aus, nehmen Dinge zurück und kennen die Namen ihrer Hunde.',
      'Beraten | Bestellungen ausgeben und zurücknehmen | Das Schaufenster spannend halten',
      'Sie reden gern mit Menschen | Sie können auch mal schwer tragen | Sie haben samstags Zeit',
    ),
    job(
      'Kampagnenmanagement',
      'Sie bringen Menschen zu uns, die bleiben.',
      'Sie planen, was wir wo und wann sagen, und sehen sich an, was daraus wurde. Wir erfinden keine Countdowns und keine Knappheit, Sie brauchen also bessere Ideen.',
      'Kampagnen von der Idee bis zu den Zahlen planen | Mit Kreativen und Partnern arbeiten | Beenden, was nichts bringt',
      'Sie haben schon Kampagnen geplant | Sie können ausrechnen, was ein neuer Kunde kosten darf | Sie schreiben Texte selbst',
    ),
    job(
      'Recruiting',
      'Sie finden Menschen, an die wir nie gedacht hätten.',
      'Mit Ihnen sprechen Bewerberinnen und Bewerber zuerst, und Sie rufen an, wenn es nichts wird. Alle bekommen innerhalb von zehn Tagen eine Antwort. Dafür stehen Sie.',
      'Anzeigen schreiben, die sagen, worum es geht | Erste Gespräche führen | Dafür sorgen, dass niemand auf Antwort wartet',
      'Sie haben schon Leute eingestellt | Sie können freundlich absagen | Sie hinterfragen, was eine Anzeige verlangt',
    ),
    job(
      'Ausbildung in der Logistik',
      'Sie lernen alles zwischen Bestellen und Auspacken.',
      'In drei Jahren arbeiten Sie im Wareneingang, im Versand, in der Planung und im Einkauf. Die ganze Zeit ist jemand für Sie da, und danach möchten wir Sie behalten.',
      'Jeden Teil des Lagers kennenlernen | Selbst eine Tour planen | Jedes Jahr ein kleines Projekt betreuen',
      'Sie haben die Schule abgeschlossen oder sind kurz davor | Sie sind neugierig | Sie arbeiten gern mit anderen',
    ),
    job(
      'Qualitätsprüfung',
      'Sie entscheiden, ob etwas ist, was es zu sein vorgibt.',
      'Sie sehen sich Dinge an, bevor sie zu den Käufern gehen: Ist es echt, vollständig und wie beschrieben? Sie schreiben auf, was Sie sehen, damit andere es nachvollziehen können.',
      'Eingehende Dinge prüfen und beschreiben | Schäden fotografieren | Neue einarbeiten',
      'Sie sehen Details | Sie kennen ein Fachgebiet sehr gut | Sie bleiben dabei, auch wenn jemand drängt',
    ),
    job(
      'Datenanalyse',
      'Sie beantworten Fragen, die noch niemand richtig gestellt hat.',
      'Die eine Hälfte der Arbeit ist herauszufinden, was jemand wissen will. Die andere ist, es in einem Satz und einem Diagramm zu sagen.',
      'Fragen mit den Teams klären | Die Zahlen richtig halten, die alle nutzen | Sagen, wenn wir etwas nicht wissen',
      'Sie fragen Daten im Schlaf ab | Sie zeichnen Diagramme, die man versteht | Sie zweifeln zuerst an Ihren eigenen Ergebnissen',
    ),
    job(
      'Werkstudium Redaktion',
      'Sie schreiben, was Menschen lesen, bevor sie kaufen.',
      'Sie schreiben Ratgeber, prüfen Texte und machen ab und zu Fotos. Ihre Zeiten suchen Sie sich aus, und Prüfungen gehen vor.',
      'Ratgeber schreiben und aktualisieren | Verkäufer interviewen | Texte finden, die niemand versteht',
      'Sie studieren, egal was | Sie schreiben gern | Sie fragen, bis Sie es verstanden haben',
    ),
  ],
  es: [
    job(
      'Responsable de almacén',
      'Se asegura de que cada paquete salga el día que toca.',
      'Dirige un equipo de ocho personas, planifica la semana con ellas y sabe dónde está todo. Si el camión llega tarde, acuden primero a usted, porque mantiene la calma.',
      'Planificar turnos y vacaciones con el equipo | Acortar el camino de la estantería al camión | Enseñar a los nuevos cómo empaquetamos',
      'Ya ha dirigido a personas | Nota cuando algo no está en su sitio | No le importa empezar a las seis',
    ),
    job(
      'Diseño de producto',
      'Hace que comprar a un desconocido sea seguro.',
      'Trabaja con dos personas de desarrollo y una de atención al cliente. Cada semana habla con gente que compra y vende, y dibuja lo aprendido el mismo día.',
      'Observar cómo se usa lo que hacemos | Dibujar, probar y descartar | Cuidar los componentes comunes con desarrollo',
      'Puede enseñar su trabajo y explicarlo | Escribe frases cortas | Sabe para qué sirve un teclado',
    ),
    job(
      'Atención al cliente, tardes',
      'Es quien responde cuando algo ha salido mal.',
      'Casi todos los que nos escriben están preocupados por su dinero. Averigua qué ha pasado, lo explica con claridad y decide qué hacemos, sin pedir permiso.',
      'Responder mensajes y llamadas | Decidir devoluciones hasta un límite | Contar al equipo de producto lo que se repite',
      'Escribe con amabilidad y al grano | Sabe escuchar sin interrumpir | Le gusta trabajar de tres a nueve',
    ),
    job(
      'Desarrollo backend',
      'Mantiene al día pagos, pedidos y existencias.',
      'Nuestros sistemas hablan con una docena de otros, y todos fallan alguna vez. Construye lo que lo detecta y sigue adelante, y lo explica para que otra persona pueda cambiarlo.',
      'Crear y operar servicios de pedidos y pagos | Escribir pruebas que fallan por el motivo correcto | Estar de guardia de noche, más o menos cada dos meses',
      'Ha operado algo de lo que otros dependían | Lee código ajeno con paciencia | Dice cuando no sabe algo',
    ),
    job(
      'Contabilidad',
      'Sabe lo que hemos ganado antes de que acabe el mes.',
      'Casa pagos con pedidos, habla con la auditoría y hace que los vendedores cobren a tiempo. Además, elimina un formulario al año.',
      'Cerrar el mes | Revisar los pagos a vendedores | Preparar el informe anual',
      'Ya ha cerrado varios años | Encuentra el céntimo que falta | Explica los números a quien no le gustan',
    ),
    job(
      'Venta en tienda',
      'Ayuda a encontrar lo que la gente busca, o algo mejor.',
      'La tienda es pequeña y tiene clientes de siempre. Abre, entrega pedidos, recoge devoluciones y sabe cómo se llaman sus perros.',
      'Aconsejar | Entregar pedidos y recoger devoluciones | Hacer que el escaparate llame la atención',
      'Le gusta hablar con la gente | Puede cargar algo de peso | Tiene tiempo los sábados',
    ),
    job(
      'Gestión de campañas',
      'Trae a personas que se quedan.',
      'Planifica qué decimos, dónde y cuándo, y mira qué resultó. No inventamos cuentas atrás ni escasez, así que necesita ideas mejores.',
      'Planificar campañas de la idea a los números | Trabajar con creadores y socios | Parar lo que no funciona',
      'Ya ha planificado campañas | Sabe calcular cuánto puede costar un cliente nuevo | Escribe los textos por su cuenta',
    ),
    job(
      'Selección de personal',
      'Encuentra a personas en las que nunca habríamos pensado.',
      'Es la primera persona con quien hablan los candidatos y quien llama cuando es que no. Todos reciben respuesta en diez días. De eso se encarga usted.',
      'Escribir anuncios que digan de qué va el trabajo | Hacer las primeras entrevistas | Evitar que alguien se quede esperando',
      'Ya ha contratado a gente | Sabe decir que no con amabilidad | Cuestiona lo que pide un anuncio',
    ),
    job(
      'Formación en logística',
      'Aprende todo lo que hay entre pedir y desempaquetar.',
      'En tres años trabaja en recepción, expedición, planificación y compras. Siempre hay alguien a su lado, y después queremos que se quede.',
      'Conocer cada parte del almacén | Planificar una ruta | Llevar un pequeño proyecto cada año',
      'Ha terminado la escuela o está a punto | Tiene curiosidad | Le gusta trabajar con otros',
    ),
    job(
      'Control de calidad',
      'Decide si algo es lo que dice ser.',
      'Mira las cosas antes de que lleguen al comprador: ¿es auténtico, está completo, es como se describe? Apunta lo que ve para que otros puedan seguirlo.',
      'Revisar y describir lo que llega | Fotografiar daños | Formar a nuevos revisores',
      'Tiene buen ojo para los detalles | Conoce muy bien un campo | Se mantiene firme si alguien insiste',
    ),
    job(
      'Análisis de datos',
      'Responde preguntas que nadie ha planteado bien todavía.',
      'La mitad del trabajo es averiguar qué quiere saber alguien. La otra mitad es decirlo en una frase y un gráfico.',
      'Aclarar preguntas con los equipos | Mantener correctos los números que usan todos | Decir cuándo no sabemos algo',
      'Consulta datos con los ojos cerrados | Hace gráficos que se entienden | Duda primero de sus propios resultados',
    ),
    job(
      'Prácticas en contenidos',
      'Escribe lo que la gente lee antes de comprar.',
      'Escribe guías, revisa textos y hace fotos de vez en cuando. Elige su horario, y los exámenes van primero.',
      'Escribir y actualizar guías | Entrevistar a vendedores | Encontrar textos que nadie entiende',
      'Estudia, da igual qué | Le gusta escribir | Pregunta hasta entenderlo',
    ),
  ],
};

/** What everybody gets, and what we ask everybody. */
export const JOB_OFFERS: InEveryLanguage<readonly string[]> = {
  en: [
    '30 days off, and your birthday',
    'A ticket for bus and train',
    'Two hours a week to learn something',
    'A bicycle you can keep',
    'Pay that everybody can look up',
  ],
  de: [
    '30 Tage frei und Ihr Geburtstag',
    'Ein Ticket für Bus und Bahn',
    'Zwei Stunden pro Woche zum Lernen',
    'Ein Fahrrad, das Sie behalten können',
    'Gehälter, die alle nachsehen können',
  ],
  es: [
    '30 días libres y su cumpleaños',
    'Un abono de transporte',
    'Dos horas a la semana para aprender',
    'Una bicicleta que puede quedarse',
    'Sueldos que todos pueden consultar',
  ],
};
export const JOB_QUESTIONS: InEveryLanguage<
  readonly [start: string, saturdays: string, wish: string]
> = {
  en: [
    'When could you start?',
    'Could you work on some Saturdays?',
    'What would you change here first?',
  ],
  de: [
    'Wann könnten Sie anfangen?',
    'Könnten Sie an manchen Samstagen arbeiten?',
    'Was würden Sie hier als Erstes ändern?',
  ],
  es: [
    '¿Cuándo podría empezar?',
    '¿Podría trabajar algunos sábados?',
    '¿Qué cambiaría aquí primero?',
  ],
};
export const APPLICATION_LETTERS: InEveryLanguage<readonly string[]> = {
  en: [
    'I have run a small workshop for six years and like it when things are in their place. Now I would like to do that with more than two people around me.',
    'I bought from you three times and once something went wrong. The way you solved it is why I am writing to you.',
    'I am changing fields. What I bring is ten years of dealing with people who are in a hurry.',
    'A friend works with you and has not complained once in two years. That made me curious.',
  ],
  de: [
    'Ich habe sechs Jahre lang eine kleine Werkstatt geführt und mag es, wenn alles an seinem Platz ist. Jetzt möchte ich das mit mehr als zwei Leuten um mich herum tun.',
    'Ich habe dreimal bei Ihnen gekauft, und einmal ging etwas schief. Wie Sie das gelöst haben, ist der Grund, warum ich schreibe.',
    'Ich wechsle das Fach. Ich bringe zehn Jahre Erfahrung mit Menschen mit, die es eilig haben.',
    'Jemand aus meinem Freundeskreis arbeitet bei Ihnen und hat sich in zwei Jahren kein einziges Mal beschwert. Das hat mich neugierig gemacht.',
  ],
  es: [
    'He llevado un pequeño taller durante seis años y me gusta que las cosas estén en su sitio. Ahora quiero hacerlo con más de dos personas a mi alrededor.',
    'Les he comprado tres veces y una vez algo salió mal. Por cómo lo resolvieron les escribo ahora.',
    'Cambio de sector. Aporto diez años de trato con gente que tiene prisa.',
    'Una amistad trabaja con ustedes y en dos años no se ha quejado ni una vez. Eso me dio curiosidad.',
  ],
};
