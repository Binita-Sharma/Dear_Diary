import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user = {
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    bio: 'I love writing in my diary every day. It helps me reflect on my life and appreciate the little things. There\'s something magical about putting pen to paper (or fingers to keyboard) that makes thoughts feel more real.',
    joinDate: new Date('2023-01-15'),
    entriesCount: 42,
    lastEntry: new Date('2023-10-28')
  };

  stats = [
    { label: 'Total Entries', value: this.user.entriesCount, icon: 'fas fa-book' },
    { label: 'Writing Streak', value: 14, icon: 'fas fa-fire' },
    { label: 'This Month', value: 8, icon: 'fas fa-calendar' },
    { label: 'Favorite Mood', value: 'Thoughtful', icon: 'fas fa-smile' }
  ];

  recentActivities = [
    { icon: 'feather', text: 'Wrote a new diary entry', time: new Date(Date.now() - 2 * 60 * 60 * 1000) },
    { icon: 'book-open', text: 'Viewed past entries', time: new Date(Date.now() - 5 * 60 * 60 * 1000) },
    { icon: 'calendar-check', text: 'Checked calendar', time: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    { icon: 'edit', text: 'Updated profile information', time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) }
  ];

  editing = false;
  editedUser = { ...this.user };

  constructor() {}

  ngOnInit(): void {}

  toggleEdit() {
    this.editing = !this.editing;
    if (this.editing) {
      this.editedUser = { ...this.user };
    }
  }

  saveProfile() {
    this.user = { ...this.editedUser };
    this.editing = false;
    // In a real app, you would save to a service/API
  }

  cancelEdit() {
    this.editing = false;
  }

  getJoinDate(): string {
    return this.user.joinDate.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }

  getCurrentStreak(): number {
    // Simple mock implementation
    return 14;
  }
}