import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mensagem',
  standalone: false,
  templateUrl: './mensagem.html',
  styleUrl: './mensagem.scss',
})
export class Mensagem {
  hearts: Array<{ left: number; duration: number; size: number; delay: number }> = [];
  selectedOption: number | null = null;
  isUnlocked = false;
  feedbackText = 'Dica: pense na sua serie favorita.';

  constructor(private router: Router) {}

  verificar(opcao: number) {
    this.selectedOption = opcao;

    if (opcao === 2) {
      this.isUnlocked = true;
      this.feedbackText = 'Sabia que voce acertaria... agora pode descobrir essa surpresa 💖';
      return;
    }

    this.isUnlocked = false;
    this.feedbackText = 'Quase! Tente outra opcao ❤️';
  }

  abrirSurpresa() {
    if (this.isUnlocked) {
      this.router.navigate(['/surpresa']);
    }
  }

  ngOnInit() {
    for (let i = 0; i < 30; i++) {
      this.hearts.push({
        left: Math.random() * 100,
        duration: 6 + Math.random() * 6,
        size: 6 + Math.random() * 10,
        delay: Math.random() * 5,
      });
    }
  }
}
