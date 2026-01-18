# Документация компонентов

## Footer

Адаптивный футер с поддержкой темной темы.

### Props

- `doctorName?: string` - Имя врача/владельца
- `description?: string` - Описание
- `socialLinks?: SocialLink[]` - Массив социальных ссылок
- `contacts: FooterContacts` - Контактная информация
- `hours: FooterHours` - Часы работы
- `copyright: string` - Текст копирайта
- `developerLink?: string` - Ссылка на разработчика
- `className?: string` - Дополнительные классы

### Пример

```tsx
<Footer
  doctorName="Dr. Serine Adamyan"
  description="Описание врача"
  socialLinks={[
    { name: 'Instagram', url: 'https://instagram.com/...' }
  ]}
  contacts={{
    address1: 'Адрес 1',
    address2: 'Адрес 2',
    phone: '670-03-03',
    emails: ['email1@mail.ru', 'email2@gmail.com']
  }}
  hours={{
    title: 'Часы работы',
    schedule: 'По записи'
  }}
  copyright="© 2024 Все права защищены"
  developerLink="https://webartisans.codes"
/>
```

## Diary (Blog)

Компонент блога с карточками статей и модальным окном.

### Props

- `posts: BlogPost[]` - Массив статей
- `language?: 'ru' | 'en'` - Язык интерфейса
- `postsPerPage?: number` - Количество постов на странице (по умолчанию 3)
- `title?: string` - Заголовок страницы
- `subtitle?: string` - Подзаголовок
- `readMoreText?: string` - Текст кнопки "Читать"
- `className?: string` - Дополнительные классы

### Пример

```tsx
const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: { ru: 'Заголовок', en: 'Title' },
    description: { ru: 'Описание', en: 'Description' },
    src: '/image.jpg',
    date: { ru: '1 января 2024', en: 'January 1, 2024' },
    content: () => <div>Контент статьи</div>
  }
];

<Diary
  posts={blogPosts}
  language="ru"
  postsPerPage={3}
  title="Дневник"
  subtitle="Записи и мысли"
  readMoreText="Читать"
/>
```

## Pagination

Компонент пагинации для списков.

### Пример

```tsx
<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious onClick={() => setPage(prev => prev - 1)} />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink onClick={() => setPage(1)} isActive={page === 1}>
        1
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext onClick={() => setPage(prev => prev + 1)} />
    </PaginationItem>
  </PaginationContent>
</Pagination>
```
