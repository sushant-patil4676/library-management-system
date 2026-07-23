function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "admin123") {

        alert("Login Successful");
        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Username or Password");

    }
}

function addBook() {

    let id = document.getElementById("id").value;
    let name = document.getElementById("name").value;
    let author = document.getElementById("author").value;

    if (id == "" || name == "" || author == "") {

        alert("Please Fill All Fields");
        return;
    }

    let books = JSON.parse(localStorage.getItem("books")) || [];

    books.push({
        id: id,
        name: name,
        author: author
    });

    localStorage.setItem("books", JSON.stringify(books));

    alert("Book Added Successfully");

    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("author").value = "";
}

function deleteBook(index){

    let books = JSON.parse(localStorage.getItem("books")) || [];

    books.splice(index,1);

    localStorage.setItem("books", JSON.stringify(books));

    alert("Book Deleted Successfully");

    location.reload();
}