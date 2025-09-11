import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  hasEntry: boolean;
  entryCount: number;
  weather?: string;
  mood?: string;
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css']
})
export class CalendarComponent implements OnInit {
  currentDate: Date = new Date();
  today: Date = new Date();
  days: CalendarDay[] = [];
  monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'];
  weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Mock data for demonstration
  entriesByDate: {[key: string]: any} = {
    '2023-10-15': { count: 1, weather: 'sunny', mood: 'happy' },
    '2023-10-18': { count: 2, weather: 'cloudy', mood: 'thoughtful' },
    '2023-10-22': { count: 1, weather: 'rainy', mood: 'sad' },
    '2023-10-25': { count: 3, weather: 'sunny', mood: 'excited' },
    '2023-10-28': { count: 1, weather: 'windy', mood: 'tired' },
    '2023-11-02': { count: 1, weather: 'cloudy', mood: 'neutral' },
    '2023-11-05': { count: 2, weather: 'sunny', mood: 'happy' },
    '2023-11-08': { count: 1, weather: 'rainy', mood: 'thoughtful' }
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.generateCalendar();
  }

  generateCalendar(): void {
    this.days = [];
    
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    
    // First day of the month
    const firstDay = new Date(year, month, 1);
    // Last day of the month
    const lastDay = new Date(year, month + 1, 0);
    
    // Days from previous month to show
    const startDay = firstDay.getDay(); // 0 = Sunday, 1 = Monday, etc.
    
    // Days from next month to show
    const endDay = 6 - lastDay.getDay(); // 6 = Saturday
    
    // Total days to show (previous month + current month + next month)
    const totalDays = startDay + lastDay.getDate() + endDay;
    
    // Generate days for previous month
    for (let i = 0; i < startDay; i++) {
      const date = new Date(year, month, 1 - i);
      date.setDate(1 - i);
      this.days.unshift({
        date: new Date(date),
        isCurrentMonth: false,
        hasEntry: false,
        entryCount: 0
      });
    }
    
    // Generate days for current month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      const date = new Date(year, month, i);
      const dateString = this.formatDate(date);
      const entryData = this.entriesByDate[dateString] || { count: 0 };
      
      this.days.push({
        date: new Date(date),
        isCurrentMonth: true,
        hasEntry: entryData.count > 0,
        entryCount: entryData.count,
        weather: entryData.weather,
        mood: entryData.mood
      });
    }
    
    // Generate days for next month
    for (let i = 1; i <= endDay; i++) {
      const date = new Date(year, month + 1, i);
      this.days.push({
        date: new Date(date),
        isCurrentMonth: false,
        hasEntry: false,
        entryCount: 0
      });
    }
  }

  formatDate(date: Date): string {
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
  }

  prevMonth(): void {
    this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1);
    this.generateCalendar();
  }

  nextMonth(): void {
    this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);
    this.generateCalendar();
  }

  goToToday(): void {
    this.currentDate = new Date();
    this.generateCalendar();
  }

  getMonthYearString(): string {
    return `${this.monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;
  }

  getWeeks(): CalendarDay[][] {
    const weeks: CalendarDay[][] = [];
    for (let i = 0; i < this.days.length; i += 7) {
      weeks.push(this.days.slice(i, i + 7));
    }
    return weeks;
  }

  isToday(date: Date): boolean {
    return date.toDateString() === this.today.toDateString();
  }

  onDayClick(day: CalendarDay): void {
    if (day.hasEntry) {
      // Navigate to view entries for this day
      this.router.navigate(['/view-diary'], { 
        queryParams: { date: this.formatDate(day.date) } 
      });
    } else if (day.isCurrentMonth) {
      // Navigate to write new entry with this date pre-filled
      this.router.navigate(['/write-diary'], { 
        queryParams: { date: this.formatDate(day.date) } 
      });
    }
  }

  getEntryDots(count: number): number[] {
    return Array.from({ length: Math.min(count, 5) }, (_, i) => i + 1);
  }

  getWeatherIcon(weather: string): string {
    const weatherIcons: {[key: string]: string} = {
      'sunny': 'sun',
      'cloudy': 'cloud',
      'rainy': 'cloud-rain',
      'stormy': 'bolt',
      'snowy': 'snowflake',
      'windy': 'wind'
    };
    return weatherIcons[weather] || 'sun';
  }

  getCurrentMonthEntries(): number {
    return this.days
      .filter(day => day.isCurrentMonth && day.hasEntry)
      .reduce((total, day) => total + day.entryCount, 0);
  }

  getCurrentStreak(): number {
    // Simple mock implementation - in real app, calculate based on actual entry dates
    return 5;
  }
}