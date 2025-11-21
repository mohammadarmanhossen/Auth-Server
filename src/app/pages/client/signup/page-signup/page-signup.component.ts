
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PrimeModules } from '../../../../../libs/prime-modules';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-page-signup',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule, PrimeModules],
  templateUrl: './page-signup.component.html',
  styleUrls: ['./page-signup.component.css'],
})
export class PageSignupComponent {
  signupForm: FormGroup;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  constructor(private fb: FormBuilder) {
    this.signupForm = this.fb.group(
      {
        fullName: ['', Validators.required],
        number: ['', [Validators.required, Validators.pattern('^[0-9]{10,14}$')]],
        password: ['', Validators.required],
        confirmPassword: ['', Validators.required],
        acceptTerms: [false, Validators.requiredTrue],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword');
    if (!confirmPassword) return null;

    const errors = confirmPassword.errors || {};

    if (password && confirmPassword.value && password !== confirmPassword.value) {
      errors['mismatch'] = true;
    } else {
      delete errors['mismatch'];
    }

    confirmPassword.setErrors(Object.keys(errors).length ? errors : null);
    return null;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSubmit() {
    this.signupForm.markAllAsTouched();
    if (this.signupForm.valid) {
      Swal.fire({
        icon: 'success',
        title: 'Account Created!',
        text: 'Your account has been successfully created.',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK'
      })

      console.log('Form Submitted', this.signupForm.value);
      this.signupForm.reset();
      this.showPassword = false;
      this.showConfirmPassword = false;
    }
  }
}
