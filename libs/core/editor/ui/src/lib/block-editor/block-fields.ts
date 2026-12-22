import { Component, input, output } from '@angular/core';
import {
  BlockContents,
  BlockKind,
  ContentBlock,
  linkFrom,
} from '@marketplace/core/editor/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { Textarea } from '@marketplace/design-system/textarea';
import { RichTextEditor } from '../rich-text-editor/rich-text-editor';
import { ItemsFields } from './items-fields';
import { PicturesFields } from './pictures-fields';
import { TableFields } from './table-fields';

/** What can be filled in for one block, whichever kind it is. */
@Component({
  selector: 'core-block-fields',
  imports: [
    Input,
    ItemsFields,
    PicturesFields,
    RichTextEditor,
    Select,
    TableFields,
    TextPipe,
    Textarea,
  ],
  templateUrl: './block-fields.html',
  styleUrl: './block-fields.scss',
})
export class BlockFields {
  readonly block = input.required<ContentBlock>();
  readonly disabled = input(false);

  readonly changed = output<ContentBlock>();
  readonly pictureWanted = output<(picture: Picture) => void>();
  readonly widgetWanted = output<void>();

  protected readonly levels = [
    { value: '2', label: 'Large' },
    { value: '3', label: 'Small' },
  ];
  protected readonly widths = [
    { value: 'text', label: 'As wide as the text' },
    { value: 'wide', label: 'Wider' },
    { value: 'full', label: 'From edge to edge' },
  ];
  protected readonly tones = [
    { value: 'info', label: 'Good to know' },
    { value: 'success', label: 'Good news' },
    { value: 'warning', label: 'Be careful' },
    { value: 'danger', label: 'Danger' },
  ];

  /** Changes a part of the block that is there now. */
  protected set<Kind extends BlockKind>(
    _kind: Kind,
    changes: Partial<BlockContents[Kind]>,
  ): void {
    this.changed.emit({ ...this.block(), ...changes } as ContentBlock);
  }

  /** "example.com" becomes an address once somebody leaves the field. */
  protected setLink(typed: string): void {
    this.set('button', { link: linkFrom(typed) ?? '' });
  }

  protected choosePoster(): void {
    this.pictureWanted.emit((poster) => this.set('video', { poster }));
  }

  protected asLevel = (value: string): 2 | 3 => (value === '3' ? 3 : 2);
  protected asWidth = (value: string) => value as 'text' | 'wide' | 'full';
  protected asTone = (value: string) =>
    value as BlockContents['notice']['tone'];
}
