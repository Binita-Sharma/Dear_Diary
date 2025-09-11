import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  isLoginMode = true;
  credentials = {
    email: '',
    password: '',
    confirmPassword: ''
  };
  isLoading = false;

  constructor(private router: Router) {}

  ngOnInit(): void {}

  onSubmit() {
    this.isLoading = true;
    
    // Simulate API call
    setTimeout(() => {
      this.isLoading = false;
      this.router.navigate(['/home']);
    }, 1500);
  }

  switchMode() {
    this.isLoginMode = !this.isLoginMode;
    this.credentials = {
      email: '',
      password: '',
      confirmPassword: ''
    };
  }

  getButtonText(): string {
    if (this.isLoading) {
      return this.isLoginMode ? 'Signing in...' : 'Creating account...';
    }
    return this.isLoginMode ? 'Sign In' : 'Create Account';
  }
}