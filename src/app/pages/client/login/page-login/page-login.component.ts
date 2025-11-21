
import { Component } from '@angular/core';
import { LoginFormService } from '../../../../../libs/auth/login/login-form.service';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  providers: [LoginFormService],
  templateUrl: './page-login.component.html',
  styleUrls: ['./page-login.component.css']
})
export class PageLoginComponent {
  showPassword = false;

  constructor(public loginFormService: LoginFormService, private router: Router) {

  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  onSubmit() {
    if (this.loginFormService.form.valid) {
      const formData = this.loginFormService.getValue();

      
      Swal.fire({
        icon: 'success',
        title: 'Login Successful',
        text: `Welcome back!`,
        showConfirmButton: false,
        timer: 1500
      }).then(() => {
        this.router.navigate(['/admin/user']);
      });

    } else {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Form is invalid! Please check your input.'
      });
    }
  }


  googleLogin() {
    Swal.fire({
      icon: 'info',
      title: 'Google Login',
      text: 'Redirecting to Google...',
      timer: 1200,
      showConfirmButton: false
    });

  }

  githubLogin() {
    Swal.fire({
      icon: 'info',
      title: 'Github Login',
      text: 'Redirecting to Github...',
      timer: 1200,
      showConfirmButton: false
    });

  }

  microsoftLogin() {
    Swal.fire({
      icon: 'info',
      title: 'Microsoft Login',
      text: 'Redirecting to Microsoft...',
      timer: 1200,
      showConfirmButton: false
    });

  }
}

