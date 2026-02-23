import { Injectable } from '@angular/core';
import { User } from '../../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private currentUser: User | null = null;

  login(username: string, password: string): User {

    if (username === 'admin' || username === 'ADMIN') {
      this.currentUser = { username, role: 'ADMIN' };
    } else {
      this.currentUser = { username, role: 'USER' };
    }

    localStorage.setItem('user', JSON.stringify(this.currentUser));
    return this.currentUser;
  }

  getUser(): User | null {
    if (!this.currentUser) {
      const stored = localStorage.getItem('user');
      if (stored) {
        this.currentUser = JSON.parse(stored);
      }
    }
    return this.currentUser;
  }

  isAuthenticated() {
    return !!localStorage.getItem('user');
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUser = null;
  }
}
