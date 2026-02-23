import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-layout',
  imports: [RouterModule, CommonModule],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class LayoutComponent implements OnInit {
 

  user: any;

  sidebarOpen = false; // movil

sidebarCollapsed = false;   // desktop

   ngOnInit(): void {
    
  this.user = this.auth.getUser();
  }

  constructor(private auth: AuthService, private router: Router) {}

  toggleSidebar() {

  if (window.innerWidth <= 768) {
    // MOBILE
    this.sidebarOpen = !this.sidebarOpen;
  } else {
    // DESKTOP
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

}

toggleTheme() {
  console.log("CLICK TEMA");
  document.body.classList.toggle('dark-theme');
}

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
