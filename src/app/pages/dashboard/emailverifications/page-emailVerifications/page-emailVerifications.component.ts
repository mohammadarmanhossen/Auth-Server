import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmailVerificationService } from '../emailVerifications.service';
import { EmailVerification } from '../emailVerifications.model';

@Component({
  selector: 'app-page-email-verifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-emailVerifications.component.html',
  styleUrls: ['./page-emailVerifications.component.css'],
})
export class PageEmailVerificationsComponent implements OnInit {

  tokens: EmailVerification[] = [];

  constructor(private verificationService: EmailVerificationService) {}

  ngOnInit(): void {
    this.verificationService.getVerifications().subscribe(data => {
      this.tokens = data;
    });
  }

  verify(id: bigint): void {
    const success = this.verificationService.verifyToken(id);
    if(success) alert('Token verified successfully!');
  }
}
