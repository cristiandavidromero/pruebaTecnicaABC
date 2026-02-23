import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login';
import { DashboardComponent } from './features/dashboard/dashboard';
import { ApiDataComponent } from './features/api-data/api-data';
import { authGuard } from './core/guards/auth-guard';
import { LayoutComponent } from './layout/layout/layout';
import { UsuariosComponent } from './layout/usuarios/usuarios';
import { PagosComponent } from './layout/pagos/pagos';

export const routes: Routes = [
    
    { path: '', component: LoginComponent },

  {
    path: '',
    component: LayoutComponent, // solo estructura (sidebar, header)
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'api', component: ApiDataComponent },
      { path: 'usuarios', component: UsuariosComponent, canActivate: [authGuard], data: { role: 'ADMIN' } },
      { path: 'pagos', component: PagosComponent, canActivate: [authGuard], data: { role: 'ADMIN' } }

    ]
  },

  { path: '**', redirectTo: '' }

];
