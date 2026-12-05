export interface EventItem {
  _id: string;
  title: string;
  description: string;
  type: string;
  thumbnail: string;
  location: string;
  /** YYYY-MM-DD */
  date: string;
  createdBy: string;
  createdByName?: string;
  createdAt?: string;
}