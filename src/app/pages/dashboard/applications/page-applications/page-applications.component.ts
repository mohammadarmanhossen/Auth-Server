import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

interface Application {
  id: number;
  name: string;
  client_id: string;
  client_secret: string;
  redirect_uri?: string;
  api_base_url?: string;
  status: 'active' | 'inactive';
}

@Component({
  selector: 'app-page-applications',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TableModule, ButtonModule, InputTextModule],
  templateUrl: './page-applications.component.html',
  styleUrls: ['./page-applications.component.css']
})
export class PageApplicationsComponent implements OnInit {
  applications: Application[] = [];
  projectForm: FormGroup;
  showForm = false;
  editingIndex: number | null = null;

  statusOptions = [
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' }
  ];

  constructor(private fb: FormBuilder) {
    this.projectForm = this.fb.group({
      name: [''],
      client_id: [''],
      client_secret: [''],
      redirect_uri: [''],
      api_base_url: [''],
      status: ['active']
    });
  }

  ngOnInit(): void {
    this.applications = [
      { id: 1, name: 'eShop', client_id: 'eshop123', client_secret: 'secret123', redirect_uri: 'https://eshop.com/callback', api_base_url: 'https://api.eshop.com', status: 'active' },
      { id: 2, name: 'CRM System', client_id: 'crm456', client_secret: 'secret456', redirect_uri: 'https://crm.com/callback', api_base_url: 'https://api.crm.com', status: 'inactive' },
      { id: 3, name: 'Blog Platform', client_id: 'blog789', client_secret: 'secret789', redirect_uri: 'https://blog.com/callback', api_base_url: 'https://api.blog.com', status: 'active' },
      { id: 4, name: 'Analytics', client_id: 'analytics001', client_secret: 'secret001', status: 'inactive' }
    ];
  }

  openForm(index: number | null = null) {
    this.editingIndex = index;
    if (index !== null) this.projectForm.patchValue(this.applications[index]);
    else this.projectForm.reset({ status: 'active' });
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.editingIndex = null;
  }

  saveProject() {
    const data = this.projectForm.value;
    if (this.editingIndex !== null) {
      this.applications[this.editingIndex] = { ...this.applications[this.editingIndex], ...data };
    } else {
      data.id = this.applications.length + 1;
      this.applications.push(data);
    }
    this.closeForm();
  }
}
