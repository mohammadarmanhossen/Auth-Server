import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-mfasettings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-mfasettings.component.html',
  styleUrls: ['./page-mfasettings.component.css'],
})
export class PageMfaSettingsComponent {

  mfaSettings = [
    {
      user_name: 'Arman',
      method: 'TOTP',
      secret_key: 'JBSWY3DPEHPK3PXP',
      backup_codes: '["code1","code2","code3"]',
      enabled: true
    },
    {
      user_name: 'Hasan',
      method: 'SMS',
      secret_key: null,
      backup_codes: null,
      enabled: true
    },
    {
      user_name: 'Rahim',
      method: 'EMAIL',
      secret_key: null,
      backup_codes: null,
      enabled: false
    }
  ];

}
