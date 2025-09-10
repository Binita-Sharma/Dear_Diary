import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { DiaryService } from '../../services/diary.service';
import { trigger, transition, style, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-write-diary',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './write-diary.component.html',
  styleUrls: ['./write-diary.component.css'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class WriteDiaryComponent {
  title: string = '';
  content: string = '';
  mood: string = 'neutral';
  tags: string = '';
  isLoading: boolean = false;

  moods = [
    { value: 'happy', emoji: '😊', label: 'Happy' },
    { value: 'excited', emoji: '🤩', label: 'Excited' },
    { value: 'neutral', emoji: '😐', label: 'Neutral' },
    { value: 'sad', emoji: '😢', label: 'Sad' },
    { value: 'tired', emoji: '😴', label: 'Tired' },
    { value: 'angry', emoji: '😠', label: 'Angry' },
    { value: 'anxious', emoji: '😰', label: 'Anxious' }
  ];

  constructor(private diaryService: DiaryService, private router: Router) {}

  onSubmit(): void {
    this.isLoading = true;
    
    const tagArray = this.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
    
    this.diaryService.addEntry({
      title: this.title,
      content: this.content,
      date: new Date(),
      mood: this.mood,
      tags: tagArray
    });
    
    this.isLoading = false;
    this.router.navigate(['/dashboard']);
  }
}