/** Where a client's editors write: guides, collections and the texts of the app. */
export default {
  name: 'content-system',
  what: 'the content system',
  about:
    'Where editors write guides, put collections together and translate the app.',
  style: { names: 'camel', words: 'camel', date: 'iso', picture: 'address' },
  dialect: {
    about:
      'Has a single address for everything, and always answers with a 200. Whether it worked\n * stands inside the answer.',
    address: 'https://content.invalid/v4',
    headers: 'Authorization: `Bearer ${this.reach.key}`',
    sentHeaders: "{ authorization: 'Bearer secret' }",
    pageSize: 30,
    pathMethod: false,
    top: `
type Answer<T> =
  | { readonly data: T; readonly errors?: undefined }
  | {
      readonly errors: readonly [
        { readonly status: number; readonly message: string; readonly retryIn?: number },
      ];
    };`,
    all: `const found: RECORD[] = [];
    let after: number | null = 0;
    while (after !== null) {
      const { items, next }: { items: readonly RECORD[]; next: number | null } =
        await this.ask({ action: 'list', type: resource, after });
      found.push(...items);
      after = next;
    }
    return found;`,
    one: "const found = await this.ask<ContentSystemRecords[R] | null>({ action: 'get', type: resource, id });\n    return found ?? undefined;",
    writes: `
  create<R extends keyof ContentSystemInputs>(type: R, fields: ContentSystemInputs[R]): Promise<ContentSystemRecords[R]> {
    return this.ask({ action: 'create', type, fields });
  }

  change<R extends keyof ContentSystemInputs>(type: R, id: string, fields: ContentSystemInputs[R]): Promise<ContentSystemRecords[R]> {
    return this.ask({ action: 'update', type, id, fields });
  }

  async remove(type: keyof ContentSystemInputs, id: string): Promise<void> {
    await this.ask({ action: 'delete', type, id });
  }

  /** What the app says in a language, by the English text. Nothing when nobody translated it. */
  texts(language: string): Promise<Readonly<Record<string, string>> | null> {
    return this.ask({ action: 'texts', language });
  }
`,
    send: `  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async ask<T>(question: object): Promise<T> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.reachOut(\`/\${this.market}\`, {
        method: 'POST',
        headers: { Authorization: \`Bearer \${this.reach.key}\`, 'Content-Type': 'application/json' },
        body: JSON.stringify(question),
      });
      const answer = (await response.json()) as Answer<T>;
      if (!answer.errors) return answer.data;
      const [{ status, message, retryIn = 1 }] = answer.errors;
      if (status !== 429 || attempt === ATTEMPTS) throw new ApiError(ourStatus(status), message);
      await this.reach.wait(retryIn * 1000);
    }
  }
`,
    askMethod: false,
    readMethod: false,
    busy: "Response.json({ errors: [{ status: 429, message: 'Busy', retryIn: 4 }] })",
    waited: '4000',
    refused:
      "Response.json({ errors: [{ status: 400, message: 'Not today' }] })",
    allowed: "request.headers.get('Authorization') === `Bearer ${DEMO_KEY}`",
    refusal: '{ errors: [{ status, message }] }',
    status: '200',
    parts: "market = ''",
    standInImports: "import { TRANSLATIONS } from './translations';",
    helpers: `const PAGE = 30;

interface Question {
  readonly action: 'list' | 'get' | 'create' | 'update' | 'delete' | 'texts';
  readonly type?: string;
  readonly id?: string;
  readonly after?: number;
  readonly fields?: object;
  readonly language?: string;
}

const tell = (data: unknown) => Response.json({ data });`,
    answer: `const { action, type = '', id = '', after = 0, fields, language = '' } = (await request.json()) as Question;
    if (action === 'texts') return tell(TRANSLATIONS[language] ?? null);
    const kind = KINDS[type];
    if (!shelf || !kind?.fresh) return refuse(404, 'There is nothing here');
    const rows = this.rowsOf(shelf, type, kind);
    if (action === 'list') {
      const next = after + PAGE;
      return tell({ items: [...rows.values()].slice(after, next), next: next < rows.size ? next : null });
    }
    if (action === 'create') {
      let number = rows.size + 1;
      while (rows.has(kind.prefix + number)) number++;
      const made = kind.fresh(fields, kind.prefix + number, shelf.books(type, this.now()));
      rows.set(made.id, made);
      return tell(made);
    }
    const row = rows.get(id);
    if (action === 'get') return tell(row ?? null);
    if (!row) return refuse(404, \`There is no \${id}\`);
    if (action === 'delete') {
      rows.delete(id);
      return tell(null);
    }
    const changed = { ...row, ...fields };
    rows.set(id, changed);
    return tell(changed);`,
    emptyPage: 'Response.json({ data: { items: [], next: null } })',
  },
  tests: `
  it('has the texts of the app, or says that nobody translated them', async () => {
    const account = createContentSystemConnection({ now }).account(harbour);

    expect(await account.texts('de')).toMatchObject({ Search: 'Suchen' });
    expect(await account.texts('tlh')).toBeNull();
  });
`,
  extra: {
    files: {
      'lib/translations.ts': `/** What the stand-in's translators got done so far. */
export const TRANSLATIONS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  en: {},
  de: {
    Search: 'Suchen', Save: 'Speichern', Saved: 'Gespeichert', Cancel: 'Abbrechen', Close: 'Schließen',
    Continue: 'Weiter', Back: 'Zurück', 'Add to bag': 'In den Einkaufskorb', 'Sign in': 'Anmelden',
    'Sign out': 'Abmelden', 'Try again': 'Noch einmal versuchen', Price: 'Preis', Seller: 'Anbieter',
    Category: 'Kategorie', Filters: 'Filter', 'Nothing found': 'Nichts gefunden', Messages: 'Nachrichten',
    Orders: 'Bestellungen', Delivery: 'Lieferung', Reviews: 'Bewertungen',
  },
  fr: {
    Search: 'Rechercher', Save: 'Enregistrer', Saved: 'Enregistré', Cancel: 'Annuler', Close: 'Fermer',
    Continue: 'Continuer', Back: 'Retour', 'Add to bag': 'Ajouter au panier', 'Sign in': 'Se connecter',
    'Sign out': 'Se déconnecter', 'Try again': 'Réessayer', Price: 'Prix', Seller: 'Vendeur',
    Category: 'Catégorie', Filters: 'Filtres', 'Nothing found': 'Aucun résultat', Messages: 'Messages',
    Orders: 'Commandes', Delivery: 'Livraison', Reviews: 'Avis',
  },
  it: {
    Search: 'Cerca', Save: 'Salva', Saved: 'Salvato', Cancel: 'Annulla', Close: 'Chiudi',
    Continue: 'Continua', Back: 'Indietro', 'Add to bag': 'Aggiungi al carrello', 'Sign in': 'Accedi',
    'Sign out': 'Esci', 'Try again': 'Riprova', Price: 'Prezzo', Seller: 'Venditore',
    Category: 'Categoria', Filters: 'Filtri', 'Nothing found': 'Nessun risultato', Messages: 'Messaggi',
    Orders: 'Ordini', Delivery: 'Consegna', Reviews: 'Recensioni',
  },
};
`,
    },
  },
  resources: [
    {
      entity: 'guide',
      path: 'articles',
      record: 'Article',
      prefix: 'art-',
      about: 'Something to read, watch or go to.',
      big: true,
      as: { title: 'localized', summary: 'localized' },
      renames: {
        title: 'headline',
        summary: 'teaser',
        sections: 'blocks',
        cover: 'heroImage',
        topic: 'channel',
        kind: 'contentType',
        authorName: 'byline',
        minutes: 'readingTime',
        startsAt: 'eventDate',
        place: 'venue',
        views: 'pageViews',
        publishedAt: 'publishDate',
        'sections.text': 'body',
      },
      values: { status: { published: 'live' } },
      over: '45',
      idOf: '`art-${index + 1}`',
      weights: { status: { published: 8, draft: 1, archived: 1 } },
      demo: ['draw', 'guideAbout'],
      before: `const types = world.categories.filter(({ parentId }) => !parentId);
    const { name: label, goods } = types[index % types.length];
    const guide = guideAbout({ goods, label, language: world.language }, Math.floor(index / types.length));
    const isEvent = guide.kind === 'event';`,
      seed: {
        title: 'guide.title',
        summary: 'guide.summary',
        sections: 'guide.sections',
        cover:
          'draw({ motif: goods.motif, hue: (index * 41) % 360, view: index % 2, alt: guide.title })',
        topic: 'guide.topic',
        kind: 'guide.kind',
        startsAt: 'isEvent ? at(chance.between(2, 80)) : undefined',
        place: 'isEvent ? guide.place : undefined',
        publishedAt: 'at(-chance.between(1, 300))',
      },
    },
    {
      entity: 'collection',
      path: 'selections',
      record: 'Selection',
      prefix: 'sel-',
      about: 'Listings an editor picked.',
      as: { name: 'localized' },
      renames: {
        name: 'headline',
        description: 'teaser',
        cover: 'heroImage',
        curator: 'byline',
        kind: 'contentType',
        listingIds: 'references',
        followers: 'subscriberCount',
        featured: 'pinned',
        updatedAt: 'modifiedDate',
      },
      values: { status: { published: 'live' } },
      demo: ['draw'],
      before: `const listings = chance.some(world.listings, 6);`,
      over: '30',
      idOf: '`sel-${index + 1}`',
      weights: { status: { published: 8, draft: 1 } },
      seed: {
        name: "`${chance.pick(['Picked this week', 'Under the radar', 'Made to last', 'Quiet beauties'])}, no. ${index + 1}`",
        cover:
          "draw({ motif: listings[0].goods.motif, hue: (index * 67) % 360, view: index % 3, alt: '' })",
        listingIds: 'listings.map(({ id }) => id)',
        updatedAt: 'at(-chance.between(0, 60))',
        featured: 'index < 3',
      },
    },
  ],
};
