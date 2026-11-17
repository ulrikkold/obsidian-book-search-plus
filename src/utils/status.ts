// Reading status chosen in the search dialog. It fills Book.status, which the
// templates use as {{status}}.
import { Book } from '@models/book.model';

// The comma-separated list from the settings, trimmed, without empty values
// or duplicates.
export function parseStatusOptions(text: string): string[] {
  const values = text
    .split(',')
    .map(value => value.trim())
    .filter(Boolean);
  return [...new Set(values)];
}

// Gives every search result the chosen status, so the book the user picks
// carries it into the note.
export function applyStatus(books: Book[], status: string): void {
  if (!status) return;
  for (const book of books) book.status = status;
}
