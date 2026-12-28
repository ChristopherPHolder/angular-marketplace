import { computed, inject } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { letAgentsHelp } from './agent-tools';
import { setUpPlace } from './set-up-steps';
import { SectionName, StudioDraft } from './studio-draft';

/**
 * What every page needs that changes a part of the draft. Give it to a
 * `studio-draft-editor`, which draws all of it around the fields:
 *
 * ```ts
 * protected readonly editing = editSections('studio.themes.manage', 'theme');
 * ```
 *
 * Call it where `inject()` works.
 */
export function editSections(
  permission: string,
  ...sections: readonly SectionName[]
) {
  const draft = inject(StudioDraft);
  const permissions = inject(Permissions);
  const saving = new Attempt();
  letAgentsHelp();
  return {
    isLoaded: computed(() => draft.configuration() !== undefined),
    error: draft.error,
    canManage: computed(() => permissions.can(permission)),
    isUnsaved: computed(() => draft.isEdited(...sections)),
    isWaiting: computed(() =>
      draft.waiting().some((section) => sections.includes(section)),
    ),
    isBusy: saving.isBusy,
    problem: saving.problem,
    save: () => saving.run(() => draft.save(...sections)),
    canStepBack: computed(() => draft.canGo('back', ...sections)),
    canStepForward: computed(() => draft.canGo('forward', ...sections)),
    stepBack: () => draft.go('back', ...sections),
    stepForward: () => draft.go('forward', ...sections),
    /** Everything that isn't saved. */
    discard: () => draft.undo(...sections),
    reload: () => draft.reload(),
    /** Where this page is on the way to a market that can open, until it is. */
    setUp: setUpPlace(),
  };
}
