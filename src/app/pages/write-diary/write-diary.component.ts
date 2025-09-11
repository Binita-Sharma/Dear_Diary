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
    weather: ''
  };
  
  moods = [
    { value: 'happy', label: 'Happy', icon: 'fas fa-smile' },
    { value: 'sad', label: 'Sad', icon: 'fas fa-sad-tear' },
    { value: 'excited', label: 'Excited', icon: 'fas fa-grin-stars' },
    { value: 'tired', label: 'Tired', icon: 'fas fa-tired' },
    { value: 'thoughtful', label: 'Thoughtful', icon: 'fas fa-thinking' },
    { value: 'neutral', label: 'Neutral', icon: 'fas fa-meh' }
  ];

  weatherOptions = [
    { value: 'sunny', label: 'Sunny', icon: 'fas fa-sun' },
    { value: 'cloudy', label: 'Cloudy', icon: 'fas fa-cloud' },
    { value: 'rainy', label: 'Rainy', icon: 'fas fa-cloud-rain' },
    { value: 'stormy', label: 'Stormy', icon: 'fas fa-bolt' },
    { value: 'snowy', label: 'Snowy', icon: 'fas fa-snowflake' },
    { value: 'windy', label: 'Windy', icon: 'fas fa-wind' }
  ];

  showWeather = false;
  today = new Date();

  constructor(private router: Router) {}

  ngOnInit(): void {}

  onSubmit() {
    // In a real app, you would save this to a service
    console.log('Saving entry:', this.entry);
    alert('Entry saved successfully!');
    this.router.navigate(['/view-diary']);
  }

  onCancel() {
    if (this.entry.title || this.entry.content) {
      if (confirm('Are you sure you want to cancel? Your changes will be lost.')) {
        this.router.navigate(['/home']);
      }
    } else {
      this.router.navigate(['/home']);
    }
  }

  toggleWeather() {
    this.showWeather = !this.showWeather;
    if (!this.showWeather) {
      this.entry.weather = '';
    }
  }

  getLineNumbers(): number[] {
    const lineCount = this.entry.content ? this.entry.content.split('\n').length : 1;
    return Array.from({ length: lineCount }, (_, i) => i + 1);
  }
}