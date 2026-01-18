/**
 * Главный файл экспорта всех компонентов
 * Используйте для удобного импорта компонентов
 */

// Layout компоненты
export { Footer } from './layout/Footer';
export type {
  FooterProps,
  SocialLink,
  FooterContacts,
  FooterHours,
} from './layout/Footer';

// UI компоненты
export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from './ui/Pagination';

export { OptimizedImage } from './ui/OptimizedImage';
export type { OptimizedImageProps } from './ui/OptimizedImage';

// Pattern компоненты
export { Diary } from './patterns/Blog/Diary';
export type { BlogPost } from './patterns/Blog/Diary';

// Shadcn UI компоненты
export * from './ui/shadcn';

// Aceternity UI компоненты
export * from './ui/aceternity';

// MapCN компоненты (карты на базе MapLibre GL)
export * from './ui/mapcn';

// Shared компоненты (сложные блоки)
export * from './shared';
