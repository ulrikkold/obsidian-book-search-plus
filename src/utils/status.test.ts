import { Book } from '@models/book.model';
import { applyStatus, parseStatusOptions } from './status';

describe('parseStatusOptions', () => {
  it('splits a comma-separated list and trims each value', () => {
    expect(parseStatusOptions('To read, Reading, Read')).toEqual(['To read', 'Reading', 'Read']);
    expect(parseStatusOptions('  To read ,Reading,  Read  ')).toEqual(['To read', 'Reading', 'Read']);
  });

  it('drops empty values and duplicates, keeping the first occurrence', () => {
    expect(parseStatusOptions('To read,, Reading, ,Read, Reading')).toEqual(['To read', 'Reading', 'Read']);
  });

  it('returns no values for an empty or blank list', () => {
    expect(parseStatusOptions('')).toEqual([]);
    expect(parseStatusOptions(' , ,')).toEqual([]);
  });
});

describe('applyStatus', () => {
  const book = (title: string): Book => ({ title, author: '', authors: [] });

  it('sets the status on every book', () => {
    const books = [book('Flow'), book('Dungeon Crawler Carl')];
    applyStatus(books, 'Reading');
    expect(books.map(b => b.status)).toEqual(['Reading', 'Reading']);
  });

  it('leaves the books alone when there is no status', () => {
    const books = [book('Flow')];
    applyStatus(books, '');
    expect(books[0]).not.toHaveProperty('status');
  });
});
