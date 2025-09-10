import { Component, OnInit } from '@angular/core';
import { DiaryService } from '../../services/diary.service';
import { DiaryEntry } from '../../models/diary.model';
import { AuthService } from '../../services/auth.service';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,RouterModule,FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  animations: [
    trigger('stagger', [
      transition(':enter', [
        query('.stagger-item', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(100, [
            animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ])
      ])
    ])
  ]
})
export class DashboardComponent implements OnInit {
  recentEntries: DiaryEntry[] = [];
  totalEntries: number = 0;
  moodStats: { [key: string]: number } = {};
  moodStatsCount: number = 0;

  constructor(
    private diaryService: DiaryService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.diaryService.getEntries().subscribe(entries => {
      this.totalEntries = entries.length;
      this.recentEntries = entries
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 3);
      
      this.calculateMoodStats(entries);
      if (this.moodStats) {
      this.moodStatsCount = Object.values(this.moodStats).reduce((sum: number, count: any) => sum + Number(count), 0);
    }
    });
  }

  calculateMoodStats(entries: DiaryEntry[]): void {
    this.moodStats = {};
    entries.forEach(entry => {
      this.moodStats[entry.mood] = (this.moodStats[entry.mood] || 0) + 1;
    });
  }

getMoodKeys(): string[] {
  return Object.keys(this.moodStats);
}


  getMoodEmoji(mood: string): string {
    const moodEmojis: { [key: string]: string } = {
      'happy': '😊',
      'neutral': '😐',
      'sad': '😢',
      'excited': '🤩',
      'tired': '😴',
      'angry': '😠',
      'anxious': '😰'
    };
    
    return moodEmojis[mood] || '❓';
  }
}