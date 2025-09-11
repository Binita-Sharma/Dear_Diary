import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

interface DiaryEntry {
  id: number;
  title: string;
  content: string;
  date: Date;
  mood: string;
}

@Component({
  selector: 'app-view-diary',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './view-diary.component.html',
  styleUrls: ['./view-diary.component.css']
})
export class ViewDiaryComponent implements OnInit {
  entries: DiaryEntry[] = [];
  selectedEntry: DiaryEntry | null = null;
  viewMode: 'list' | 'detail' = 'list';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    // Load mock data
    this.entries = [
      {
        id: 1,
        title: 'A Beautiful Autumn Day',
        content: 'Today was absolutely gorgeous. The leaves are turning brilliant shades of red and orange, and the air has that crisp feeling that I love so much about this season. I took a long walk through the park and felt truly at peace.\n\nI sat on my favorite bench near the pond and watched the ducks swimming. They seemed to be enjoying the weather as much as I was. I thought about how sometimes we need to just stop and appreciate the simple beauty around us.',
        date: new Date(),
        mood: 'happy'
      },
      {
        id: 2,
        title: 'Reflections on Change',
        content: 'As the seasons change, I find myself thinking about the changes in my own life. Some are welcome, others more challenging. But like the trees shedding their leaves, sometimes we need to let go to make room for new growth.\n\nI\'ve been holding onto some things that no longer serve me. Maybe it\'s time to release them and trust that something better will come in the spring.',
        date: new Date(Date.now() - 86400000),
        mood: 'thoughtful'
      },
      {
        id: 3,
        title: 'Cozy Rainy Day',
        content: 'It rained all day today, but I didn\'t mind. I made a cup of hot tea, curled up with a good book, and listened to the sound of rain against the window. There\'s something so comforting about being warm and dry inside while the weather does its thing outside.\n\nI finished that novel I\'ve been reading for weeks. The ending was satisfying, though bittersweet. It made me think about how all stories must eventually end, but that doesn\'t make them any less meaningful.',
        date: new Date(Date.now() - 172800000),
        mood: 'neutral'
      }
    ];

    // Check if we're viewing a specific entry
    this.route.params.subscribe(params => {
      if (params['id']) {
        const entryId = Number(params['id']);
        this.viewEntry(entryId);
      }
    });
  }

  viewEntry(id: number) {
    this.selectedEntry = this.entries.find(entry => entry.id === id) || null;
    this.viewMode = 'detail';
  }

  backToList() {
    this.viewMode = 'list';
    this.selectedEntry = null;
    this.router.navigate(['/view-diary']);
  }

  editEntry(entry: DiaryEntry) {
    this.router.navigate(['/write-diary']);
  }

  deleteEntry(entry: DiaryEntry) {
    if (confirm('Are you sure you want to delete this entry? This action cannot be undone.')) {
      this.entries = this.entries.filter(e => e.id !== entry.id);
      if (this.viewMode === 'detail') {
        this.backToList();
      }
    }
  }

  getMoodIcon(mood: string): string {
    const moodIcons: {[key: string]: string} = {
      'happy': 'fas fa-smile',
      'sad': 'fas fa-sad-tear',
      'excited': 'fas fa-grin-stars',
      'tired': 'fas fa-tired',
      'thoughtful': 'fas fa-thinking',
      'neutral': 'fas fa-meh'
    };
    return moodIcons[mood] || 'fas fa-meh';
  }
}