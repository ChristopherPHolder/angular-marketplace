import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-workspace-form-with-preview-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'toolbar toolbar toolbar toolbar' 60px
        'form . device .' 1fr
        / 1fr 60px 390px 60px
      "
      phone="'form' 1fr 'toolbar' 64px / 100%"
      [looks]="{ toolbar: 'flat', form: 'rows' }"
    />
  `,
})
export class FormWithPreviewSkeleton {}
