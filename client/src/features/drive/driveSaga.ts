import { call, put, takeEvery, takeLatest } from "redux-saga/effects";
import axiosInstance from "../../api/axiosInstance";
import { uploadStart, uploadSuccess, uploadFailure, fetchContentsSuccess, setCurrentFolder, createFolderRequest, createFolderSuccess, createFolderFailure } from './driveSlice';

function* handleFileUpload(action: any) :any {
    try {
        const formData=new FormData();
        formData.append('file', action.payload.file);
        formData.append('parentId', action.payload.parentId);
        
        
        const response = yield call(axiosInstance.post, '/drive/upload', formData, {headers:{'Content-Type': 'multipart/form-data'}});
        
        yield put(uploadSuccess(response.data));
    } catch (error: any) {
        yield put(uploadFailure(error.message));
    }
}
function* handleFolderCreate(action: any) :any {
    try {
        const name = action.payload.name;
        const parentId = action.payload.parentId;

        
        console.log(action.payload);
        
        const response = yield call(axiosInstance.post, '/drive/folder', {name, parentId});
        console.log("RESPONSE ",response);
        
        
        yield put(createFolderSuccess(response.data));
    } catch (error: any) {
        yield put(createFolderFailure(error.message));
    }
}
function* handleFetchFolderContents(action: any): any {
    try {
        const folderId = action.payload.id;
        console.log(folderId);
        
        const url = folderId ? `/drive/${folderId}` : '/drive/';
        
        const response = yield call (axiosInstance.get, url);
        
        console.log("Response ",response.data);
        yield put(fetchContentsSuccess(response.data.items));
    } catch (error : any) {
        yield put(uploadFailure("Could not load folder contents"));
    }
}

export function* driveSaga() {
    yield takeEvery(uploadStart.type, handleFileUpload);
    yield takeEvery(createFolderRequest.type, handleFolderCreate);
    yield takeLatest(setCurrentFolder.type, handleFetchFolderContents);
}