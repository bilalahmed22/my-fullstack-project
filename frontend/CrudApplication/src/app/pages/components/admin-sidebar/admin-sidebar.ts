import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {AuthService} from '../../../services/auth'
import { Router } from '@angular/router';


@Component({
  standalone: true,
  selector: 'app-admin-sidebar',
  imports: [RouterLink],
  templateUrl: './admin-sidebar.html',
  styleUrl: './admin-sidebar.css',
})
export class AdminSidebar {
   constructor(private auth: AuthService, private router: Router) {}
  logout(){
    this.auth.logout();
    this.router.navigate(['/login']); 
  }
}
