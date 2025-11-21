import { Component, OnInit } from '@angular/core';
import { BusinessService } from '../../../../../libs/businesses/business-data.service';
import { Business } from '../../../../../libs/businesses/businesses.model';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-page-businesses',
  standalone: true,
  imports: [CommonModule, TableModule, PaginatorModule, ToastModule, ButtonModule],
  templateUrl: './page-businesses.component.html',
  styleUrls: ['./page-businesses.component.css'],
  providers: [MessageService]
})
export class PageBusinessesComponent implements OnInit {
  businesses: Business[] = [];

  constructor(
    private businessService: BusinessService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.businessService.getBusinesses().subscribe(data => {
      this.businesses = data;
    });
  }

  viewBusiness(business: Business) {
    this.messageService.add({
      severity: 'success',
      summary: 'Business Selected',
      detail: `You clicked on ${business.business_name}`
    });
  }
}
