import { create } from "zustand";

// create(() => ({})); -> zustand create 기본 형태
const counterStore = create((set) => ({
  count: 1,

  //   1씩 증가/감소
  increase: () => set((state) => ({ count: state.count + 1 })),
  decrease: () => set((state) => ({ count: state.count - 1 })),

  //   10씩 증가/감소
  increaseBy: (value) => set((state) => ({ count: state.count + value })),
  decreaseBy: (value) => set((state) => ({ count: state.count - value })),

  //   초기화
  reset: () => set({ count: 0 }),
}));

export default counterStore;
