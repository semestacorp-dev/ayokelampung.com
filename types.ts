
export type AdminRole = 'SUPER_ADMIN' | 'CONTENT_EDITOR' | 'ANALYTICS_VIEWER';

export interface AdminUser {
  id: string;
  name: string;
  role: AdminRole;
  avatar?: string;
}

export interface SecurityContext {
  ip: string;
  location: string;
  trustScore: number; // 0 to 100
  isMfaVerified: boolean;
}

export type PartnerType = 'Dinas' | 'Corporate' | 'Institution' | 'Affiliate' | 'Publisher' | 'Venue';

export interface Partner {
  id: string;
  name: string;
  type: PartnerType;
  region?: string;
  status: 'Active' | 'Pending' | 'Suspended';
  joinDate: string;
  contactEmail: string;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  imageUrl: string;
  date: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  category: 'Wildlife' | 'Beach' | 'Culture' | 'Culinary';
  imageUrl: string;
  imageUrls: string[]; 
  rating: number;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface MapSource {
  title: string;
  uri: string;
  snippets?: string[];
}

export interface Review {
  id: string;
  targetId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface LampungEvent {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  category: 'Festival' | 'Cultural' | 'Modern' | 'Sports';
  imageUrl: string;
}
