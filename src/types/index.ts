export interface LostItem {
  id: number;
  title: string;
  location: string;
  date: string;
  similarity: number; // 0 ~ 100
  tags: string[];
  imageUrl?: string;
}
