import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  user = {
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  };


 username = '';
  password = '';

  

  constructor(private authService: AuthService) {}

  register() {
    if (this.user.password !== this.user.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    const payload = {
      fullName: this.user.fullName,
      username: this.user.username,
      email: this.user.email,
      password: this.user.password
    };

    this.authService.register(payload).subscribe({
      next: res => {
        alert('Registered successfully!');
      },
      error: err => {
        console.error(err);
        alert(err.error || 'Registration failed');
      }
    });

  }
}
