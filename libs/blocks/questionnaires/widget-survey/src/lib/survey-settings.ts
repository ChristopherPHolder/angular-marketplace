import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSurveyOptions } from './survey-options';

/** What the studio asks about “Survey”. */
export const surveySettings = widgetSettings(readSurveyOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'What it says above the form', type: 'text' },
  { name: 'submit', label: 'Text of the button', type: 'text' },
  { name: 'thanks', label: 'What it says afterwards', type: 'text' },
]);
