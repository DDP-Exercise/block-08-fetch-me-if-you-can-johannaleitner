"use strict";

/*******************************************************
 *    Asynchronotrigger - 100p
 *
 *    This is your last assignment. Finish this to proof that
 *    you are a grown up now, who doesn't need to be held by
 *    the hand.
 *
 *    Create a users-class. Fetch the users, create Instances.
 *    - https://jsonplaceholder.typicode.com/users
 *
 *    Create a posts-class. Fetch the posts. create Instances.
 *    Assign them to the users (see userId in the posts).
 *    - https://jsonplaceholder.typicode.com/posts
 *
 *    Print the shit. Beautifully:
 *    List the 10 users. On click, expand them with their posts.
 *    Each Post should also have a Button to "load comments".
 *    Yes, you are correct. This is the perfect usecase for
 *    event-delegation! You can get the comments to a post from either
 *    - https://jsonplaceholder.typicode.com/posts/1/comments
 *    or
 *    - https://jsonplaceholder.typicode.com/comments?postId=1
 *    where "1" stands for the posts ID of course.
 *
 *    I believe in...
 *    Johanna - 2026-06-09
 *  *******************************************************/
import {User} from "./class.user.js";
import {Post} from "./class.post.js";

//const user1 = new User();
//const user2 = new User(); // no need to do this manually; async functions
async function fetchUsers() {
    const USERS_FETCHED = await fetch("https://jsonplaceholder.typicode.com/users"); // fetches data als json-text
    const DATA = await USERS_FETCHED.json(); // erzeugt objekte (DATA array) aus json-text

    // geht durch jeden eintrag im array DATA, und => macht Instanzen draus
    return DATA.map(user => new User(user.id, user.name, user.username, user.email, user.website));
}

async function fetchPosts() {
    const POSTS_FETCHED = await fetch("https://jsonplaceholder.typicode.com/posts");
    const DATA = await POSTS_FETCHED.json();

    return DATA.map(post => new Post(post.id, post.userId, post.title, post.body));
}

async function fetchComments(POST_ID) {
    const COMMENTS_FETCHED = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${POST_ID}`);
    return await COMMENTS_FETCHED.json();
}

// INITIALISATION
async function init() {
    const USERS = await fetchUsers();
    const POSTS = await fetchPosts();
    // const COMMENTS = await fetchComments(); not yet seen

    assignPostsToUsers(USERS, POSTS);
    renderUsers(USERS);
}
void init();

function assignPostsToUsers(USERS, POSTS) {
    for (const POST of POSTS) {
        const USER = USERS.find(user => user.id === POST.userId);

        if (USER) {
            USER.posts.push(POST);
        }
    }
}

function renderUsers(USERS) {
    const CONTAINER = document.getElementById("users");

    for (const USER of USERS) {

        const DIV = document.createElement("div");

        DIV.innerHTML = `
            <h2>${USER.name}</h2>
            <p>${USER.username}</p>
            <p><a href="mailto:${USER.email}">${USER.email}</a></p>
            <p><a href="https://${USER.website}" target="_blank">${USER.website}</a></p>
            <button>Show Posts</button>
            <div class="POSTS_CONTAINER" style="display:none;"></div>
        `;

        const BUTTON = DIV.querySelector("button");
        const POSTS_CONTAINER = DIV.querySelector(".POSTS_CONTAINER");

        BUTTON.addEventListener("click", () => {
            renderPosts(USER, POSTS_CONTAINER);
        });

        CONTAINER.appendChild(DIV);
    }
}

function renderPosts(USER, POSTS_CONTAINER) {
    if (POSTS_CONTAINER.style.display === "block") {
        POSTS_CONTAINER.style.display = "none";
        return;
    }

    POSTS_CONTAINER.style.display = "block";

    if (POSTS_CONTAINER.innerHTML !== "") {
        return;
    }

    for (const POST of USER.posts) {

        const POST_DIV = document.createElement("div");
        POST_DIV.style.marginBottom = "15px";

        const TITLE = document.createElement("h4");
        TITLE.textContent = POST.title;

        const BODY = document.createElement("p");
        BODY.textContent = POST.body;

        const COMMENT_BUTTON = document.createElement("button");
        COMMENT_BUTTON.textContent = "Load Comments";
        COMMENT_BUTTON.style.marginBottom = "20px";

        const COMMENTS_DIV = document.createElement("div");

        COMMENT_BUTTON.addEventListener("click", () => {
            renderComments(POST, COMMENTS_DIV);
        });

        POST_DIV.appendChild(TITLE);
        POST_DIV.appendChild(BODY);
        POST_DIV.appendChild(COMMENT_BUTTON);
        POST_DIV.appendChild(COMMENTS_DIV);

        POSTS_CONTAINER.appendChild(POST_DIV);
    }
}

async function renderComments(POST, COMMENTS_DIV) {
    if (COMMENTS_DIV.style.display === "block") {
        COMMENTS_DIV.style.display = "none";
        return;
    }

    COMMENTS_DIV.style.display = "block";

    if (COMMENTS_DIV.innerHTML !== "") {
        return;
    }

    const COMMENTS = await fetchComments(POST.id);

    for (const COMMENT of COMMENTS) {
        COMMENTS_DIV.innerHTML +=
            `<strong>${COMMENT.email}</strong><br>${COMMENT.body}</p>`;
    }
}