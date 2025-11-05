import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "./store";

// ✅ Типизированный dispatch
export const useAppDispatch: () => AppDispatch = useDispatch;

// ✅ Типизированный useSelector
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;