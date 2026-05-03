import data from "./resources.json";

export interface Resource {
  title: string;
  provider: string;
  site: string;
  cat: string;
  type: string;
  desc: string;
  levels: string[];
  free: boolean;
}

const typed = data as {
  resources: Resource[];
  categories: string[];
  levels: string[];
  types: string[];
};

export const RESOURCES: Resource[] = typed.resources;
export const CATEGORIES: string[] = typed.categories;
export const LEVELS: string[] = typed.levels;
export const TYPES: string[] = typed.types;
