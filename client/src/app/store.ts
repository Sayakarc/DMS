import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import authReducer from '../features/auth/authSlice';
import driveReducer from '../features/drive/driveSlice';
import rootSaga from '../features/rootSaga';


const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
    reducer: {
        auth: authReducer,
        drive: driveReducer,
    },
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({ thunk: false, serializableCheck: false}).concat(sagaMiddleware),
    
});

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;