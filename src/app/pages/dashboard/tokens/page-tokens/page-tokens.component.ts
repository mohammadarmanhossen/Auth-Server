import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TokenService} from '../tokens.service';
import { Observable } from 'rxjs';
 import { Token } from '../tokens.model';
@Component({
  selector: 'app-page-tokens',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-tokens.component.html',
  styleUrls: ['./page-tokens.component.css'],
})
export class PageTokensComponent implements OnInit {

  tokens: Token[] = [];

  constructor(private tokenService: TokenService) {}

  ngOnInit(): void {
    this.tokenService.getTokens().subscribe(data => {
      this.tokens = data;
    });
  }

  revokeToken(id: bigint): void {
    this.tokenService.revokeToken(id);
  }
}
