import { create } from 'zustand';

interface CsvStore {
    data: any[];
    headers: string[];
    fileName: string | null;
    setCsvData: (data: any[], headers: string[], fileName: string) => void;
    reset: () => void;
}

export const useCsvStore = create<CsvStore>((set) => ({
    data: [],
    headers: [],
    fileName: null,
    setCsvData: (data, headers, fileName) => set({ data, headers, fileName }),
    reset: () => set({ data: [], headers: [], fileName: null }),
}));
