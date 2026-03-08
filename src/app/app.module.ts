import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { App } from './app';
import { routes } from './app.routes';
import { Inicio } from './pages/inicio/inicio';
import { Mensagem } from './pages/mensagem/mensagem';
import { Pergunta } from './pages/pergunta/pergunta';
import { Revelacao } from './pages/revelacao/revelacao';
import { Surpresa } from './pages/surpresa/surpresa';

@NgModule({
  declarations: [App, Inicio, Pergunta, Mensagem, Revelacao, Surpresa],
  imports: [BrowserModule, RouterModule.forRoot(routes)],
  bootstrap: [App],
})
export class AppModule {}

