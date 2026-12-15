import type { Article } from "@/lib/insights";
import type { Service } from "@/lib/services";
import type { ArticleSlug, Dictionary, ServiceSlug } from "@/lib/dictionaries";

export function mergeService(service: Service, dict: Dictionary): Service {
  const copy = dict.servicesBySlug[service.slug as ServiceSlug];
  return copy ? { ...service, ...copy } : service;
}

export function mergeArticle(article: Article, dict: Dictionary): Article {
  const copy = dict.articlesBySlug[article.slug as ArticleSlug];
  return copy ? { ...article, ...copy } : article;
}