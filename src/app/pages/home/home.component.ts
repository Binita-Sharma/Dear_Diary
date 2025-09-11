import { CommonModule } from '@angular/common';
import { Component, OnInit, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

interface DiaryEntry {
  id: number;
  title: string;
  content: string;
  date: Date;
  mood: string;
}

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  isMobile: boolean = false;
  recentEntries: DiaryEntry[] = [];
  
  features: Feature[] = [
    {
      icon: 'fas fa-lock',
      title: 'Private & Secure',
      description: 'Your thoughts are for your eyes only with our secure encryption and privacy features.'
    },
    {
      icon: 'fas fa-palette',
      title: 'Beautiful Themes',
      description: 'Enjoy writing with our carefully designed autumn-themed interface that creates a cozy atmosphere.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Responsive Design',
      description: 'Write from anywhere on any device with our fully responsive diary application.'
    },
    {
      icon: 'fas fa-search',
      title: 'Easy Organization',
      description: 'Find past entries quickly with our powerful search and filtering options.'
    },
    {
      icon: 'fas fa-calendar-alt',
      title: 'Calendar View',
      description: 'Visualize your writing habits and navigate entries through our calendar interface.'
    },
    {
      icon: 'fas fa-cloud',
      title: 'Cloud Backup',
      description: 'Never lose your memories with automatic cloud backup of all your diary entries.'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkScreenSize();
    this.loadRecentEntries();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize();
  }

  checkScreenSize() {
    this.isMobile = window.innerWidth < 992;
  }

  loadRecentEntries() {
    // In a real application, this would come from a service
    this.recentEntries = [
      {
        id: 1,
        title: 'A Beautiful Autumn Day',
        content: 'Today was absolutely gorgeous. The leaves are turning brilliant shades of red and orange, and the air has that crisp feeling that I love so much about this season. I took a long walk through the park and felt truly at peace.',
        date: new Date(),
        mood: 'happy'
      },
      {
        id: 2,
        title: 'Reflections on Change',
        content: 'As the seasons change, I find myself thinking about the changes in my own life. Some are welcome, others more challenging. But like the trees shedding their leaves, sometimes we need to let go to make room for new growth.',
        date: new Date(Date.now() - 86400000),
        mood: 'thoughtful'
      }
    ];
  }

  navigateToWrite() {
    this.router.navigate(['/write-diary']);
  }
}