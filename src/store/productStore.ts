import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface IProductStore {
    select: string
    search: string
    count: number
    skip: number
    setCount: (data: number) => void 
    setSearch: (data: string) => void 
    setSelect: (data: string) => void 
    setSkip: (data: number) => void
    selectedId: number | null;
    setSelectedId: (id: number | null) => void;
}


export const productStore = create<IProductStore>()(devtools(
    (set) => ({
        select: "",
        setSelect: (data) => set({ select: data, skip: 0 }),
        search: "",
        setSearch: (data) => set({ search: data, skip: 0 }), 
        count: 0,
        setCount: (data) => set({ count: data }),
        skip: 0,
        setSkip: (data) => set({ skip: data }),
        selectedId: null,
        setSelectedId: (id) => set({ selectedId: id }),
    })
))