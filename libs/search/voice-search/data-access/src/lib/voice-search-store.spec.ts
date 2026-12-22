import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { VoiceSearchStore } from './voice-search-store';

describe(VoiceSearchStore, () => {
  it('says so when the browser cannot listen', async () => {
    const store = createStore();

    expect(store.isSupported()).toBe(false);
    await expect(store.listen()).rejects.toThrow('This browser cannot listen');
  });

  it('writes down what somebody says, in the language of the market', async () => {
    vi.stubGlobal('SpeechRecognition', RecognitionFake);
    const store = createStore();

    const said = store.listen();
    expect(store.isListening()).toBe(true);
    RecognitionFake.last?.say(' red bicycle ');

    await expect(said).resolves.toBe('red bicycle');
    expect(RecognitionFake.last?.lang).toBe('en');
    expect(store.isListening()).toBe(false);
  });

  it('does not mind silence', async () => {
    vi.stubGlobal('SpeechRecognition', RecognitionFake);
    const store = createStore();

    const said = store.listen();
    RecognitionFake.last?.fail('no-speech');

    await expect(said).resolves.toBe('');
  });

  it('says when the microphone is off', async () => {
    vi.stubGlobal('SpeechRecognition', RecognitionFake);
    const store = createStore();

    const said = store.listen();
    RecognitionFake.last?.fail('not-allowed');

    await expect(said).rejects.toThrow('not-allowed');
  });

  function createStore() {
    onTestFinished(() => void vi.unstubAllGlobals());
    TestBed.configureTestingModule({
      providers: [provideMarket({ language: 'en' })],
    });
    return TestBed.inject(VoiceSearchStore);
  }
});

class RecognitionFake {
  static last: RecognitionFake | undefined;
  lang = '';
  onresult: ((event: { results: { transcript: string }[][] }) => void) | null =
    null;
  onerror: ((event: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;

  constructor() {
    RecognitionFake.last = this;
  }

  start(): void {
    this.lang ||= 'unknown';
  }

  abort(): void {
    this.onend?.();
  }

  say(transcript: string): void {
    this.onresult?.({ results: [[{ transcript }]] });
    this.onend?.();
  }

  fail(error: string): void {
    this.onerror?.({ error });
    this.onend?.();
  }
}
