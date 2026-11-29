import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ArticlePreview } from './ArticlePreview';
import { readingTime } from './ArticlePreview';

const defaultArticle = {
  author: {
    bio: null,
    following: false,
    image: 'https://static.productionready.io/images/smiley-cyrus.jpg',
    username: 'Jazmin Martinez',
  },
  body: 'Test 1',
  createdAt: new Date(),
  description: 'Test 1',
  favorited: false,
  favoritesCount: 0,
  slug: 'test-pmy91z',
  tagList: ['tag1', 'tag2'],
  title: 'Test',
  updatedAt: new Date(),
};

it('Favorite button should be outlined if not favorited', () => {
  render(
    <MemoryRouter>
      <ArticlePreview article={defaultArticle} isSubmitting={false} />
    </MemoryRouter>
  );

  expect(screen.getByLabelText('Toggle Favorite').className.split(' ')).toContain('btn-outline-primary');
});

it('Favorite button should be primary if favorited', () => {
  render(
    <MemoryRouter>
      <ArticlePreview article={{ ...defaultArticle, favorited: true }} isSubmitting={false} />
    </MemoryRouter>
  );

  expect(screen.getByLabelText('Toggle Favorite').className.split(' ')).toContain('btn-primary');
});

it('Should display tags', () => {
  render(
    <MemoryRouter>
      <ArticlePreview article={defaultArticle} isSubmitting={false} />
    </MemoryRouter>
  );

  expect(screen.getByText('tag1')).toBeInTheDocument();
  expect(screen.getByText('tag2')).toBeInTheDocument();
});

const wordsBody = (count: number, separator = ' ') => Array.from({ length: count }, () => 'word').join(separator);

it('[QP-QTRW-22-1] Returns 3 minutes for a 450-word body', () => {
  expect(readingTime(wordsBody(450))).toBe(3);
});

it('[QP-QTRW-22-2] Rounds 201 words up to 2 minutes', () => {
  expect(readingTime(wordsBody(201))).toBe(2);
});

it('[QP-QTRW-22-3] Returns 1 minute for exactly 200 words', () => {
  expect(readingTime(wordsBody(200))).toBe(1);
});

it('[QP-QTRW-22-4] Returns 1 minute for a one-word body', () => {
  expect(readingTime('Hello')).toBe(1);
});

it('[QP-QTRW-22-5] Counts words separated by tabs and newlines as separate words', () => {
  const separators = [' ', '\t', '\n', '   '];
  const body = Array.from({ length: 450 }, (_, i) => (i === 0 ? '' : separators[i % separators.length]) + 'word').join('');
  expect(readingTime(body)).toBe(3);
});

it('[QP-QTRW-22-6] Ignores leading and trailing whitespace when counting words', () => {
  expect(readingTime(`  \n ${wordsBody(200)} \n  `)).toBe(1);
});

it('[QP-QTRW-22-7] Returns 0 for a whitespace-only body', () => {
  expect(readingTime('   ')).toBe(0);
});

it('[QP-QTRW-22-8] Returns 0 for an empty body', () => {
  expect(readingTime('')).toBe(0);
});

it("[QP-QTRW-22-9] Article preview shows the reading time as 'N min read'", () => {
  render(
    <MemoryRouter>
      <ArticlePreview article={{ ...defaultArticle, body: wordsBody(450) }} isSubmitting={false} />
    </MemoryRouter>
  );

  expect(screen.getByText('3 min read')).toBeInTheDocument();
});
