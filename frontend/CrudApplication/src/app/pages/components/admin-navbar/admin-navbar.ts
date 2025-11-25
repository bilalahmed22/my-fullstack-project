import { Component } from '@angular/core';
import { HostListener } from '@angular/core';
import {AuthService} from '../../../services/auth'
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-admin-navbar',
  imports: [],
  templateUrl: './admin-navbar.html',
  styleUrl: './admin-navbar.css',
})
export class AdminNavbar {

  constructor(private auth: AuthService, private router: Router) {}

  dropdownOpen = false;

toggleDropdown() {
  this.dropdownOpen = !this.dropdownOpen;
}

closeDropdown() {
  this.dropdownOpen = false;
}



@HostListener('document:click', ['$event'])
onDocumentClick(event: Event) {
  const target = event.target as HTMLElement;

  if (!target.closest('.dropdown')) {
    this.dropdownOpen = false;
  }
}

   
  logout(){
    this.auth.logout();
    this.router.navigate(['/login']); 
  }

}
