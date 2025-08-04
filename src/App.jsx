import "./App.css";
import React from "react";
import { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";
import Modal from "react-modal";
// import { faCoffee, faTimes, faPen } from "@fortawesome/free-solid-svg-icons";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

Modal.setAppElement("#root");

const App = () => {


  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage =4;


  const [modalIsOpen, setIsOpen] = useState(false);
  const [error, setError] = useState({
    title: "",
    author: "",
    mode: "",
    notes: "",
  });
  const debounceTimeout = useRef(null);
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearched, setIsSearched] = useState(false)
   const [filteredBooks, setFilteredBooks] = useState([]);

  const [isButtonClicked, setButtonClicked] = useState(false);

  const dataFromStorage = localStorage.getItem("books");
  const [books, setBooks] = useState(
    dataFromStorage ? JSON.parse(dataFromStorage) : []
  );
  // const [books, setBooks] = useState([]);

  const dataFromStorage2 = localStorage.getItem("counter");
  const [counter, setCounter] = useState(
    dataFromStorage2 ? JSON.parse(dataFromStorage2) : []
  );

  // const [counter, setCounter] = useState(1);
  const [modalData, setModalData] = useState({
    title: "",
    author: "",
    mode: "",
    notes: "",
  });

   const [modalData2, setModalData2] = useState({
    title: "",
    author: "",
    mode: "",
    notes: "",
  });

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleChange = (e) => {
    const fieldName = e.target.id;
    console.log("ID:", fieldName);
    const value = e.target.value;
    console.log("Value:", value);
    setModalData((prevState) => ({ ...prevState, [fieldName]: value }));
  };

   const handleChange2 = (e) => {
    const fieldName = e.target.id;
    console.log("ID:", fieldName);
    const value = e.target.value;
    console.log("Value:", value);
    setModalData2((prevState) => ({ ...prevState, [fieldName]: value }));
  };

  const validateData = () => {
    const { title, author, mode, notes } = modalData;
    let status = true;
    if (!title) {
      console.log("Title is required");
      setError((prevState) => ({ ...prevState, title: "title is required" }));
      status = false;
    } else {
      setError((prevState) => ({ ...prevState, title: "" }));
    }

    if (!author) {
      setError((prevState) => ({ ...prevState, author: "author is required" }));
      status = false;
    } else {
      setError((prevState) => ({ ...prevState, author: "" }));
    }
    if (!mode) {
      setError((prevState) => ({ ...prevState, mode: "mode is required" }));
      status = false;
    } else if (
      mode !== "reading" &&
      mode !== "completed" &&
      mode != "plan to read"
    ) {
      setError((prevState) => ({ ...prevState, mode: "Mode is required" }));
      status = false;
    } else {
      setError((prevState) => ({ ...prevState, mode: "" }));
    }
    return status;
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (validateData()) {
      setBooks((prevBooks) => [...prevBooks, { ...modalData, id: counter }]);
      setCounter((prevCounter) => prevCounter + 1);
      handleReset();
    }
  };

  const handleUpdate=(e) =>{
    e.preventDefault();

    const updatedBooks = books.map((item,index)=>
      item.id == editBook.id?{...item, ...modalData2}:item
    );
    setBooks(updatedBooks);
    setEditBook(null);
    closeModal();
  handleReset2();
  }

  const handleReset = () => {
    setModalData({
      title: "",
      author: "",
      mode: "",
      notes: "",
    });
  };

   const handleReset2 = () => {
    setModalData({
      title: "",
      author: "",
      mode: "",
      notes: "",
    });
  };

  const handleToggle=()=>{
    setButtonClicked(true)
  }


  const handleDelete = (book) =>{
    const isConfirm = window.confirm("Are you sure?")
    if(!isConfirm){
      return;
    }
    const updatedBooks = books.filter((item, index)=> item.id != book.id)
    console.log("UpdatedBooks:", updatedBooks)
    setBooks(updatedBooks)
  }
  const [editBook, setEditBook] = useState(null);
  const handleEdit =(book) => {
    console.log(book)

    setEditBook(book);
    setIsOpen(true)
    const newData ={...book};

    delete newData.id;
    setModalData2((prevState)=>({...prevState,...newData}))
  }

  const handleSearchQuery=(e)=>{
    const value = e.target.value;
    setSearchQuery(value);
    console.log("Search query:", searchQuery)

  // clear previous TO and to search without a search button

  if (debounceTimeout.current){
    clearTimeout(debounceTimeout.current)
  }

  // new TO

  debounceTimeout.current = setTimeout(()=>{
    handleSearch(value);
  }, 500);
  }

  const handleSearch=(value)=>{

    // console.log("Updated Books:", updatedBooks)
    const updatedBooks = books.filter((book,index)=> book.title.toLowerCase().includes(value.toLowerCase())||
  book.author.toLowerCase().includes(value.toLowerCase()));
  setFilteredBooks(updatedBooks);
  setCurrentPage(1);

  }

  useEffect(()=>{
    const stringifyBooks = JSON.stringify(books)
    localStorage.setItem("books", stringifyBooks)
  },[books])

  useEffect(()=>{
    const stringifyCounter = JSON.stringify(counter)
    localStorage.setItem("counter", stringifyCounter)
  },[counter])

const displayedBooks = searchQuery? filteredBooks : books;
const totalPages = Math.ceil(displayedBooks.length / itemsPerPage);
const indexOfLastItem = currentPage * itemsPerPage;
const indexOfFirstItem = indexOfLastItem - itemsPerPage;
const currentBooks = displayedBooks. slice(indexOfFirstItem, indexOfLastItem);


const prevPage=()=>{
  setCurrentPage((prev) => Math.max(prev-1,1))
}

const nextPage=()=>{
  setCurrentPage((prev) =>Math.min(prev+1, totalPages))
}
  return (
    <div className="App">

      <div className="search">
        <label htmlFor="searchOption">Search</label>
        <input id="searchOption" value={searchQuery} onChange={handleSearchQuery}></input>
        <button onClick={()=>handleSearch(searchQuery)}>Search </button>
      </div><br></br>
      <div className="add-button">
        <button className="add-button" onClick={handleToggle}>
          Add Book
        </button>
      </div>
      <div className="modal-container">
        <Modal
          isOpen={modalIsOpen}
          // onAfterOpen={afterOpenModal}
          onRequestClose={closeModal}
          style={customStyles}
          contentLabel="Example Modal"
        >
          <h2>Create Book</h2>
          <div>
            <form>
              <div className="input-container">
                <label htmlFor="title" className="label-1">
                  Title
                </label>
                <input
                  id="title"
                  value={modalData2.title}
                  className="input"
                  type="text"
                  onChange={handleChange2}
                ></input>
               
              </div>

              <div className="input-container">
                <label htmlFor="author" className="label-2">
                  Author
                </label>
                <input
                  id="author"
                  value={modalData2.author}
                  className="input"
                  type="text"
                  onChange={handleChange2}
                ></input>
              
              </div>

              <div className="input-container">
                <label htmlFor="mode" className="label-3">
                  Mode
                </label>
                <select
                  id="mode"
                  type="text"
                  value={modalData2.mode}
                  className="input"
                  onChange={handleChange2}
                >
                  <option value="">select option</option>
                  <option value="reading" className="option2">
                    Reading
                  </option>
                  <option value="completed" className="option3">
                    Completed
                  </option>
                  <option value="plan to read" className="option4">
                    Pan to Read
                  </option>
                </select>
              
              </div>

              <div className="input-container">
                <label htmlFor="notes" className="label-4">
                  Notes
                </label>
                <textarea
                  id="notes"
                  value={modalData2.notes}
                  className="input"
                  type="text"
                  onChange={handleChange2}
                ></textarea>
               
              </div>

              <div className="save-button">
                <button onClick={handleUpdate}>Save</button>
              </div>
            </form>
          </div>
        </Modal>
      </div>

       {isButtonClicked && (
      <div className="form-container">
         <h2>Create Book</h2>
          <div>
            <form>
              <div className="input-container">
                <label htmlFor="title" className="label-1">
                  Title
                </label>
                <input
                  id="title"
                  value={modalData.title}
                  className="input"
                  type="text"
                  onChange={handleChange}
                ></input>
                {error.title && <div>{error.title}</div>}
              </div>

              <div className="input-container">
                <label htmlFor="author" className="label-2">
                  Author
                </label>
                <input
                  id="author"
                  value={modalData.author}
                  className="input"
                  type="text"
                  onChange={handleChange}
                ></input>
                {error.author && <div>{error.author}</div>}
              </div>

              <div className="input-container">
                <label htmlFor="mode" className="label-3">
                  Mode
                </label>
                <select
                  id="mode"
                  type="text"
                  value={modalData.mode}
                  className="input"
                  onChange={handleChange}
                >
                  <option value="">select option</option>
                  <option value="reading" className="option2">
                    Reading
                  </option>
                  <option value="completed" className="option3">
                    Completed
                  </option>
                  <option value="plan to read" className="option4">
                    Pan to Read
                  </option>
                </select>
                {error.mode && <div>{error.mode}</div>}
              </div>

              <div className="input-container">
                <label htmlFor="notes" className="label-4">
                  Notes
                </label>
                <textarea
                  id="notes"
                  value={modalData.notes}
                  className="input"
                  type="text"
                  onChange={handleChange}
                ></textarea>
                {/* if condition && result */}
                {error.notes && <div>{error.notes}</div>}
              </div>

              <div className="save-button">
                <button onClick={handleSave}>Save</button>
              </div>
            </form>
          </div>
      </div>
       )}

      <div className="book-container">
        {/* {books.map((book, index) => ( */}
        {/* {(!searchQuery ? books : filteredBooks).map((book,index)=>( */}
        {currentBooks.map((book,index) =>(
          <div
            key={index}
            className={`book ${
              book.mode === "reading" ? "book-bg-orange" : ""
            } ${book.mode === "completed" ? "book-bg-green" : ""} ${
              book.mode === "plan to read" ? "book-bg-yellow" : ""
            }`}
          >
            <div className="button-container">
              <button onClick ={()=>handleEdit(book)}>Edit</button>
              <button className="button" onClick ={()=>handleDelete(book)}>Del</button>
            </div>
            <div>
              <div className="title-input">
                <h2 className="title-head">Title: {book.title}</h2>
              </div>
              <div className="author-input">
                Author:
                {book.author}
              </div>
              <div className="mode-input">Mode: {book.mode}</div>
              {book.notes && (
              <div className="notes-input">Notes:{book.notes}</div>
              )}
              
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">

        <button onClick={prevPage} disabled={currentPage===1}>prev</button>
        <button onClick={nextPage} disabled={currentPage=== totalPages}>Next</button>
      </div>
    </div>
  );
};

export default App;
