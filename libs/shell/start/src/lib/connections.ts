import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';

/** What a program says about itself. Nobody checked its name. */
export interface Program {
  readonly name: string;
  /** Where the answer goes. */
  readonly returnsTo: string;
  /** Whether it may work for somebody from the demo. */
  readonly worksForDemoPeople: boolean;
}

/** Programs that ask whether they may work for somebody. */
@Service()
export class Connections {
  private readonly api = inject(ApiClient);

  /** @param asking the question, as it is in the address of the page */
  whoAsks(asking: string): Promise<Program> {
    return this.api.post('connections/look', { asking });
  }

  /** @returns where the program waits for the answer */
  async answer(asking: string, isAllowed: boolean): Promise<string> {
    const { goTo } = await this.api.post<{ goTo: string }>('connections', {
      asking,
      isAllowed,
    });
    return goTo;
  }
}
