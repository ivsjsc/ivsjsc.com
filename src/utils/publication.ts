import type { Article } from '../types/content';

export function isPublishedArticle(
  article: Pick<Article, 'publicationState'>,
): boolean {
  return article.publicationState === 'published';
}

export function getPublishedArticles<T extends Pick<Article, 'publicationState'>>(
  articles: readonly T[],
): T[] {
  return articles.filter(isPublishedArticle);
}
