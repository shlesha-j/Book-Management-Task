import React, { useState } from 'react'

import { addBook, deleteBook,updateBook } from './store/slices/systemSlice';
import { useDispatch, useSelector } from 'react-redux';
function BookForm() {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [status, setStatus] = useState("available");
    const [editingId, setEditingId] = useState(null);

    const bookStore = useSelector((state) => state.system) ;
    const dispatch = useDispatch();

    const handleSubmit=(e) => {
        e.preventDefault();
        if(editingId){
            dispatch(updateBook({id:editingId, title, author, status}))
            setEditingId(null);
        }else{
            const newId = bookStore.length > 0 ? bookStore[bookStore.length - 1].id + 1 : 1;
            dispatch(addBook({id: newId, title, author, status}));
        }

        setTitle("");
        setAuthor("");
        // setStatus("")
    }

    const handleEdit=(book) =>{
        setTitle(book.title);
        setAuthor(book.author);
        setStatus(book.status);
        setEditingId(book.id);
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <div className="form-grp">
                <label>Title</label>
                <input type="text"  value={title} onChange={e => setTitle(e.target.value)}/>
            </div>
            <div className="form-grp">
                <label>Author</label>
                <input type="text" value={author} onChange={e =>  setAuthor(e.target.value)}/>
            </div>
            <div className="form-grp">
                <label>Status</label>
                  <select name="status" id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
                      <option value="available">available</option>
                      <option value="issued">issued</option>
                  </select>
            </div>
            <button>Add</button>
        </form>

        <div>
            <table>
                <thead>
                    <tr>
                        <td><strong>Book Title</strong></td>
                        <td><strong>Book Author</strong></td>
                        <td><strong>Book Status</strong></td>
                    </tr>
                </thead>
                <tbody>
                    {
                        bookStore.map((book,index) =>
                            <tr  key={index}>
                                <td>{book.title}</td>
                                <td>{book.author}</td>
                                <td>{book.status}</td>
                                <td>
                                    <button onClick={()=> dispatch(deleteBook(book.id))}>X</button>
                                    <button onClick={() => handleEdit(book)}>Edit</button>
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default BookForm