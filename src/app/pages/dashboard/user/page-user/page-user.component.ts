import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { UserService } from '../../../../../libs/user/user-data.service';
import { MessageService } from 'primeng/api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-page-user',
  standalone: true,
  imports: [
    CommonModule, 
    TableModule, 
    PaginatorModule, 
    ButtonModule, 
    ToastModule, 
    DialogModule, 
    InputTextModule,
    FormsModule
  ],
  templateUrl: './page-user.component.html',
  styleUrls: ['./page-user.component.css'],
  providers: [MessageService]
})
export class PageUserComponent implements OnInit {

  users: any[] = [];
  selectedUser: any = null;

  constructor(private userService: UserService, private messageService: MessageService) {}

  ngOnInit(): void {
    this.userService.getAll().subscribe(data => this.users = data);
  }

  deleteUser(user: any) {
    if (confirm(`Are you sure you want to delete "${user.name}"?`)) {
      this.users = this.users.filter(u => u.id !== user.id);
      this.messageService.add({ severity: 'success', summary: 'Deleted', detail: `User "${user.name}" deleted successfully` });
    }
  }

  editUser(user: any) {
    this.selectedUser = { ...user };
  }

  updateUser() {
    const index = this.users.findIndex(u => u.id === this.selectedUser.id);
    if (index > -1) {
      this.users[index] = { ...this.selectedUser };
      this.messageService.add({ severity: 'success', summary: 'Updated', detail: `User "${this.selectedUser.name}" updated successfully` });
      this.selectedUser = null;
    }
  }

  cancelEdit() {
    this.selectedUser = null;
  }
}

