import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface Challenge {
    id?: number;
    title: string;
    description: string;
    category: string;
    date: string;
    completed: boolean;
}

export interface ChallengeCompletionResponse {
    completed: Challenge;
    newChallenge: Challenge;
}

export interface ChallengeWithQuote {
    challenge: Challenge;
    quote: string;
}

export interface ChallengeWithJoke {
    challenge: Challenge;
    joke: string;
}

@Injectable({
    providedIn: 'root'
})
export class ChallengeService {
    private apiUrl = 'http://localhost:8081/challenges';

    constructor(private http: HttpClient) { }

    getAllChallenges(): Observable<Challenge[]> {
        return this.http.get<Challenge[]>(this.apiUrl);
    }

    getChallengeById(id: number): Observable<Challenge> {
        return this.http.get<Challenge>(`${this.apiUrl}/${id}`);
    }

    markAsCompleted(id: number): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/${id}/complete`, {});
    }

    deleteChallenge(id: number): Observable<Challenge> {
        return this.http.delete<Challenge>(`${this.apiUrl}/${id}`);
    }

    getDailyChallenge(): Observable<Challenge> {
        return this.http.get<Challenge>(`${this.apiUrl}/daily`);
    }

    getSurprise(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/surprise`);
    }

    createRandomChallenge(): Observable<Challenge> {
        return this.http.post<Challenge>(`${this.apiUrl}/random`, {});
    }

    createChallenge(challenge: Challenge): Observable<Challenge> {
        return this.http.post<Challenge>(this.apiUrl, challenge);
    }
}
