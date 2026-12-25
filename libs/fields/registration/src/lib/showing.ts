// Written by `npm run libraries` from the plan. Changes are overwritten.
import {
  TextDisplay,
  TextCardLabel,
  TextComparisonCell,
  TextTableCell,
} from '@marketplace/fields/text';
import {
  NumberDisplay,
  NumberCardLabel,
  NumberComparisonCell,
  NumberTableCell,
} from '@marketplace/fields/number';
import {
  MeasurementDisplay,
  MeasurementCardLabel,
  MeasurementComparisonCell,
  MeasurementTableCell,
} from '@marketplace/fields/measurement';
import {
  DimensionsDisplay,
  DimensionsCardLabel,
  DimensionsComparisonCell,
  DimensionsTableCell,
} from '@marketplace/fields/dimensions';
import {
  PriceDisplay,
  PriceCardLabel,
  PriceComparisonCell,
  PriceTableCell,
} from '@marketplace/fields/price';
import {
  YesOrNoDisplay,
  YesOrNoCardLabel,
  YesOrNoComparisonCell,
  YesOrNoTableCell,
} from '@marketplace/fields/yes-or-no';
import {
  SingleChoiceDisplay,
  SingleChoiceCardLabel,
  SingleChoiceComparisonCell,
  SingleChoiceTableCell,
} from '@marketplace/fields/single-choice';
import {
  MultipleChoiceDisplay,
  MultipleChoiceCardLabel,
  MultipleChoiceComparisonCell,
  MultipleChoiceTableCell,
} from '@marketplace/fields/multiple-choice';
import {
  ColourDisplay,
  ColourCardLabel,
  ColourComparisonCell,
  ColourTableCell,
} from '@marketplace/fields/colour';
import {
  SizeDisplay,
  SizeCardLabel,
  SizeComparisonCell,
  SizeTableCell,
} from '@marketplace/fields/size';
import {
  DateDisplay,
  DateCardLabel,
  DateComparisonCell,
  DateTableCell,
} from '@marketplace/fields/date';
import {
  DateRangeDisplay,
  DateRangeCardLabel,
  DateRangeComparisonCell,
  DateRangeTableCell,
} from '@marketplace/fields/date-range';
import {
  TimeDisplay,
  TimeCardLabel,
  TimeComparisonCell,
  TimeTableCell,
} from '@marketplace/fields/time';
import {
  DurationDisplay,
  DurationCardLabel,
  DurationComparisonCell,
  DurationTableCell,
} from '@marketplace/fields/duration';
import {
  ScheduleDisplay,
  ScheduleCardLabel,
  ScheduleComparisonCell,
  ScheduleTableCell,
} from '@marketplace/fields/schedule';
import {
  NumberRangeDisplay,
  NumberRangeCardLabel,
  NumberRangeComparisonCell,
  NumberRangeTableCell,
} from '@marketplace/fields/number-range';
import {
  RatingDisplay,
  RatingCardLabel,
  RatingComparisonCell,
  RatingTableCell,
} from '@marketplace/fields/rating';
import {
  GradeDisplay,
  GradeCardLabel,
  GradeComparisonCell,
  GradeTableCell,
} from '@marketplace/fields/grade';
import {
  CountryDisplay,
  CountryCardLabel,
  CountryComparisonCell,
  CountryTableCell,
} from '@marketplace/fields/country';
import {
  LanguageDisplay,
  LanguageCardLabel,
  LanguageComparisonCell,
  LanguageTableCell,
} from '@marketplace/fields/language';
import {
  PlaceDisplay,
  PlaceCardLabel,
  PlaceComparisonCell,
  PlaceTableCell,
} from '@marketplace/fields/place';
import {
  AddressDisplay,
  AddressCardLabel,
  AddressComparisonCell,
  AddressTableCell,
} from '@marketplace/fields/address';
import {
  PhoneNumberDisplay,
  PhoneNumberCardLabel,
  PhoneNumberComparisonCell,
  PhoneNumberTableCell,
} from '@marketplace/fields/phone-number';
import {
  EmailAddressDisplay,
  EmailAddressCardLabel,
  EmailAddressComparisonCell,
  EmailAddressTableCell,
} from '@marketplace/fields/email-address';
import {
  LinkDisplay,
  LinkCardLabel,
  LinkComparisonCell,
  LinkTableCell,
} from '@marketplace/fields/link';
import {
  FileDisplay,
  FileCardLabel,
  FileComparisonCell,
  FileTableCell,
} from '@marketplace/fields/file';
import {
  ImageDisplay,
  ImageCardLabel,
  ImageComparisonCell,
  ImageTableCell,
} from '@marketplace/fields/image';
import {
  VideoDisplay,
  VideoCardLabel,
  VideoComparisonCell,
  VideoTableCell,
} from '@marketplace/fields/video';
import {
  AudioDisplay,
  AudioCardLabel,
  AudioComparisonCell,
  AudioTableCell,
} from '@marketplace/fields/audio';
import {
  CertificateDisplay,
  CertificateCardLabel,
  CertificateComparisonCell,
  CertificateTableCell,
} from '@marketplace/fields/certificate';
import {
  PersonOrCompanyDisplay,
  PersonOrCompanyCardLabel,
  PersonOrCompanyComparisonCell,
  PersonOrCompanyTableCell,
} from '@marketplace/fields/person-or-company';
import {
  BarcodeDisplay,
  BarcodeCardLabel,
  BarcodeComparisonCell,
  BarcodeTableCell,
} from '@marketplace/fields/barcode';
import {
  CompositionDisplay,
  CompositionCardLabel,
  CompositionComparisonCell,
  CompositionTableCell,
} from '@marketplace/fields/composition';
import {
  TableDisplay,
  TableCardLabel,
  TableComparisonCell,
  TableTableCell,
} from '@marketplace/fields/table';

