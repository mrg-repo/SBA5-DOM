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

