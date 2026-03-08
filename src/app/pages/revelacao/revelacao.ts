import { Component } from '@angular/core';

@Component({
  selector: 'app-revelacao',
  standalone: false,
  templateUrl: './revelacao.html',
  styleUrl: './revelacao.scss',
})
export class Revelacao {
  hearts: Array<{ left: number; duration: number; size: number; delay: number }> = [];

  ngOnInit() {
    for (let i = 0; i < 30; i++) {
      this.hearts.push({
        left: Math.random() * 100,
        duration: 6 + Math.random() * 6,
        size: 5 + Math.random() * 12,
        delay: Math.random() * 5,
      });
    }
  }
}


