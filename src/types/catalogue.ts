export type LocalizedText = {
  tr: string;
  en: string;
};

export type Category = {
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
};

export type Product = {
  id: string;
  categorySlug: string;
  name: LocalizedText;
  description?: LocalizedText;
  image?: string;
  isPlaceholder: boolean;
};
