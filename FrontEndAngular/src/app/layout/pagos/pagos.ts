import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagos',
  imports: [CommonModule],
  templateUrl: './pagos.html',
  styleUrl: './pagos.css',
})
export class PagosComponent {
  pagos = [
    { id: 1, usuario: 'Juan', monto: 150, fecha: '2026-02-22', estado: 'Pagado' },
    { id: 2, usuario: 'Ana', monto: 200, fecha: '2026-02-21', estado: 'Pendiente' },
    { id: 3, usuario: 'Carlos', monto: 120, fecha: '2026-02-20', estado: 'Rechazado' },
  ];
}
