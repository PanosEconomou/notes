import { defineCollection } from 'astro:content';
import { notes } from '#outback/loader';

export const collections = {
  notes: defineCollection({ loader: notes({ base: '..', ignore: ['site', 'host'] }) }),
};
