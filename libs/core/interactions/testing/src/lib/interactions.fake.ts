import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import { Interaction, Interactions } from '@marketplace/core/interactions/util';

/** Lets a test choose how things respond, without configuring a market. */
@Service({ autoProvided: false })
export class InteractionsFake
  implements Pick<Interactions, 'choice' | 'enter'>
{
  private readonly chosen = signal<Readonly<Record<string, string>>>({});

  choose<Choice extends string>(
    interaction: Interaction<Choice>,
    choice: NoInfer<Choice>,
  ): void {
    this.chosen.update((all) => ({ ...all, [interaction.name]: choice }));
  }

  enter(): void {
    // What a test chose counts on every page.
  }

  choice<Choice extends string>(interaction: Interaction<Choice>): Choice {
    const chosen = this.chosen()[interaction.name];
    return (
      interaction.choices.find((choice) => choice === chosen) ??
      interaction.standard
    );
  }
}

export function provideInteractionsFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    InteractionsFake,
    { provide: Interactions, useExisting: InteractionsFake },
  ]);
}
