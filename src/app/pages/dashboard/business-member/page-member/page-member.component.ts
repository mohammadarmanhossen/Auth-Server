import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { MemberService } from '../../../../../libs/businesses-member/member-data.service';
import { BusinessMember } from '../../../../../libs/businesses-member/member.model';

@Component({
  selector: 'app-page-member',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, ButtonModule],
  templateUrl: './page-member.component.html',
  styleUrls: ['./page-member.component.css']
})
export class PageMemberComponent implements OnInit {
  members: BusinessMember[] = [];

  constructor(private memberService: MemberService) {}

  ngOnInit(): void {
    this.memberService.getMembers().subscribe((data) => {
      this.members = data;
    });
  }

  viewMember(member: BusinessMember) {
    console.log('Viewing member:', member);
  }
}
