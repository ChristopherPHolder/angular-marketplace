/** Stores pictures and films, and makes them smaller. */
export default {
  name: 'media-host',
  what: 'the media host',
  about: 'Stores what people upload, and shows it in every size.',
  style: { names: 'snake', words: 'snake', date: 'millis', picture: 'image' },
  dialect: {
    about:
      'Hands out a cursor as long as there is more, and counts time in milliseconds. A file never\n * comes through here: whoever has a ticket sends it to the address on it.',
    address: 'https://media.invalid/api/v1',
    headers:
      'Authorization: `Basic ${btoa(`${this.market}:${this.reach.key}`)}`',
    sentHeaders: "{ authorization: `Basic ${btoa('harbour:secret')}` }",
    pageSize: 40,
    change: 'PATCH',
    all: `const found: RECORD[] = [];
    let cursor: string | undefined = '';
    while (cursor !== undefined) {
      const after = cursor && \`&next_cursor=\${encodeURIComponent(cursor)}\`;
      const response = await this.send('GET', \`\${this.path(resource)}?max_results=40\${after}\`);
      const answer = (await response.json()) as { resources: readonly RECORD[]; next_cursor?: string };
      found.push(...answer.resources);
      cursor = answer.next_cursor;
    }
    return found;`,
    imports:
      "import type { FileAnnouncement, UploadState, UploadTicketRecord } from './uploads';",
    members: `
  /** Reserves a place for one file, for a quarter of an hour. */
  async announce(file: FileAnnouncement): Promise<UploadTicketRecord> {
    const response = await this.send('POST', \`/\${this.market}/uploads\`, file);
    return (await response.json()) as UploadTicketRecord;
  }

  /** Whether the file is there by now, and what they see in it. */
  async arrival(ticket: string): Promise<UploadState> {
    const response = await this.send('GET', this.upload(ticket));
    return (await response.json()) as UploadState;
  }

  /** Deletes the file as well. */
  async discard(ticket: string): Promise<void> {
    await this.send('DELETE', this.upload(ticket));
  }

  private upload(ticket: string): string {
    return \`/\${this.market}/uploads/\${encodeURIComponent(ticket)}\`;
  }
`,
    waitFor: "Number(response.headers.get('Retry-After-Ms') ?? 1000)",
    busyHeaders: "{ 'Retry-After-Ms': '1500' }",
    waited: '1500',
    problemType: '{ error?: { message?: string } }',
    problem: 'answer.error?.message',
    allowed:
      "request.headers.get('Authorization') === `Basic ${btoa(`${market}:${DEMO_KEY}`)}`",
    refusal: '{ error: { message } }',
    standInImports: "import { UploadDesk } from './upload-desk';",
    standInFields: 'private readonly desks = new Map<string, UploadDesk>();',
    routes: `if (resource === 'uploads') {
      const desk = this.desks.get(market) ?? new UploadDesk(market, this.now);
      this.desks.set(market, desk);
      return desk.answer(request, id);
    }`,
    page: `const start = Number(url.searchParams.get('next_cursor') ?? 0);
  const end = start + Number(url.searchParams.get('max_results') ?? 40);
  return Response.json({
    resources: rows.slice(start, end),
    ...(end < rows.length && { next_cursor: String(end) }),
  });`,
    emptyPage: 'Response.json({ resources: [] })',
  },
  tests: `
  it('hands out a place for one file, and forgets it again', async () => {
    const account = createMediaHostConnection({ now }).account(harbour);

    const { ticket, expires_ms } = await account.announce({ filename: 'pier.jpg', mime: 'image/jpeg', bytes: 5_000 });

    expect(expires_ms).toBe(Date.parse('2026-03-09T12:15:00Z'));
    expect(await account.arrival(ticket)).toMatchObject({ state: 'stored', mime: 'image/jpeg', bytes: 5_000 });
    await account.discard(ticket);
    await expect(account.arrival(ticket)).rejects.toMatchObject({ status: 404 });
  });
`,
  extra: {
    index:
      "export type { FileAnnouncement, UploadState, UploadTicketRecord } from './lib/uploads';",
    files: {
      'lib/uploads.ts': `import type { Image } from './formats';

/** What we say about a file before it comes. */
export interface FileAnnouncement {
  readonly filename: string;
  readonly mime: string;
  readonly bytes: number;
}

export interface UploadTicketRecord {
  readonly ticket: string;
  /** Where the browser sends the file. Whoever knows it may do so, until it expires. */
  readonly upload_url: string;
  readonly expires_ms: number;
}

/** What became of it. They look into the file, and don't believe what we said. */
export type UploadState =
  | { readonly state: 'waiting' }
  | { readonly state: 'stored'; readonly mime: string; readonly bytes: number; readonly image: Image };
`,
      'lib/upload-desk.ts': `import { draw } from '@marketplace/sources/made-up/world';
import { toImage } from './formats';
import type { FileAnnouncement, UploadState, UploadTicketRecord } from './uploads';

const QUARTER_HOUR = 15 * 60_000;

/**
 * Takes in files for the stand-in. No browser reaches an address there, so every file
 * counts as arrived, and a drawing is shown in its place.
 */
export class UploadDesk {
  private readonly files = new Map<string, { readonly file: FileAnnouncement; readonly until: number }>();
  private handedOut = 0;

  constructor(
    private readonly market: string,
    private readonly now: () => Date,
  ) {}

  async answer(request: Request, ticket?: string): Promise<Response> {
    if (!ticket) return Response.json(this.open((await request.json()) as FileAnnouncement), { status: 201 });
    const known = this.files.get(ticket);
    if (!known || this.now().getTime() > known.until) {
      return Response.json({ error: { message: \`There is no upload \${ticket}\` } }, { status: 404 });
    }
    if (request.method === 'DELETE') {
      this.files.delete(ticket);
      return new Response(null, { status: 204 });
    }
    return Response.json(this.look(known.file));
  }

  private open(file: FileAnnouncement): UploadTicketRecord {
    const ticket = \`up-\${++this.handedOut}\`;
    const until = this.now().getTime() + QUARTER_HOUR;
    this.files.set(ticket, { file, until });
    return { ticket, upload_url: \`https://media.invalid/in/\${this.market}/\${ticket}\`, expires_ms: until };
  }

  private look({ filename, mime, bytes }: FileAnnouncement): UploadState {
    // The same name always gets the same colour.
    const hue = [...filename].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 360;
    const image = toImage(draw({ motif: 'landscape', hue, alt: '' }));
    return { state: 'stored', mime, bytes, image };
  }
}
`,
    },
  },
  resources: [
    {
      entity: 'media-asset',
      path: 'assets',
      record: 'Asset',
      prefix: 'as_',
      about: 'A file they store.',
      big: true,
      renames: {
        name: 'filename',
        kind: 'resource_type',
        picture: 'preview',
        address: 'secure_url',
        alt: 'alt_text',
        credit: 'credit_line',
        seconds: 'duration',
        ownerId: 'uploader_ref',
        ownerName: 'uploader_name',
        uploadedAt: 'created_ms',
      },
      values: {
        status: {
          processing: 'pending',
          ready: 'active',
          rejected: 'blocked',
          archived: 'hidden',
        },
        kind: { document: 'raw', audio: 'sound', model: '3d' },
      },
      over: 'world.listings.slice(0, 120)',
      item: 'listing',
      idOf: '`as_${index + 1}`',
      weights: {
        status: { ready: 9, processing: 1, archived: 1 },
        kind: { image: 1 },
      },
      seed: {
        name: '`${listing.type}-${ownNumber(listing.id)}.svg`',
        picture: 'listing.pictures[0]',
        address: 'listing.pictures[0].src',
        alt: 'listing.title',
        folder: "'Products'",
        bytes: 'listing.pictures[0].src.length',
        seconds: 'undefined',
        ownerId:
          "world.sellers.find(({ id }) => id === listing.sellerId)?.userId ?? 'demo:2'",
      },
      fresh: { address: "input.preview?.url ?? ''" },
    },
  ],
};
