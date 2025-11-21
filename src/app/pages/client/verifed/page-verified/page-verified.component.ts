
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-verified',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './page-verified.component.html',
  styleUrls: ['./page-verified.component.css']
})
export class PageVerifiedComponent {

  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      phone: [
        '',
        [
          Validators.required,
          Validators.minLength(11),
          Validators.maxLength(11),
          Validators.pattern(/^\d{11}$/)
        ]
      ],
      rememberMe: [false]
    });
  }

  get phoneControl() {
    return this.form.get('phone');
  }

  onSubmit() {

    this.form.markAllAsTouched();

    if (this.form.valid) {
      const phone = this.form.value.phone;
      console.log('Phone is valid ->', phone);

      Swal.fire({
        icon: 'success',
        title: 'OTP Sent!',
        text: `OTP was sent to ${phone}`,
        timer: 1400,
        showConfirmButton: false
      }).then(() => {

        this.router.navigate(['/verifiedotp']);
      });
    } else {
      console.log('Form invalid, errors:', this.form.errors, this.phoneControl?.errors);
      Swal.fire({
        icon: 'error',
        title: 'Invalid Phone',
        text: 'Please enter a valid 11-digit phone number.'
      });
    }
  }


  onPhoneInput(event: Event) {
    const input = event.target as HTMLInputElement;

    input.value = input.value.replace(/\D/g, '').slice(0, 11);
    this.phoneControl?.setValue(input.value, { emitEvent: false });
  }
}




