import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Business } from './businesses.model';

@Injectable({
  providedIn: 'root'
})
export class BusinessService {

  // Dummy data
  private businesses: Business[] = [
  { id: 1n, owner_user: 'Mohammad Arman', business_name: 'Tech Solutions Ltd', industry_type: 'IT Services', logo_url: '', status: 'active', created_at: '2025-11-15' },
  { id: 2n, owner_user: 'Jane Smith', business_name: 'Green Farms', industry_type: 'Agriculture', logo_url: '', status: 'inactive', created_at: '2025-11-10' },
  { id: 3n, owner_user: 'Alice Johnson', business_name: 'Digital Agency BD', industry_type: 'Marketing Agency', logo_url: '', status: 'active', created_at: '2025-11-05' },
  { id: 4n, owner_user: 'Bob Williams', business_name: 'Urban Design Studio', industry_type: 'Architecture', logo_url: '', status: 'active', created_at: '2025-10-20' },
  { id: 5n, owner_user: 'Emily Davis', business_name: 'Healthy Bites', industry_type: 'Food & Beverage', logo_url: '', status: 'inactive', created_at: '2025-09-15' },
  { id: 6n, owner_user: 'Michael Brown', business_name: 'Smart Homes', industry_type: 'Real Estate', logo_url: '', status: 'active', created_at: '2025-08-10' },
  { id: 7n, owner_user: 'Olivia Taylor', business_name: 'Eco Travels', industry_type: 'Tourism', logo_url: '', status: 'active', created_at: '2025-07-05' },
  { id: 8n, owner_user: 'David Wilson', business_name: 'NextGen Robotics', industry_type: 'Robotics', logo_url: '', status: 'inactive', created_at: '2025-06-30' },
  { id: 9n, owner_user: 'Sophia Martinez', business_name: 'Fashion Forward', industry_type: 'Fashion', logo_url: '', status: 'active', created_at: '2025-05-25' },
  { id: 10n, owner_user: 'James Anderson', business_name: 'Bright Minds Academy', industry_type: 'Education', logo_url: '', status: 'active', created_at: '2025-04-20' },
  { id: 11n, owner_user: 'Isabella Thomas', business_name: 'Creative Studio', industry_type: 'Design', logo_url: '', status: 'inactive', created_at: '2025-03-15' },
  { id: 12n, owner_user: 'Liam Jackson', business_name: 'Green Energy Solutions', industry_type: 'Energy', logo_url: '', status: 'active', created_at: '2025-02-10' },
  { id: 13n, owner_user: 'Mia White', business_name: 'Urban Cafe', industry_type: 'Food & Beverage', logo_url: '', status: 'active', created_at: '2025-01-05' },
  { id: 14n, owner_user: 'Noah Harris', business_name: 'Tech Innovators', industry_type: 'Information Technology', logo_url: '', status: 'inactive', created_at: '2024-12-01' },
  { id: 15n, owner_user: 'Ava Lewis', business_name: 'Bright Fitness', industry_type: 'Health & Fitness', logo_url: '', status: 'active', created_at: '2024-11-20' }
];

  constructor() {}

  // Observable return
  getBusinesses(): Observable<Business[]> {
    return of(this.businesses);
  }
}
