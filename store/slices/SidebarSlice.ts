import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface SidebarState {
    open: boolean;
    componentsDrawerOpen: boolean;
}

const initialState: SidebarState = {
    open: false,
    componentsDrawerOpen: false,
};

export const sidebarSlice = createSlice({
    name: "sidebar",
    initialState,
    reducers: {
        toggleSidebar: (state) => {
            state.open = !state.open;
        },
        toggleComponentsDrawer: (state) => {
            state.componentsDrawerOpen = !state.componentsDrawerOpen;
        },
        setComponentsDrawerOpen: (state, action: PayloadAction<boolean>) => {
            state.componentsDrawerOpen = action.payload;
        },
    },
});

export const { toggleSidebar, toggleComponentsDrawer, setComponentsDrawerOpen } = sidebarSlice.actions;
export const sidebarReducer = sidebarSlice.reducer;

