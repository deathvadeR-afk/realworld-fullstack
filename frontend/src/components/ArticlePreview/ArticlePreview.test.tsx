import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ArticlePreview } from './ArticlePreview';
import { estimateReadingTime } from './ArticlePreview';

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

const spacedWords = (count: number): string => Array(count).fill('word').join(' ');

const mixedSeparatorWords = (count: number): string => {
  const separators = [' ', '\t', '\n'];
  let body = '';
  for (let index = 0; index < count; index++) {
    body += index === 0 ? 'word' : `${separators[index % separators.length]}word`;
  }
  return body;
};

it('[QP-QTRW-23-1] Estimates a 450-word body as 3 minutes', () => {
  expect(estimateReadingTime(spacedWords(450))).toBe(3);
});

it('[QP-QTRW-23-2] Rounds a 201-word body up to 2 minutes', () => {
  expect(estimateReadingTime(spacedWords(201))).toBe(2);
});

it('[QP-QTRW-23-3] Gives a 200-word body exactly 1 minute', () => {
  expect(estimateReadingTime(spacedWords(200))).toBe(1);
});

it('[QP-QTRW-23-4] Gives a one-word body the 1-minute minimum', () => {
  expect(estimateReadingTime('Hello')).toBe(1);
});

it('[QP-QTRW-23-5] Gives a whitespace-only body 0 minutes', () => {
  expect(estimateReadingTime('   ')).toBe(0);
});

it('[QP-QTRW-23-6] Gives an empty body 0 minutes', () => {
  expect(estimateReadingTime('')).toBe(0);
});

it('[QP-QTRW-23-7] Counts words separated by tabs and newlines as separate words', () => {
  expect(estimateReadingTime(mixedSeparatorWords(201))).toBe(2);
});

it("[QP-QTRW-23-8] Shows '3 min read' on a preview of a 450-word article", () => {
  render(
    <MemoryRouter>
      <ArticlePreview article={{ ...defaultArticle, body: spacedWords(450) }} isSubmitting={false} />
    </MemoryRouter>
  );

  expect(screen.getByText('3 min read')).toBeInTheDocument();
});

it("[QP-QTRW-23-9] Shows '0 min read' on a preview of an article with a blank body", () => {
  render(
    <MemoryRouter>
      <ArticlePreview article={{ ...defaultArticle, body: '   ' }} isSubmitting={false} />
    </MemoryRouter>
  );

  expect(screen.getByText('0 min read')).toBeInTheDocument();
});
