import type { Said } from './say';

/** What people talk about changes with what it is. */
export type Topic =
  | 'thing'
  | 'vehicle'
  | 'food'
  | 'home'
  | 'service'
  | 'course'
  | 'ticket';

export interface TalkWords {
  /** The one who wants it writes first, then they take turns. */
  readonly talks: readonly {
    readonly subject: Said;
    readonly said: readonly Said[];
  }[];
  readonly questions: readonly (readonly [question: Said, answer: Said])[];
  /** Most people are happy, as everywhere. */
  readonly reviews: readonly (readonly [
    stars: number,
    title: Said,
    text: Said,
  ])[];
}

export const TALK_WORDS: Readonly<Record<Topic, TalkWords>> = {
  thing: {
    talks: [
      {
        subject: [
          'Picking it up on Friday',
          'Abholen am Freitag',
          'Recogerlo el viernes',
        ],
        said: [
          [
            'Hello! Is it still available?',
            'Hallo! Ist es noch da?',
            '¡Hola! ¿Sigue disponible?',
          ],
          [
            'Yes, it is. Would you like to come and see it?',
            'Ja, ist es. Möchten Sie es sich ansehen?',
            'Sí. ¿Quieres venir a verlo?',
          ],
          [
            'Friday after five would be perfect.',
            'Freitag nach fünf wäre perfekt.',
            'El viernes después de las cinco sería perfecto.',
          ],
          [
            'Great, see you then. It is the green door.',
            'Gern, bis dann. Es ist die grüne Tür.',
            'Genial, nos vemos. Es la puerta verde.',
          ],
        ],
      },
      {
        subject: [
          'More pictures, please',
          'Mehr Bilder, bitte',
          'Más fotos, por favor',
        ],
        said: [
          [
            'Could you send me a picture of the back?',
            'Haben Sie noch ein Bild von der Rückseite?',
            '¿Me puedes mandar una foto de la parte de atrás?',
          ],
          [
            'Of course. I take one tonight, when the light is better.',
            'Klar. Ich mache heute Abend eins, dann ist das Licht besser.',
            'Claro. Hago una esta tarde, con mejor luz.',
          ],
          [
            'Thank you, that would help me a lot.',
            'Danke, das hilft mir sehr.',
            'Gracias, me ayudaría mucho.',
          ],
        ],
      },
      {
        subject: [
          'A little less?',
          'Geht beim Preis noch etwas?',
          '¿Un poco menos?',
        ],
        said: [
          [
            'I like it a lot. Would you take a little less?',
            'Es gefällt mir sehr. Ginge es auch für etwas weniger?',
            'Me gusta mucho. ¿Lo dejarías por un poco menos?',
          ],
          [
            'For somebody who takes it this week, yes. What did you have in mind?',
            'Wenn Sie es diese Woche nehmen, ja. Woran dachten Sie?',
            'Si te lo llevas esta semana, sí. ¿En cuánto habías pensado?',
          ],
          [
            'Ten percent less, and I pay today.',
            'Zehn Prozent weniger, und ich zahle heute.',
            'Un diez por ciento menos, y pago hoy.',
          ],
          [
            'All right. Send me an offer here, then I accept it.',
            'Einverstanden. Schicken Sie mir hier ein Angebot, dann nehme ich es an.',
            'De acuerdo. Mándame aquí una oferta y la acepto.',
          ],
        ],
      },
    ],
    questions: [
      [
        [
          'Can you also send it?',
          'Verschicken Sie es auch?',
          '¿También lo envías?',
        ],
        [
          'Yes, well packed and insured.',
          'Ja, gut verpackt und versichert.',
          'Sí, bien embalado y asegurado.',
        ],
      ],
      [
        [
          'Is there anything wrong with it?',
          'Ist irgendetwas damit nicht in Ordnung?',
          '¿Tiene algún defecto?',
        ],
        [
          'Only what you see in the pictures.',
          'Nur, was Sie auf den Bildern sehen.',
          'Solo lo que se ve en las fotos.',
        ],
      ],
      [
        [
          'Can I see it on Saturday?',
          'Kann ich es am Samstag ansehen?',
          '¿Puedo verlo el sábado?',
        ],
        [
          'Yes, any time after ten.',
          'Ja, jederzeit nach zehn.',
          'Sí, a cualquier hora después de las diez.',
        ],
      ],
      [
        [
          'Is the receipt still there?',
          'Gibt es die Rechnung noch?',
          '¿Conservas la factura?',
        ],
        [
          'It is, and it goes with it.',
          'Ja, und sie ist dabei.',
          'Sí, y va incluida.',
        ],
      ],
      [
        [
          'How quickly can you send it?',
          'Wie schnell können Sie es verschicken?',
          '¿Cuánto tardas en enviarlo?',
        ],
        [
          'On the next working day, if you order before noon.',
          'Am nächsten Werktag, wenn Sie vor Mittag bestellen.',
          'Al siguiente día laborable, si lo pides antes del mediodía.',
        ],
      ],
      [
        [
          'What if I don’t like it once it is here?',
          'Was ist, wenn es mir doch nicht gefällt?',
          '¿Y si al recibirlo no me gusta?',
        ],
        [
          'Send it back within fourteen days, the way it came.',
          'Schicken Sie es innerhalb von vierzehn Tagen so zurück, wie es kam.',
          'Devuélvelo en catorce días, tal como llegó.',
        ],
      ],
      [
        [
          'How will it be packed?',
          'Wie wird es verpackt?',
          '¿Cómo lo vas a embalar?',
        ],
        [
          'In a box inside a box, with paper all around it.',
          'In einem Karton im Karton, mit Papier rundherum.',
          'En una caja dentro de otra, con papel alrededor.',
        ],
      ],
    ],
    reviews: [
      [
        5,
        ['Better than expected', 'Besser als erwartet', 'Mejor de lo esperado'],
        [
          'It looks exactly like in the pictures.',
          'Es sieht genau aus wie auf den Bildern.',
          'Es igual que en las fotos.',
        ],
      ],
      [
        5,
        ['Would buy again', 'Jederzeit wieder', 'Volvería a comprar'],
        [
          'Friendly, quick and carefully packed.',
          'Freundlich, schnell und sorgfältig verpackt.',
          'Amable, rápido y muy bien embalado.',
        ],
      ],
      [
        5,
        ['A real find', 'Ein echter Fund', 'Todo un hallazgo'],
        [
          'I had been looking for this for two years.',
          'Danach habe ich zwei Jahre lang gesucht.',
          'Llevaba dos años buscándolo.',
        ],
      ],
      [
        4,
        ['Happy with it', 'Zufrieden', 'Contento con la compra'],
        [
          'Took a day longer than promised, but worth the wait.',
          'Kam einen Tag später als versprochen, aber das Warten hat sich gelohnt.',
          'Tardó un día más de lo prometido, pero mereció la pena.',
        ],
      ],
      [
        3,
        ['It’s all right', 'Ganz in Ordnung', 'No está mal'],
        [
          'Does what it should. For the price I expected a little more.',
          'Tut, was es soll. Für den Preis hatte ich etwas mehr erwartet.',
          'Cumple. Por el precio esperaba un poco más.',
        ],
      ],
      [
        2,
        [
          'Not as described',
          'Anders als beschrieben',
          'No es como se describe',
        ],
        [
          'There is a scratch that nobody mentioned.',
          'Es hat einen Kratzer, den niemand erwähnt hat.',
          'Tiene un arañazo que nadie mencionó.',
        ],
      ],
    ],
  },
  vehicle: {
    talks: [
      {
        subject: ['A test drive', 'Eine Probefahrt', 'Probarlo'],
        said: [
          [
            'Hello! Could I try it before I decide?',
            'Hallo! Kann ich vorher eine Probefahrt machen?',
            '¡Hola! ¿Podría probarlo antes de decidirme?',
          ],
          [
            'Sure. Bring your licence, and I have it warmed up.',
            'Klar. Bringen Sie den Führerschein mit, ich lasse ihn warmlaufen.',
            'Claro. Trae el carné y te lo tengo en marcha.',
          ],
          [
            'Would Saturday morning suit you?',
            'Passt Ihnen Samstagvormittag?',
            '¿Te viene bien el sábado por la mañana?',
          ],
          [
            'Saturday at ten. You see the yard from the road.',
            'Samstag um zehn. Den Hof sieht man von der Straße.',
            'El sábado a las diez. La nave se ve desde la carretera.',
          ],
        ],
      },
      {
        subject: [
          'About the last service',
          'Zur letzten Wartung',
          'Sobre la última revisión',
        ],
        said: [
          [
            'What was done at the last service?',
            'Was wurde bei der letzten Wartung gemacht?',
            '¿Qué se le hizo en la última revisión?',
          ],
          [
            'Oil, all filters and new brake pads. I have the invoice here.',
            'Öl, alle Filter und neue Bremsbeläge. Die Rechnung liegt hier.',
            'Aceite, todos los filtros y pastillas de freno. Tengo aquí la factura.',
          ],
          [
            'Very good. Could you send me a picture of it?',
            'Sehr gut. Können Sie mir ein Foto davon schicken?',
            'Muy bien. ¿Me mandas una foto?',
          ],
        ],
      },
      {
        subject: [
          'Would you deliver it?',
          'Würden Sie es liefern?',
          '¿Lo llevarías tú?',
        ],
        said: [
          [
            'I have no trailer. Could you bring it to me?',
            'Ich habe keinen Anhänger. Könnten Sie es mir bringen?',
            'No tengo remolque. ¿Me lo podrías traer?',
          ],
          [
            'Up to a hundred kilometres that is no problem. Where are you?',
            'Bis hundert Kilometer ist das kein Problem. Wo sind Sie?',
            'Hasta cien kilómetros no hay problema. ¿Dónde estás?',
          ],
          [
            'About forty kilometres north of you.',
            'Etwa vierzig Kilometer nördlich von Ihnen.',
            'A unos cuarenta kilómetros al norte.',
          ],
          [
            'Then I bring it, and we look at everything together.',
            'Dann bringe ich es, und wir gehen alles zusammen durch.',
            'Entonces te lo llevo y lo revisamos todo juntos.',
          ],
        ],
      },
    ],
    questions: [
      [
        [
          'Is the service book complete?',
          'Ist das Serviceheft vollständig?',
          '¿Está completo el libro de mantenimiento?',
        ],
        [
          'Yes, from the first day.',
          'Ja, vom ersten Tag an.',
          'Sí, desde el primer día.',
        ],
      ],
      [
        [
          'Was it kept indoors?',
          'Stand es immer unter Dach?',
          '¿Ha estado siempre a cubierto?',
        ],
        [
          'Every winter, yes. In summer it stood under a roof.',
          'Jeden Winter, ja. Im Sommer stand es überdacht.',
          'Todos los inviernos, sí. En verano, bajo techo.',
        ],
      ],
      [
        [
          'Does it leak anywhere?',
          'Verliert es irgendwo Öl?',
          '¿Pierde aceite por algún sitio?',
        ],
        [
          'No, it is dry. You are welcome to look underneath.',
          'Nein, alles trocken. Sie können gern darunter schauen.',
          'No, está seco. Puedes mirar por debajo cuando quieras.',
        ],
      ],
      [
        [
          'Would you take my old one in part payment?',
          'Nehmen Sie mein altes in Zahlung?',
          '¿Aceptas el mío como parte del pago?',
        ],
        [
          'Send me pictures of it, and I tell you what it is worth to me.',
          'Schicken Sie mir Bilder, dann sage ich, was es mir wert ist.',
          'Mándame fotos y te digo cuánto te doy por él.',
        ],
      ],
    ],
    reviews: [
      [
        5,
        ['Runs like new', 'Läuft wie neu', 'Va como nuevo'],
        [
          'Everything the seller said was true, down to the last hour of work.',
          'Alles, was der Verkäufer gesagt hat, stimmte, bis zur letzten Betriebsstunde.',
          'Todo lo que dijo el vendedor era cierto, hasta la última hora de uso.',
        ],
      ],
      [
        5,
        ['An honest seller', 'Ein ehrlicher Verkäufer', 'Un vendedor honrado'],
        [
          'Showed me the weak spots himself before I asked.',
          'Hat mir die Schwachstellen gezeigt, bevor ich fragen konnte.',
          'Me enseñó los puntos débiles antes de que preguntara.',
        ],
      ],
      [
        4,
        ['Good machine', 'Gute Maschine', 'Buena máquina'],
        [
          'Tyres are due next year, as described. Otherwise nothing to say.',
          'Nächstes Jahr sind Reifen fällig, wie beschrieben. Sonst nichts zu sagen.',
          'El año que viene toca cambiar ruedas, como decía el anuncio. Lo demás, perfecto.',
        ],
      ],
      [
        3,
        [
          'Fine after a repair',
          'Nach einer Reparatur gut',
          'Bien tras un arreglo',
        ],
        [
          'A hose had to be replaced in the first week. The seller paid half.',
          'In der ersten Woche war ein Schlauch fällig. Der Verkäufer hat die Hälfte bezahlt.',
          'Hubo que cambiar un manguito la primera semana. El vendedor pagó la mitad.',
        ],
      ],
      [
        2,
        [
          'More hours than said',
          'Mehr Stunden als gesagt',
          'Más horas de las dichas',
        ],
        [
          'It worked, but it had clearly seen more than I was told.',
          'Es lief, hatte aber deutlich mehr hinter sich als angegeben.',
          'Funcionaba, pero había trabajado bastante más de lo que me dijeron.',
        ],
      ],
    ],
  },
  food: {
    talks: [
      {
        subject: [
          'A larger amount',
          'Eine größere Menge',
          'Una cantidad mayor',
        ],
        said: [
          [
            'Hello! Could you deliver twenty crates every Monday?',
            'Hallo! Könnten Sie jeden Montag zwanzig Kisten liefern?',
            '¡Hola! ¿Podríais servir veinte cajas cada lunes?',
          ],
          [
            'We can. For a standing order the price is a little better, too.',
            'Können wir. Für eine feste Bestellung ist auch der Preis etwas besser.',
            'Sí. Con un pedido fijo, además, el precio mejora un poco.',
          ],
          [
            'That sounds good. We would start next week.',
            'Das klingt gut. Wir würden nächste Woche anfangen.',
            'Suena bien. Empezaríamos la semana que viene.',
          ],
        ],
      },
      {
        subject: [
          'Before six in the morning',
          'Vor sechs Uhr morgens',
          'Antes de las seis',
        ],
        said: [
          [
            'We open at six. Can you be here before that?',
            'Wir öffnen um sechs. Schaffen Sie es vorher?',
            'Abrimos a las seis. ¿Podéis llegar antes?',
          ],
          [
            'The first tour passes you at half past five.',
            'Die erste Tour kommt um halb sechs bei Ihnen vorbei.',
            'La primera ruta pasa por allí a las cinco y media.',
          ],
          [
            'Perfect. Somebody opens the back door.',
            'Perfekt. Jemand macht die Hintertür auf.',
            'Perfecto. Alguien os abrirá la puerta de atrás.',
          ],
        ],
      },
    ],
    questions: [
      [
        [
          'How long does it keep?',
          'Wie lange hält es sich?',
          '¿Cuánto aguanta?',
        ],
        [
          'Kept cool, about a week. The date is on every crate.',
          'Kühl gelagert etwa eine Woche. Das Datum steht auf jeder Kiste.',
          'En frío, más o menos una semana. La fecha va en cada caja.',
        ],
      ],
      [
        ['Where does it come from?', 'Woher kommt es?', '¿De dónde viene?'],
        [
          'From farms less than eighty kilometres away.',
          'Von Höfen, die keine achtzig Kilometer entfernt sind.',
          'De fincas a menos de ochenta kilómetros.',
        ],
      ],
      [
        [
          'Do you take empty crates back?',
          'Nehmen Sie leere Kisten zurück?',
          '¿Recogéis las cajas vacías?',
        ],
        [
          'Yes, with the next delivery.',
          'Ja, mit der nächsten Lieferung.',
          'Sí, con la siguiente entrega.',
        ],
      ],
    ],
    reviews: [
      [
        5,
        ['Fresh every time', 'Jedes Mal frisch', 'Siempre fresco'],
        [
          'We have ordered for months, and not one crate was bad.',
          'Wir bestellen seit Monaten, und keine Kiste war schlecht.',
          'Llevamos meses pidiendo y no ha salido mala ni una caja.',
        ],
      ],
      [
        5,
        [
          'Tastes like it should',
          'Schmeckt, wie es soll',
          'Sabe a lo que tiene que saber',
        ],
        [
          'Our guests ask where we buy it.',
          'Unsere Gäste fragen, wo wir das kaufen.',
          'Los clientes nos preguntan dónde lo compramos.',
        ],
      ],
      [
        4,
        ['Good and on time', 'Gut und pünktlich', 'Bueno y puntual'],
        [
          'Now and then the pieces differ in size.',
          'Die Größen sind ab und zu unterschiedlich.',
          'De vez en cuando el tamaño varía.',
        ],
      ],
      [
        3,
        ['A little too ripe', 'Etwas zu reif', 'Algo pasado'],
        [
          'Good for today, but nothing was left for the weekend.',
          'Für heute gut, aber bis zum Wochenende hielt es nicht.',
          'Bien para hoy, pero no llegó al fin de semana.',
        ],
      ],
    ],
  },
  home: {
    talks: [
      {
        subject: ['Coming to see it', 'Besichtigung', 'Visita'],
        said: [
          [
            'Hello! We are two and looking for a quiet place. Could we see it this week?',
            'Guten Tag! Wir sind zu zweit und suchen etwas Ruhiges. Könnten wir es diese Woche ansehen?',
            '¡Hola! Somos dos y buscamos algo tranquilo. ¿Podríamos verlo esta semana?',
          ],
          [
            'Gladly. Thursday at six, or Saturday at eleven?',
            'Gern. Donnerstag um sechs oder Samstag um elf?',
            'Claro. ¿El jueves a las seis o el sábado a las once?',
          ],
          [
            'Saturday suits us well.',
            'Samstag passt uns gut.',
            'El sábado nos viene bien.',
          ],
          [
            'Noted. Please ring at the lowest bell, I come down.',
            'Notiert. Bitte ganz unten klingeln, ich komme herunter.',
            'Apuntado. Llamad al timbre de abajo y bajo yo.',
          ],
        ],
      },
      {
        subject: ['What it costs to run', 'Nebenkosten', 'Los gastos'],
        said: [
          [
            'What do heating and water come to in a year?',
            'Wie hoch sind Heizung und Wasser im Jahr?',
            '¿Cuánto suman la calefacción y el agua al año?',
          ],
          [
            'About 1,900 last year. I can send you the bill.',
            'Letztes Jahr rund 1.900 Euro. Ich schicke Ihnen gern die Abrechnung.',
            'El año pasado, unos 1.900. Te puedo mandar el recibo.',
          ],
          [
            'Yes, please. Then we can plan with it.',
            'Ja, bitte. Dann können wir damit rechnen.',
            'Sí, por favor. Así podemos hacer cuentas.',
          ],
        ],
      },
      {
        subject: ['We have a dog', 'Wir haben einen Hund', 'Tenemos un perro'],
        said: [
          [
            'We have an old, quiet dog. Is that a problem?',
            'Wir haben einen alten, ruhigen Hund. Ist das ein Problem?',
            'Tenemos un perro mayor y tranquilo. ¿Es un problema?',
          ],
          [
            'Not at all. The neighbours have one, too.',
            'Überhaupt nicht. Die Nachbarn haben auch einen.',
            'Para nada. Los vecinos también tienen uno.',
          ],
        ],
      },
    ],
    questions: [
      [
        [
          'Can it be moved into earlier?',
          'Kann man auch früher einziehen?',
          '¿Se puede entrar antes?',
        ],
        [
          'Two weeks earlier is possible, it is empty by then.',
          'Zwei Wochen früher geht, dann steht es schon leer.',
          'Dos semanas antes sí, para entonces ya está vacío.',
        ],
      ],
      [
        [
          'How loud is the street at night?',
          'Wie laut ist die Straße nachts?',
          '¿Hay mucho ruido por la noche?',
        ],
        [
          'The bedrooms face the yard. You hear nothing there.',
          'Die Schlafzimmer gehen zum Hof. Dort hört man nichts.',
          'Los dormitorios dan al patio. Allí no se oye nada.',
        ],
      ],
      [
        [
          'Does the kitchen stay?',
          'Bleibt die Küche drin?',
          '¿Se queda la cocina?',
        ],
        [
          'Yes, with everything that is in the pictures.',
          'Ja, mit allem, was auf den Bildern zu sehen ist.',
          'Sí, con todo lo que se ve en las fotos.',
        ],
      ],
      [
        [
          'Is there room for two bicycles?',
          'Gibt es Platz für zwei Fahrräder?',
          '¿Hay sitio para dos bicicletas?',
        ],
        [
          'In the cellar, with a ramp from the yard.',
          'Im Keller, mit einer Rampe vom Hof.',
          'En el sótano, con rampa desde el patio.',
        ],
      ],
    ],
    reviews: [
      [
        5,
        ['Felt at home at once', 'Sofort zu Hause gefühlt', 'Como en casa'],
        [
          'Everything was as described, and the handover took ten minutes.',
          'Alles war wie beschrieben, und die Übergabe hat zehn Minuten gedauert.',
          'Todo era como lo describían, y la entrega duró diez minutos.',
        ],
      ],
      [
        5,
        ['Took time for us', 'Hat sich Zeit genommen', 'Nos dedicó tiempo'],
        [
          'We came twice and got an honest answer to every question.',
          'Wir waren zweimal da und bekamen auf jede Frage eine ehrliche Antwort.',
          'Fuimos dos veces y respondieron con sinceridad a todo.',
        ],
      ],
      [
        4,
        ['Bright and quiet', 'Hell und ruhig', 'Luminoso y tranquilo'],
        [
          'The rooms are a little smaller than they look in the pictures.',
          'Die Zimmer sind etwas kleiner, als sie auf den Bildern wirken.',
          'Las habitaciones son algo más pequeñas de lo que parecen en las fotos.',
        ],
      ],
      [
        3,
        ['Slow answers', 'Langsame Antworten', 'Tardan en contestar'],
        [
          'A nice place, but it took a week until we could see it.',
          'Schön, aber bis zur Besichtigung verging eine Woche.',
          'El sitio es bonito, pero tardamos una semana en poder verlo.',
        ],
      ],
    ],
  },
  service: {
    talks: [
      {
        subject: [
          'What would it cost?',
          'Was würde das kosten?',
          '¿Cuánto costaría?',
        ],
        said: [
          [
            'Hello! It is about two rooms, forty square metres. What would that cost?',
            'Hallo! Es geht um zwei Zimmer, vierzig Quadratmeter. Was würde das kosten?',
            '¡Hola! Son dos habitaciones, cuarenta metros cuadrados. ¿Cuánto costaría?',
          ],
          [
            'I would like to look at it first. Is Tuesday afternoon good?',
            'Ich würde es mir vorher gern ansehen. Passt Dienstagnachmittag?',
            'Me gustaría verlo antes. ¿Te va bien el martes por la tarde?',
          ],
          [
            'From four on somebody is at home.',
            'Ab vier ist jemand zu Hause.',
            'A partir de las cuatro hay alguien en casa.',
          ],
          [
            'Then I come at four, and you have a price the same evening.',
            'Dann komme ich um vier, und den Preis haben Sie noch am selben Abend.',
            'Pues voy a las cuatro y esa misma tarde tienes el precio.',
          ],
        ],
      },
      {
        subject: ['It is urgent', 'Es ist dringend', 'Es urgente'],
        said: [
          [
            'Something is dripping under the sink. Could you come today?',
            'Unter der Spüle tropft es. Könnten Sie heute kommen?',
            'Gotea debajo del fregadero. ¿Podrías venir hoy?',
          ],
          [
            'I can be there at half past five. Please turn off the water until then.',
            'Um halb sechs kann ich da sein. Bitte drehen Sie bis dahin das Wasser ab.',
            'Puedo estar a las cinco y media. Cierra el agua hasta entonces.',
          ],
          [
            'Done. Thank you for being so quick!',
            'Ist zu. Danke, dass es so schnell geht!',
            'Hecho. ¡Gracias por la rapidez!',
          ],
        ],
      },
    ],
    questions: [
      [
        [
          'Do you bring the material?',
          'Bringen Sie das Material mit?',
          '¿Traes tú el material?',
        ],
        [
          'Yes, and what is left over I take away again.',
          'Ja, und was übrig bleibt, nehme ich wieder mit.',
          'Sí, y lo que sobra me lo llevo.',
        ],
      ],
      [
        [
          'Do you also work on Saturdays?',
          'Arbeiten Sie auch samstags?',
          '¿Trabajas también los sábados?',
        ],
        [
          'Until noon, and it costs the same.',
          'Bis mittags, und es kostet dasselbe.',
          'Hasta mediodía, y cuesta lo mismo.',
        ],
      ],
      [
        [
          'Does it cost anything if you only look at it?',
          'Kostet es etwas, wenn Sie nur schauen?',
          '¿Cobras por venir a verlo?',
        ],
        [
          'Not if I get the job afterwards.',
          'Nicht, wenn ich danach den Auftrag bekomme.',
          'No, si luego me encargas el trabajo.',
        ],
      ],
    ],
    reviews: [
      [
        5,
        ['Came when promised', 'Kam wie versprochen', 'Vino cuando dijo'],
        [
          'Good work, a clean floor afterwards and exactly the price we agreed on.',
          'Gute Arbeit, danach ein sauberer Boden und genau der vereinbarte Preis.',
          'Buen trabajo, lo dejó todo limpio y cobró justo lo acordado.',
        ],
      ],
      [
        5,
        [
          'Explains what is done',
          'Erklärt, was gemacht wird',
          'Explica lo que hace',
        ],
        [
          'Now I know what was wrong, and how to keep it from happening again.',
          'Jetzt weiß ich, was los war und wie ich es künftig vermeide.',
          'Ahora sé qué pasaba y cómo evitar que se repita.',
        ],
      ],
      [
        4,
        ['Good work', 'Gute Arbeit', 'Buen trabajo'],
        [
          'It took half a day longer than planned, but nothing was left undone.',
          'Es dauerte einen halben Tag länger, aber es ist alles fertig geworden.',
          'Tardó medio día más, pero no dejó nada a medias.',
        ],
      ],
      [
        3,
        [
          'Fine, but hard to reach',
          'Gut, aber schwer zu erreichen',
          'Bien, pero difícil de localizar',
        ],
        [
          'The work is good. It took three calls to get a day for it.',
          'Die Arbeit ist gut. Für einen Termin waren drei Anrufe nötig.',
          'El trabajo está bien. Necesité tres llamadas para que me diera fecha.',
        ],
      ],
    ],
  },
  course: {
    talks: [
      {
        subject: [
          'Is it right for beginners?',
          'Auch für den Anfang?',
          '¿Sirve para empezar?',
        ],
        said: [
          [
            'Hello! I have never done this before. Can I follow?',
            'Hallo! Ich habe das noch nie gemacht. Komme ich da mit?',
            '¡Hola! No lo he hecho nunca. ¿Podré seguirlo?',
          ],
          [
            'You can. The first two lessons start from nothing.',
            'Ja. Die ersten beiden Lektionen fangen ganz von vorn an.',
            'Sí. Las dos primeras lecciones empiezan desde cero.',
          ],
          [
            'And what do I need at home?',
            'Und was brauche ich zu Hause?',
            '¿Y qué necesito en casa?',
          ],
          [
            'A table and an hour a week. The list of tools is in the first lesson.',
            'Einen Tisch und eine Stunde pro Woche. Die Werkzeugliste ist in der ersten Lektion.',
            'Una mesa y una hora a la semana. La lista de herramientas está en la primera lección.',
          ],
        ],
      },
    ],
    questions: [
      [
        [
          'How long can I watch it?',
          'Wie lange kann ich es ansehen?',
          '¿Durante cuánto tiempo puedo verlo?',
        ],
        [
          'For as long as you like, also after you finished.',
          'So lange Sie möchten, auch wenn Sie fertig sind.',
          'Todo el que quieras, también después de terminar.',
        ],
      ],
      [
        [
          'Does somebody look at what I made?',
          'Schaut sich jemand an, was ich gemacht habe?',
          '¿Alguien revisa lo que hago?',
        ],
        [
          'I do, every Thursday. Send me a picture.',
          'Ja, ich, jeden Donnerstag. Schicken Sie mir ein Bild.',
          'Sí, yo, todos los jueves. Mándame una foto.',
        ],
      ],
      [
        ['Are there subtitles?', 'Gibt es Untertitel?', '¿Tiene subtítulos?'],
        [
          'In English, German and Spanish.',
          'Auf Englisch, Deutsch und Spanisch.',
          'En inglés, alemán y español.',
        ],
      ],
    ],
    reviews: [
      [
        5,
        ['Finally understood it', 'Endlich verstanden', 'Por fin lo entiendo'],
        [
          'Small steps, clear pictures, and you make something in every lesson.',
          'Kleine Schritte, klare Bilder, und in jeder Lektion entsteht etwas.',
          'Pasos cortos, imágenes claras, y en cada lección haces algo.',
        ],
      ],
      [
        5,
        ['Worth every evening', 'Jeden Abend wert', 'Merece cada tarde'],
        [
          'I started with two left hands and now have a shelf on the wall.',
          'Ich habe mit zwei linken Händen angefangen, jetzt hängt ein Regal an der Wand.',
          'Empecé siendo un desastre y ahora tengo una estantería en la pared.',
        ],
      ],
      [
        4,
        ['Good, a little fast', 'Gut, etwas schnell', 'Bueno, algo rápido'],
        [
          'I watched the middle part twice. After that it was clear.',
          'Den mittleren Teil habe ich zweimal angesehen. Danach war es klar.',
          'Vi dos veces la parte central. Después quedó claro.',
        ],
      ],
      [
        3,
        [
          'More practice, please',
          'Mehr Übungen, bitte',
          'Más práctica, por favor',
        ],
        [
          'Well explained, but I would have liked more to do myself.',
          'Gut erklärt, aber ich hätte gern mehr selbst gemacht.',
          'Bien explicado, pero me habría gustado practicar más.',
        ],
      ],
    ],
  },
  ticket: {
    talks: [
      {
        subject: [
          'Two seats next to each other',
          'Zwei Plätze nebeneinander',
          'Dos asientos juntos',
        ],
        said: [
          [
            'Hello! Are there still two seats next to each other?',
            'Hallo! Gibt es noch zwei Plätze nebeneinander?',
            '¡Hola! ¿Quedan dos asientos juntos?',
          ],
          [
            'In row twelve, on the left. The view is good from there.',
            'In Reihe zwölf, links. Von dort sieht man gut.',
            'En la fila doce, a la izquierda. Se ve muy bien.',
          ],
          [
            'Then we take those.',
            'Dann nehmen wir die.',
            'Entonces nos quedamos con esos.',
          ],
        ],
      },
    ],
    questions: [
      [
        [
          'When do the doors open?',
          'Wann ist Einlass?',
          '¿A qué hora abren las puertas?',
        ],
        [
          'An hour before it starts.',
          'Eine Stunde vor Beginn.',
          'Una hora antes de empezar.',
        ],
      ],
      [
        [
          'Can I pass the ticket on?',
          'Kann ich das Ticket weitergeben?',
          '¿Puedo pasarle la entrada a otra persona?',
        ],
        [
          'Yes, until the day itself. You find that next to your ticket.',
          'Ja, bis zum Tag selbst. Das finden Sie neben Ihrem Ticket.',
          'Sí, hasta el mismo día. Lo encuentras junto a tu entrada.',
        ],
      ],
      [
        [
          'Is there a place for a wheelchair?',
          'Gibt es einen Platz für einen Rollstuhl?',
          '¿Hay sitio para una silla de ruedas?',
        ],
        [
          'There is, with a seat next to it. Write to us, and we keep it.',
          'Ja, mit einem Platz daneben. Schreiben Sie uns, dann halten wir ihn frei.',
          'Sí, con un asiento al lado. Escríbenos y te lo guardamos.',
        ],
      ],
    ],
    reviews: [
      [
        5,
        ['What an evening', 'Was für ein Abend', 'Qué noche'],
        [
          'Good sound, friendly people at the door and no queue.',
          'Guter Klang, nette Leute am Einlass und keine Schlange.',
          'Buen sonido, gente amable en la entrada y nada de cola.',
        ],
      ],
      [
        5,
        ['Worth the journey', 'Die Reise wert', 'Mereció el viaje'],
        [
          'We came from two hours away and would do it again tomorrow.',
          'Wir kamen aus zwei Stunden Entfernung und würden es morgen wieder tun.',
          'Vinimos desde dos horas de distancia y repetiríamos mañana mismo.',
        ],
      ],
      [
        4,
        ['Great, but warm', 'Toll, aber warm', 'Genial, pero con calor'],
        [
          'It got hot further up. Take something to drink.',
          'Weiter oben wurde es heiß. Nehmen Sie etwas zu trinken mit.',
          'Arriba hacía mucho calor. Lleva algo de beber.',
        ],
      ],
      [
        3,
        ['Started late', 'Fing spät an', 'Empezó tarde'],
        [
          'Good once it began, forty minutes after the time on the ticket.',
          'Gut, als es losging, vierzig Minuten nach der Zeit auf dem Ticket.',
          'Muy bien cuando empezó, cuarenta minutos después de la hora.',
        ],
      ],
    ],
  },
};
