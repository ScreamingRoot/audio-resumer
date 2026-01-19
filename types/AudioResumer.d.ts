export declare class AudioResumer {
  audioContext: AudioContext;
  emptyAudio: HTMLAudioElement;

  private constructor(audioContext: AudioContext);

  static create(audioContext: AudioContext): AudioResumer;

  private #createEmptyAudio(): HTMLAudioElement;
  private #bindHandlers(): void;
  private #attachEnsurePlayingListeners(): void;
  private #onUserInteraction(): void;
  private #onVisibilityEnsure(): void;
  private #createEmptySrc(seconds?: number): string;
  private #wireAutoResume(): void;
  private #onPagehide(): void;
  private #onPageshow(): void;
  private #onVisibilityAuto(): void;
}
