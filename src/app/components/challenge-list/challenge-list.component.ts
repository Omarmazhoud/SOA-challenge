import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ChallengeService, Challenge } from '../../services/challenge.service';

@Component({
    selector: 'app-challenge-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './challenge-list.component.html',
    styleUrls: ['./challenge-list.component.css']
})
export class ChallengeListComponent implements OnInit {
    challenges: Challenge[] = [];
    loading = true;
    error = '';

    constructor(
        private challengeService: ChallengeService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit() {
        this.loadChallenges();
    }

    loadChallenges() {
        console.log('ChallengeListComponent: loadChallenges called');
        this.loading = true;
        this.challengeService.getAllChallenges().subscribe({
            next: (data: Challenge[]) => {
                console.log('ChallengeListComponent: Data received', data);
                // Filter to show only non-completed challenges
                this.challenges = data.filter(c => !c.completed);
                this.loading = false;
                this.cdr.detectChanges();
                console.log('ChallengeListComponent: Showing only pending challenges, count:', this.challenges.length);
            },
            error: (err: any) => {
                console.error('ChallengeListComponent: Error', err);
                this.error = 'Failed to load challenges. Is the backend running?';
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }

    markCompleted(challenge: Challenge) {
        if (!challenge.id) return;
        this.challengeService.markAsCompleted(challenge.id).subscribe({
            next: (response: any) => {
                // Remove the completed challenge from the list
                this.challenges = this.challenges.filter(c => c.id !== challenge.id);

                // Add the new challenge from the API to the list
                if (response.newChallenge) {
                    this.challenges.push(response.newChallenge);
                    this.cdr.detectChanges();
                    console.log('Challenge completed and removed. New challenge added:', response.newChallenge);
                }
            },
            error: (err: any) => console.error('Error completing challenge', err)
        });
    }

    deleteChallenge(id?: number) {
        if (!id) return;
        if (confirm('Delete this challenge?')) {
            this.challengeService.deleteChallenge(id).subscribe({
                next: (newChallenge: Challenge) => {
                    // Remove the deleted challenge
                    this.challenges = this.challenges.filter(c => c.id !== id);

                    // Add the new challenge from the backend
                    if (newChallenge && !newChallenge.completed) {
                        this.challenges.push(newChallenge);
                        this.cdr.detectChanges();
                        console.log('Challenge deleted. New challenge added:', newChallenge);
                    }
                },
                error: (err: any) => console.error('Error deleting challenge', err)
            });
        }
    }
}
