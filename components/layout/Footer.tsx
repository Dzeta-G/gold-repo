import React from 'react';

/**
 * Footer компонент
 * Адаптивный футер с поддержкой темной темы
 * 
 * @example
 * <Footer
 *   doctorName="Dr. Serine Adamyan"
 *   description="Описание врача"
 *   socialLinks={[
 *     { name: 'Instagram', url: 'https://instagram.com/...' }
 *   ]}
 *   contacts={{
 *     address1: 'Адрес 1',
 *     address2: 'Адрес 2',
 *     phone: '670-03-03',
 *     emails: ['email1@mail.ru', 'email2@gmail.com']
 *   }}
 *   hours={{
 *     title: 'Часы работы',
 *     schedule: 'По записи'
 *   }}
 *   copyright="© 2024 Все права защищены"
 *   developerLink="https://webartisans.codes"
 * />
 */

export interface SocialLink {
  name: string;
  url: string;
}

export interface FooterContacts {
  address1: string;
  address2: string;
  phone: string;
  emails: string[];
}

export interface FooterHours {
  title: string;
  schedule: string;
}

export interface FooterProps {
  doctorName?: string;
  description?: string;
  socialLinks?: SocialLink[];
  contacts: FooterContacts;
  hours: FooterHours;
  copyright: string;
  developerLink?: string;
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({
  doctorName = 'Dr. Serine Adamyan',
  description,
  socialLinks = [],
  contacts,
  hours,
  copyright,
  developerLink,
  className = '',
}) => {
  return (
    <footer className={`bg-stone-900 dark:bg-stone-950 text-stone-400 dark:text-stone-500 py-16 md:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Колонка 1: Информация о враче */}
        <div className="md:col-span-5 space-y-6">
          <h3 className="font-serif text-2xl text-stone-100 dark:text-stone-50">
            {doctorName}
          </h3>
          {description && (
            <p className="text-sm leading-relaxed max-w-sm text-stone-400 dark:text-stone-500">
              {description}
            </p>
          )}
          {/* Социальные сети */}
          {socialLinks.length > 0 && (
            <div className="flex space-x-4 pt-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  className="text-xs uppercase tracking-widest hover:text-stone-100 dark:hover:text-stone-200 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Колонка 2: Контакты */}
        <div className="md:col-span-3 space-y-6">
          <h4 className="text-stone-100 dark:text-stone-50 font-medium tracking-wide">
            {contacts.address1 ? 'Контакты' : ''}
          </h4>
          <div className="space-y-2 text-sm">
            {contacts.address1 && <p>{contacts.address1}</p>}
            {contacts.address2 && <p>{contacts.address2}</p>}
            {contacts.phone && <p className="pt-2">{contacts.phone}</p>}
            {contacts.emails.map((email, index) => (
              <p key={index} className={index === 0 ? 'pt-2' : ''}>
                <a
                  href={`mailto:${email}`}
                  className="hover:text-stone-100 dark:hover:text-stone-200 hover:underline underline-offset-2 transition-all duration-200"
                >
                  {email}
                </a>
              </p>
            ))}
          </div>
        </div>

        {/* Колонка 3: Часы работы */}
        <div className="md:col-span-4 flex flex-col justify-between">
          <div className="space-y-6">
            <h4 className="text-stone-100 dark:text-stone-50 font-medium tracking-wide">
              {hours.title}
            </h4>
            <div className="text-sm">
              <span className="text-stone-100 dark:text-stone-50">{hours.schedule}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Нижняя часть: Копирайт */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 mt-16 border-t border-stone-800 dark:border-stone-700 flex flex-col md:flex-row justify-between items-center text-xs tracking-wider text-stone-600 dark:text-stone-600">
        <p>{copyright}</p>
        {developerLink && (
          <a
            href={developerLink}
            className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 hover:text-stone-100 dark:hover:text-stone-200 transition-colors mt-4 md:mt-0"
            target="_blank"
            rel="noopener noreferrer"
          >
            WEB ARTISANS
          </a>
        )}
      </div>
    </footer>
  );
};
