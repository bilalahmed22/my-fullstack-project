import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  username = '';
  password = '';
  returnUrl = '/admin'; // default fallback

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    // ✅ Capture returnUrl from query params (if present)
    this.returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/admin';
  }

  login() {
    this.authService.login(this.username, this.password).subscribe({
      next: res => {
        this.authService.setToken(res.accessToken);
        this.toastr.success("Login Successfull", "success");
        this.router.navigateByUrl(this.returnUrl);
      },
      error: err => console.log("Login error", "error"),
    });
  }
}
