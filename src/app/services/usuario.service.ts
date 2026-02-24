import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario.interface';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = 'http://localhost:8080/usuarios';

  constructor(private http: HttpClient) {}

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  getEdadMaxima(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count`);
  }

  crearUsuario(usuario: Usuario): Observable<string> {
    return this.http.post(this.apiUrl, usuario, { responseType: 'text' });
  }
}
