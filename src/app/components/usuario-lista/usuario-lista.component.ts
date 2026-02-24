import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../models/usuario.interface';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-usuario-lista',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuario-lista.component.html',
  styleUrl: './usuario-lista.component.css'
})
export class UsuarioListaComponent implements OnInit {
  @Input() usuarios: Usuario[] = [];
  usuariosFiltrados: Usuario[] = [];
  filtroNombre: string = '';
  edadMaxima: number | null = null;
  edadSeleccionada: number | null = null;
  nuevoNombre: string = '';
  nuevaEdad: number | null = null;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.usuariosFiltrados = data;
        this.edadMaxima = Math.max(...data.map(u => u.edad));
      },
      error: (err) => console.error('Error al cargar usuarios:', err)
    });
  }

  cargarEdadMaxima(): void {
    this.edadMaxima = Math.max(...this.usuarios.map(u => u.edad));
  }

  filtrarUsuarios(): void {
    const filtro = this.filtroNombre.toLowerCase();
    this.usuariosFiltrados = this.usuarios.filter(u => 
      u.nombre.toLowerCase().includes(filtro)
    );
    this.edadSeleccionada = null;
  }

  mostrarEdad(usuario: Usuario): void {
    this.edadSeleccionada = usuario.edad;
  }

  crearUsuario(): void {
    if (this.nuevoNombre && this.nuevaEdad) {
      const usuario: Usuario = { nombre: this.nuevoNombre, edad: this.nuevaEdad };
      this.usuarios.push(usuario);
      this.usuariosFiltrados = [...this.usuarios];
      this.edadMaxima = Math.max(...this.usuarios.map(u => u.edad));
      this.usuarioService.crearUsuario(usuario).subscribe({
        next: () => {
          this.nuevoNombre = '';
          this.nuevaEdad = null;
        },
        error: (err) => console.error('Error al crear usuario:', err)
      });
    }
  }
}
