import {
  Asked,
  DEMO_KEY,
  RowKind,
  Shelf,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstArticles, newArticle } from './articles';
import { firstSelections, newSelection } from './selections';
import { TRANSLATIONS } from './translations';

const PAGE = 30;

interface Question {
  readonly action: 'list' | 'get' | 'create' | 'update' | 'delete' | 'texts';
  readonly type?: string;
  readonly id?: string;
  readonly after?: number;
  readonly fields?: object;
  readonly language?: string;
}

const tell = (data: unknown) => Response.json({ data });

/**
 * Stands in for the content system as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class ContentSystemInMemory extends StandIn {
  protected readonly provider = 'content-system';
  protected readonly start = '/v4/';
  protected readonly kinds: Readonly<Record<string, RowKind>> = {
    articles: {
      prefix: 'art-',
      first: firstArticles,
      fresh: newArticle,
    },
    selections: {
      prefix: 'sel-',
      first: firstSelections,
      fresh: newSelection,
    },
  };

  protected isKnown({ request }: Asked) {
    return request.headers.get('Authorization') === `Bearer ${DEMO_KEY}`;
  }

  protected refuse(status: number, message: string): Response {
    return Response.json({ errors: [{ status, message }] }, { status: 200 });
  }

  protected override async serve(
    { request }: Asked,
    shelf?: Shelf,
  ): Promise<Response> {
    const {
      action,
      type = '',
      id = '',
      after = 0,
      fields,
      language = '',
    } = (await request.json()) as Question;
    if (action === 'texts') return tell(TRANSLATIONS[language] ?? null);
    const kind = this.kinds[type];
    if (!shelf || !kind?.fresh)
      return this.refuse(404, 'There is nothing here');
    const rows = shelf.rowsOf(type, kind);
    if (action === 'list') {
      const next = after + PAGE;
      return tell({
        items: [...rows.values()].slice(after, next),
        next: next < rows.size ? next : null,
      });
    }
    if (action === 'create') return tell(shelf.add(type, kind, fields));
    const row = rows.get(id);
    if (action === 'get') return tell(row ?? null);
    if (!row) return this.refuse(404, `There is no ${id}`);
    if (action === 'delete') {
      rows.delete(id);
      return tell(null);
    }
    const changed = { ...row, ...fields };
    rows.set(id, changed);
    return tell(changed);
  }
}
