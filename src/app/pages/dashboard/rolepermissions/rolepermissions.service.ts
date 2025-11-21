import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { RolePermission } from './rolepermissions.model';

@Injectable({
  providedIn: 'root'
})
export class RolePermissionsService {
  private rolePermissions: RolePermission[] = [
    { id: 1n, role_id: 1n, permission_id: 1n },
    { id: 2n, role_id: 1n, permission_id: 2n },
    { id: 3n, role_id: 2n, permission_id: 1n },
    { id: 4n, role_id: 3n, permission_id: 3n },
  ];

  constructor() {}

  getRolePermissions(): Observable<RolePermission[]> {
    return of(this.rolePermissions);
  }
}
