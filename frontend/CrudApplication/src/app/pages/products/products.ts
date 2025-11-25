import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product, ProductService } from '../../services/product-service';
import {AuthService} from '../../services/auth'
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private productService = inject(ProductService);
  constructor(private auth: AuthService, private router: Router, private toastr: ToastrService) {}
  ProductList: Product[] = [];
  modalTitle = 'Add Product';

  currentProduct: Product = { id: 0, name: '', price: 0, quantity: 0 };
  showModal = false;

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: (res) => (this.ProductList = res),
      error: (err) => console.error(err),
    });
  }

  openAddModal() {
    this.modalTitle = 'Add Product';
    this.currentProduct = { id: 0, name: '', price: 0, quantity: 0 };
    this.showModal = true;
  }

  openEditModal(product: Product) {
    this.modalTitle = 'Edit Product';
    this.currentProduct = { ...product };
    this.showModal = true;
  }

  saveProduct() {
    if (!this.currentProduct.name || this.currentProduct.price <= 0 || this.currentProduct.quantity < 0) {
      alert('Please fill in all required fields!');
      return;
    }

    if (this.currentProduct.id) {
      this.productService.update(this.currentProduct).subscribe(() => this.loadProducts());
    } else {
      this.productService.create(this.currentProduct).subscribe(() => this.loadProducts());
    }

    this.showModal = false;
  }

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.delete(id).subscribe(() => this.loadProducts());
    }
  }

  closeModal() {
    this.showModal = false;
  }

  logout(){
    this.auth.logout();
    this.toastr.success("Logout Successfull", "success");
    this.router.navigate(['/login']); 
  }

}
