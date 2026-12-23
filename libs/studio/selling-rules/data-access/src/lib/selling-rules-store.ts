import { Service, computed, inject } from '@angular/core';
import {
  CheckoutRules,
  CheckoutStep,
  Deadline,
  FeeRule,
  SellingLimits,
  SellingRules,
  WayToSell,
} from '@marketplace/core/configuration/util';
import { USUAL_STEPS, hiddenFees } from '@marketplace/core/selling/util';
import { LISTING_SALE_MODE_OPTIONS } from '@marketplace/entities/listing/model';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { saleSteps } from './if-nobody-acts';

/** One way of selling, and whether sellers can choose it. */
export interface Way {
  readonly name: string;
  readonly label: string;
  readonly isOpen: boolean;
  readonly rule: WayToSell;
}

/** How a market sells, in the draft. */
@Service()
export class SellingRulesStore {
  private readonly draft = inject(StudioDraft);

  readonly rules = computed(
    (): SellingRules => this.draft.configuration()?.selling ?? {},
  );
  /** Until then the rules are those of a market that has none. */
  readonly isReady = computed(() => !!this.draft.configuration());
  readonly currency = computed(
    () => this.draft.configuration()?.currency ?? 'EUR',
  );
  readonly kinds = computed(() =>
    Object.entries(this.draft.configuration()?.catalog ?? {}).map(
      ([name, { label }]) => ({ name, label }),
    ),
  );

  readonly ways = computed((): readonly Way[] => {
    const { ways } = this.rules();
    return LISTING_SALE_MODE_OPTIONS.map(({ value: name, label }) => ({
      name,
      label,
      isOpen: !ways || name in ways,
      rule: ways?.[name] ?? {},
    }));
  });
  readonly fees = computed(() => this.rules().fees ?? []);
  readonly hiddenFees = computed(() => hiddenFees(this.rules()));
  readonly limits = computed(() => this.rules().limits ?? {});
  readonly saleSteps = computed(() => saleSteps(this.rules()));
  readonly checkout = computed(() => this.rules().checkout ?? {});
  /** Those of the market, or what every market starts with. */
  readonly steps = computed(() => {
    const { steps } = this.checkout();
    return steps?.length ? steps : USUAL_STEPS;
  });
  readonly hasOwnSteps = computed(() => !!this.checkout().steps?.length);

  /** The last one stays, or nobody could sell anything. */
  open(name: string, isOpen: boolean): void {
    const ways = this.ways().filter((way) =>
      way.name === name ? isOpen : way.isOpen,
    );
    if (ways.length) this.useWays(ways);
  }

  changeWay(name: string, changes: WayToSell): void {
    this.useWays(
      this.ways()
        .filter(({ isOpen }) => isOpen)
        .map((way) =>
          way.name === name
            ? { ...way, rule: known({ ...way.rule, ...changes }) }
            : way,
        ),
    );
  }

  /** Before the others: a new one is more special than the usual one. */
  addFee(fee: FeeRule): void {
    this.useFees([fee, ...this.fees()]);
  }

  changeFee(index: number, fee: FeeRule): void {
    this.useFees(
      this.fees().map((one, at) => (at === index ? known(fee) : one)),
    );
  }

  removeFee(index: number): void {
    this.useFees(this.fees().filter((_, at) => at !== index));
  }

  useFees(fees: readonly FeeRule[]): void {
    this.use({ fees: fees.length ? fees : undefined });
  }

  changeLimits(changes: SellingLimits): void {
    const limits = known({ ...this.limits(), ...changes });
    this.use({ limits: Object.keys(limits).length ? limits : undefined });
  }

  /** Without a deadline, a sale waits for as long as it takes. */
  setDeadline(status: string, deadline: Deadline | undefined): void {
    const { [status]: _, ...others } = this.rules().deadlines ?? {};
    const deadlines = deadline ? { ...others, [status]: deadline } : others;
    this.use({
      deadlines: Object.keys(deadlines).length ? deadlines : undefined,
    });
  }

  changeCheckout(changes: CheckoutRules): void {
    this.use({ checkout: known({ ...this.checkout(), ...changes }) });
  }

  useSteps(steps: readonly CheckoutStep[] | undefined): void {
    this.changeCheckout({ steps });
  }

  private useWays(ways: readonly Way[]): void {
    this.use({
      ways: Object.fromEntries(ways.map(({ name, rule }) => [name, rule])),
    });
  }

  private use(changes: SellingRules): void {
    this.draft.edit({ selling: known({ ...this.rules(), ...changes }) });
  }
}

/** What was taken back is gone, so the draft is the same as before again. */
const known = <Rules extends object>(rules: Rules): Rules =>
  Object.fromEntries(
    Object.entries(rules).filter(([, value]) => value !== undefined),
  ) as Rules;
