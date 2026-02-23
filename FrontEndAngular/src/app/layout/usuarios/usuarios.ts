import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usuarios',
  imports: [CommonModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class UsuariosComponent {

     usuarios = [
    { id: 1, nombre: 'Juan', email: 'juan@mail.com' },
    { id: 2, nombre: 'Ana', email: 'ana@mail.com' }
  ];
   

   

}
