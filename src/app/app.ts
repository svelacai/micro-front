import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsuarioListaComponent } from './components/usuario-lista/usuario-lista.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UsuarioListaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('micro-front');
}
