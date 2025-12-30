import { configureStore } from "@reduxjs/toolkit";
import systemSlice from './slices/systemSlice'

const store = configureStore({
    reducer:{
        system: systemSlice,
    }
})

export default store;