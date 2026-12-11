export type CategorySlug =
  | 'beranda'
  | 'terbaru'
  | 'nasional'
  | 'internasional'
  | 'ekonomi'
  | 'olahraga'
  | 'teknologi'
  | 'hiburan'
  | 'gaya-hidup';

export type PortalId = 'all' | 'cnn' | 'antara' | 'sindonews' | 'cnbc' | 'republika';

export type SpecificPortalId = Exclude<PortalId, 'all'>;

export interface PortalConfig {
  id: SpecificPortalId;
  name: string;
  shortName: string;
  badgeColor: string;
  primaryApiPrefix: string;
  backupCategories: Partial<Record<Exclude<CategorySlug, 'beranda'>, string>>;
  primaryCategories: Partial<Record<Exclude<CategorySlug, 'beranda'>, string>>;
}

export interface CategoryInfo {
  slug: CategorySlug;
  label: string;
  inTopNav: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  link: string;
  description: string;
  pubDate: string;
  thumbnail: string;
  categorySlug: Exclude<CategorySlug, 'beranda'>;
  categoryLabel: string;
  portalId: SpecificPortalId;
  portalName: string;
  portalShortName: string;
}

export interface CommentReply {
  id: string;
  author: string;
  avatar: string;
  timestamp: string;
  content: string;
}

export interface CommentItem {
  id: string;
  author: string;
  avatar: string;
  timestamp: string;
  content: string;
  replies: CommentReply[];
}
