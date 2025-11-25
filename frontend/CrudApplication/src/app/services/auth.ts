import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { LoaderService } from './loader-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenKey = 'authToken';
  private apiUrl = 'https://localhost:7208/api/Auth';
  private loader = inject(LoaderService);

  constructor(private http: HttpClient, private toastr: ToastrService) {}

  register(user: {
    fullName: string;
    username: string;
    email: string;
    password: string;
  }): Observable<any> {
    this.loader.show();

    return this.http.post(`${this.apiUrl}/register`, user).pipe(
      catchError((error) => this.handleError(error)),
      finalize(() => this.loader.hide())
    );
  }

  login(username: string, password: string): Observable<any> {
    this.loader.show();

    return this.http.post(`${this.apiUrl}/Login`, { username, password }).pipe(
      catchError((error) => this.handleError(error)),
      finalize(() => this.loader.hide())
    );
  }

  setToken(token: string): void {
    try {
      localStorage.setItem(this.tokenKey, token);
    } catch {
      this.toastr.error('Failed to save token.', 'Storage Error');
    }
  }

  getToken(): string | null {
    try {
      return localStorage.getItem(this.tokenKey);
    } catch {
      this.toastr.error('Failed to retrieve token.', 'Storage Error');
      return null;
    }
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
     this.loader.show();
    try {
      localStorage.removeItem(this.tokenKey);
      finalize(() => this.loader.hide());
    } catch {
      this.toastr.error('Failed to logout.', 'Storage Error');
      finalize(() => this.loader.hide())
    }
  }

  private handleError(error: HttpErrorResponse) {
    let message = 'An unknown error occurred.';

    if (error.error instanceof ErrorEvent) {
      message = `Client Error: ${error.error.message}`;
    } else {
      message = error.error?.message
        ? `Server Error: ${error.error.message}`
        : `Server Error (${error.status}): ${error.statusText}`;
    }

    this.toastr.error(message, 'Error');
    return throwError(() => new Error(message));
  }
}
