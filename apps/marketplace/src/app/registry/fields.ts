// Written by `npm run libraries` from the plan. Changes are overwritten.
import { FieldDefinition } from '@marketplace/core/catalog/util';

export const fields: readonly FieldDefinition[] = [
  {
    type: 'text',
    load: {
      display: () =>
        import('@marketplace/fields/text').then((m) => m.TextDisplay),
      'card-label': () =>
        import('@marketplace/fields/text').then((m) => m.TextCardLabel),
      filter: () =>
        import('@marketplace/fields/text').then((m) => m.TextFilter),
      'form-input': () =>
        import('@marketplace/fields/text').then((m) => m.TextFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/text').then((m) => m.TextComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/text').then((m) => m.TextTableCell),
      settings: () =>
        import('@marketplace/fields/text').then((m) => m.TextSettings),
    },
  },
  {
    type: 'number',
    load: {
      display: () =>
        import('@marketplace/fields/number').then((m) => m.NumberDisplay),
      'card-label': () =>
        import('@marketplace/fields/number').then((m) => m.NumberCardLabel),
      filter: () =>
        import('@marketplace/fields/number').then((m) => m.NumberFilter),
      'form-input': () =>
        import('@marketplace/fields/number').then((m) => m.NumberFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/number').then(
          (m) => m.NumberComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/number').then((m) => m.NumberTableCell),
      settings: () =>
        import('@marketplace/fields/number').then((m) => m.NumberSettings),
    },
  },
  {
    type: 'measurement',
    load: {
      display: () =>
        import('@marketplace/fields/measurement').then(
          (m) => m.MeasurementDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/measurement').then(
          (m) => m.MeasurementCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/measurement').then(
          (m) => m.MeasurementFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/measurement').then(
          (m) => m.MeasurementFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/measurement').then(
          (m) => m.MeasurementComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/measurement').then(
          (m) => m.MeasurementTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/measurement').then(
          (m) => m.MeasurementSettings,
        ),
    },
  },
  {
    type: 'dimensions',
    load: {
      display: () =>
        import('@marketplace/fields/dimensions').then(
          (m) => m.DimensionsDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/dimensions').then(
          (m) => m.DimensionsCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/dimensions').then(
          (m) => m.DimensionsFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/dimensions').then(
          (m) => m.DimensionsFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/dimensions').then(
          (m) => m.DimensionsComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/dimensions').then(
          (m) => m.DimensionsTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/dimensions').then(
          (m) => m.DimensionsSettings,
        ),
    },
  },
  {
    type: 'price',
    load: {
      display: () =>
        import('@marketplace/fields/price').then((m) => m.PriceDisplay),
      'card-label': () =>
        import('@marketplace/fields/price').then((m) => m.PriceCardLabel),
      filter: () =>
        import('@marketplace/fields/price').then((m) => m.PriceFilter),
      'form-input': () =>
        import('@marketplace/fields/price').then((m) => m.PriceFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/price').then((m) => m.PriceComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/price').then((m) => m.PriceTableCell),
      settings: () =>
        import('@marketplace/fields/price').then((m) => m.PriceSettings),
    },
  },
  {
    type: 'yes-or-no',
    load: {
      display: () =>
        import('@marketplace/fields/yes-or-no').then((m) => m.YesOrNoDisplay),
      'card-label': () =>
        import('@marketplace/fields/yes-or-no').then((m) => m.YesOrNoCardLabel),
      filter: () =>
        import('@marketplace/fields/yes-or-no').then((m) => m.YesOrNoFilter),
      'form-input': () =>
        import('@marketplace/fields/yes-or-no').then((m) => m.YesOrNoFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/yes-or-no').then(
          (m) => m.YesOrNoComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/yes-or-no').then((m) => m.YesOrNoTableCell),
      settings: () =>
        import('@marketplace/fields/yes-or-no').then((m) => m.YesOrNoSettings),
    },
  },
  {
    type: 'single-choice',
    load: {
      display: () =>
        import('@marketplace/fields/single-choice').then(
          (m) => m.SingleChoiceDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/single-choice').then(
          (m) => m.SingleChoiceCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/single-choice').then(
          (m) => m.SingleChoiceFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/single-choice').then(
          (m) => m.SingleChoiceFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/single-choice').then(
          (m) => m.SingleChoiceComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/single-choice').then(
          (m) => m.SingleChoiceTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/single-choice').then(
          (m) => m.SingleChoiceSettings,
        ),
    },
  },
  {
    type: 'multiple-choice',
    load: {
      display: () =>
        import('@marketplace/fields/multiple-choice').then(
          (m) => m.MultipleChoiceDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/multiple-choice').then(
          (m) => m.MultipleChoiceCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/multiple-choice').then(
          (m) => m.MultipleChoiceFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/multiple-choice').then(
          (m) => m.MultipleChoiceFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/multiple-choice').then(
          (m) => m.MultipleChoiceComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/multiple-choice').then(
          (m) => m.MultipleChoiceTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/multiple-choice').then(
          (m) => m.MultipleChoiceSettings,
        ),
    },
  },
  {
    type: 'colour',
    load: {
      display: () =>
        import('@marketplace/fields/colour').then((m) => m.ColourDisplay),
      'card-label': () =>
        import('@marketplace/fields/colour').then((m) => m.ColourCardLabel),
      filter: () =>
        import('@marketplace/fields/colour').then((m) => m.ColourFilter),
      'form-input': () =>
        import('@marketplace/fields/colour').then((m) => m.ColourFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/colour').then(
          (m) => m.ColourComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/colour').then((m) => m.ColourTableCell),
      settings: () =>
        import('@marketplace/fields/colour').then((m) => m.ColourSettings),
    },
  },
  {
    type: 'size',
    load: {
      display: () =>
        import('@marketplace/fields/size').then((m) => m.SizeDisplay),
      'card-label': () =>
        import('@marketplace/fields/size').then((m) => m.SizeCardLabel),
      filter: () =>
        import('@marketplace/fields/size').then((m) => m.SizeFilter),
      'form-input': () =>
        import('@marketplace/fields/size').then((m) => m.SizeFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/size').then((m) => m.SizeComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/size').then((m) => m.SizeTableCell),
      settings: () =>
        import('@marketplace/fields/size').then((m) => m.SizeSettings),
    },
  },
  {
    type: 'date',
    load: {
      display: () =>
        import('@marketplace/fields/date').then((m) => m.DateDisplay),
      'card-label': () =>
        import('@marketplace/fields/date').then((m) => m.DateCardLabel),
      filter: () =>
        import('@marketplace/fields/date').then((m) => m.DateFilter),
      'form-input': () =>
        import('@marketplace/fields/date').then((m) => m.DateFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/date').then((m) => m.DateComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/date').then((m) => m.DateTableCell),
      settings: () =>
        import('@marketplace/fields/date').then((m) => m.DateSettings),
    },
  },
  {
    type: 'date-range',
    load: {
      display: () =>
        import('@marketplace/fields/date-range').then(
          (m) => m.DateRangeDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/date-range').then(
          (m) => m.DateRangeCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/date-range').then((m) => m.DateRangeFilter),
      'form-input': () =>
        import('@marketplace/fields/date-range').then(
          (m) => m.DateRangeFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/date-range').then(
          (m) => m.DateRangeComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/date-range').then(
          (m) => m.DateRangeTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/date-range').then(
          (m) => m.DateRangeSettings,
        ),
    },
  },
  {
    type: 'time',
    load: {
      display: () =>
        import('@marketplace/fields/time').then((m) => m.TimeDisplay),
      'card-label': () =>
        import('@marketplace/fields/time').then((m) => m.TimeCardLabel),
      filter: () =>
        import('@marketplace/fields/time').then((m) => m.TimeFilter),
      'form-input': () =>
        import('@marketplace/fields/time').then((m) => m.TimeFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/time').then((m) => m.TimeComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/time').then((m) => m.TimeTableCell),
      settings: () =>
        import('@marketplace/fields/time').then((m) => m.TimeSettings),
    },
  },
  {
    type: 'duration',
    load: {
      display: () =>
        import('@marketplace/fields/duration').then((m) => m.DurationDisplay),
      'card-label': () =>
        import('@marketplace/fields/duration').then((m) => m.DurationCardLabel),
      filter: () =>
        import('@marketplace/fields/duration').then((m) => m.DurationFilter),
      'form-input': () =>
        import('@marketplace/fields/duration').then((m) => m.DurationFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/duration').then(
          (m) => m.DurationComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/duration').then((m) => m.DurationTableCell),
      settings: () =>
        import('@marketplace/fields/duration').then((m) => m.DurationSettings),
    },
  },
  {
    type: 'schedule',
    load: {
      display: () =>
        import('@marketplace/fields/schedule').then((m) => m.ScheduleDisplay),
      'card-label': () =>
        import('@marketplace/fields/schedule').then((m) => m.ScheduleCardLabel),
      filter: () =>
        import('@marketplace/fields/schedule').then((m) => m.ScheduleFilter),
      'form-input': () =>
        import('@marketplace/fields/schedule').then((m) => m.ScheduleFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/schedule').then(
          (m) => m.ScheduleComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/schedule').then((m) => m.ScheduleTableCell),
      settings: () =>
        import('@marketplace/fields/schedule').then((m) => m.ScheduleSettings),
    },
  },
  {
    type: 'rating',
    load: {
      display: () =>
        import('@marketplace/fields/rating').then((m) => m.RatingDisplay),
      'card-label': () =>
        import('@marketplace/fields/rating').then((m) => m.RatingCardLabel),
      filter: () =>
        import('@marketplace/fields/rating').then((m) => m.RatingFilter),
      'form-input': () =>
        import('@marketplace/fields/rating').then((m) => m.RatingFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/rating').then(
          (m) => m.RatingComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/rating').then((m) => m.RatingTableCell),
      settings: () =>
        import('@marketplace/fields/rating').then((m) => m.RatingSettings),
    },
  },
  {
    type: 'grade',
    load: {
      display: () =>
        import('@marketplace/fields/grade').then((m) => m.GradeDisplay),
      'card-label': () =>
        import('@marketplace/fields/grade').then((m) => m.GradeCardLabel),
      filter: () =>
        import('@marketplace/fields/grade').then((m) => m.GradeFilter),
      'form-input': () =>
        import('@marketplace/fields/grade').then((m) => m.GradeFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/grade').then((m) => m.GradeComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/grade').then((m) => m.GradeTableCell),
      settings: () =>
        import('@marketplace/fields/grade').then((m) => m.GradeSettings),
    },
  },
  {
    type: 'country',
    load: {
      display: () =>
        import('@marketplace/fields/country').then((m) => m.CountryDisplay),
      'card-label': () =>
        import('@marketplace/fields/country').then((m) => m.CountryCardLabel),
      filter: () =>
        import('@marketplace/fields/country').then((m) => m.CountryFilter),
      'form-input': () =>
        import('@marketplace/fields/country').then((m) => m.CountryFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/country').then(
          (m) => m.CountryComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/country').then((m) => m.CountryTableCell),
      settings: () =>
        import('@marketplace/fields/country').then((m) => m.CountrySettings),
    },
  },
  {
    type: 'language',
    load: {
      display: () =>
        import('@marketplace/fields/language').then((m) => m.LanguageDisplay),
      'card-label': () =>
        import('@marketplace/fields/language').then((m) => m.LanguageCardLabel),
      filter: () =>
        import('@marketplace/fields/language').then((m) => m.LanguageFilter),
      'form-input': () =>
        import('@marketplace/fields/language').then((m) => m.LanguageFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/language').then(
          (m) => m.LanguageComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/language').then((m) => m.LanguageTableCell),
      settings: () =>
        import('@marketplace/fields/language').then((m) => m.LanguageSettings),
    },
  },
  {
    type: 'place',
    load: {
      display: () =>
        import('@marketplace/fields/place').then((m) => m.PlaceDisplay),
      'card-label': () =>
        import('@marketplace/fields/place').then((m) => m.PlaceCardLabel),
      filter: () =>
        import('@marketplace/fields/place').then((m) => m.PlaceFilter),
      'form-input': () =>
        import('@marketplace/fields/place').then((m) => m.PlaceFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/place').then((m) => m.PlaceComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/place').then((m) => m.PlaceTableCell),
      settings: () =>
        import('@marketplace/fields/place').then((m) => m.PlaceSettings),
    },
  },
  {
    type: 'address',
    load: {
      display: () =>
        import('@marketplace/fields/address').then((m) => m.AddressDisplay),
      'card-label': () =>
        import('@marketplace/fields/address').then((m) => m.AddressCardLabel),
      filter: () =>
        import('@marketplace/fields/address').then((m) => m.AddressFilter),
      'form-input': () =>
        import('@marketplace/fields/address').then((m) => m.AddressFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/address').then(
          (m) => m.AddressComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/address').then((m) => m.AddressTableCell),
      settings: () =>
        import('@marketplace/fields/address').then((m) => m.AddressSettings),
    },
  },
  {
    type: 'phone-number',
    load: {
      display: () =>
        import('@marketplace/fields/phone-number').then(
          (m) => m.PhoneNumberDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/phone-number').then(
          (m) => m.PhoneNumberCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/phone-number').then(
          (m) => m.PhoneNumberFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/phone-number').then(
          (m) => m.PhoneNumberFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/phone-number').then(
          (m) => m.PhoneNumberComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/phone-number').then(
          (m) => m.PhoneNumberTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/phone-number').then(
          (m) => m.PhoneNumberSettings,
        ),
    },
  },
  {
    type: 'email-address',
    load: {
      display: () =>
        import('@marketplace/fields/email-address').then(
          (m) => m.EmailAddressDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/email-address').then(
          (m) => m.EmailAddressCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/email-address').then(
          (m) => m.EmailAddressFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/email-address').then(
          (m) => m.EmailAddressFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/email-address').then(
          (m) => m.EmailAddressComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/email-address').then(
          (m) => m.EmailAddressTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/email-address').then(
          (m) => m.EmailAddressSettings,
        ),
    },
  },
  {
    type: 'link',
    load: {
      display: () =>
        import('@marketplace/fields/link').then((m) => m.LinkDisplay),
      'card-label': () =>
        import('@marketplace/fields/link').then((m) => m.LinkCardLabel),
      filter: () =>
        import('@marketplace/fields/link').then((m) => m.LinkFilter),
      'form-input': () =>
        import('@marketplace/fields/link').then((m) => m.LinkFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/link').then((m) => m.LinkComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/link').then((m) => m.LinkTableCell),
      settings: () =>
        import('@marketplace/fields/link').then((m) => m.LinkSettings),
    },
  },
  {
    type: 'file',
    load: {
      display: () =>
        import('@marketplace/fields/file').then((m) => m.FileDisplay),
      'card-label': () =>
        import('@marketplace/fields/file').then((m) => m.FileCardLabel),
      filter: () =>
        import('@marketplace/fields/file').then((m) => m.FileFilter),
      'form-input': () =>
        import('@marketplace/fields/file').then((m) => m.FileFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/file').then((m) => m.FileComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/file').then((m) => m.FileTableCell),
      settings: () =>
        import('@marketplace/fields/file').then((m) => m.FileSettings),
    },
  },
  {
    type: 'image',
    load: {
      display: () =>
        import('@marketplace/fields/image').then((m) => m.ImageDisplay),
      'card-label': () =>
        import('@marketplace/fields/image').then((m) => m.ImageCardLabel),
      filter: () =>
        import('@marketplace/fields/image').then((m) => m.ImageFilter),
      'form-input': () =>
        import('@marketplace/fields/image').then((m) => m.ImageFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/image').then((m) => m.ImageComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/image').then((m) => m.ImageTableCell),
      settings: () =>
        import('@marketplace/fields/image').then((m) => m.ImageSettings),
    },
  },
  {
    type: 'video',
    load: {
      display: () =>
        import('@marketplace/fields/video').then((m) => m.VideoDisplay),
      'card-label': () =>
        import('@marketplace/fields/video').then((m) => m.VideoCardLabel),
      filter: () =>
        import('@marketplace/fields/video').then((m) => m.VideoFilter),
      'form-input': () =>
        import('@marketplace/fields/video').then((m) => m.VideoFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/video').then((m) => m.VideoComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/video').then((m) => m.VideoTableCell),
      settings: () =>
        import('@marketplace/fields/video').then((m) => m.VideoSettings),
    },
  },
  {
    type: 'audio',
    load: {
      display: () =>
        import('@marketplace/fields/audio').then((m) => m.AudioDisplay),
      'card-label': () =>
        import('@marketplace/fields/audio').then((m) => m.AudioCardLabel),
      filter: () =>
        import('@marketplace/fields/audio').then((m) => m.AudioFilter),
      'form-input': () =>
        import('@marketplace/fields/audio').then((m) => m.AudioFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/audio').then((m) => m.AudioComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/audio').then((m) => m.AudioTableCell),
      settings: () =>
        import('@marketplace/fields/audio').then((m) => m.AudioSettings),
    },
  },
  {
    type: 'certificate',
    load: {
      display: () =>
        import('@marketplace/fields/certificate').then(
          (m) => m.CertificateDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/certificate').then(
          (m) => m.CertificateCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/certificate').then(
          (m) => m.CertificateFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/certificate').then(
          (m) => m.CertificateFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/certificate').then(
          (m) => m.CertificateComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/certificate').then(
          (m) => m.CertificateTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/certificate').then(
          (m) => m.CertificateSettings,
        ),
    },
  },
  {
    type: 'barcode',
    load: {
      display: () =>
        import('@marketplace/fields/barcode').then((m) => m.BarcodeDisplay),
      'card-label': () =>
        import('@marketplace/fields/barcode').then((m) => m.BarcodeCardLabel),
      filter: () =>
        import('@marketplace/fields/barcode').then((m) => m.BarcodeFilter),
      'form-input': () =>
        import('@marketplace/fields/barcode').then((m) => m.BarcodeFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/barcode').then(
          (m) => m.BarcodeComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/barcode').then((m) => m.BarcodeTableCell),
      settings: () =>
        import('@marketplace/fields/barcode').then((m) => m.BarcodeSettings),
    },
  },
  {
    type: 'long-text',
    load: {
      display: () =>
        import('@marketplace/fields/long-text').then((m) => m.LongTextDisplay),
      'card-label': () =>
        import('@marketplace/fields/long-text').then(
          (m) => m.LongTextCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/long-text').then((m) => m.LongTextFilter),
      'form-input': () =>
        import('@marketplace/fields/long-text').then(
          (m) => m.LongTextFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/long-text').then(
          (m) => m.LongTextComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/long-text').then(
          (m) => m.LongTextTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/long-text').then((m) => m.LongTextSettings),
    },
  },
  {
    type: 'weight',
    load: {
      display: () =>
        import('@marketplace/fields/weight').then((m) => m.WeightDisplay),
      'card-label': () =>
        import('@marketplace/fields/weight').then((m) => m.WeightCardLabel),
      filter: () =>
        import('@marketplace/fields/weight').then((m) => m.WeightFilter),
      'form-input': () =>
        import('@marketplace/fields/weight').then((m) => m.WeightFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/weight').then(
          (m) => m.WeightComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/weight').then((m) => m.WeightTableCell),
      settings: () =>
        import('@marketplace/fields/weight').then((m) => m.WeightSettings),
    },
  },
  {
    type: 'volume',
    load: {
      display: () =>
        import('@marketplace/fields/volume').then((m) => m.VolumeDisplay),
      'card-label': () =>
        import('@marketplace/fields/volume').then((m) => m.VolumeCardLabel),
      filter: () =>
        import('@marketplace/fields/volume').then((m) => m.VolumeFilter),
      'form-input': () =>
        import('@marketplace/fields/volume').then((m) => m.VolumeFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/volume').then(
          (m) => m.VolumeComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/volume').then((m) => m.VolumeTableCell),
      settings: () =>
        import('@marketplace/fields/volume').then((m) => m.VolumeSettings),
    },
  },
  {
    type: 'price-range',
    load: {
      display: () =>
        import('@marketplace/fields/price-range').then(
          (m) => m.PriceRangeDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/price-range').then(
          (m) => m.PriceRangeCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/price-range').then(
          (m) => m.PriceRangeFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/price-range').then(
          (m) => m.PriceRangeFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/price-range').then(
          (m) => m.PriceRangeComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/price-range').then(
          (m) => m.PriceRangeTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/price-range').then(
          (m) => m.PriceRangeSettings,
        ),
    },
  },
  {
    type: 'percentage',
    load: {
      display: () =>
        import('@marketplace/fields/percentage').then(
          (m) => m.PercentageDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/percentage').then(
          (m) => m.PercentageCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/percentage').then(
          (m) => m.PercentageFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/percentage').then(
          (m) => m.PercentageFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/percentage').then(
          (m) => m.PercentageComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/percentage').then(
          (m) => m.PercentageTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/percentage').then(
          (m) => m.PercentageSettings,
        ),
    },
  },
  {
    type: 'opening-hours',
    load: {
      display: () =>
        import('@marketplace/fields/opening-hours').then(
          (m) => m.OpeningHoursDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/opening-hours').then(
          (m) => m.OpeningHoursCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/opening-hours').then(
          (m) => m.OpeningHoursFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/opening-hours').then(
          (m) => m.OpeningHoursFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/opening-hours').then(
          (m) => m.OpeningHoursComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/opening-hours').then(
          (m) => m.OpeningHoursTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/opening-hours').then(
          (m) => m.OpeningHoursSettings,
        ),
    },
  },
  {
    type: 'year',
    load: {
      display: () =>
        import('@marketplace/fields/year').then((m) => m.YearDisplay),
      'card-label': () =>
        import('@marketplace/fields/year').then((m) => m.YearCardLabel),
      filter: () =>
        import('@marketplace/fields/year').then((m) => m.YearFilter),
      'form-input': () =>
        import('@marketplace/fields/year').then((m) => m.YearFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/year').then((m) => m.YearComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/year').then((m) => m.YearTableCell),
      settings: () =>
        import('@marketplace/fields/year').then((m) => m.YearSettings),
    },
  },
  {
    type: 'distance',
    load: {
      display: () =>
        import('@marketplace/fields/distance').then((m) => m.DistanceDisplay),
      'card-label': () =>
        import('@marketplace/fields/distance').then((m) => m.DistanceCardLabel),
      filter: () =>
        import('@marketplace/fields/distance').then((m) => m.DistanceFilter),
      'form-input': () =>
        import('@marketplace/fields/distance').then((m) => m.DistanceFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/distance').then(
          (m) => m.DistanceComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/distance').then((m) => m.DistanceTableCell),
      settings: () =>
        import('@marketplace/fields/distance').then((m) => m.DistanceSettings),
    },
  },
  {
    type: 'model-file',
    load: {
      display: () =>
        import('@marketplace/fields/model-file').then(
          (m) => m.ModelFileDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/model-file').then(
          (m) => m.ModelFileCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/model-file').then((m) => m.ModelFileFilter),
      'form-input': () =>
        import('@marketplace/fields/model-file').then(
          (m) => m.ModelFileFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/model-file').then(
          (m) => m.ModelFileComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/model-file').then(
          (m) => m.ModelFileTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/model-file').then(
          (m) => m.ModelFileSettings,
        ),
    },
  },
  {
    type: 'person',
    load: {
      display: () =>
        import('@marketplace/fields/person').then((m) => m.PersonDisplay),
      'card-label': () =>
        import('@marketplace/fields/person').then((m) => m.PersonCardLabel),
      filter: () =>
        import('@marketplace/fields/person').then((m) => m.PersonFilter),
      'form-input': () =>
        import('@marketplace/fields/person').then((m) => m.PersonFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/person').then(
          (m) => m.PersonComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/person').then((m) => m.PersonTableCell),
      settings: () =>
        import('@marketplace/fields/person').then((m) => m.PersonSettings),
    },
  },
  {
    type: 'company',
    load: {
      display: () =>
        import('@marketplace/fields/company').then((m) => m.CompanyDisplay),
      'card-label': () =>
        import('@marketplace/fields/company').then((m) => m.CompanyCardLabel),
      filter: () =>
        import('@marketplace/fields/company').then((m) => m.CompanyFilter),
      'form-input': () =>
        import('@marketplace/fields/company').then((m) => m.CompanyFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/company').then(
          (m) => m.CompanyComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/company').then((m) => m.CompanyTableCell),
      settings: () =>
        import('@marketplace/fields/company').then((m) => m.CompanySettings),
    },
  },
  {
    type: 'brand',
    load: {
      display: () =>
        import('@marketplace/fields/brand').then((m) => m.BrandDisplay),
      'card-label': () =>
        import('@marketplace/fields/brand').then((m) => m.BrandCardLabel),
      filter: () =>
        import('@marketplace/fields/brand').then((m) => m.BrandFilter),
      'form-input': () =>
        import('@marketplace/fields/brand').then((m) => m.BrandFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/brand').then((m) => m.BrandComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/brand').then((m) => m.BrandTableCell),
      settings: () =>
        import('@marketplace/fields/brand').then((m) => m.BrandSettings),
    },
  },
  {
    type: 'serial-number',
    load: {
      display: () =>
        import('@marketplace/fields/serial-number').then(
          (m) => m.SerialNumberDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/serial-number').then(
          (m) => m.SerialNumberCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/serial-number').then(
          (m) => m.SerialNumberFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/serial-number').then(
          (m) => m.SerialNumberFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/serial-number').then(
          (m) => m.SerialNumberComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/serial-number').then(
          (m) => m.SerialNumberTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/serial-number').then(
          (m) => m.SerialNumberSettings,
        ),
    },
  },
  {
    type: 'age-range',
    load: {
      display: () =>
        import('@marketplace/fields/age-range').then((m) => m.AgeRangeDisplay),
      'card-label': () =>
        import('@marketplace/fields/age-range').then(
          (m) => m.AgeRangeCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/age-range').then((m) => m.AgeRangeFilter),
      'form-input': () =>
        import('@marketplace/fields/age-range').then(
          (m) => m.AgeRangeFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/age-range').then(
          (m) => m.AgeRangeComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/age-range').then(
          (m) => m.AgeRangeTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/age-range').then((m) => m.AgeRangeSettings),
    },
  },
  {
    type: 'energy-class',
    load: {
      display: () =>
        import('@marketplace/fields/energy-class').then(
          (m) => m.EnergyClassDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/energy-class').then(
          (m) => m.EnergyClassCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/energy-class').then(
          (m) => m.EnergyClassFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/energy-class').then(
          (m) => m.EnergyClassFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/energy-class').then(
          (m) => m.EnergyClassComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/energy-class').then(
          (m) => m.EnergyClassTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/energy-class').then(
          (m) => m.EnergyClassSettings,
        ),
    },
  },
  {
    type: 'material-mix',
    load: {
      display: () =>
        import('@marketplace/fields/material-mix').then(
          (m) => m.MaterialMixDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/material-mix').then(
          (m) => m.MaterialMixCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/material-mix').then(
          (m) => m.MaterialMixFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/material-mix').then(
          (m) => m.MaterialMixFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/material-mix').then(
          (m) => m.MaterialMixComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/material-mix').then(
          (m) => m.MaterialMixTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/material-mix').then(
          (m) => m.MaterialMixSettings,
        ),
    },
  },
  {
    type: 'nutrition-table',
    load: {
      display: () =>
        import('@marketplace/fields/nutrition-table').then(
          (m) => m.NutritionTableDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/nutrition-table').then(
          (m) => m.NutritionTableCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/nutrition-table').then(
          (m) => m.NutritionTableFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/nutrition-table').then(
          (m) => m.NutritionTableFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/nutrition-table').then(
          (m) => m.NutritionTableComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/nutrition-table').then(
          (m) => m.NutritionTableTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/nutrition-table').then(
          (m) => m.NutritionTableSettings,
        ),
    },
  },
  {
    type: 'tags',
    load: {
      display: () =>
        import('@marketplace/fields/tags').then((m) => m.TagsDisplay),
      'card-label': () =>
        import('@marketplace/fields/tags').then((m) => m.TagsCardLabel),
      filter: () =>
        import('@marketplace/fields/tags').then((m) => m.TagsFilter),
      'form-input': () =>
        import('@marketplace/fields/tags').then((m) => m.TagsFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/tags').then((m) => m.TagsComparisonCell),
      'table-cell': () =>
        import('@marketplace/fields/tags').then((m) => m.TagsTableCell),
      settings: () =>
        import('@marketplace/fields/tags').then((m) => m.TagsSettings),
    },
  },
  {
    type: 'quantity',
    load: {
      display: () =>
        import('@marketplace/fields/quantity').then((m) => m.QuantityDisplay),
      'card-label': () =>
        import('@marketplace/fields/quantity').then((m) => m.QuantityCardLabel),
      filter: () =>
        import('@marketplace/fields/quantity').then((m) => m.QuantityFilter),
      'form-input': () =>
        import('@marketplace/fields/quantity').then((m) => m.QuantityFormInput),
      'comparison-cell': () =>
        import('@marketplace/fields/quantity').then(
          (m) => m.QuantityComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/quantity').then((m) => m.QuantityTableCell),
      settings: () =>
        import('@marketplace/fields/quantity').then((m) => m.QuantitySettings),
    },
  },
  {
    type: 'unit-price',
    load: {
      display: () =>
        import('@marketplace/fields/unit-price').then(
          (m) => m.UnitPriceDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/unit-price').then(
          (m) => m.UnitPriceCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/unit-price').then((m) => m.UnitPriceFilter),
      'form-input': () =>
        import('@marketplace/fields/unit-price').then(
          (m) => m.UnitPriceFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/unit-price').then(
          (m) => m.UnitPriceComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/unit-price').then(
          (m) => m.UnitPriceTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/unit-price').then(
          (m) => m.UnitPriceSettings,
        ),
    },
  },
  {
    type: 'recurring-price',
    load: {
      display: () =>
        import('@marketplace/fields/recurring-price').then(
          (m) => m.RecurringPriceDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/recurring-price').then(
          (m) => m.RecurringPriceCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/recurring-price').then(
          (m) => m.RecurringPriceFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/recurring-price').then(
          (m) => m.RecurringPriceFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/recurring-price').then(
          (m) => m.RecurringPriceComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/recurring-price').then(
          (m) => m.RecurringPriceTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/recurring-price').then(
          (m) => m.RecurringPriceSettings,
        ),
    },
  },
  {
    type: 'coordinates',
    load: {
      display: () =>
        import('@marketplace/fields/coordinates').then(
          (m) => m.CoordinatesDisplay,
        ),
      'card-label': () =>
        import('@marketplace/fields/coordinates').then(
          (m) => m.CoordinatesCardLabel,
        ),
      filter: () =>
        import('@marketplace/fields/coordinates').then(
          (m) => m.CoordinatesFilter,
        ),
      'form-input': () =>
        import('@marketplace/fields/coordinates').then(
          (m) => m.CoordinatesFormInput,
        ),
      'comparison-cell': () =>
        import('@marketplace/fields/coordinates').then(
          (m) => m.CoordinatesComparisonCell,
        ),
      'table-cell': () =>
        import('@marketplace/fields/coordinates').then(
          (m) => m.CoordinatesTableCell,
        ),
      settings: () =>
        import('@marketplace/fields/coordinates').then(
          (m) => m.CoordinatesSettings,
        ),
    },
  },
];
