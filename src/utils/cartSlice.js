import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
	name: "cart",
	initialState: { items: [] },
	reducers: {
		addItem: (state, action) => {
			state.items.push(action.payload);
		},
		removeItem: (state, action) => {
			// Remove only the FIRST instance of the item with matching itemId
			const index = state.items.findIndex((item) => item.itemId === action.payload);
			if (index !== -1) {
				state.items.splice(index, 1);
			}
		},
		clearcart: (state) => {
			state.items.length = 0;
		},
	},
});



export default cartSlice.reducer;

export const { addItem, removeItem, clearcart } = cartSlice.actions;