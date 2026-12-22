import { isAccepted } from '@marketplace/toolkit/files';
import { UploadRequest } from './upload';

export interface FileRules {
  /** Such as `image/*` or `application/pdf`. */
  readonly types: readonly string[];
  readonly maxMegabytes: number;
}

export const IMAGE_RULES: FileRules = {
  types: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
  maxMegabytes: 20,
};

export interface FileProblem {
  /** In English, for the `text` pipe. */
  readonly text: string;
  readonly values: Readonly<Record<string, string | number>>;
}

/**
 * Says what is wrong before anybody waits for an upload. The backend checks
 * the content again: a name and a type are easy to make up.
 */
export function checkFile(
  { name, type, size }: UploadRequest,
  { types, maxMegabytes }: FileRules = IMAGE_RULES,
): FileProblem | undefined {
  if (!isAccepted({ name, type }, types.join(','))) {
    return {
      text: '{name} is not a kind of file we can use',
      values: { name },
    };
  }
  if (size > maxMegabytes * 1024 * 1024) {
    return {
      text: '{name} is larger than {max} MB',
      values: { name, max: maxMegabytes },
    };
  }
  return size === 0 ? { text: '{name} is empty', values: { name } } : undefined;
}
