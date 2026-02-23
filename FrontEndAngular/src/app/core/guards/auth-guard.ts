import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isAuthenticated()) {
    router.navigate(['/']);
    return false;
  }


  const userStr = localStorage.getItem('user'); // '{"username":"Valen","role":"USER"}'
  if (!userStr) {
    router.navigate(['/']);
    return false;
  }

  const user = JSON.parse(userStr); // ahora user.role es "USER" o "ADMIN"

  const expectedRole = route.data?.['role'];
  if (expectedRole && user.role !== expectedRole) {
    alert('No tienes permisos para esta página');
    router.navigate(['/dashboard']);
    return false;
  }

  return true;
};