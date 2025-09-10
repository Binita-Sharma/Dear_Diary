import { Component, OnInit } from '@angular/core';
import { DiaryService } from '../../services/diary.service';
import { DiaryEntry } from '../../models/diary.model';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-view-diary',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './view-diary.component.html',
  styleUrls: ['./view-diary.component.css'],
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
export class ViewDiaryComponent implements OnInit {
  entries: DiaryEntry[] = [];
  filteredEntries: DiaryEntry[] = [];
  searchTerm: string = '';
  selectedMood: string = 'all';
  sortBy: string = 'date-desc';

  moods = [
    { value: 'all', label: 'All Moods' },
    { value: 'happy', label: 'Happy' },
    { value: 'excited', label: 'Excited' },
    { value: 'neutral', label: 'Neutral' },
    { value: 'sad', label: 'Sad' },
    { value: 'tired', label: 'Tired' },
    { value: 'angry', label: 'Angry' },
    { value: 'anxious', label: 'Anxious' }
  ];

  sortOptions = [
    { value: 'date-desc', label: 'Newest First' },
    { value: 'date-asc', label: 'Oldest First' },
    { value: 'title-asc', label: 'Title (A-Z)' },
    { value: 'title-desc', label: 'Title (Z-A)' }
  ];

  constructor(private diaryService: DiaryService) {}

  ngOnInit(): void {
    this.diaryService.getEntries().subscribe(entries => {
      this.entries = entries;
      this.filteredEntries = this.filterAndSortEntries();
    });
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

  filterAndSortEntries(): DiaryEntry[] {
    let filtered = this.entries.filter(entry => {
      const matchesSearch = entry.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           entry.content.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           entry.tags.some(tag => tag.toLowerCase().includes(this.searchTerm.toLowerCase()));
      
      const matchesMood = this.selectedMood === 'all' || entry.mood === this.selectedMood;
      
      return matchesSearch && matchesMood;
    });

    // Sort entries
    switch (this.sortBy) {
      case 'date-desc':
        filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        break;
      case 'date-asc':
        filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        break;
      case 'title-asc':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'title-desc':
        filtered.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    return filtered;
  }

  onSearchChange(): void {
    this.filteredEntries = this.filterAndSortEntries();
  }

  onMoodChange(): void {
    this.filteredEntries = this.filterAndSortEntries();
  }

  onSortChange(): void {
    this.filteredEntries = this.filterAndSortEntries();
  }

  deleteEntry(id: string): void {
    if (confirm('Are you sure you want to delete this entry? This action cannot be undone.')) {
      this.diaryService.deleteEntry(id);
    }
  }
}