export interface Review {
  id: number;
  author: string;
  comment: string;
  rating: number;
  status: ReviewStatus;
}

export type ReviewStatus = 'pending' | 'approved' | 'rejected';
