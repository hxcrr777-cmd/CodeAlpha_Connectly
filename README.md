App Link => https://connectly-ahls29.v2.appdeploy.ai/
# Connectly

A mini social media platform.

CodeAlpha Full Stack Development internship project.

## Features
- User registration and login
- Profiles with bio
- Posts and comments
- Like and follow system

## Tech stack
HTML, CSS, JavaScript, Node.js, Express.js, SQLite (built into Node)

## Run locally
Needs Node.js 22.13 or newer.

    npm install
    npm start

Open http://localhost:3000

## How to use
1. Register or sign in.
2. Edit your bio and publish a post.
3. Like and comment on posts.
4. Follow other members. Use two accounts to try this.

## API
- POST /api/register, POST /api/login
- GET /api/feed
- POST /api/posts, /api/comments, /api/like, /api/follow, /api/bio (sign-in needed)

## Database tables
users, sessions, posts, comments, likes, follows

## Project structure
    server.js    routes and database
    auth.js      registration, login, sessions
    public/      web page, styles, browser scripts
