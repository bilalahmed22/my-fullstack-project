import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private authService: AuthService,
    private toastr: ToastrService
  ) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken();
    let authReq = req;

    if (token) {
      authReq = req.clone({
        headers: req.headers.set('Authorization', `Bearer ${token}`)
      });
    }

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        
        this.toastr.error(
          error.error?.message || 'An unexpected error occurred.',
          `HTTP Error ${error.status}`
        );

        if (error.status === 401) {
          this.toastr.warning('Your session has expired. Please login again.', 'Unauthorized');
          this.authService.logout();
        }

        if (error.status === 403) {
          this.toastr.warning('You do not have permission to access this resource.', 'Forbidden');
        }

        if (error.status >= 500) {
          this.toastr.error('Server error occurred. Please try again later.', 'Server Error');
        }

        return throwError(() => error);
      })
    );
  }
}
