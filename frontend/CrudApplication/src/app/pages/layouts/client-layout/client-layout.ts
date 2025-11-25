import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClientFooter } from '../../components/client-footer/client-footer'

@Component({
  standalone: true,
  selector: 'app-client-layout',
  imports: [ClientFooter, RouterOutlet],
  templateUrl: './client-layout.html',
  styleUrl: './client-layout.css',
})
export class ClientLayout {

}
