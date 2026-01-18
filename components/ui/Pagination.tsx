import React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

/**
 * Pagination компонент
 * Компонент пагинации для списков с поддержкой темной темы
 */

interface PaginationProps {
  children: React.ReactNode;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({ children, className = '' }) => {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={`mx-auto flex w-full justify-center ${className}`}
    >
      <ul className="flex flex-row items-center gap-1">{children}</ul>
    </nav>
  );
};

interface PaginationContentProps {
  children: React.ReactNode;
}

export const PaginationContent: React.FC<PaginationContentProps> = ({ children }) => {
  return <>{children}</>;
};

interface PaginationItemProps {
  children: React.ReactNode;
}

export const PaginationItem: React.FC<PaginationItemProps> = ({ children }) => {
  return <li>{children}</li>;
};

interface PaginationLinkProps {
  href?: string;
  isActive?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

export const PaginationLink: React.FC<PaginationLinkProps> = ({
  href,
  isActive = false,
  onClick,
  children,
  className = '',
}) => {
  const baseStyles =
    'flex h-9 w-9 items-center justify-center rounded-md text-sm font-medium transition-colors';
  const activeStyles = isActive
    ? 'bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900'
    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-stone-100';

  const content = (
    <span className={`${baseStyles} ${activeStyles} ${onClick ? 'cursor-pointer' : ''} ${className}`}>
      {children}
    </span>
  );

  if (onClick) {
    return (
      <button onClick={onClick} className="border-none bg-transparent p-0">
        {content}
      </button>
    );
  }

  if (href) {
    return <a href={href}>{content}</a>;
  }

  return content;
};

interface PaginationPreviousProps {
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const PaginationPrevious: React.FC<PaginationPreviousProps> = ({
  href,
  onClick,
  disabled = false,
  className = '',
}) => {
  const handleClick = disabled ? undefined : onClick;
  return (
    <PaginationLink href={href} onClick={handleClick} className={className}>
      <ChevronLeft className={`h-4 w-4 ${disabled ? 'opacity-50' : ''}`} />
      <span className="sr-only">Предыдущая страница</span>
    </PaginationLink>
  );
};

interface PaginationNextProps {
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const PaginationNext: React.FC<PaginationNextProps> = ({
  href,
  onClick,
  disabled = false,
  className = '',
}) => {
  const handleClick = disabled ? undefined : onClick;
  return (
    <PaginationLink href={href} onClick={handleClick} className={className}>
      <ChevronRight className={`h-4 w-4 ${disabled ? 'opacity-50' : ''}`} />
      <span className="sr-only">Следующая страница</span>
    </PaginationLink>
  );
};

export const PaginationEllipsis: React.FC = () => {
  return (
    <div className="flex h-9 w-9 items-center justify-center">
      <MoreHorizontal className="h-4 w-4 text-stone-400 dark:text-stone-500" />
      <span className="sr-only">Больше страниц</span>
    </div>
  );
};
