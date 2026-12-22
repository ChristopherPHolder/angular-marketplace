import { Service, computed, inject, resource } from '@angular/core';
import {
  BuildingBlocks,
  InteractionBlock,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';

/** A moment, and what the draft makes of it. */
export interface MarketInteraction {
  readonly block: InteractionBlock;
  readonly value: string;
  readonly isChanged: boolean;
}

/** How a market reacts when people click, swipe and scroll. */
@Service()
export class InteractionsStore {
  private readonly blocks = inject(BuildingBlocks);
  private readonly draft = inject(StudioDraft);
  private readonly all = resource({ loader: () => this.blocks.all() });

  private readonly published = computed(
    () => this.draft.published()?.interactions ?? {},
  );
  private readonly chosen = computed(
    () => this.draft.configuration()?.interactions ?? {},
  );
  /** Missing while it loads. */
  readonly interactions = computed(
    (): readonly MarketInteraction[] | undefined => {
      if (!this.all.hasValue()) return undefined;
      return this.all.value().interactions.map((block) => {
        const before = this.published()[block.name] ?? block.standard;
        const value = this.chosen()[block.name] ?? block.standard;
        return { block, value, isChanged: value !== before };
      });
    },
  );

  choose({ name, standard }: InteractionBlock, value: string): void {
    const isSaid = name in this.published() || value !== standard;
    // In the same place as before, so choosing something back is no change.
    const chosen = { ...this.published(), ...this.chosen(), [name]: value };
    this.draft.edit({
      interactions: Object.fromEntries(
        Object.entries(chosen).filter(([one]) => one !== name || isSaid),
      ),
    });
  }
}
