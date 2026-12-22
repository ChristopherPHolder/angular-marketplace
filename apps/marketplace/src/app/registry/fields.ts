// Written by `npm run libraries` from the plan. Changes are overwritten.
import { FieldDefinition } from '@marketplace/core/catalog/util';

export const fields: readonly FieldDefinition[] = [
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
];
