import { DOCUMENT, Service, Type, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';

/** The part of the browser's speech recognition we use. */
interface Recognition {
  lang: string;
  onresult:
    | ((event: {
        readonly results: ArrayLike<ArrayLike<{ readonly transcript: string }>>;
      }) => void)
    | null;
  onerror: ((event: { readonly error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}
type RecognitionType = new () => Recognition;

/** Listens to somebody who would rather talk than type. */
@Service()
export class VoiceSearchStore {
  private readonly window = inject(DOCUMENT).defaultView as
    | (Window & {
        SpeechRecognition?: RecognitionType;
        webkitSpeechRecognition?: RecognitionType;
      })
    | null;
  private readonly market = inject(MarketStore);
  private readonly listening = signal(false);
  private current: Recognition | undefined;

  readonly isListening = this.listening.asReadonly();

  /** Not every browser can. Hide the button when this says no. */
  isSupported(): boolean {
    return this.recognitionType() !== undefined;
  }

  /** What was said, or nothing when nobody spoke. Rejects when the microphone is off. */
  listen(): Promise<string> {
    const Type = this.recognitionType();
    if (!Type) return Promise.reject(new Error('This browser cannot listen'));
    this.stop();
    const recognition = new Type();
    recognition.lang = this.market.configuration().language;
    this.current = recognition;
    this.listening.set(true);
    return new Promise((resolve, reject) => {
      recognition.onresult = ({ results }) =>
        resolve(results[0][0].transcript.trim());
      recognition.onerror = ({ error }) =>
        error === 'no-speech' ? resolve('') : reject(new Error(error));
      recognition.onend = () => {
        this.listening.set(false);
        resolve('');
      };
      recognition.start();
    });
  }

  stop(): void {
    this.current?.abort();
    this.listening.set(false);
  }

  private recognitionType(): RecognitionType | undefined {
    return (
      this.window?.SpeechRecognition ?? this.window?.webkitSpeechRecognition
    );
  }
}
