// Written by `npm run libraries` from the plan. Changes are overwritten.
import { TextFormInput } from '@marketplace/fields/text';
import { NumberFormInput } from '@marketplace/fields/number';
import { MeasurementFormInput } from '@marketplace/fields/measurement';
import { DimensionsFormInput } from '@marketplace/fields/dimensions';
import { PriceFormInput } from '@marketplace/fields/price';
import { YesOrNoFormInput } from '@marketplace/fields/yes-or-no';
import { SingleChoiceFormInput } from '@marketplace/fields/single-choice';
import { MultipleChoiceFormInput } from '@marketplace/fields/multiple-choice';
import { ColourFormInput } from '@marketplace/fields/colour';
import { SizeFormInput } from '@marketplace/fields/size';
import { DateFormInput } from '@marketplace/fields/date';
import { DateRangeFormInput } from '@marketplace/fields/date-range';
import { TimeFormInput } from '@marketplace/fields/time';
import { DurationFormInput } from '@marketplace/fields/duration';
import { ScheduleFormInput } from '@marketplace/fields/schedule';
import { NumberRangeFormInput } from '@marketplace/fields/number-range';
import { RatingFormInput } from '@marketplace/fields/rating';
import { GradeFormInput } from '@marketplace/fields/grade';
import { CountryFormInput } from '@marketplace/fields/country';
import { LanguageFormInput } from '@marketplace/fields/language';
import { PlaceFormInput } from '@marketplace/fields/place';
import { AddressFormInput } from '@marketplace/fields/address';
import { PhoneNumberFormInput } from '@marketplace/fields/phone-number';
import { EmailAddressFormInput } from '@marketplace/fields/email-address';
import { LinkFormInput } from '@marketplace/fields/link';
import { FileFormInput } from '@marketplace/fields/file';
import { ImageFormInput } from '@marketplace/fields/image';
import { VideoFormInput } from '@marketplace/fields/video';
import { AudioFormInput } from '@marketplace/fields/audio';
import { CertificateFormInput } from '@marketplace/fields/certificate';
import { PersonOrCompanyFormInput } from '@marketplace/fields/person-or-company';
import { BarcodeFormInput } from '@marketplace/fields/barcode';
import { CompositionFormInput } from '@marketplace/fields/composition';
import { TableFormInput } from '@marketplace/fields/table';

/** What every type of field needs for asking. */
export const components = {
  'text/form-input': TextFormInput,
  'number/form-input': NumberFormInput,
  'measurement/form-input': MeasurementFormInput,
  'dimensions/form-input': DimensionsFormInput,
  'price/form-input': PriceFormInput,
  'yes-or-no/form-input': YesOrNoFormInput,
  'single-choice/form-input': SingleChoiceFormInput,
  'multiple-choice/form-input': MultipleChoiceFormInput,
  'colour/form-input': ColourFormInput,
  'size/form-input': SizeFormInput,
  'date/form-input': DateFormInput,
  'date-range/form-input': DateRangeFormInput,
  'time/form-input': TimeFormInput,
  'duration/form-input': DurationFormInput,
  'schedule/form-input': ScheduleFormInput,
  'number-range/form-input': NumberRangeFormInput,
  'rating/form-input': RatingFormInput,
  'grade/form-input': GradeFormInput,
  'country/form-input': CountryFormInput,
  'language/form-input': LanguageFormInput,
  'place/form-input': PlaceFormInput,
  'address/form-input': AddressFormInput,
  'phone-number/form-input': PhoneNumberFormInput,
  'email-address/form-input': EmailAddressFormInput,
  'link/form-input': LinkFormInput,
  'file/form-input': FileFormInput,
  'image/form-input': ImageFormInput,
  'video/form-input': VideoFormInput,
  'audio/form-input': AudioFormInput,
  'certificate/form-input': CertificateFormInput,
  'person-or-company/form-input': PersonOrCompanyFormInput,
  'barcode/form-input': BarcodeFormInput,
  'composition/form-input': CompositionFormInput,
  'table/form-input': TableFormInput,
};
