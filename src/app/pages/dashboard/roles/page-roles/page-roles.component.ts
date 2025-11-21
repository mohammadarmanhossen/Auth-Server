import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RoleService } from '../../../../../libs/role/role-data.service';

import { Role } from '../../../../../libs/role/role.model';

@Component({
  selector: 'app-page-roles',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule],
  templateUrl: './page-roles.component.html',
})
export class PageRolesComponent implements OnInit {
  roles: Role[] = [];

  constructor(private roleService: RoleService) {}

  ngOnInit(): void {
    this.roleService.getRoles().subscribe((data) => {
      this.roles = data;
    });
  }

  viewRole(role: Role) {
    console.log('View role:', role);
  }
}
