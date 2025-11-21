import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-rolepermissions',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './page-rolepermissions.component.html',
  styleUrls: ['./page-rolepermissions.component.css']
})
export class PageRolePermissionsComponent {

  roles = [
    { id: 1, name: 'Admin' },
    { id: 2, name: 'Manager' },
    { id: 3, name: 'Employee' },
  ];

  permissions = [
    { id: 1, code: 'CAN_VIEW_REPORT', description: 'View Reports' },
    { id: 2, code: 'CAN_DELETE_USER', description: 'Delete Users' },
    { id: 3, code: 'CAN_EDIT_PRODUCT', description: 'Edit Product' },
    { id: 4, code: 'CAN_ADD_PRODUCT', description: 'Add Product' },
  ];

  roleForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.roleForm = this.fb.group({
      role_id: [this.roles[0].id],
      permission_ids: this.fb.array([])
    });
  }

  get permission_ids() {
    return this.roleForm.get('permission_ids') as FormArray;
  }

  onCheckboxChange(event: any, permissionId: number) {
    if (event.target.checked) {
      this.permission_ids.push(this.fb.control(permissionId));
    } else {
      const index = this.permission_ids.controls.findIndex(x => x.value === permissionId);
      if (index !== -1) this.permission_ids.removeAt(index);
    }
  }

  saveRolePermissions() {
    console.log('Selected Role & Permissions:', this.roleForm.value);
    alert('Role permissions saved! Check console for output.');
  }
}
