import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { BusinessMember } from './member.model';

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  private members: BusinessMember[] = [
    { id: 1n, business_id: 1n, user_id: 1n, role_id: 1n, joined_at: '2025-11-19' },
    { id: 2n, business_id: 2n, user_id: 2n, role_id: 2n, joined_at: '2025-11-18' },
    { id: 3n, business_id: 3n, user_id: 3n, role_id: 3n, joined_at: '2025-11-17' },
    { id: 4n, business_id: 1n, user_id: 4n, role_id: 3n, joined_at: '2025-11-16' },
    { id: 5n, business_id: 2n, user_id: 5n, role_id: 2n, joined_at: '2025-11-15' },
    { id: 6n, business_id: 3n, user_id: 6n, role_id: 1n, joined_at: '2025-11-14' },
    { id: 7n, business_id: 1n, user_id: 7n, role_id: 2n, joined_at: '2025-11-13' },
    { id: 8n, business_id: 2n, user_id: 8n, role_id: 3n, joined_at: '2025-11-12' },
    { id: 9n, business_id: 3n, user_id: 9n, role_id: 1n, joined_at: '2025-11-11' },
    { id: 10n, business_id: 1n, user_id: 10n, role_id: 2n, joined_at: '2025-11-10' }
  ];

  constructor() {}

  getMembers(): Observable<BusinessMember[]> {
    return of(this.members);
  }
}
