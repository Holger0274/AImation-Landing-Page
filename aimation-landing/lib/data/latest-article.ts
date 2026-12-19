import { PLANT_LAYOUT_ARTICLE } from './plant-layout-article';
import { PRODUCT_DEVELOPMENT_ARTICLE } from './product-development-article';
import { VIDEO_ARTICLES } from './video-articles';
import { ENGINEERING_ARTICLES, ARTICLE_DATE } from './engineering-articles';

export const latestArticleDate = [
  PLANT_LAYOUT_ARTICLE, PRODUCT_DEVELOPMENT_ARTICLE, ...ENGINEERING_ARTICLES, ...VIDEO_ARTICLES,
].map(article => article.date ?? ARTICLE_DATE).sort().at(-1) ?? ARTICLE_DATE;
