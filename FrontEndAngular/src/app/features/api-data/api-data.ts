import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-api-data',
  imports: [CommonModule],
  templateUrl: './api-data.html',
  styleUrls: ['./api-data.css'],
})
export class ApiDataComponent implements OnInit {

  posts: any[] = [];

  postsObservable$!: Observable<any[]>;

  constructor(private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarPosts(); // primera carga

  }

  cargarPosts() {
    this.api.getPosts().subscribe(data => {
      this.posts = [...data];    // reemplaza referencia
      this.cdr.detectChanges();  // fuerza Angular a pintar la vista
    });
  }

}