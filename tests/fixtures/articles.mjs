const baseArticle = {
  slug: 'publication-filter-fixture',
  verificationState: 'configured',
};

export const publishedConfiguredArticle = {
  ...baseArticle,
  id: 'published-configured-fixture',
  publicationState: 'published',
};

export const draftConfiguredArticle = {
  ...baseArticle,
  id: 'draft-configured-fixture',
  slug: 'draft-publication-filter-fixture',
  publicationState: 'draft',
};
