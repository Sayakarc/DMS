import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface DriveState {
    currentFolderId: string | null;
    items: any[];
    path: {id: string, name: string}[];
    uploading: boolean;
    error: string | null;
}

const initialState: DriveState = {
    currentFolderId: null,
    items: [],
    path: [],
    uploading: false,
    error: null,
}

interface DriveItem {
    _id: string,
    name: string;
    type: 'file' | 'folder'
    url?: string;
    parentId: string | null;
}

interface Breadcrumb{
    id: string;
    name: string;
}

const DriveSlice = createSlice({
    name: 'drive',
    initialState,
    reducers: {
        setCurrentFolder: (state, action: PayloadAction<{id: string | null ; name?: string }>) => {
            console.log(action.payload);
            
            const {id, name} = action.payload;
            state.currentFolderId = id;

            if(id===null) {
                state.path = [];
            }else if(name) {
                state.path.push({ id, name });
            }

        },

        fetchContentsRequest: (state) => {
            state.uploading = true;
        },
        fetchContentsSuccess: (state, action: PayloadAction<DriveItem[]>) => {
            state.items = action.payload;
            state.uploading=false;
        },

        uploadStart: (state, _action: PayloadAction<{file: File, parentId: string | null}>)=>{
            state.uploading = true;
            state.error = null;
        },
        uploadSuccess: (state, action: PayloadAction<DriveItem>) => {
            state.uploading = false;
            if(action.payload.parentId === state.currentFolderId){
                state.items.push(action.payload);
            }
        },
        uploadFailure: (state, action: PayloadAction<string>) => {
            state.uploading = false;
            state.error=action.payload;
        },
        
        createFolderRequest: (state, _action: PayloadAction<{ name: string; parentId: string | null }>) => {
            
            state.uploading=true;
        },
        createFolderSuccess: (state, action: PayloadAction<DriveItem>) => {
            state.uploading = false;
            state.items.push(action.payload);
        },
        createFolderFailure: (state, action: PayloadAction<string>) => {
            state.uploading = false;
            state.error=action.payload;
        },
    },
});

export const {createFolderRequest, createFolderSuccess, createFolderFailure, uploadFailure, uploadStart, uploadSuccess, setCurrentFolder, fetchContentsRequest, fetchContentsSuccess} = DriveSlice.actions;
export default DriveSlice.reducer;