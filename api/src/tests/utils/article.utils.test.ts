import articleMapper from '../../app/routes/article/article.mapper';

// The utils module is loaded inside each test so the mapper tests do not depend on it.
const loadArticleUtils = () => require('../../app/routes/article/article.utils');

const articleFixture = (body: string) => ({
  slug: 'how-to-train-your-dragon',
  title: 'How to train your dragon',
  description: 'Ever wonder how?',
  body,
  tagList: [{ name: 'dragons' }, { name: 'training' }],
  createdAt: new Date('2026-01-01T00:00:00.000Z'),
  updatedAt: new Date('2026-01-02T00:00:00.000Z'),
  favoritedBy: [{ id: 2 }],
  author: {
    username: 'RealWorld',
    bio: 'My happy life',
    image: null,
    followedBy: [{ id: 1 }],
  },
});

describe('ArticleUtils', () => {
  describe('readingTimeMinutes', () => {
    test('[QP-QPRWFS-2-1] exports readingTimeMinutes as a named function from article.utils.ts', () => {
      // Given
      // The module article.utils.ts exists.

      // When
      const { readingTimeMinutes } = loadArticleUtils();

      // Then
      expect(typeof readingTimeMinutes).toBe('function');
    });

    test('[QP-QPRWFS-2-2] returns 1 for an empty string', () => {
      // Given
      const body = '';

      // When
      const { readingTimeMinutes } = loadArticleUtils();
      const result = readingTimeMinutes(body);

      // Then
      expect(result).toBe(1);
    });

    test('[QP-QPRWFS-2-3] returns 1 for a whitespace-only body', () => {
      // Given
      const body = '   \n ';

      // When
      const { readingTimeMinutes } = loadArticleUtils();
      const result = readingTimeMinutes(body);

      // Then
      expect(result).toBe(1);
    });

    test('[QP-QPRWFS-2-4] returns 1 for a two-word body', () => {
      // Given
      const body = 'hello world';

      // When
      const { readingTimeMinutes } = loadArticleUtils();
      const result = readingTimeMinutes(body);

      // Then
      expect(result).toBe(1);
    });

    test('[QP-QPRWFS-2-5] returns 1 for exactly 200 words', () => {
      // Given
      const body = 'word '.repeat(200);

      // When
      const { readingTimeMinutes } = loadArticleUtils();
      const result = readingTimeMinutes(body);

      // Then
      expect(result).toBe(1);
    });

    test('[QP-QPRWFS-2-6] returns 2 for 201 words', () => {
      // Given
      const body = 'word '.repeat(201);

      // When
      const { readingTimeMinutes } = loadArticleUtils();
      const result = readingTimeMinutes(body);

      // Then
      expect(result).toBe(2);
    });

    test('[QP-QPRWFS-2-7] counts words separated by new lines', () => {
      // Given
      const body = 'word\n'.repeat(400);

      // When
      const { readingTimeMinutes } = loadArticleUtils();
      const result = readingTimeMinutes(body);

      // Then
      expect(result).toBe(2);
    });

    test('[QP-QPRWFS-2-8] returns 5 for 1000 words', () => {
      // Given
      const body = 'word '.repeat(1000);

      // When
      const { readingTimeMinutes } = loadArticleUtils();
      const result = readingTimeMinutes(body);

      // Then
      expect(result).toBe(5);
    });

    test('[QP-QPRWFS-2-9] returns 1 when the body is null', () => {
      // Given
      const body = null;

      // When
      const { readingTimeMinutes } = loadArticleUtils();
      const result = readingTimeMinutes(body);

      // Then
      expect(result).toBe(1);
    });

    test('[QP-QPRWFS-2-10] returns 1 when the body is undefined', () => {
      // Given
      const body = undefined;

      // When
      const { readingTimeMinutes } = loadArticleUtils();
      const result = readingTimeMinutes(body);

      // Then
      expect(result).toBe(1);
    });

    test('[QP-QPRWFS-2-11] returns 1 when the body is a number', () => {
      // Given
      const body = 42;

      // When
      const { readingTimeMinutes } = loadArticleUtils();
      const result = readingTimeMinutes(body);

      // Then
      expect(result).toBe(1);
    });
  });

  describe('articleMapper', () => {
    test('[QP-QPRWFS-2-12] articleMapper sets readingTimeMinutes to 3 for a 450-word body', () => {
      // Given
      const article = articleFixture('word '.repeat(450));

      // When
      const result = articleMapper(article);

      // Then
      expect(result).toHaveProperty('readingTimeMinutes', 3);
    });

    test('[QP-QPRWFS-2-13] articleMapper keeps all ten existing fields for a 450-word body', () => {
      // Given
      const article = articleFixture('word '.repeat(450));
      const expected = {
        slug: 'how-to-train-your-dragon',
        title: 'How to train your dragon',
        description: 'Ever wonder how?',
        body: 'word '.repeat(450),
        tagList: ['dragons', 'training'],
        createdAt: article.createdAt,
        updatedAt: article.updatedAt,
        favorited: false,
        favoritesCount: 1,
        author: {
          username: 'RealWorld',
          bio: 'My happy life',
          image: null,
          following: false,
        },
      };

      // When
      const result = articleMapper(article);

      // Then
      expect(result).toEqual(expect.objectContaining(expected));
    });
  });
});
