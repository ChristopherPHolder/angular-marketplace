import { presenceFilter, settings } from '../surfaces.mjs';

const readFileParts = `
/** Sources write sizes of zero when they don't know them. */
function readSize(value: unknown): number | undefined {
  const size = finite(value);
  return size !== undefined && size > 0 ? size : undefined;
}

/** On this site or on another one, but nothing that runs, such as \`javascript:\`. */
function readUrl(value: unknown): string | undefined {
  const url = textIn(value);
  return url && /^(https?:\\/\\/|blob:|\\/(?!\\/))/i.test(url) ? url : undefined;
}`;

const lengthModel = `
/** \`3:05\` for 185 seconds. */
export function writeLength(seconds: number): string {
  const all = Math.round(seconds);
  const [hours, minutes, rest] = [
    Math.floor(all / 3600),
    Math.floor(all / 60) % 60,
    all % 60,
  ];
  const digits = (part: number) => String(part).padStart(2, '0');
  return hours
    ? \`\${hours}:\${digits(minutes)}:\${digits(rest)}\`
    : \`\${minutes}:\${digits(rest)}\`;
}`;

const lengthPipe = {
  doc: '"3:05" for 185 seconds, as players show it.',
  from: 'number | undefined',
  code: 'return writeLength(value);',
};

const sizePipe = {
  doc: '"2.4 MB", in the language of the market.',
  from: 'number | undefined',
  code: 'return formatFileSize(value, this.texts.language());',
};

/** How a file somebody just chose goes along with its value until it is saved. */
const chosenFile = `
  /**
   * What somebody chose and nobody uploaded yet. Whoever saves the form uploads
   * it and puts the address of the result into \`url\`.
   */
  readonly file?: File;`;

/**
 * One file to choose, with what is known about it as fields below.
 *
 * @param emit an expression that makes the value of `file`
 * @param chosen how the file that is there already looks
 */
const fileInput = ({
  accept,
  icon,
  text,
  megabytes,
  emit,
  chosen,
  below = '',
  styles = '',
  members = '',
  tests = [],
}) => ({
  template: `
@if (value(); as chosen) {
  <div class="chosen">
    ${chosen}
    <button dsButton type="button" variant="ghost" (click)="valueChange.emit(undefined)">{{ 'Remove' | text }}</button>
  </div>
  ${below}
} @else {
  <ds-file-picker icon="${icon}" accept="${accept}" [maxSize]="maxSize" [language]="language()" [required]="attribute().required ?? false" [removeLabel]="removeLabel" (valueChange)="choose($event[0])" (rejected)="problem.set($event[0].reason)">{{ '${text}' | text }}</ds-file-picker>
}
@if (problem(); as reason) {
  <p role="alert">{{ (reason === 'size' ? 'This file is larger than {size}' : 'This kind of file does not work here') | text: { size: (maxSize | fileSize) } }}</p>
}`,
  styles: `
:host { display: grid; grid-template-columns: minmax(0, 1fr); gap: calc(var(--space) * 3); }
.chosen { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: calc(var(--space) * 2); overflow-wrap: anywhere; }
p { margin: 0; color: var(--color-danger); }
${styles}`,
  members: `
  protected readonly maxSize = ${megabytes} * 1_000_000;
  protected readonly language = computed(() => this.texts.language());
  protected readonly problem = signal('');
  protected readonly removeLabel = (file: File) =>
    this.texts.text('Remove {name}', { name: file.name });

  protected choose(file: File | undefined): void {
    this.problem.set('');
    if (file) this.valueChange.emit(${emit});
  }
${members}`,
  tests,
});

/** The address of a file that is only on this device so far. */
const preview = `
  /** The one that was saved, or the one on this device until then. */
  protected readonly preview = linkedSignal<File | undefined, string>({
    source: () => this.value()?.file,
    computation: (file, previous) => {
      if (previous?.value) URL.revokeObjectURL(previous.value);
      return file ? URL.createObjectURL(file) : '';
    },
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      const url = untracked(this.preview);
      if (url) URL.revokeObjectURL(url);
    });
  }`;

const stubUrls = `
  // jsdom has no addresses for files.
  URL.createObjectURL = () => 'blob:preview';
  URL.revokeObjectURL = () => undefined;`;

const downloadLink = `<a dsLink look="standalone" [attr.download]="file.name" [href]="file.url"><ds-icon name="download" /> {{ file.name }}</a>`;

