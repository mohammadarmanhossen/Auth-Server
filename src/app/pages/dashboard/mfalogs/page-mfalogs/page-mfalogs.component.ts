import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-mfalogs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-mfalogs.component.html',
  styleUrls: ['./page-mfalogs.component.css'],
})
export class PageMfaLogsRoutesComponent {

  mfaLogs = [
    {
      id: 1,
      user_name: 'Arman',
      login_time: '2025-11-20 08:30',
      ip_address: '192.168.1.10',
      device: 'Chrome on Windows',
      status: 'success'
    },
    {
      id: 2,
      user_name: 'Hasan',
      login_time: '2025-11-20 09:15',
      ip_address: '192.168.1.11',
      device: 'Firefox on MacOS',
      status: 'failed'
    },
    {
      id: 3,
      user_name: 'Rahim',
      login_time: '2025-11-19 22:10',
      ip_address: '10.0.0.5',
      device: 'Mobile Safari',
      status: 'success'
    }
  ];

}
