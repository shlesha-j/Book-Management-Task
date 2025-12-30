import { createSlice } from "@reduxjs/toolkit";
import { books } from "../../Data";

const systemSlice = createSlice({
    name: "system",
    initialState: books,
    reducers:{
        addBook(state,action){
            state.push(action.payload)
        },
        deleteBook(state,action){
            return state.filter(book => book.id !== action.payload);
        },
        updateBook(state,action){
            const {id, title,author,status} = action.payload;
            const exisitingBook = state.find((book) => book.id === id);
            if(exisitingBook){
                exisitingBook.title = title;
                exisitingBook.author = author;
                exisitingBook.status = status;
            }
        }
    }
});

export default systemSlice.reducer;
export const{addBook, deleteBook, updateBook} = systemSlice.actions;