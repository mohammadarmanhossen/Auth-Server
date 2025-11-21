import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-auditlogs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-auditlogs.component.html',
  styleUrls: ['./page-auditlogs.component.css'],
})
export class PageAuditLogsRoutesComponent {

  auditLogs = [
    {
      id: 1,
      user_name: 'Arman',
      business_name: 'Tech Solution Ltd',
      action: 'UPDATED_PASSWORD',
      description: 'User updated their account password successfully.',
      created_at: '2025-11-20 10:30'
    },
    {
      id: 2,
      user_name: 'Hasan',
      business_name: 'Arman Traders',
      action: 'DELETED_PRODUCT',
      description: 'Deleted product with ID 101 from inventory.',
      created_at: '2025-11-19 15:45'
    },
    {
      id: 3,
      user_name: 'Rahim',
      business_name: 'Digital Agency BD',
      action: 'CHANGED_SETTINGS',
      description: 'Updated notification settings for the business account.',
      created_at: '2025-11-18 09:20'
    }
  ];

}
