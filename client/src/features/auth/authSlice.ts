import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
    user: any | null;
    loading: boolean;
    token: string | null;
    error: string | null;
}

const token = localStorage.getItem('token')

const initialState: AuthState = { user: null, loading: false, token: token ? token : null, error: null };

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        authRequest: (state, action) => { 
            state.loading = true; 
            console.log(action);
            
        },
        authSuccess: (state, action) => {
            state.loading = false;
            state.user = action.payload.user;
            state.token = action.payload.token;
        },
        authFailure: (state, action) => {
            state.loading = false;
            state.user = null;
            state.token = null;
            state.error = action.payload;
        },
        logout: (state) => { state.user = null; state.token = null; }
    }
});

export const { authRequest, authSuccess, logout, authFailure } = authSlice.actions;
export default authSlice.reducer;
