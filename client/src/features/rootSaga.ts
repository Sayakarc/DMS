
import { all, fork } from "redux-saga/effects";
import { authSaga } from "./auth/authSaga";
import { driveSaga } from "./drive/driveSaga";

export default function* rootSaga() {
    yield all([
        fork(authSaga),
        fork(driveSaga),
    ])
}