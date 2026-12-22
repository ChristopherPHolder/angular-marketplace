import {
  MarketConfiguration,
  Options,
} from '@marketplace/core/configuration/util';
import { HttpError } from '../http/http-error';
import { expandModules } from '../markets/expand-modules';
import { Problem, problemsIn } from './problems';
import { Changes, SECTIONS, SectionName, isSame } from './sections';

export interface Version {
  readonly number: number;
  readonly publishedAt: string;
  /** Nobody, for what the market started with. */
  readonly by?: string;
  readonly note?: string;
  /** What changed since the one before. */
  readonly sections: readonly SectionName[];
}

export interface Draft {
  /** Goes up with every change, so two people don't undo each other's work unseen. */
  readonly revision: number;
  readonly changes: Changes;
  readonly changedAt?: string;
  readonly by?: string;
  readonly problems: readonly Problem[];
}

interface Kept {
  readonly version: Version;
  readonly configuration: MarketConfiguration;
}

/** Enough to go back a long way, and not forever. */
const MOST = 50;

/** What a market shows, what it is about to show, and what it showed before. */
export class MarketVersions {
  private kept: readonly Kept[];
  private changes: Changes = {};
  private revision = 1;
  private changedAt?: string;
  private by?: string;

  constructor(start: MarketConfiguration) {
    this.kept = [
      {
        version: {
          number: 1,
          publishedAt: new Date().toISOString(),
          sections: [],
        },
        configuration: complete(start),
      },
    ];
  }

  get published(): MarketConfiguration {
    return this.kept[0].configuration;
  }

  /** The latest first. */
  get versions(): readonly Version[] {
    return this.kept.map(({ version }) => version);
  }

  get draft(): Draft {
    const { revision, changes, changedAt, by } = this;
    const problems = problemsIn({ ...this.published, ...changes });
    return { revision, changes, changedAt, by, problems };
  }

  /** @param changes whole sections. `null` gives one back to what is published */
  save(
    revision: number,
    changes: Readonly<Partial<Record<SectionName, unknown>>>,
    by: string,
  ): Draft {
    this.expect(revision);
    const all: Options = { ...this.changes, ...changes };
    const { published } = this;
    this.changes = Object.fromEntries(
      Object.entries(all).filter(
        ([name, value]) =>
          value !== null &&
          !isSame(name, value, published[name as SectionName]),
      ),
    );
    this.touch(by);
    return this.draft;
  }

  publish(revision: number, note: string | undefined, by: string): Version {
    this.expect(revision);
    const sections = SECTIONS.filter((name) => name in this.changes);
    if (!sections.length) throw new HttpError(409, 'Nothing has changed');
    const [problem] = this.draft.problems;
    if (problem) throw new HttpError(422, problem.text);
    const version = {
      number: this.kept[0].version.number + 1,
      publishedAt: new Date().toISOString(),
      by,
      note,
      sections,
    };
    const configuration = complete({ ...this.published, ...this.changes });
    this.kept = [{ version, configuration }, ...this.kept].slice(0, MOST);
    this.changes = {};
    this.touch(by);
    return version;
  }

  /** Makes a draft of an earlier version. Nobody sees it before it is published. */
  restore(revision: number, number: number, by: string): Draft {
    const kept = this.kept.find(({ version }) => version.number === number);
    if (!kept) throw new HttpError(404, "This version doesn't exist");
    const { configuration } = kept;
    return this.save(
      revision,
      Object.fromEntries(SECTIONS.map((name) => [name, configuration[name]])),
      by,
    );
  }

  private expect(revision: number): void {
    if (revision !== this.revision) {
      throw new HttpError(409, 'Somebody changed this in the meantime');
    }
  }

  private touch(by: string): void {
    this.revision++;
    this.changedAt = new Date().toISOString();
    this.by = by;
  }
}

/** With everything its modules need. */
const complete = (configuration: MarketConfiguration) => ({
  ...configuration,
  modules: expandModules(configuration.modules),
});
