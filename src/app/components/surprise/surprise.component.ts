import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChallengeService, Challenge } from '../../services/challenge.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-surprise',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './surprise.component.html',
  styleUrls: ['./surprise.component.css']
})
export class SurpriseComponent implements OnInit {
  data: any | null = null;
  loading = true;
  error = '';

  constructor(
    private challengeService: ChallengeService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadSurprise();
  }

  loadSurprise() {
    this.loading = true;
    this.challengeService.getSurprise().subscribe({
      next: (data: any) => {
        this.data = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Error loading surprise', err);
        this.error = 'Failed to load surprise. Please try again.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getAnother() {
    this.loadSurprise();
  }

  acceptChallenge() {
    if (!this.data?.activity) return;

    const newChallenge: Challenge = {
      title: this.data.activity.title,
      description: this.data.activity.description,
      category: this.data.activity.category,
      date: new Date().toISOString().split('T')[0], // Today
      completed: false
    };

    this.challengeService.createChallenge(newChallenge).subscribe({
      next: () => {
        // Redirect to list
        this.router.navigate(['/list']);
      },
      error: (err: any) => console.error('Error accepting challenge', err)
    });
  }

  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      'sport': '#FF6B6B',
      'creativity': '#4ECDC4',
      'culture': '#FFE66D',
      'wellness': '#95E1D3',
      'productivity': '#A8DADC'
    };
    return colors[category.toLowerCase()] || '#CCC';
  }
}
