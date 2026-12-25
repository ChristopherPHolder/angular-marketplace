// Written by `npm run libraries` from the plan. Changes are overwritten.
import { TextFilter } from '@marketplace/fields/text';
import { NumberFilter } from '@marketplace/fields/number';
import { MeasurementFilter } from '@marketplace/fields/measurement';
import { DimensionsFilter } from '@marketplace/fields/dimensions';
import { PriceFilter } from '@marketplace/fields/price';
import { YesOrNoFilter } from '@marketplace/fields/yes-or-no';
import { SingleChoiceFilter } from '@marketplace/fields/single-choice';
import { MultipleChoiceFilter } from '@marketplace/fields/multiple-choice';
import { ColourFilter } from '@marketplace/fields/colour';
import { SizeFilter } from '@marketplace/fields/size';
import { DateFilter } from '@marketplace/fields/date';
import { DateRangeFilter } from '@marketplace/fields/date-range';
import { TimeFilter } from '@marketplace/fields/time';
import { DurationFilter } from '@marketplace/fields/duration';
import { ScheduleFilter } from '@marketplace/fields/schedule';
import { NumberRangeFilter } from '@marketplace/fields/number-range';
import { RatingFilter } from '@marketplace/fields/rating';
import { GradeFilter } from '@marketplace/fields/grade';
import { CountryFilter } from '@marketplace/fields/country';
import { LanguageFilter } from '@marketplace/fields/language';
import { PlaceFilter } from '@marketplace/fields/place';
import { AddressFilter } from '@marketplace/fields/address';
import { PhoneNumberFilter } from '@marketplace/fields/phone-number';
import { EmailAddressFilter } from '@marketplace/fields/email-address';
import { LinkFilter } from '@marketplace/fields/link';
import { FileFilter } from '@marketplace/fields/file';
import { ImageFilter } from '@marketplace/fields/image';
import { VideoFilter } from '@marketplace/fields/video';
import { AudioFilter } from '@marketplace/fields/audio';
import { CertificateFilter } from '@marketplace/fields/certificate';
import { PersonOrCompanyFilter } from '@marketplace/fields/person-or-company';
import { BarcodeFilter } from '@marketplace/fields/barcode';
import { CompositionFilter } from '@marketplace/fields/composition';
import { TableFilter } from '@marketplace/fields/table';

/** What every type of field needs for filtering. */
export const components = {
  'text/filter': TextFilter,
  'number/filter': NumberFilter,
  'measurement/filter': MeasurementFilter,
  'dimensions/filter': DimensionsFilter,
  'price/filter': PriceFilter,
  'yes-or-no/filter': YesOrNoFilter,
  'single-choice/filter': SingleChoiceFilter,
  'multiple-choice/filter': MultipleChoiceFilter,
  'colour/filter': ColourFilter,
  'size/filter': SizeFilter,
  'date/filter': DateFilter,
  'date-range/filter': DateRangeFilter,
  'time/filter': TimeFilter,
  'duration/filter': DurationFilter,
  'schedule/filter': ScheduleFilter,
  'number-range/filter': NumberRangeFilter,
  'rating/filter': RatingFilter,
  'grade/filter': GradeFilter,
  'country/filter': CountryFilter,
  'language/filter': LanguageFilter,
  'place/filter': PlaceFilter,
  'address/filter': AddressFilter,
  'phone-number/filter': PhoneNumberFilter,
  'email-address/filter': EmailAddressFilter,
  'link/filter': LinkFilter,
  'file/filter': FileFilter,
  'image/filter': ImageFilter,
  'video/filter': VideoFilter,
  'audio/filter': AudioFilter,
  'certificate/filter': CertificateFilter,
  'person-or-company/filter': PersonOrCompanyFilter,
  'barcode/filter': BarcodeFilter,
  'composition/filter': CompositionFilter,
  'table/filter': TableFilter,
};
