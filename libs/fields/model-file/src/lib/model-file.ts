import { extensionOf } from '@marketplace/toolkit/files';

/** Something to print, mill or open in a program for 3D models. */
export interface ModelFile {
  readonly name: string;
  readonly url: string;
  /** In bytes. */
  readonly size?: number;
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

export function readModelFile(value: unknown): ModelFile | undefined {
  const parts = partsOf(typeof value === 'string' ? { url: value } : value);
  const chosen = parts['file'] instanceof File ? parts['file'] : undefined;
  const url = readUrl(parts['url']);
  const ending = url
    ?.replace(/[?#].*$/, '')
    .split('/')
    .pop();
  const name = textIn(parts['name']) ?? chosen?.name ?? ending;
  if (!name || (!url && !chosen) || !modelFormatOf(name)) return undefined;
  const size = readSize(parts['size']);
  return {
    name,
    url: url ?? '',
    ...(size ? { size } : {}),
    ...(chosen ? { file: chosen } : {}),
  };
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
