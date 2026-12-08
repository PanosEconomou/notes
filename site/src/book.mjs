// One place that turns the notes collection into the book (cached per build).
import { getCollection } from 'astro:content';
import { buildBook } from '#outback/content';

let cached;
export async function getBook() {
  cached ??= buildBook(await getCollection('notes'), {
    names: {},      // rename chapters here, e.g. { _class_notes: 'Class notes' }
    alsoHere: 2,    // links needed for a note to be cross-listed in another chapter
  });
  return cached;
}
