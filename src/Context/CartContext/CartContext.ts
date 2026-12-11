import { createContext, useContext } from "react";
import type { CartState } from "../../types";
import type { CartAction } from "./CartReducer";

export type CartContextValue = CartState & {
	count: number;
	setCount: React.Dispatch<React.SetStateAction<number>>;
	dispatch: React.Dispatch<CartAction>;
};

export const CartContext = createContext<CartContextValue | undefined>(
	undefined
);

export const useCart = () => {
	const context = useContext(CartContext);
	if (!context) {
		throw new Error("useCart must be used within a CartContextProvider");
	}
	return context;
};
