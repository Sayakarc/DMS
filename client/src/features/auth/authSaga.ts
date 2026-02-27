import { call, put, takeLatest } from 'redux-saga/effects';
import { authRequest, authSuccess, authFailure } from './authSlice';
import axiosInstance from '../../api/axiosInstance';

function* handleAuth(action: any): any {
  try {
    const isRegister = !!action.payload.name;
    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    console.log("Hi from AuthSaga");
    
    const response = yield call(axiosInstance.post, `http://localhost:5000${endpoint}`, action.payload);
    const { token, user } = response.data;
    localStorage.setItem('token', token);
    
    yield put(authSuccess(response.data));
    console.log("token ", localStorage.getItem('token'));
    
  } catch (e: any) {
    yield put(authFailure(e.response?.data?.message || 'Authentication Failed'));
  }
}

export function* authSaga() {
  yield takeLatest(authRequest.type, handleAuth);
}