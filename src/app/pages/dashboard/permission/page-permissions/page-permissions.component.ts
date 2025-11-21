// page-permissions.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { PermissionsService } from '../../../../../libs/permissions/permission-data.service';
import { Permission } from '../../../../../libs/permissions/permission.model';

@Component({
  selector: 'app-page-permissions',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule],
  templateUrl: './page-permissions.component.html',
})
export class PagePermissionsComponent implements OnInit {
  permissions: Permission[] = [];

  constructor(private permissionsService: PermissionsService) {}

  ngOnInit(): void {
    this.permissionsService.getPermissions().subscribe((data) => {
      this.permissions = data;
    });
  }

  viewPermission(permission: Permission) {
    console.log('View permission:', permission);
  }

  deletePermission(permission: Permission) {
    console.log('Delete permission:', permission);
    // You can implement delete logic here
  }
}
