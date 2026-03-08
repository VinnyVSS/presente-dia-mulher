import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Mensagem } from './pages/mensagem/mensagem';
import { Pergunta } from './pages/pergunta/pergunta';
import { Revelacao } from './pages/revelacao/revelacao';
import { Surpresa } from './pages/surpresa/surpresa';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inicio' },
  { path: 'inicio', component: Inicio },
  { path: 'pergunta', component: Pergunta },
  { path: 'mensagem', component: Mensagem },
  { path: 'revelacao', component: Revelacao },
  { path: 'surpresa', component: Surpresa },
];
