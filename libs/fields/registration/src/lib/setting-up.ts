// Written by `npm run libraries` from the plan. Changes are overwritten.
import { TextSettings } from '@marketplace/fields/text';
import { NumberSettings } from '@marketplace/fields/number';
import { MeasurementSettings } from '@marketplace/fields/measurement';
import { DimensionsSettings } from '@marketplace/fields/dimensions';
import { PriceSettings } from '@marketplace/fields/price';
import { YesOrNoSettings } from '@marketplace/fields/yes-or-no';
import { SingleChoiceSettings } from '@marketplace/fields/single-choice';
import { MultipleChoiceSettings } from '@marketplace/fields/multiple-choice';
import { ColourSettings } from '@marketplace/fields/colour';
import { SizeSettings } from '@marketplace/fields/size';
import { DateSettings } from '@marketplace/fields/date';
import { DateRangeSettings } from '@marketplace/fields/date-range';
import { TimeSettings } from '@marketplace/fields/time';
import { DurationSettings } from '@marketplace/fields/duration';
import { ScheduleSettings } from '@marketplace/fields/schedule';
import { NumberRangeSettings } from '@marketplace/fields/number-range';
import { RatingSettings } from '@marketplace/fields/rating';
import { GradeSettings } from '@marketplace/fields/grade';
import { CountrySettings } from '@marketplace/fields/country';
import { LanguageSettings } from '@marketplace/fields/language';
import { PlaceSettings } from '@marketplace/fields/place';
import { AddressSettings } from '@marketplace/fields/address';
import { PhoneNumberSettings } from '@marketplace/fields/phone-number';
import { EmailAddressSettings } from '@marketplace/fields/email-address';
import { LinkSettings } from '@marketplace/fields/link';
import { FileSettings } from '@marketplace/fields/file';
import { ImageSettings } from '@marketplace/fields/image';
import { VideoSettings } from '@marketplace/fields/video';
import { AudioSettings } from '@marketplace/fields/audio';
import { CertificateSettings } from '@marketplace/fields/certificate';
import { PersonOrCompanySettings } from '@marketplace/fields/person-or-company';
import { BarcodeSettings } from '@marketplace/fields/barcode';
import { CompositionSettings } from '@marketplace/fields/composition';
import { TableSettings } from '@marketplace/fields/table';

/** What every type of field needs for setting up. */
export const components = {
  'text/settings': TextSettings,
  'number/settings': NumberSettings,
  'measurement/settings': MeasurementSettings,
  'dimensions/settings': DimensionsSettings,
  'price/settings': PriceSettings,
  'yes-or-no/settings': YesOrNoSettings,
  'single-choice/settings': SingleChoiceSettings,
  'multiple-choice/settings': MultipleChoiceSettings,
  'colour/settings': ColourSettings,
  'size/settings': SizeSettings,
  'date/settings': DateSettings,
  'date-range/settings': DateRangeSettings,
  'time/settings': TimeSettings,
  'duration/settings': DurationSettings,
  'schedule/settings': ScheduleSettings,
  'number-range/settings': NumberRangeSettings,
  'rating/settings': RatingSettings,
  'grade/settings': GradeSettings,
  'country/settings': CountrySettings,
  'language/settings': LanguageSettings,
  'place/settings': PlaceSettings,
  'address/settings': AddressSettings,
  'phone-number/settings': PhoneNumberSettings,
  'email-address/settings': EmailAddressSettings,
  'link/settings': LinkSettings,
  'file/settings': FileSettings,
  'image/settings': ImageSettings,
  'video/settings': VideoSettings,
  'audio/settings': AudioSettings,
  'certificate/settings': CertificateSettings,
  'person-or-company/settings': PersonOrCompanySettings,
  'barcode/settings': BarcodeSettings,
  'composition/settings': CompositionSettings,
  'table/settings': TableSettings,
};
