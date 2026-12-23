import {
  MarketConfiguration,
  Options,
} from '@marketplace/core/configuration/util';
import { HttpError } from '@marketplace/server/http';
import { Records } from '@marketplace/toolkit/storage';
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

/** What becomes visible by itself, at a moment somebody chose. */
export interface Plan {
  readonly at: string;
  readonly note?: string;
  readonly by: string;
  readonly sections: readonly SectionName[];
}

/** Exactly what was planned: what somebody drafts after that isn't part of it. */
interface Planned {
  readonly plan: Plan;
  readonly changes: Changes;
}

/** The modules somebody chose, with everything they need. */
export type ExpandModules = (chosen: readonly string[]) => readonly string[];

interface Kept {
  readonly version: Version;
  readonly configuration: MarketConfiguration;
}

/** Everything somebody did in the studio. */
export interface SavedVersions {
  readonly kept: readonly Kept[];
  readonly changes: Changes;
  readonly revision: number;
  readonly changedAt?: string;
  readonly by?: string;
  readonly planned?: Planned;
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
  private planned?: Planned;

  /**
   * @param now the clock, which tests can set
   * @param saved once somebody changed something, this wins over `start`
   */
  constructor(
    start: MarketConfiguration,
    private readonly expandModules: ExpandModules,
    private readonly now: () => number = () => Date.now(),
    private readonly saved?: Records<SavedVersions>,
  ) {
    const before = saved?.get('all');
    if (before) {
      this.kept = before.kept;
      this.changes = before.changes;
      this.revision = before.revision;
      this.changedAt = before.changedAt;
      this.by = before.by;
      this.planned = before.planned;
      return;
    }
    this.kept = [
      {
        version: {
          number: 1,
          publishedAt: this.moment(),
          sections: [],
        },
        configuration: this.complete(start),
      },
    ];
  }

  /** Asking is what makes a plan come true, so there is no timer to lose. */
  get published(): MarketConfiguration {
    this.publishPlanned();
    return this.kept[0].configuration;
  }

  /** The latest first. */
  get versions(): readonly Version[] {
    this.publishPlanned();
    return this.kept.map(({ version }) => version);
  }

  get draft(): Draft {
    this.publishPlanned();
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
    const sections = this.ready(revision);
    const version = this.add(this.changes, {
      publishedAt: this.moment(),
      by,
      note,
      sections,
    });
    this.changes = {};
    this.touch(by);
    return version;
  }

  /** What becomes visible by itself, if anything. */
  get plan(): Plan | undefined {
    this.publishPlanned();
    return this.planned?.plan;
  }

  /** There is one at most: planning again replaces it. */
  schedule(
    revision: number,
    at: string,
    note: string | undefined,
    by: string,
  ): Plan {
    const sections = this.ready(revision);
    if (!(Date.parse(at) > this.now())) {
      throw new HttpError(422, 'This moment is over');
    }
    const plan = { at: new Date(at).toISOString(), note, by, sections };
    this.planned = { plan, changes: this.changes };
    this.keep();
    return plan;
  }

  /** The changes stay in the draft. */
  cancelPlan(): void {
    this.planned = undefined;
    this.keep();
  }

  /** What people saw with this version. */
  configurationOf(number: number): MarketConfiguration {
    return this.find(number).configuration;
  }

  /** Makes a draft of an earlier version. Nobody sees it before it is published. */
  restore(revision: number, number: number, by: string): Draft {
    const configuration = this.configurationOf(number);
    return this.save(
      revision,
      Object.fromEntries(SECTIONS.map((name) => [name, configuration[name]])),
      by,
    );
  }

  private find(number: number): Kept {
    this.publishPlanned();
    const kept = this.kept.find(({ version }) => version.number === number);
    if (!kept) throw new HttpError(404, "This version doesn't exist");
    return kept;
  }

  /** The sections that would change, when nothing speaks against it. */
  private ready(revision: number): readonly SectionName[] {
    this.expect(revision);
    const sections = SECTIONS.filter((name) => name in this.changes);
    if (!sections.length) throw new HttpError(409, 'Nothing has changed');
    const [problem] = this.draft.problems;
    if (problem) throw new HttpError(422, problem.text);
    return sections;
  }

  private publishPlanned(): void {
    const { planned } = this;
    if (!planned || Date.parse(planned.plan.at) > this.now()) return;
    // First, because adding a version asks what is published.
    this.planned = undefined;
    const { at, by, note, sections } = planned.plan;
    this.add(planned.changes, { publishedAt: at, by, note, sections });
    // What was drafted since then stays, compared to what people see now.
    const { published } = this;
    this.changes = Object.fromEntries(
      Object.entries(this.changes).filter(
        ([name, value]) => !isSame(name, value, published[name as SectionName]),
      ),
    );
    this.revision++;
    this.keep();
  }

  private add(changes: Changes, about: Omit<Version, 'number'>): Version {
    const version = { number: this.kept[0].version.number + 1, ...about };
    const configuration = this.complete({ ...this.published, ...changes });
    this.kept = [{ version, configuration }, ...this.kept].slice(0, MOST);
    return version;
  }

  /** With everything its modules need. */
  private complete(configuration: MarketConfiguration): MarketConfiguration {
    const modules = this.expandModules(configuration.modules);
    return { ...configuration, modules };
  }

  private expect(revision: number): void {
    this.publishPlanned();
    if (revision !== this.revision) {
      throw new HttpError(409, 'Somebody changed this in the meantime');
    }
  }

  private moment(): string {
    return new Date(this.now()).toISOString();
  }

  private touch(by: string): void {
    this.revision++;
    this.changedAt = this.moment();
    this.by = by;
    this.keep();
  }

  private keep(): void {
    const { kept, changes, revision, changedAt, by, planned } = this;
    this.saved?.set('all', {
      kept,
      changes,
      revision,
      changedAt,
      by,
      planned,
    });
  }
}
