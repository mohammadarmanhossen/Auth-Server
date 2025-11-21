import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-page-profile',
  imports:[CommonModule,ReactiveFormsModule],
  templateUrl: './page-profile.component.html',
  styleUrls: ['./page-profile.component.css']
})
export class PageProfileComponent {
  userProfile = {
    user_id: 'Mohammd Arman',
    profile_image_url: 'https://via.placeholder.com/150',
    address: '123 Street Name',
    city: 'Dhaka',
    country: 'Bangladesh',
    postal_code: '1200',
    date_of_birth: new Date(1995, 4, 15),
  };

  showProfileModal = false;
  profileForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      address: [this.userProfile.address],
      city: [this.userProfile.city],
      country: [this.userProfile.country],
      postal_code: [this.userProfile.postal_code],
      date_of_birth: [this.userProfile.date_of_birth.toISOString().substring(0,10)],
    });
  }

  openProfileModal() {
    this.profileForm.patchValue({
      address: this.userProfile.address,
      city: this.userProfile.city,
      country: this.userProfile.country,
      postal_code: this.userProfile.postal_code,
      date_of_birth: this.userProfile.date_of_birth.toISOString().substring(0,10),
    });
    this.showProfileModal = true;
  }

  closeProfileModal() {
    this.showProfileModal = false;
  }

  saveProfile() {
    if (this.profileForm.valid) {
      this.userProfile = { 
        ...this.userProfile, 
        ...this.profileForm.value, 
        date_of_birth: new Date(this.profileForm.value.date_of_birth)
      };
      console.log('Updated Profile:', this.userProfile);
      this.closeProfileModal();
    }
  }

  cencelUser() {
    console.log('User cencel:', this.userProfile.user_id);
 
    this.closeProfileModal();
  }
}
