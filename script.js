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

//Holds the id of the post I am trying to edit, (null means nothing is being edited)
let editingId = null;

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


// Check that title and content are filled in (Validation)
function validateForm() {
  let isValid = true;

  if (titleInput.validity.valueMissing) {
    titleError.textContent = "Please add a title for your post.";
    isValid = false;
  } else {
    titleError.textContent = "";
  }

  if (contentInput.validity.valueMissing) {
    contentError.textContent = "Please add content for your post.";
    isValid = false;
  } else {
    contentError.textContent = "";
  }
  return isValid;
}

// Event Listener for Form Submission (Submits New and Edited Posts)
postForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

// update the post being edited, or add a new one
  if (editingId) {
    const post = posts.find(function (post) {
      return post.id === editingId;
    });
    post.title = titleInput.value;
    post.content = contentInput.value;

    editingId = null;
    submitButton.textContent = "Add Post";
  } else {
    const post = {
      id: Date.now(),
      title: titleInput.value,
      content: contentInput.value,
      timestamp: new Date().toLocaleString(),
    };

    posts.push(post);
  }

  renderPosts();
  postForm.reset();
});

// Handle Delete and Edit clicks on posts (event delegation)
postList.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-button")) {
    const id = Number(event.target.closest("li").dataset.id);

    posts = posts.filter(function (post) {
      return post.id !== id;
    });

    renderPosts();
  }

  // Handle Edit clicks
  if (event.target.classList.contains("edit-button")) {
    const id = Number(event.target.closest("li").dataset.id);
    const post = posts.find(function (post) {
      return post.id === id;
    });

    titleInput.value = post.title;
    contentInput.value = post.content;
    editingId = id;
    submitButton.textContent = "Update Post";
  }
});

// Clears error messages after the user types
titleInput.addEventListener("input", function () {
  if (!titleInput.validity.valueMissing) {
    titleError.textContent = "";
  }
});

contentInput.addEventListener("input", function () {
  if (!contentInput.validity.valueMissing) {
    contentError.textContent = "";
  }
});
