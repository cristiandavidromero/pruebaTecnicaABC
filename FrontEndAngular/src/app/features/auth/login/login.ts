
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { AuthService } from '../../../core/services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'] 
})
export class LoginComponent implements OnInit {

  form!: FormGroup;

  user = { username: '', role: '' };
  roles = ['ADMIN', 'USER'];

  constructor(
    private formBuilder: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}


  ngOnInit(): void {
    this.form = this.formBuilder.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });
  }

  

  

  submit() {
    if (this.form.invalid) return;

    const { username, password } = this.form.value;

    this.auth.login(username!, password!);
    this.router.navigate(['/dashboard']);
  }
}
