import { Component } from '@angular/core';
import { AdminSidebar } from '../../components/admin-sidebar/admin-sidebar'
import { AdminNavbar } from '../../components/admin-navbar/admin-navbar'
import { RouterOutlet } from '@angular/router';
import { Loader } from '../../components/loader/loader';

@Component({
  standalone: true,
  selector: 'app-admin-layout',
  imports: [AdminSidebar, AdminNavbar, RouterOutlet, Loader],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {

}
