import { create } from 'zustand';
import type { Book } from '@/types';
import { mockBooks } from '@/data/mockData';
import { storage } from '@/utils/storage';

interface BooksState {
  books: Book[];
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, book: Partial<Book>) => void;
  deleteBook: (id: string) => void;
}

export const useBooksStore = create<BooksState>((set) => ({
  books: storage.get('books', mockBooks),
  addBook: (book) => set((state) => {
    const newBook: Book = {
      ...book,
      id: Date.now().toString(),
    };
    const newBooks = [...state.books, newBook];
    storage.set('books', newBooks);
    return { books: newBooks };
  }),
  updateBook: (id, book) => set((state) => {
    const newBooks = state.books.map(b => 
      b.id === id ? { ...b, ...book } : b
    );
    storage.set('books', newBooks);
    return { books: newBooks };
  }),
  deleteBook: (id) => set((state) => {
    const newBooks = state.books.filter(b => b.id !== id);
    storage.set('books', newBooks);
    return { books: newBooks };
  }),
}));