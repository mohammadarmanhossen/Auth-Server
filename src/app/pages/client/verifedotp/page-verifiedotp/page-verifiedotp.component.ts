
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-verifiedotp',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './page-verifiedotp.component.html',

})
export class PageVerifiedotpComponent implements OnInit, OnDestroy {
  otpForm!: FormGroup;
  timer: number = 60;
  intervalId: any;
  resendDisabled: boolean = true;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit() {
    this.otpForm = this.fb.group({
      otp: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(4)]],
      rememberMe: [false]
    });

    this.startTimer();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  startTimer() {
    this.timer = 60;
    this.resendDisabled = true;
    this.intervalId = setInterval(() => {
      if (this.timer > 0) {
        this.timer--;
      } else {
        clearInterval(this.intervalId);
        this.resendDisabled = false;
      }
    }, 1000);
  }

  resendOtp() {
    Swal.fire('OTP sent', 'A new OTP has been sent to your number', 'success');
    this.startTimer();
  }

  onSubmit() {
    if (this.otpForm.invalid) {
      Swal.fire('Error', 'Please enter a valid OTP', 'error');
      return;
    }

    Swal.fire('Success', 'OTP verified successfully!', 'success');
    this.router.navigate(['/reset']);
  }
}
