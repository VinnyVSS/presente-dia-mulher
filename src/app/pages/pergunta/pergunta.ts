import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pergunta',
  standalone: false,
  templateUrl: './pergunta.html',
  styleUrls: ['./pergunta.scss']
})
export class Pergunta {

  perguntaAtual = 0;
  hearts: Array<{ left: number; duration: number; size: number; delay: number }> = [];

  perguntas = [
    {
      texto: "Qual dessas qualidades combina mais com você?",
      opcoes: ["Força", "Inteligência", "Beleza"]
    },
    {
      texto: "O que mais te define?",
      opcoes: ["Coragem", "Carinho", "Determinação"]
    },
    {
      texto: "Qual energia você transmite?",
      opcoes: ["Calma", "Alegria", "Confiança"]
    },
    {
      texto: "O que as pessoas mais admiram em você?",
      opcoes: ["Seu coração", "Sua mente", "Seu sorriso"]
    },
    {
      texto: "Qual dessas palavras te representa?",
      opcoes: ["Inspiração", "Elegância", "Força"]
    },
    {
      texto: "Qual a coisa mais linda do mundo?",
      opcoes: [" O pôr do sol", "As estrelas", "Seu sorriso"]
    },
    {
      texto: "Última pergunta… como você se vê?",
      opcoes: ["Especial", "Única", "Incrível"]
    }
  ];

  constructor(private router: Router) {}


  ngOnInit() {
    for (let i = 0; i < 30; i++) {
      this.hearts.push({
        left: Math.random() * 100,
        duration: 6 + Math.random() * 6,
        size: 5+ Math.random() * 12,
        delay: Math.random() * 5,
      });
    }
  }
  responder() {

    if (this.perguntaAtual < this.perguntas.length - 1) {
      this.perguntaAtual++;
    } else {
      this.router.navigate(['/revelacao']);
    }

  }

  progresso() {
    return ((this.perguntaAtual + 1) / this.perguntas.length) * 100;
  }

}
