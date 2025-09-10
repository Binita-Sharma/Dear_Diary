export interface DiaryEntry {
  id: string;
  userId: string;
  title: string;
  content: string;
  date: Date;
  mood: string;
  tags: string[];
}