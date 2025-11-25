import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree {
    try {
      const isLoggedIn = this.authService.isLoggedIn();

      if (isLoggedIn) {
        return true;
      }

      this.toastr.warning('You must be logged in to access this page.', 'Authentication Required');

      return this.router.createUrlTree(['/login'], {
        queryParams: { returnUrl: state.url }
      });

    } catch (error) {
      this.toastr.error('Authentication failed. Please login again.', 'Error');

      return this.router.createUrlTree(['/login'], {
        queryParams: { error: 'auth-failed', returnUrl: state.url }
      });
    }
  }
}
