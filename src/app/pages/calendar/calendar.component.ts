import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  hasEntry: boolean;
  entryCount: number;
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css']
})
export class CalendarComponent implements OnInit {
  currentDate: Date = new Date();
  days: CalendarDay[] = [];
  monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'];
  weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Mock data for demonstration
  entriesByDate: {[key: string]: number} = {
    '2023-10-15': 1,
    '2023-10-18': 2,
    '2023-10-22': 1,
    '2023-10-25': 3,
    '2023-10-28': 1,
    '2023-11-02': 1,
    '2023-11-05': 2,
    '2023-11-08': 1
  };

  constructor() {}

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
      const entryCount = this.entriesByDate[dateString] || 0;
      
      this.days.push({
        date: new Date(date),
        isCurrentMonth: true,
        hasEntry: entryCount > 0,
        entryCount: entryCount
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
}