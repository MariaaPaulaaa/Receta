import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { RouterModule, Router } from '@angular/router'; // Added Router
import { AuthService } from '../services/auth.service'; // Import AuthService

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  authForm: FormGroup;
  submitted = false;
  successMessage = '';
  errorMessage = '';
  mode: 'login' | 'register' | 'forgot' = 'login'; // Default to login or register

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.authForm = this.fb.group({
      username: [''], // Only for register
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: [''] // Only for register
    });

    // Update validators based on mode
    this.updateValidators();
  }

  get f() { return this.authForm.controls; }

  setMode(mode: 'login' | 'register' | 'forgot') {
    this.mode = mode;
    this.submitted = false;
    this.successMessage = '';
    this.errorMessage = '';
    this.errorMessage = '';
    this.authForm.reset();
    this.authForm.enable(); // Force enable inputs
    this.updateValidators();
  }

  updateValidators() {
    const usernameControl = this.authForm.get('username');
    const passwordControl = this.authForm.get('password');
    const confirmControl = this.authForm.get('confirmPassword');

    if (this.mode === 'register') {
      usernameControl?.setValidators([Validators.required]);
      confirmControl?.setValidators([Validators.required]);
      this.authForm.setValidators(this.passwordMatchValidator);
    } else {
      usernameControl?.clearValidators();
      confirmControl?.clearValidators();
      this.authForm.clearValidators();
    }

    if (this.mode === 'forgot') {
      passwordControl?.clearValidators();
    } else {
      passwordControl?.setValidators([Validators.required, Validators.minLength(6)]);
    }

    usernameControl?.updateValueAndValidity();
    passwordControl?.updateValueAndValidity();
    confirmControl?.updateValueAndValidity();
    this.authForm.updateValueAndValidity();
  }

  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  onSubmit(): void {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (this.authForm.invalid) {
      return;
    }

    const { email, password, username } = this.authForm.value;

    if (this.mode === 'login') {
      this.authService.login({ email, password }).subscribe({
        next: (res) => {
          console.log('Login success', res);
          this.router.navigate(['/']); // Go home
        },
        error: (err) => this.errorMessage = err.message || 'Login failed'
      });
    } else if (this.mode === 'register') {
      this.authService.register({ username, email, password }).subscribe({
        next: (res) => {
          this.successMessage = 'Registration successful! logging in...';
          // this.setMode('login'); // Old behavior
          this.router.navigate(['/']); // New behavior per user request
        },
        error: (err) => this.errorMessage = err.message || 'Registration failed'
      });
    } else if (this.mode === 'forgot') {
      this.authService.forgotPassword(email).subscribe({
        next: (res) => {
          alert('Email enviado con éxito');
          this.router.navigate(['/']);
        },
        error: (err) => this.errorMessage = err.message || 'Error sending email'
      });
    }
  }
}
