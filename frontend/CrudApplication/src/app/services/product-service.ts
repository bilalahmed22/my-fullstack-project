import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, finalize, switchMap, of, tap } from 'rxjs';
import { LoaderService } from './loader-service';
import { ToastrService } from 'ngx-toastr';

export interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private loader = inject(LoaderService);
  private toastr = inject(ToastrService);

  private baseUrl = 'https://localhost:7208/api/Products';

  /** Loader → wait 2 sec → load data */
  getAll(): Observable<Product[]> {
    this.loader.show();

    return of(null).pipe(
      delay(2000),
      switchMap(() => this.http.get<Product[]>(this.baseUrl)),
      finalize(() => this.loader.hide())
    );
  }

  getById(id: number): Observable<Product> {
    this.loader.show();

    return of(null).pipe(
      delay(2000),
      switchMap(() => this.http.get<Product>(`${this.baseUrl}/${id}`)),
      finalize(() => this.loader.hide())
    );
  }

  create(product: Product): Observable<Product> {
    this.loader.show();

    return of(null).pipe(
      delay(2000),
      switchMap(() => this.http.post<Product>(this.baseUrl, product)),
      tap(() => this.toastr.success('Product added successfully!')),
      finalize(() => this.loader.hide())
    );
  }

  update(product: Product): Observable<void> {
    this.loader.show();

    return of(null).pipe(
      delay(2000),
      switchMap(() => this.http.put<void>(`${this.baseUrl}/${product.id}`, product)),
      tap(() => this.toastr.success('Product updated successfully!')),
      finalize(() => this.loader.hide())
    );
  }

  delete(id: number): Observable<void> {
    this.loader.show();

    return of(null).pipe(
      delay(2000),
      switchMap(() => this.http.delete<void>(`${this.baseUrl}/${id}`)),
      tap(() => this.toastr.success('Product deleted successfully!')),
      finalize(() => this.loader.hide())
    );
  }
}
