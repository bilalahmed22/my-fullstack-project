import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { ToastrService } from 'ngx-toastr';

@Injectable({ providedIn: 'root' })
export class GuestGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  canActivate(): boolean {
    try {
      const isLoggedIn = this.authService.isLoggedIn();

      if (isLoggedIn) {
        
        this.toastr.info('You are already logged in.', 'Redirecting');

        this.router.navigate(['/admin']);
        return false;
      }

      // 👍 Allow guest access
      return true;

    } catch (error) {
      
      this.toastr.error(
        'Something went wrong while checking access.',
        'Guest Guard Error'
      );

     
      this.router.navigate(['/login'], {
        queryParams: { error: 'guest-guard-failed' }
      });
      return false;
    }
  }
}
