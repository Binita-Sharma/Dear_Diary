import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-write-diary',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './write-diary.component.html',
  styleUrls: ['./write-diary.component.css']
})
export class WriteDiaryComponent implements OnInit {
  entry = {
    title: '',
    content: '',
    mood: 'neutral',
    date: new Date()
  };
  
  moods = [
    { value: 'happy', label: 'Happy', icon: 'fas fa-smile' },
    { value: 'sad', label: 'Sad', icon: 'fas fa-sad-tear' },
    { value: 'excited', label: 'Excited', icon: 'fas fa-grin-stars' },
    { value: 'tired', label: 'Tired', icon: 'fas fa-tired' },
    { value: 'thoughtful', label: 'Thoughtful', icon: 'fas fa-thinking' },
    { value: 'neutral', label: 'Neutral', icon: 'fas fa-meh' }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {}

  onSubmit() {
    // In a real app, you would save this to a service
    console.log('Saving entry:', this.entry);
    alert('Entry saved successfully!');
    this.router.navigate(['/view-diary']);
  }

  onCancel() {
    this.router.navigate(['/home']);
  }
}