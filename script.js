// Grab DOM Elements
const postForm = document.querySelector("#postForm");
const titleInput = document.querySelector("#title");
const contentInput = document.querySelector("#content");
const titleError = document.querySelector("#titleError");
const contentError = document.querySelector("#contentError");
const submitButton = document.querySelector("#submitButton");
const postList = document.querySelector("#postList");


// Load saved posts from localStorage
let posts = [];
try {
  posts = JSON.parse(localStorage.getItem("posts")) || [];
} catch (error) {
  posts = [];
}

// Save posts to localStorage
function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

//Display all posts on the page
function renderPosts() {
  savePosts();
  postList.innerHTML = "";

  for (const post of posts) {
    const li = document.createElement("li");
    li.dataset.id = post.id;

    const title = document.createElement("h3");
    title.textContent = post.title;

    const content = document.createElement("p");
    content.textContent = post.content;

    const date = document.createElement("small");
    date.textContent = `Posted ${post.timestamp}`;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.classList.add("edit-button");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");

    li.append(title, content, date, editButton, deleteButton);
    postList.appendChild(li);
  }
}

renderPosts();