const file = {
  type: 'FileValue',
  model: `
export interface FileValue {
  readonly name: string;
  readonly url: string;
  /** In bytes. */
  readonly size?: number;
  /** Such as \`application/pdf\`. */
  readonly type?: string;${chosenFile}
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
  const last = url.replace(/[?#].*$/, '').split('/').pop() ?? '';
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
${readFileParts}`,
  pipes: {
    fileSize: sizePipe,
    fileFormat: {
      doc: '"PDF", for people who need to know whether they can open it.',
      code: 'return formatOf(value);',
    },
  },
  display: {
    template: `
@if (value(); as file) {
  @if (file.url) {
    ${downloadLink}
  } @else {
    {{ file.name }}
  }
  <span class="about">{{ file | fileFormat }} {{ file.size | fileSize }}</span>
}`,
    styles: `
:host { overflow-wrap: anywhere; }
.about { margin-inline-start: calc(var(--space) * 2); color: var(--color-text-muted); font-size: 0.875em; }`,
  },
  cardLabel: {
    template: `
@if (value(); as file) {
  <ds-icon name="file" /> {{ file | fileFormat }}
}`,
  },
  filter: presenceFilter('Only with a file'),
  formInput: fileInput({
    accept: '.pdf,.doc,.docx,.xlsx,.txt,.csv,.zip',
    icon: 'file',
    text: 'Choose a file or drop it here',
    megabytes: 20,
    emit: `{
        name: file.name,
        url: '',
        size: file.size,
        type: typeOf(file),
        file,
      }`,
    chosen: `<span><ds-icon name="file" /> {{ chosen.name }} {{ chosen.size | fileSize }}</span>`,
    tests: [
      [
        'hands over what somebody chose, for whoever uploads it',
        `
  const changed = edit($FormInput);
  const manual = new File(['12345'], 'manual.pdf', { type: 'application/pdf' });

  await userEvent.upload(
    await screen.findByLabelText('Choose a file or drop it here'),
    manual,
  );

  expect(changed).toHaveBeenLastCalledWith({
    name: 'manual.pdf',
    url: '',
    size: 5,
    type: 'application/pdf',
    file: manual,
  });
  await userEvent.click(await screen.findByRole('button', { name: 'Remove' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
      [
        'says when a kind of file does not work',
        `
  const changed = edit($FormInput);

  fireEvent.drop(
    await screen.findByLabelText('Choose a file or drop it here'),
    { dataTransfer: { files: [new File(['x'], 'setup.exe')] } },
  );

  await screen.findByRole('alert');
  expect(changed).not.toHaveBeenCalled();`,
      ],
    ],
  }),
  comparisonCell: {
    template: `
@if (value(); as file) {
  {{ file | fileFormat }} {{ file.size | fileSize }}
}`,
  },
  tableCell: {
    template: `
@if (value(); as file) {
  @if (file.url) {
    <a dsLink look="quiet" [attr.download]="file.name" [href]="file.url">{{ file.name }}</a>
  } @else {
    {{ file.name }}
  }
}`,
  },
  settings: settings({ filter: 'yes-no' }),
  shows: [
    [
      { name: 'Manual.pdf', url: '/files/1', size: 2400000 },
      'Manual.pdfPDF 2.4 MB',
    ],
    ['https://example.com/files/size%20chart.xlsx?v=2', 'size chart.xlsxXLSX'],
  ],
  hides: [
    'javascript:alert(1)',
    { name: 'Manual.pdf' },
    'manual',
    12,
    null,
    [],
  ],
  short: [
    ['CardLabel', { name: 'Manual.pdf', url: '/files/1' }, 'PDF'],
    ['TableCell', { name: 'Manual.pdf', url: '/files/1' }, 'Manual.pdf'],
    [
      'ComparisonCell',
      { name: 'Manual.pdf', url: '/files/1', size: 5000 },
      'PDF 5 kB',
    ],
  ],
  tests: [],
};

const image = {
  type: 'ImageValue',
  model: `
export interface ImageValue {
  readonly url: string;
  /** What is on it, for people who don't see it. */
  readonly alt: string;
  /** In pixels. Together they keep its place free while it loads. */
  readonly width?: number;
  readonly height?: number;${chosenFile}
}

/** An address alone is enough, but then nobody knows what is on it. */
export function readImage(value: unknown): ImageValue | undefined {
  const parts = partsOf(typeof value === 'string' ? { url: value } : value);
  const chosen = parts['file'] instanceof File ? parts['file'] : undefined;
  const url = readUrl(parts['url']);
  if (!url && !chosen) return undefined;
  const width = readSize(parts['width']);
  const height = readSize(parts['height']);
  return {
    url: url ?? '',
    alt: textIn(parts['alt']) ?? '',
    ...(width && height ? { width, height } : {}),
    ...(chosen ? { file: chosen } : {}),
  };
}

export function ratioOf({ width, height }: ImageValue): string | undefined {
  return width && height ? \`\${width} / \${height}\` : undefined;
}
${readFileParts}`,
  pipes: { fileSize: sizePipe },
  display: {
    template: `
@if (value(); as image) {
  @if (image.url) {
    <ds-image [src]="image.url" [alt]="image.alt | text" [ratio]="ratio()" [style.max-inline-size.px]="image.width" />
  }
}`,
    styles: `
ds-image { display: block; }`,
    members: `
  protected readonly ratio = computed(() => {
    const image = this.value();
    return image && ratioOf(image);
  });`,
  },
  cardLabel: {
    doc: 'On a card, which has its own photo already: only a hint that there is more to see.',
    template: `
@if (value()) {
  <ds-icon name="image" /> {{ attribute().label | text }}
}`,
  },
  filter: presenceFilter('Only with a picture'),
  formInput: fileInput({
    accept: 'image/*',
    icon: 'camera',
    text: 'Choose a picture or drop it here',
    megabytes: 10,
    emit: `{ url: '', alt: this.value()?.alt ?? '', file }`,
    chosen: `<ds-image fit="contain" ratio="4 / 3" [src]="chosen.url || preview()" [alt]="chosen.alt" />`,
    below: `
<ds-form-field [label]="'What is on it' | text" [help]="'Read out to people who do not see it' | text">
  <input dsInput autocomplete="off" [value]="chosen.alt" (valueChange)="valueChange.emit({ ...chosen, alt: $event })" />
</ds-form-field>`,
    styles: `
ds-image { flex: 1 1 10em; max-inline-size: 16em; }`,
    members: preview,
    tests: [
      [
        'shows a picture before it is uploaded, and asks what is on it',
        `${stubUrls}
  const changed = edit($FormInput);
  const photo = new File(['x'], 'front.jpg', { type: 'image/jpeg' });

  await userEvent.upload(
    await screen.findByLabelText('Choose a picture or drop it here'),
    photo,
  );
  await userEvent.type(await screen.findByLabelText('What is on it'), 'Red bike');

  expect(changed).toHaveBeenLastCalledWith({
    url: '',
    alt: 'Red bike',
    file: photo,
  });
  const image = await screen.findByRole<HTMLImageElement>('img', {
    name: 'Red bike',
  });
  expect(image.src).toBe('blob:preview');`,
      ],
    ],
  }),
  comparisonCell: {
    template: `
@if (value(); as image) {
  @if (image.url) {
    <ds-image ratio="4 / 3" [src]="image.url" [alt]="image.alt | text" />
  }
}`,
    styles: `
ds-image { display: block; max-inline-size: 160px; }`,
  },
  tableCell: {
    template: `
@if (value(); as image) {
  @if (image.url) {
    <ds-image ratio="1" [src]="image.url" [alt]="image.alt | text" />
  }
}`,
    styles: `
ds-image { display: block; inline-size: 40px; }`,
  },
  settings: settings({ filter: 'yes-no' }),
  short: [['CardLabel', { url: '/photos/1.jpg', alt: 'Red bike' }, 'Image']],
  tests: [
    [
      'keeps the place free while the picture loads',
      `
  expect(ratioOf({ url: '/1.jpg', alt: '', width: 1200, height: 800 })).toBe('1200 / 800');
  expect(ratioOf({ url: '/1.jpg', alt: '' })).toBeUndefined();`,
    ],
    [
      'says what is on the picture, in every place',
      `
  const bike = { url: '/photos/1.jpg', alt: 'Red bike' };

  show($Display, bike);
  await screen.findByRole('img', { name: 'Red bike' });

  show($ComparisonCell, bike);
  await screen.findByRole('img', { name: 'Red bike' });

  show($TableCell, bike);
  await screen.findByRole('img', { name: 'Red bike' });`,
    ],
    [
      'shows nothing instead of something that is no picture',
      `
  const { value } = show($Display, { url: '/photos/1.jpg', alt: 'Red bike' });
  await screen.findByRole('img');

  value.set({ url: 'javascript:alert(1)', alt: 'Red bike' });
  await expect.poll(() => screen.queryByRole('img')).toBeNull();

  expect(readImage({ alt: 'Red bike' })).toBeUndefined();
  expect(readImage(['/photos/1.jpg'])).toBeUndefined();`,
    ],
  ],
};

const video = {
  type: 'VideoValue',
  model: `
export interface VideoValue {
  readonly url: string;
  /** What it shows. */
  readonly title: string;
  /** The address of the picture that is there before it plays. */
  readonly poster?: string;
  readonly seconds?: number;${chosenFile}
}

/** An address alone is enough. Without a title, the one of the attribute is used. */
export function readVideo(value: unknown): VideoValue | undefined {
  const parts = partsOf(typeof value === 'string' ? { url: value } : value);
  const chosen = parts['file'] instanceof File ? parts['file'] : undefined;
  const url = readUrl(parts['url']);
  if (!url && !chosen) return undefined;
  const poster = readUrl(parts['poster']);
  const seconds = readSize(parts['seconds']);
  return {
    url: url ?? '',
    title: textIn(parts['title']) ?? '',
    ...(poster ? { poster } : {}),
    ...(seconds ? { seconds } : {}),
    ...(chosen ? { file: chosen } : {}),
  };
}
${lengthModel}
${readFileParts}`,
  pipes: { length: lengthPipe, fileSize: sizePipe },
  display: {
    template: `
@if (value(); as video) {
  @if (video.url) {
    <figure>
      <ds-video [src]="video.url" [poster]="video.poster" [label]="video.title || attribute().label | text" [playLabel]="'Play' | text" />
      <figcaption>{{ video.title | text }} {{ video.seconds | length }}</figcaption>
    </figure>
  }
}`,
    styles: `
figure { margin: 0; }
figcaption { margin-block-start: var(--space); color: var(--color-text-muted); font-size: 0.875em; }`,
  },
  cardLabel: {
    template: `
@if (value(); as video) {
  <ds-icon name="video" /> {{ (video.seconds | length) || ('Video' | text) }}
}`,
  },
  filter: presenceFilter('Only with a video'),
  formInput: fileInput({
    accept: 'video/*',
    icon: 'video',
    text: 'Choose a video or drop it here',
    megabytes: 200,
    emit: `{
        url: '',
        title: this.value()?.title ?? '',
        file,
      }`,
    chosen: `<ds-video [src]="chosen.url || preview()" [poster]="chosen.poster" [label]="chosen.title || attribute().label | text" [playLabel]="'Play' | text" />`,
    below: `
<ds-form-field [label]="'What it shows' | text">
  <input dsInput autocomplete="off" [value]="chosen.title" (valueChange)="valueChange.emit({ ...chosen, title: $event })" />
</ds-form-field>`,
    styles: `
ds-video { flex: 1 1 14em; max-inline-size: 24em; }`,
    members: preview,
    tests: [
      [
        'lets people watch a video before it is uploaded',
        `${stubUrls}
  const changed = edit($FormInput);
  const ride = new File(['x'], 'ride.mp4', { type: 'video/mp4' });

  await userEvent.upload(
    await screen.findByLabelText('Choose a video or drop it here'),
    ride,
  );
  await userEvent.type(await screen.findByLabelText('What it shows'), 'First ride');

  expect(changed).toHaveBeenLastCalledWith({
    url: '',
    title: 'First ride',
    file: ride,
  });
  const player = await screen.findByLabelText<HTMLVideoElement>('First ride');
  expect(player.src).toBe('blob:preview');`,
      ],
      [
        'says how large a video can be',
        `
  const changed = edit($FormInput);
  const film = new File(['x'], 'film.mp4', { type: 'video/mp4' });
  Object.defineProperty(film, 'size', { value: 900_000_000 });

  await userEvent.upload(
    await screen.findByLabelText('Choose a video or drop it here'),
    film,
  );

  await screen.findByText('This file is larger than 200 MB');
  expect(changed).not.toHaveBeenCalled();`,
      ],
    ],
  }),
  comparisonCell: {
    template: `
@if (value(); as video) {
  <ds-icon name="check" [label]="'Yes' | text" /> {{ video.seconds | length }}
}`,
  },
  tableCell: {
    template: `
@if (value(); as video) {
  @if (video.url) {
    <a dsLink look="quiet" [href]="video.url">{{ video.title || 'Video' | text }}</a>
  }
}`,
  },
  settings: settings({ filter: 'yes-no' }),
  shows: [
    [
      { url: '/videos/1.mp4', title: 'First ride', seconds: 185 },
      'First ride 3:05',
    ],
  ],
  hides: [
    'javascript:alert(1)',
    { title: 'First ride' },
    12,
    null,
    ['/videos/1.mp4'],
  ],
  short: [
    ['CardLabel', { url: '/videos/1.mp4', seconds: 65 }, '1:05'],
    ['TableCell', { url: '/videos/1.mp4', title: 'First ride' }, 'First ride'],
    ['ComparisonCell', { url: '/videos/1.mp4', seconds: 4000 }, '1:06:40'],
  ],
  tests: [
    [
      'names the button that plays it',
      `
  show($Display, { url: '/videos/1.mp4', title: 'First ride' });

  await screen.findByRole('button', { name: 'Play: First ride' });`,
    ],
  ],
};

const audio = {
  type: 'AudioValue',
  model: `
export interface AudioValue {
  readonly url: string;
  /** Such as the name of a song. */
  readonly title: string;
  readonly seconds?: number;${chosenFile}
}

/** An address alone is enough. */
export function readAudio(value: unknown): AudioValue | undefined {
  const parts = partsOf(typeof value === 'string' ? { url: value } : value);
  const chosen = parts['file'] instanceof File ? parts['file'] : undefined;
  const url = readUrl(parts['url']);
  if (!url && !chosen) return undefined;
  const seconds = readSize(parts['seconds']);
  return {
    url: url ?? '',
    title: textIn(parts['title']) ?? '',
    ...(seconds ? { seconds } : {}),
    ...(chosen ? { file: chosen } : {}),
  };
}
${lengthModel}
${readFileParts}`,
  pipes: { length: lengthPipe, fileSize: sizePipe },
  display: {
    template: `
@if (value(); as audio) {
  @if (audio.url) {
    <figure>
      <figcaption>{{ audio.title | text }} {{ audio.seconds | length }}</figcaption>
      <!-- Nothing loads until somebody wants to hear it. -->
      <audio controls preload="none" [src]="audio.url" [attr.aria-label]="audio.title || attribute().label | text"></audio>
    </figure>
  }
}`,
    styles: `
figure { margin: 0; }
figcaption { margin-block-end: var(--space); }
audio { display: block; inline-size: 100%; max-inline-size: 28em; }`,
  },
  cardLabel: {
    template: `
@if (value(); as audio) {
  <ds-icon name="play" /> {{ (audio.seconds | length) || ('Listen' | text) }}
}`,
  },
  filter: presenceFilter('Only with something to listen to'),
  formInput: fileInput({
    accept: 'audio/*',
    icon: 'upload',
    text: 'Choose a recording or drop it here',
    megabytes: 50,
    emit: `{
        url: '',
        // "02 Night train.mp3" is a good start for a title.
        title: file.name.replace(/\\.[^.]+$/, '').replace(/^\\d+[\\s._-]+/, ''),
        file,
      }`,
    chosen: `<audio controls [src]="chosen.url || preview()" [attr.aria-label]="chosen.title || attribute().label | text"></audio>`,
    below: `
<ds-form-field [label]="'Title' | text">
  <input dsInput autocomplete="off" [value]="chosen.title" (valueChange)="valueChange.emit({ ...chosen, title: $event })" />
</ds-form-field>`,
    styles: `
audio { flex: 1 1 14em; min-inline-size: 0; }`,
    members: preview,
    tests: [
      [
        'makes a title of the name of the file',
        `${stubUrls}
  const changed = edit($FormInput);
  const song = new File(['x'], '02 Night train.mp3', { type: 'audio/mpeg' });

  await userEvent.upload(
    await screen.findByLabelText('Choose a recording or drop it here'),
    song,
  );

  expect(changed).toHaveBeenLastCalledWith({
    url: '',
    title: 'Night train',
    file: song,
  });
  const player = await screen.findByLabelText<HTMLAudioElement>('Night train');
  expect(player.src).toBe('blob:preview');`,
      ],
    ],
  }),
  comparisonCell: {
    template: `
@if (value(); as audio) {
  <ds-icon name="check" [label]="'Yes' | text" /> {{ audio.seconds | length }}
}`,
  },
  tableCell: {
    template: `
@if (value(); as audio) {
  {{ audio.title || 'Audio' | text }} {{ audio.seconds | length }}
}`,
  },
  settings: settings({ filter: 'yes-no' }),
  shows: [
    [
      { url: '/songs/1.mp3', title: 'Night train', seconds: 185 },
      'Night train 3:05',
    ],
  ],
  hides: [
    'javascript:alert(1)',
    { title: 'Night train' },
    12,
    null,
    ['/songs/1.mp3'],
  ],
  short: [
    ['CardLabel', { url: '/songs/1.mp3' }, 'Listen'],
    [
      'TableCell',
      { url: '/songs/1.mp3', title: 'Night train', seconds: 59.6 },
      'Night train 1:00',
    ],
    ['ComparisonCell', { url: '/songs/1.mp3', seconds: 65 }, '1:05'],
  ],
  tests: [
    [
      'loads nothing before somebody wants to hear it',
      `
  show($Display, { url: '/songs/1.mp3', title: 'Night train' });

  const player = await screen.findByLabelText<HTMLAudioElement>('Night train');
  expect(player.preload).toBe('none');
  expect(player.controls).toBe(true);`,
    ],
  ],
};

const modelFile = {
  type: 'ModelFile',
  model: `
/** Something to print, mill or open in a program for 3D models. */
export interface ModelFile {
  readonly name: string;
  readonly url: string;
  /** In bytes. */
  readonly size?: number;${chosenFile}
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
  const ending = url?.replace(/[?#].*$/, '').split('/').pop();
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

/** Such as \`stl\`, or \`undefined\` when it is no model. */
export function modelFormatOf(name: string): string | undefined {
  const extension = extensionOf(name);
  return extension in MODEL_FORMATS ? extension : undefined;
}
${readFileParts}`,
  pipes: {
    fileSize: sizePipe,
    modelFormat: {
      doc: '"STL", or what that is good for.',
      takes: "as?: 'use'",
      code: `
    const format = modelFormatOf(value.name) ?? '';
    return as === 'use'
      ? this.texts.text(MODEL_FORMATS[format])
      : format.toUpperCase();`,
    },
  },
  display: {
    template: `
@if (value(); as file) {
  <div class="file">
    <ds-badge>{{ file | modelFormat }}</ds-badge>
    @if (file.url) {
      <a dsLink look="standalone" [attr.download]="file.name" [href]="file.url">{{ file.name }}</a>
    } @else {
      {{ file.name }}
    }
    <span class="about">{{ file.size | fileSize }}</span>
  </div>
  <div class="about">{{ file | modelFormat: 'use' }}</div>
}`,
    styles: `
.file { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); overflow-wrap: anywhere; }
.about { color: var(--color-text-muted); font-size: 0.875em; }`,
  },
  cardLabel: 'value() | modelFormat',
  filter: presenceFilter('Only with a 3D model'),
  formInput: fileInput({
    accept: '.stl,.3mf,.obj,.step,.stp,.glb,.gltf,.fbx,.blend,.dxf',
    icon: 'package',
    text: 'Choose a 3D model or drop it here',
    megabytes: 100,
    emit: `{ name: file.name, url: '', size: file.size, file }`,
    chosen: `
<span><ds-badge>{{ chosen | modelFormat }}</ds-badge> {{ chosen.name }} {{ chosen.size | fileSize }}</span>`,
    below: `<div>{{ chosen | modelFormat: 'use' }}</div>`,
    tests: [
      [
        'takes models and nothing else',
        `
  const changed = edit($FormInput);
  const field = await screen.findByLabelText('Choose a 3D model or drop it here');

  fireEvent.drop(field, { dataTransfer: { files: [new File(['x'], 'photo.jpg')] } });
  await screen.findByRole('alert');
  expect(changed).not.toHaveBeenCalled();

  const hook = new File(['12345'], 'hook.stl');
  await userEvent.upload(field, hook);
  expect(changed).toHaveBeenLastCalledWith({
    name: 'hook.stl',
    url: '',
    size: 5,
    file: hook,
  });
  await screen.findByText('For 3D printers');
  expect(screen.queryByRole('alert')).toBeNull();`,
      ],
    ],
  }),
  comparisonCell: {
    template: `
@if (value(); as file) {
  {{ file | modelFormat }} {{ file.size | fileSize }}
}`,
  },
  tableCell: {
    template:
      '<span [title]="value()?.name ?? \'\'">{{ value() | modelFormat }}</span>',
  },
  settings: settings({ filter: 'yes-no' }),
  shows: [
    [
      { name: 'hook.stl', url: '/files/1', size: 2400000 },
      'STLhook.stl2.4 MBFor 3D printers',
    ],
    ['/models/chair.GLB?v=2', 'GLBchair.GLBFor websites and phones'],
  ],
  hides: [
    { name: 'photo.jpg', url: '/files/1' },
    { name: 'hook.stl' },
    'javascript:alert(1)//hook.stl',
    12,
    null,
  ],
  short: [
    ['CardLabel', { name: 'hook.stl', url: '/files/1' }, 'STL'],
    ['TableCell', { name: 'hook.stl', url: '/files/1' }, 'STL'],
    [
      'ComparisonCell',
      { name: 'hook.stl', url: '/files/1', size: 5000 },
      'STL 5 kB',
    ],
  ],
  tests: [
    [
      'saves the file under its name',
      `
  show($Display, { name: 'hook.stl', url: '/files/1' });

  const link = await screen.findByRole<HTMLAnchorElement>('link', { name: 'hook.stl' });
  expect(link.download).toBe('hook.stl');`,
    ],
  ],
};

const certificate = {
  type: 'readonly Certificate[]',
  model: `
/** A promise somebody else checked, such as an organic label or an appraisal. */
export interface Certificate {
  readonly name: string;
  readonly issuer?: string;
  readonly number?: string;
  /** The last day on which it counts. */
  readonly validUntil?: Day;
  /** Where to look it up. */
  readonly url?: string;
}

/** Takes one, some, or only their names. */
export function readCertificate(
  value: unknown,
): readonly Certificate[] | undefined {
  const certificates = (Array.isArray(value) ? value : [value]).flatMap(
    (one): Certificate[] => {
      const parts = partsOf(typeof one === 'string' ? { name: one } : one);
      const name = textIn(parts['name']);
      if (!name) return [];
      const issuer = textIn(parts['issuer']);
      const number = textIn(parts['number']);
      const day = textIn(parts['validUntil']) ?? '';
      const url = safeWebsite(textIn(parts['url']) ?? '');
      return [
        {
          name,
          ...(issuer ? { issuer } : {}),
          ...(number ? { number } : {}),
          ...(isDay(day) ? { validUntil: day } : {}),
          ...(url ? { url } : {}),
        },
      ];
    },
  );
  return certificates.length ? certificates : undefined;
}

/** On its last day it still counts. */
export function isExpired({ validUntil }: Certificate, today: Day): boolean {
  return validUntil !== undefined && validUntil < today;
}`,
  pipes: {
    certificates: {
      doc: 'Their names: "Organic and Fair trade".',
      code: `
    return joinWords(
      value.map(({ name }) => this.texts.text(name)),
      this.texts.language(),
    );`,
    },
  },
  display: {
    template: `
@if (value(); as certificates) {
  <ul>
    @for (certificate of certificates; track $index) {
      <li>
        <ds-icon name="shield" />
        <div>
          @if (certificate.url; as url) {
            <a dsLink rel="noopener nofollow ugc" [href]="url" [newTabLabel]="'opens in a new tab' | text">{{ certificate.name | text }}</a>
          } @else {
            <strong>{{ certificate.name | text }}</strong>
          }
          @if (expired().includes(certificate)) {
            <ds-badge tone="warning">{{ 'Expired' | text }}</ds-badge>
          }
          <div class="about">
            {{ certificate.issuer }} {{ certificate.number }}
            @if (certificate.validUntil; as day) {
              {{ 'until {day}' | text: { day: (day | date) } }}
            }
          </div>
        </div>
      </li>
    }
  </ul>
}`,
    styles: `
ul { display: grid; gap: calc(var(--space) * 3); margin: 0; padding: 0; list-style: none; }
li { display: flex; gap: calc(var(--space) * 2); }
ds-badge { margin-inline-start: calc(var(--space) * 2); }
.about { color: var(--color-text-muted); font-size: 0.875em; }`,
    members: `
  /** Only in the browser: a page can be older than the day somebody sees it. */
  private readonly today = signal<Day>('');
  protected readonly expired = computed(() =>
    (this.value() ?? []).filter((one) => isExpired(one, this.today())),
  );

  constructor() {
    afterNextRender(() =>
      this.today.set(new Date().toISOString().slice(0, 10)),
    );
  }`,
  },
  cardLabel: {
    template: `
@if (value(); as certificates) {
  <ds-icon name="shield" /> {{ certificates[0].name | text }}
  @if (certificates.length > 1) {
    <span [title]="certificates | certificates">+{{ certificates.length - 1 }}</span>
  }
}`,
  },
  filter: {
    reads: 'chosen',
    template: `
@for (name of attribute().options; track name) {
  <ds-checkbox [checked]="value().includes(name)" (checkedChange)="toggle(name)">{{ name | text }}</ds-checkbox>
} @empty {
  <ds-switch [checked]="any()" (checkedChange)="valueChange.emit($event || undefined)">{{ 'Only with a certificate' | text }}</ds-switch>
}`,
    doc: 'Beside the search results: certain certificates, or any at all when the market lists none.',
    styles: `
:host { display: grid; justify-items: start; gap: var(--space); }`,
    members: `
  protected readonly any = signal(false);

  protected toggle(name: string): void {
    const chosen = toggleItem(this.value(), name);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }`,
    tests: [
      [
        'filters by certificates the market knows',
        `
  const changed = edit($Filter, undefined, { options: ['Organic', 'Fair trade'] });

  await userEvent.click(await screen.findByLabelText('Organic'));
  expect(changed).toHaveBeenLastCalledWith(['Organic']);

  await userEvent.click(screen.getByLabelText('Organic'));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: {
    template: `
@for (certificate of drafts(); track $index) {
  <fieldset>
    <legend>{{ (certificate.name || 'New certificate') | text }}</legend>
    <ds-form-field [label]="'Name' | text">
      <input dsInput autocomplete="off" [attr.list]="attribute().options ? listId : null" [value]="certificate.name" (valueChange)="change($index, { name: $event })" />
    </ds-form-field>
    <ds-form-field [label]="'Issued by' | text">
      <input dsInput autocomplete="off" [value]="certificate.issuer ?? ''" (valueChange)="change($index, { issuer: $event })" />
    </ds-form-field>
    <ds-form-field [label]="'Number' | text">
      <input dsInput autocomplete="off" spellcheck="false" [value]="certificate.number ?? ''" (valueChange)="change($index, { number: $event })" />
    </ds-form-field>
    <ds-form-field [label]="'Valid until' | text">
      <input dsInput type="date" [value]="certificate.validUntil ?? ''" (valueChange)="change($index, { validUntil: $event })" />
    </ds-form-field>
    <button dsButton type="button" variant="ghost" (click)="remove($index)">{{ 'Remove' | text }}</button>
  </fieldset>
}
<button dsButton type="button" variant="secondary" (click)="add()">{{ 'Add a certificate' | text }}</button>
@if (attribute().options; as options) {
  <datalist [id]="listId">
    @for (option of options; track option) {
      <option [value]="option"></option>
    }
  </datalist>
}`,
    styles: `
:host { display: grid; justify-items: start; gap: calc(var(--space) * 4); }
fieldset { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12em), 1fr)); align-items: end; gap: calc(var(--space) * 3); inline-size: 100%; min-inline-size: 0; margin: 0; padding: 0; border: 0; }
legend { padding: 0; font-weight: 600; }`,
    members: `
  protected readonly listId = inject(UniqueIds).next('field-certificate');
  /** Also the ones that have no name yet, which don't count until then. */
  protected readonly drafts = linkedSignal<
    readonly Certificate[] | undefined,
    readonly Certificate[]
  >({
    source: this.value,
    computation: (value, previous) =>
      previous &&
      JSON.stringify(readCertificate(previous.value)) === JSON.stringify(value)
        ? previous.value
        : (value ?? []),
  });

  protected add(): void {
    this.drafts.update((drafts) => [...drafts, { name: '' }]);
  }

  protected change(index: number, changes: Partial<Certificate>): void {
    this.set(
      this.drafts().map((draft, at) =>
        at === index ? { ...draft, ...changes } : draft,
      ),
    );
  }

  protected remove(index: number): void {
    this.set(this.drafts().filter((_, at) => at !== index));
  }

  private set(drafts: readonly Certificate[]): void {
    this.drafts.set(drafts);
    this.valueChange.emit(readCertificate(drafts));
  }`,
    tests: [
      [
        'counts a certificate as soon as it has a name',
        `
  const changed = edit($FormInput);

  await userEvent.click(await screen.findByRole('button', { name: 'Add a certificate' }));
  await userEvent.type(await screen.findByLabelText('Number'), 'AT-1');
  expect(changed).toHaveBeenLastCalledWith(undefined);
  await userEvent.type(screen.getByLabelText('Name'), 'Organic');
  expect(changed).toHaveBeenLastCalledWith([{ name: 'Organic', number: 'AT-1' }]);

  await userEvent.click(screen.getByRole('button', { name: 'Remove' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  comparisonCell: 'value() | certificates',
  tableCell: 'value() | certificates',
  settings: settings({
    filter: 'list',
    template: `
<ds-form-field [label]="'Certificates to choose from' | text" [help]="'Sellers can still add others' | text">
  <ds-tag-input [label]="'Certificates to choose from' | text" [removeLabel]="'Remove' | text" [value]="settings().options ?? []" (valueChange)="change({ options: $event.length ? $event : undefined })" />
</ds-form-field>`,
    tests: [
      [
        'lets the market list the certificates it knows',
        `
  const changed = edit($Settings);

  await userEvent.type(await screen.findByRole('textbox'), 'Organic,Fair trade{Enter}');

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    options: ['Organic', 'Fair trade'],
  });`,
      ],
    ],
  }),
  shows: [
    [
      [
        {
          name: 'Organic',
          issuer: 'Green Label',
          number: 'AT-1',
          validUntil: '2027-01-31',
        },
      ],
      'Organic Green Label AT-1 until Jan 31, 2027',
    ],
    [{ name: 'Organic', validUntil: 'soon' }, 'Organic'],
    ['Organic', 'Organic'],
  ],
  hides: ['', [], [{ issuer: 'Green Label' }], 12, null],
  short: [
    ['CardLabel', ['Organic', 'Fair trade', 'Vegan'], 'Organic +2'],
    ['TableCell', ['Organic', 'Fair trade'], 'Organic and Fair trade'],
    ['ComparisonCell', [{ name: 'Organic' }], 'Organic'],
  ],
  now: '2026-03-10T12:00:00Z',
  tests: [
    [
      'says when one has expired',
      `
  const { value } = show($Display, [{ name: 'Organic', validUntil: '2026-03-09' }]);
  await screen.findByText('Expired');

  value.set([{ name: 'Organic', validUntil: '2026-03-10' }]);

  await expect.poll(() => screen.queryByText('Expired')).toBeNull();`,
    ],
  ],
};

export const media = {
  file,
  image,
  video,
  audio,
  'model file': modelFile,
  certificate,
};
