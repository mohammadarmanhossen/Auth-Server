import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-passwordresets',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-passwordresets.component.html',
  styleUrls: ['./page-passwordresets.component.css'],
})
export class PagePasswordResetsComponent {

  resetTokens = [
    {
      id: 1,
      user_name: 'Arman',
      token: 'abc123reset456',
      expires_at: '2025-11-25 23:59',
      used: false
    },
    {
      id: 2,
      user_name: 'Hasan',
      token: 'def789reset012',
      expires_at: '2025-11-20 12:00',
      used: true
    },
    {
      id: 3,
      user_name: 'Rahim',
      token: 'ghi345reset678',
      expires_at: '2025-11-22 18:00',
      used: false
    }
  ];

}
