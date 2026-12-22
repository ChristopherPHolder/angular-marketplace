import { extensionOf } from '@marketplace/toolkit/files';

export interface FileValue {
  readonly name: string;
  readonly url: string;
  /** In bytes. */
  readonly size?: number;
  /** Such as `application/pdf`. */
  readonly type?: string;
  /**
   * What somebody chose and nobody uploaded yet. Whoever saves the form uploads
   * it and puts the address of the result into `url`.
   */
  readonly file?: File;
}

/** What the usual formats are good for, as their names say nothing to most people. */
export const MODEL_FORMATS: Readonly<Record<string, string>> = {
  stl: 'For 3D printers',
  '3mf': 'For 3D printers, with colors',
  obj: 'For most 3D programs',
  step: 'For engineering programs',
  stp: 'For engineering programs',
  glb: 'For websites and phones',
  gltf: 'For websites and phones',
  fbx: 'For games and animations',
  blend: 'For Blender',
  dxf: 'For laser cutters and mills',
};

/** Whether the market asks for something to print, mill or open in a program for 3D models. */
export function wantsModels(settings: unknown): boolean {
  return partsOf(settings)['models'] === true;
}

/** An address alone is enough: its last part is the name. */
export function readFile(value: unknown): FileValue | undefined {
  const parts = partsOf(typeof value === 'string' ? { url: value } : value);
  const chosen = parts['file'] instanceof File ? parts['file'] : undefined;
  const url = readUrl(parts['url']);
  if (!url && !chosen) return undefined;
  const name = textIn(parts['name']) ?? chosen?.name ?? nameIn(url ?? '');
  const size = readSize(parts['size']);
  const type = textIn(parts['type']);
  return {
    name,
    url: url ?? '',
    ...(size ? { size } : {}),
    ...(type ? { type } : {}),
    ...(chosen ? { file: chosen } : {}),
  };
}

function nameIn(url: string): string {
  const last =
    url
      .replace(/[?#].*$/, '')
      .split('/')
      .pop() ?? '';
  try {
    return decodeURIComponent(last) || url;
  } catch {
    return last;
  }
}

/** "PDF", for people who need to know whether they can open it. */
export function formatOf({ name, type = '' }: FileValue): string {
  return (extensionOf(name) || (type.split('/')[1] ?? '')).toUpperCase();
}
/** Such as `stl`, or `undefined` when it is no model. */
export function modelFormatOf(name: string): string | undefined {
  const extension = extensionOf(name);
  return extension in MODEL_FORMATS ? extension : undefined;
}

/** Sources write sizes of zero when they don't know them. */
function readSize(value: unknown): number | undefined {
  const size = finite(value);
  return size !== undefined && size > 0 ? size : undefined;
}

/** On this site or on another one, but nothing that runs, such as `javascript:`. */
function readUrl(value: unknown): string | undefined {
  const url = textIn(value);
  return url && /^(https?:\/\/|blob:|\/(?!\/))/i.test(url) ? url : undefined;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}

function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}
