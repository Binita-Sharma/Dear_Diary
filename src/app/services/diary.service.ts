import { Injectable } from '@angular/core';
import { DiaryEntry } from '../models/diary.model';
import { AuthService } from './auth.service';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DiaryService {
  private entriesSubject = new BehaviorSubject<DiaryEntry[]>([]);

  currentUser: any = null;

  constructor(private authService: AuthService) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.loadEntries();
    });
  }

  getEntries(): Observable<DiaryEntry[]> {
    return this.entriesSubject.asObservable();
  }

  getEntry(id: string): DiaryEntry | undefined {
    return this.entriesSubject.value.find(entry => entry.id === id);
  }

  addEntry(entry: Omit<DiaryEntry, 'id' | 'userId'>): void {
    const user = this.currentUser;
    if (!user) return;

    const newEntry: DiaryEntry = {
      ...entry,
      id: this.generateId(),
      userId: user.id
    };

    const entries = [...this.entriesSubject.value, newEntry];
    this.saveEntries(entries);
    this.entriesSubject.next(entries);
  }

  updateEntry(id: string, updates: Partial<DiaryEntry>): void {
    const entries = this.entriesSubject.value.map(entry => 
      entry.id === id ? { ...entry, ...updates } : entry
    );
    
    this.saveEntries(entries);
    this.entriesSubject.next(entries);
  }

  deleteEntry(id: string): void {
    const entries = this.entriesSubject.value.filter(entry => entry.id !== id);
    this.saveEntries(entries);
    this.entriesSubject.next(entries);
  }

  private loadEntries(): void {
    const user = this.currentUser;
    if (!user) {
      this.entriesSubject.next([]);
      return;
    }

    try {
      const savedEntries = JSON.parse(localStorage.getItem('diaryEntries') || '[]');
      const userEntries = savedEntries.filter((entry: any) => 
        entry && entry.userId === user.id
      );
      this.entriesSubject.next(userEntries);
    } catch (error) {
      console.error('Error loading entries from localStorage:', error);
      this.entriesSubject.next([]);
    }
  }

  private saveEntries(entries: DiaryEntry[]): void {
    try {
      const allEntries = JSON.parse(localStorage.getItem('diaryEntries') || '[]');
      const currentUser = this.currentUser;
      const otherUsersEntries = allEntries.filter((entry: any) => 
        entry && entry.userId !== currentUser?.id
      );
      
      localStorage.setItem('diaryEntries', JSON.stringify([...otherUsersEntries, ...entries]));
    } catch (error) {
      console.error('Error saving entries to localStorage:', error);
    }
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 11);
  }
}