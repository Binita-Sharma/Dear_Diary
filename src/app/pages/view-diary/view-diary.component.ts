import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';

interface DiaryEntry {
  id: number;
  title: string;
  content: string;
  date: Date;
  mood: string;
  weather?: string;
}

interface MoodOption {
  value: string;
  label: string;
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
  filteredEntries: DiaryEntry[] = [];
  selectedEntry: DiaryEntry | null = null;
  viewMode: 'list' | 'detail' = 'list';
  searchTerm: string = '';
  selectedMood: string = '';

  moods: MoodOption[] = [
    { value: 'happy', label: 'Happy' },
    { value: 'sad', label: 'Sad' },
    { value: 'excited', label: 'Excited' },
    { value: 'tired', label: 'Tired' },
    { value: 'thoughtful', label: 'Thoughtful' },
    { value: 'neutral', label: 'Neutral' }
  ];

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Load mock data
    this.entries = [
      {
        id: 1,
        title: 'A Beautiful Autumn Day',
        content: 'Today was absolutely gorgeous. The leaves are turning brilliant shades of red and orange, and the air has that crisp feeling that I love so much about this season. I took a long walk through the park and felt truly at peace.\n\nI sat on my favorite bench near the pond and watched the ducks swimming. They seemed to be enjoying the weather as much as I was. I thought about how sometimes we need to just stop and appreciate the simple beauty around us.',
        date: new Date(),
        mood: 'happy',
        weather: 'sunny'
      },
      {
        id: 2,
        title: 'Reflections on Change',
        content: 'As the seasons change, I find myself thinking about the changes in my own life. Some are welcome, others more challenging. But like the trees shedding their leaves, sometimes we need to let go to make room for new growth.\n\nI\'ve been holding onto some things that no longer serve me. Maybe it\'s time to release them and trust that something better will come in the spring.',
        date: new Date(Date.now() - 86400000),
        mood: 'thoughtful',
        weather: 'cloudy'
      },
      {
        id: 3,
        title: 'Cozy Rainy Day',
        content: 'It rained all day today, but I didn\'t mind. I made a cup of hot tea, curled up with a good book, and listened to the sound of rain against the window. There\'s something so comforting about being warm and dry inside while the weather does its thing outside.\n\nI finished that novel I\'ve been reading for weeks. The ending was satisfying, though bittersweet. It made me think about how all stories must eventually end, but that doesn\'t make them any less meaningful.',
        date: new Date(Date.now() - 172800000),
        mood: 'neutral',
        weather: 'rainy'
      }
    ];

    this.filteredEntries = [...this.entries];

    // Check if we're viewing a specific entry
    this.route.params.subscribe(params => {
      if (params['id']) {
        const entryId = Number(params['id']);
        this.viewEntry(entryId);
      }
    });

    this.route.queryParams.subscribe(params => {
      if (params['search']) {
        this.searchTerm = params['search'];
        this.filterEntries();
      }
      if (params['mood']) {
        this.selectedMood = params['mood'];
        this.filterEntries();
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
    this.router.navigate(['/write-diary'], { 
      queryParams: { edit: entry.id } 
    });
  }

  deleteEntry(entry: DiaryEntry) {
    if (confirm('Are you sure you want to delete this entry? This action cannot be undone.')) {
      this.entries = this.entries.filter(e => e.id !== entry.id);
      this.filterEntries();
      if (this.viewMode === 'detail' && this.selectedEntry?.id === entry.id) {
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

  filterEntries() {
    this.filteredEntries = this.entries.filter(entry => {
      const matchesSearch = !this.searchTerm || 
        entry.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        entry.content.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesMood = !this.selectedMood || entry.mood === this.selectedMood;
      
      return matchesSearch && matchesMood;
    });

    // Update URL with filter parameters
    const queryParams: any = {};
    if (this.searchTerm) queryParams.search = this.searchTerm;
    if (this.selectedMood) queryParams.mood = this.selectedMood;
    
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge'
    });
  }

  countWords(text: string): number {
    return text.split(/\s+/).filter(word => word.length > 0).length;
  }

  shareEntry(entry: DiaryEntry) {
    // Mock share functionality
    if (navigator.share) {
      navigator.share({
        title: entry.title,
        text: entry.content.substring(0, 100) + '...',
        url: window.location.href
      }).catch(console.error);
    } else {
      alert('Sharing is not supported in your browser. Entry title: ' + entry.title);
    }
  }

  printEntry(entry: DiaryEntry) {
    const printContent = `
      <div style="font-family: 'Playfair Display', serif; max-width: 800px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #8B4513; border-bottom: 2px solid #8B4513; padding-bottom: 10px;">${entry.title}</h1>
        <p style="color: #666; font-style: italic;">${entry.date.toLocaleDateString()}</p>
        <div style="line-height: 1.8; font-size: 16px; margin-top: 20px;">
          ${entry.content.replace(/\n/g, '<br>')}
        </div>
      </div>
    `;
    
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${entry.title}</title>
            <style>
              body { margin: 0; padding: 20px; background: white; }
              @media print {
                body { padding: 0; }
              }
            </style>
          </head>
          <body>${printContent}</body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    }
  }
}