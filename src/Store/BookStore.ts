import { create } from "zustand";

const useBookStore = create((set) => ({
    book: [],
    addToBook: (item) =>
        set((state) => ({
        book: [...state.book, item]
        })),
    removeFromBook: (id) =>
        set((state) => ({
        book: state.book.filter((item) => item.id !== id)
        }))
    }));

export default useBookStore;
