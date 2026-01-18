import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from '@/components/ui/Pagination';

/**
 * BlogPost интерфейс для статей блога
 */
export interface BlogPost {
  id: string;
  title: { ru: string; en: string };
  description: { ru: string; en: string };
  src: string;
  date: { ru: string; en: string };
  content: () => React.ReactNode;
}

interface DiaryProps {
  posts: BlogPost[];
  language?: 'ru' | 'en';
  postsPerPage?: number;
  title?: string;
  subtitle?: string;
  readMoreText?: string;
  className?: string;
}

/**
 * Diary (Blog) компонент
 * Блог с карточками статей и модальным окном для детального просмотра
 * Поддерживает пагинацию и плавные анимации через Framer Motion
 * 
 * @example
 * <Diary
 *   posts={blogPosts}
 *   language="ru"
 *   postsPerPage={3}
 *   title="Дневник"
 *   subtitle="Записи и мысли"
 *   readMoreText="Читать"
 * />
 */
export const Diary: React.FC<DiaryProps> = ({
  posts,
  language = 'ru',
  postsPerPage = 3,
  title = 'Дневник',
  subtitle,
  readMoreText = 'Читать',
  className = '',
}) => {
  const [active, setActive] = useState<BlogPost | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(posts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = posts.slice(startIndex, endIndex);

  // Логика вычисления номеров страниц с ellipsis
  const getPageNumbers = () => {
    const pageNumbers: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('ellipsis');
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1);
        pageNumbers.push('ellipsis');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        pageNumbers.push(1);
        pageNumbers.push('ellipsis');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('ellipsis');
        pageNumbers.push(totalPages);
      }
    }
    return pageNumbers;
  };

  return (
    <div className={`min-h-screen bg-stone-50 dark:bg-stone-950 py-24 px-6 md:px-12 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {/* Заголовок */}
        <div className="mb-16 text-center">
          <h1 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-stone-100 mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-stone-600 dark:text-stone-400 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Список карточек */}
        <ul className="max-w-2xl mx-auto w-full gap-4 space-y-4">
          {currentPosts.map((post) => (
            <motion.div
              layoutId={`card-${post.id}`}
              key={`card-${post.id}`}
              onClick={() => setActive(post)}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="p-4 flex flex-col md:flex-row justify-between items-center rounded-xl cursor-pointer border border-stone-200 dark:border-stone-800 hover:shadow-lg transition-shadow bg-white dark:bg-stone-900"
            >
              <div className="flex gap-4 flex-col md:flex-row flex-1 w-full">
                {/* Изображение */}
                <motion.div layoutId={`image-${post.id}`} className="w-full md:w-auto">
                  <img
                    width={200}
                    height={200}
                    src={post.src}
                    alt={post.title[language]}
                    className="w-full h-48 md:h-14 md:w-14 rounded-lg object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </motion.div>

                {/* Контент карточки */}
                <div className="flex-1">
                  <motion.h3
                    layoutId={`title-${post.id}`}
                    className="font-serif font-medium text-stone-900 dark:text-stone-100 text-lg md:text-xl text-center md:text-left mb-1"
                  >
                    {post.title[language]}
                  </motion.h3>
                  <motion.p
                    layoutId={`description-${post.id}`}
                    className="text-neutral-600 dark:text-neutral-400 text-center md:text-left text-sm mb-2"
                  >
                    {post.description[language]}
                  </motion.p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-500 text-center md:text-left">
                    {post.date[language]}
                  </p>
                </div>
              </div>

              {/* Кнопка "Читать" */}
              <motion.button
                layoutId={`button-${post.id}`}
                className="px-4 py-2 text-sm rounded-full font-bold bg-gray-100 dark:bg-stone-800 hover:bg-stone-900 dark:hover:bg-stone-700 hover:text-white dark:hover:text-stone-100 text-black dark:text-stone-300 mt-4 md:mt-0 transition-colors"
              >
                {readMoreText}
              </motion.button>
            </motion.div>
          ))}
        </ul>

        {/* Пагинация */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                  />
                </PaginationItem>
                {getPageNumbers().map((page, index) => (
                  <PaginationItem key={index}>
                    {page === 'ellipsis' ? (
                      <PaginationEllipsis />
                    ) : (
                      <PaginationLink
                        onClick={() => setCurrentPage(page as number)}
                        isActive={currentPage === page}
                      >
                        {page}
                      </PaginationLink>
                    )}
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                    className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>

      {/* Модальное окно с детальной статьей */}
      {active && (
        <div className="fixed inset-0 grid place-items-center z-[100]">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 bg-black/20 dark:bg-black/40 h-full w-full z-10"
          />

          {/* Модальное окно */}
          <motion.div
            layoutId={`card-${active.id}`}
            className="w-full max-w-[700px] md:max-w-[800px] h-full md:max-h-[90vh] flex flex-col bg-white dark:bg-stone-900 sm:rounded-3xl overflow-hidden z-20"
          >
            {/* Изображение статьи */}
            <motion.div layoutId={`image-${active.id}`} className="flex-shrink-0">
              <img
                width={800}
                height={400}
                src={active.src}
                alt={active.title[language]}
                className="w-full h-80 lg:h-80 sm:rounded-tr-lg sm:rounded-tl-lg object-cover object-top"
                loading="eager"
                decoding="async"
              />
            </motion.div>

            {/* Контент статьи */}
            <div className="flex flex-col flex-1 min-h-0 overflow-y-auto relative [scrollbar-width:none] [-ms-overflow-style:none]">
              <div className="flex justify-between items-start p-4">
                <div className="flex-1">
                  <motion.h3
                    layoutId={`title-${active.id}`}
                    className="font-serif font-bold text-stone-900 dark:text-stone-100 text-2xl mb-2"
                  >
                    {active.title[language]}
                  </motion.h3>
                  <motion.p
                    layoutId={`description-${active.id}`}
                    className="text-stone-600 dark:text-stone-400 mb-2"
                  >
                    {active.description[language]}
                  </motion.p>
                  <p className="text-xs text-stone-500 dark:text-stone-500">
                    {active.date[language]}
                  </p>
                </div>
                <button
                  onClick={() => setActive(null)}
                  className="ml-4 text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Тело статьи */}
              <div className="pt-4 px-4 pb-10">
                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-stone-700 dark:text-stone-300 text-base md:text-lg lg:text-xl flex flex-col items-start gap-4"
                >
                  {active.content()}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
