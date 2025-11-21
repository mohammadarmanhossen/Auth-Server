import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Permission } from './permission.model';

@Injectable({
  providedIn: 'root'
})
export class PermissionsService {
    
  private permissions: Permission[] = [
    { id: 1n, code: 'CAN_VIEW_REPORTs', description: 'User can view reports' },
    { id: 2n, code: 'CAN_DELETE_USER', description: 'User can delete other users' },
    { id: 3n, code: 'CAN_EDIT_BUSINESS', description: 'User can edit business details' },
    { id: 4n, code: 'CAN_MANAGE_ROLES', description: 'User can assign roles' },
    { id: 5n, code: 'CAN_MANAGE_PERMISSIONS', description: 'User can assign permissions' }
  ];

  constructor() {}

  getPermissions(): Observable<Permission[]> {
    return of(this.permissions);
  }
}