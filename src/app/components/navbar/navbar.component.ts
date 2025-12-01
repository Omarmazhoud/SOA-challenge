import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <div class="brand">
          <span class="logo">🎯</span>
          <span class="brand-text">Daily Challenge</span>
        </div>
        
        <div class="nav-links">
          <ng-container *ngIf="authService.currentUser$ | async as user; else guestLinks">

            <a routerLink="/list" routerLinkActive="active" class="nav-link">
              <span class="icon">📋</span> Challenges
            </a>
            <a routerLink="/surprise" routerLinkActive="active" class="nav-link">
              <span class="icon">🎲</span> Surprise
            </a>
            
            <div class="user-section">
              <span class="welcome">👋 {{ user.name }}</span>
              <button (click)="logout()" class="btn-logout">Logout</button>
            </div>
          </ng-container>
          
          <ng-template #guestLinks>
            <a routerLink="/login" routerLinkActive="active" class="nav-link">Login</a>
            <a routerLink="/register" routerLinkActive="active" class="nav-link btn-register">Register</a>
          </ng-template>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    
    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.5rem;
      font-weight: bold;
    }
    
    .logo {
      font-size: 2rem;
    }
    
    .brand-text {
      background: linear-gradient(to right, #fff, #f0f0f0);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .nav-links {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
    
    .nav-link {
      color: rgba(255, 255, 255, 0.9);
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 0.3rem;
      font-weight: 500;
    }
    
    .nav-link:hover {
      background: rgba(255, 255, 255, 0.1);
      color: white;
    }
    
    .nav-link.active {
      background: rgba(255, 255, 255, 0.2);
      color: white;
    }
    
    .icon {
      font-size: 1.2rem;
    }
    
    .user-section {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-left: 1rem;
      padding-left: 1rem;
      border-left: 1px solid rgba(255, 255, 255, 0.3);
    }
    
    .welcome {
      color: rgba(255, 255, 255, 0.95);
      font-weight: 500;
    }
    
    .btn-logout {
      background: rgba(255, 255, 255, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.3);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s ease;
    }
    
    .btn-logout:hover {
      background: rgba(255, 255, 255, 0.3);
    }
    
    .btn-register {
      background: rgba(255, 255, 255, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.3);
    }
    
    .btn-register:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  `]
})
export class NavbarComponent {
  constructor(public authService: AuthService) { }

  logout() {
    this.authService.logout();
  }
}
