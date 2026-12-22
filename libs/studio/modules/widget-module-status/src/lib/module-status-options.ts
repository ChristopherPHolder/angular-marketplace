/** What can be chosen about this widget. */
export interface ModuleStatusOptions {
  readonly shows: 'what changes' | 'what is off';
}

export const readModuleStatusOptions = ({
  shows = 'what changes',
}: Partial<ModuleStatusOptions> = {}): ModuleStatusOptions => ({ shows });
