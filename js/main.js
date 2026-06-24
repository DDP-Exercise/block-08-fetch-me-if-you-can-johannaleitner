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

async function fetchComments() {
    const COMMENTS_FETCHED = await fetch("https://jsonplaceholder.typicode.com/comments");
    return await COMMENTS_FETCHED.json();
}

async function init() { // initialization of ordering, printing, etc
    const USERS = await fetchUsers();
    const POSTS = await fetchPosts();

    //console.log(USERS); // test in console

     //posts den usern zuordnen
    // assignPostsToUsers(USERS, POSTS);
    for (const post of POSTS) {
        const USER = USERS.find( user => user.id === post.userId);
        if (USER) {
            USER.posts.push(post);
        }
    }
    //console.log(POSTS);

    // get DOM-container
    const CONTAINER = document.getElementById("users");

    // show all users
    for (const USER of USERS) {
        const DIV = document.createElement("div");
        DIV.innerHTML =
            `<h2>${USER.name}</h2>
            <p>${USER.username}</p>
            <p>
            <a href="mailto:${USER.email}">${USER.email}</a>
            </p>
            <p>
            <a href="https://${USER.website}" target="_blank">${USER.website}</a>
            </p>
            <button>Show Posts</button>
            <div class="POSTS_CONTAINER" style="display:none;"></div>`;

        // show all posts of these users with button
        const BUTTON = DIV.querySelector("button");
        const POSTS_CONTAINER = DIV.querySelector(".POSTS_CONTAINER");

        BUTTON.addEventListener("click", () => {
            if (POSTS_CONTAINER.innerHTML === "") {
                for (const POST of USER.posts) {
                    POSTS_CONTAINER.innerHTML +=
                        `<div style="margin-bottom:15px;">
                        <h4>${POST.title}</h4>
                        <p>${POST.body}</p>
                        <button>Load Comments</button>
                        </div>`;
                }
            }
            // disappears when clicks again
            if (POSTS_CONTAINER.style.display === "block") {
                POSTS_CONTAINER.style.display = "none";
                return;
            }
            POSTS_CONTAINER.style.display = "block";
        });
        CONTAINER.appendChild(DIV);
    }
}
init();