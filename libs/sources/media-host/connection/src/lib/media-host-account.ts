import { ApiError } from '@marketplace/core/api/util';
import type {
  MediaHostInputs,
  MediaHostRecords,
  MediaHostResource,
} from './media-host-records';
import type {
  FileAnnouncement,
  UploadState,
  UploadTicketRecord,
} from './uploads';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://media.invalid/api/v1';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * Hands out a cursor as long as there is more, and counts time in milliseconds. A file never
 * comes through here: whoever has a ticket sends it to the address on it.
 */
export class MediaHostAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends MediaHostResource>(
    resource: R,
  ): Promise<readonly MediaHostRecords[R][]> {
    const found: MediaHostRecords[R][] = [];
    let cursor: string | undefined = '';
    while (cursor !== undefined) {
      const after = cursor && `&next_cursor=${encodeURIComponent(cursor)}`;
      const response = await this.send(
        'GET',
        `${this.path(resource)}?max_results=40${after}`,
      );
      const answer = (await response.json()) as {
        resources: readonly MediaHostRecords[R][];
        next_cursor?: string;
      };
      found.push(...answer.resources);
      cursor = answer.next_cursor;
    }
    return found;
  }

  async one<R extends MediaHostResource>(
    resource: R,
    id: string,
  ): Promise<MediaHostRecords[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof MediaHostInputs>(
    resource: R,
    input: MediaHostInputs[R],
  ): Promise<MediaHostRecords[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), input));
  }

  async change<R extends keyof MediaHostInputs>(
    resource: R,
    id: string,
    input: MediaHostInputs[R],
  ): Promise<MediaHostRecords[R]> {
    return this.read<R>(
      await this.send('PATCH', this.path(resource, id), input),
    );
  }

  async remove(resource: keyof MediaHostInputs, id: string): Promise<void> {
    await this.send('DELETE', this.path(resource, id));
  }

  /** Reserves a place for one file, for a quarter of an hour. */
  async announce(file: FileAnnouncement): Promise<UploadTicketRecord> {
    const response = await this.send('POST', `/${this.market}/uploads`, file);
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
    return `/${this.market}/uploads/${encodeURIComponent(ticket)}`;
  }

  private path(resource: MediaHostResource, id?: string): string {
    return `/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`;
  }

  private async read<R extends MediaHostResource>(
    response: Response,
  ): Promise<MediaHostRecords[R]> {
    const answer = (await response.json()) as MediaHostRecords[R];
    return answer;
  }

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async send(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.ask(method, path, body);
      if (response.ok) return response;

      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(
          Number(response.headers.get('Retry-After-Ms') ?? 1000),
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.error?.message ?? 'The media host refused, and didn’t say why',
      );
    }
  }

  private async ask(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    return this.reachOut(path, {
      method,
      headers: {
        Authorization: `Basic ${btoa(`${this.market}:${this.reach.key}`)}`,
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The media host doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
