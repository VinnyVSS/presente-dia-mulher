import { Component, ElementRef, ViewChild, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  @ViewChild('globalMusic') globalMusic?: ElementRef<HTMLAudioElement>;
  isMusicPlaying = false;

  protected readonly title = signal('presente-dia-mulher');

  async toggleGlobalMusic() {
    const audio = this.globalMusic?.nativeElement;
    if (!audio) {
      return;
    }

    if (audio.paused) {
      audio.volume = 0.35;
      try {
        await audio.play();
        this.isMusicPlaying = true;
      } catch {
        this.isMusicPlaying = false;
      }
      return;
    }

    audio.pause();
    this.isMusicPlaying = false;
  }
}