/** What every type of field needs for showing. */
export const components = {
  'text/display': TextDisplay,
  'text/card-label': TextCardLabel,
  'text/comparison-cell': TextComparisonCell,
  'text/table-cell': TextTableCell,
  'number/display': NumberDisplay,
  'number/card-label': NumberCardLabel,
  'number/comparison-cell': NumberComparisonCell,
  'number/table-cell': NumberTableCell,
  'measurement/display': MeasurementDisplay,
  'measurement/card-label': MeasurementCardLabel,
  'measurement/comparison-cell': MeasurementComparisonCell,
  'measurement/table-cell': MeasurementTableCell,
  'dimensions/display': DimensionsDisplay,
  'dimensions/card-label': DimensionsCardLabel,
  'dimensions/comparison-cell': DimensionsComparisonCell,
  'dimensions/table-cell': DimensionsTableCell,
  'price/display': PriceDisplay,
  'price/card-label': PriceCardLabel,
  'price/comparison-cell': PriceComparisonCell,
  'price/table-cell': PriceTableCell,
  'yes-or-no/display': YesOrNoDisplay,
  'yes-or-no/card-label': YesOrNoCardLabel,
  'yes-or-no/comparison-cell': YesOrNoComparisonCell,
  'yes-or-no/table-cell': YesOrNoTableCell,
  'single-choice/display': SingleChoiceDisplay,
  'single-choice/card-label': SingleChoiceCardLabel,
  'single-choice/comparison-cell': SingleChoiceComparisonCell,
  'single-choice/table-cell': SingleChoiceTableCell,
  'multiple-choice/display': MultipleChoiceDisplay,
  'multiple-choice/card-label': MultipleChoiceCardLabel,
  'multiple-choice/comparison-cell': MultipleChoiceComparisonCell,
  'multiple-choice/table-cell': MultipleChoiceTableCell,
  'colour/display': ColourDisplay,
  'colour/card-label': ColourCardLabel,
  'colour/comparison-cell': ColourComparisonCell,
  'colour/table-cell': ColourTableCell,
  'size/display': SizeDisplay,
  'size/card-label': SizeCardLabel,
  'size/comparison-cell': SizeComparisonCell,
  'size/table-cell': SizeTableCell,
  'date/display': DateDisplay,
  'date/card-label': DateCardLabel,
  'date/comparison-cell': DateComparisonCell,
  'date/table-cell': DateTableCell,
  'date-range/display': DateRangeDisplay,
  'date-range/card-label': DateRangeCardLabel,
  'date-range/comparison-cell': DateRangeComparisonCell,
  'date-range/table-cell': DateRangeTableCell,
  'time/display': TimeDisplay,
  'time/card-label': TimeCardLabel,
  'time/comparison-cell': TimeComparisonCell,
  'time/table-cell': TimeTableCell,
  'duration/display': DurationDisplay,
  'duration/card-label': DurationCardLabel,
  'duration/comparison-cell': DurationComparisonCell,
  'duration/table-cell': DurationTableCell,
  'schedule/display': ScheduleDisplay,
  'schedule/card-label': ScheduleCardLabel,
  'schedule/comparison-cell': ScheduleComparisonCell,
  'schedule/table-cell': ScheduleTableCell,
  'number-range/display': NumberRangeDisplay,
  'number-range/card-label': NumberRangeCardLabel,
  'number-range/comparison-cell': NumberRangeComparisonCell,
  'number-range/table-cell': NumberRangeTableCell,
  'rating/display': RatingDisplay,
  'rating/card-label': RatingCardLabel,
  'rating/comparison-cell': RatingComparisonCell,
  'rating/table-cell': RatingTableCell,
  'grade/display': GradeDisplay,
  'grade/card-label': GradeCardLabel,
  'grade/comparison-cell': GradeComparisonCell,
  'grade/table-cell': GradeTableCell,
  'country/display': CountryDisplay,
  'country/card-label': CountryCardLabel,
  'country/comparison-cell': CountryComparisonCell,
  'country/table-cell': CountryTableCell,
  'language/display': LanguageDisplay,
  'language/card-label': LanguageCardLabel,
  'language/comparison-cell': LanguageComparisonCell,
  'language/table-cell': LanguageTableCell,
  'place/display': PlaceDisplay,
  'place/card-label': PlaceCardLabel,
  'place/comparison-cell': PlaceComparisonCell,
  'place/table-cell': PlaceTableCell,
  'address/display': AddressDisplay,
  'address/card-label': AddressCardLabel,
  'address/comparison-cell': AddressComparisonCell,
  'address/table-cell': AddressTableCell,
  'phone-number/display': PhoneNumberDisplay,
  'phone-number/card-label': PhoneNumberCardLabel,
  'phone-number/comparison-cell': PhoneNumberComparisonCell,
  'phone-number/table-cell': PhoneNumberTableCell,
  'email-address/display': EmailAddressDisplay,
  'email-address/card-label': EmailAddressCardLabel,
  'email-address/comparison-cell': EmailAddressComparisonCell,
  'email-address/table-cell': EmailAddressTableCell,
  'link/display': LinkDisplay,
  'link/card-label': LinkCardLabel,
  'link/comparison-cell': LinkComparisonCell,
  'link/table-cell': LinkTableCell,
  'file/display': FileDisplay,
  'file/card-label': FileCardLabel,
  'file/comparison-cell': FileComparisonCell,
  'file/table-cell': FileTableCell,
  'image/display': ImageDisplay,
  'image/card-label': ImageCardLabel,
  'image/comparison-cell': ImageComparisonCell,
  'image/table-cell': ImageTableCell,
  'video/display': VideoDisplay,
  'video/card-label': VideoCardLabel,
  'video/comparison-cell': VideoComparisonCell,
  'video/table-cell': VideoTableCell,
  'audio/display': AudioDisplay,
  'audio/card-label': AudioCardLabel,
  'audio/comparison-cell': AudioComparisonCell,
  'audio/table-cell': AudioTableCell,
  'certificate/display': CertificateDisplay,
  'certificate/card-label': CertificateCardLabel,
  'certificate/comparison-cell': CertificateComparisonCell,
  'certificate/table-cell': CertificateTableCell,
  'person-or-company/display': PersonOrCompanyDisplay,
  'person-or-company/card-label': PersonOrCompanyCardLabel,
  'person-or-company/comparison-cell': PersonOrCompanyComparisonCell,
  'person-or-company/table-cell': PersonOrCompanyTableCell,
  'barcode/display': BarcodeDisplay,
  'barcode/card-label': BarcodeCardLabel,
  'barcode/comparison-cell': BarcodeComparisonCell,
  'barcode/table-cell': BarcodeTableCell,
  'composition/display': CompositionDisplay,
  'composition/card-label': CompositionCardLabel,
  'composition/comparison-cell': CompositionComparisonCell,
  'composition/table-cell': CompositionTableCell,
  'table/display': TableDisplay,
  'table/card-label': TableCardLabel,
  'table/comparison-cell': TableComparisonCell,
  'table/table-cell': TableTableCell,
};
