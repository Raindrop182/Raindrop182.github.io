---
title: Book Guessing Webgame
short: Book Guessing Game
summary: A web game where you guess a classic book from a random quote.
where: Personal Project
when: "2025"
tools: React, TypeScript, PostgreSQL, Express, HTML/CSS

featured: true
order: 3

image: /assets/media/bookquotegame.png
alt: Screenshot of book guessing web game
---

I wanted to learn how a website works, so I decided to build one!

I wanted to make a website I'd actually enjoy using myself, and since I'm a huge bookworm, I decided to create a web game where users guess classic books from randomly given quotes. Choosing React for the frontend and Express.js for the backend, since they were both commonly-used full-stack tools I wanted to learn, I set off on my quest to figure out how all the pieces of a website fit together.

First, I had to set up a database of books. Luckily, Project Gutenberg provides free txts of books in the public domain. I built a script to fetch books from Project Gutenberg and convert each book's text into a list of clean quotes using regex. I then stored these books in an SQL database, since SQL's strict relational structure fit my needs of linking user data with their game statistics and guessed books.

Then, I dove straight into setting up the frontend and backend. One of my favorite ways to learn is while elbow-deep in the messy wiring of a project. As I puzzled through how to bring my vision of the game to life, I built an intuitive understanding of how states, effects, and components fit together in React. And while constructing ways to pass user and book information from the database to the frontend, I learned how API endpoints and middleware are structured in Express.

One challenge I ran into was managing user state for the daily playable game. If someone played the daily challenge while logged out and then logged in on the same device (or vice versa), I didn't want them to be able to replay it. To handle that, I stored daily game progress in localStorage and synced it with the database upon login.

![Screenshot of profile page](/assets/media/bookquotegame2.png)

After several weeks, I finally had a fully deployed, functioning game! There's still plenty of developments I want to make whenever I find the time. They include expanding the library with more books and cleaner quote filtering, adding keyboard controls for more intuitive play, and refining the mobile user experience.

Going from knowing absolutely nothing about web development to deploying a game I actually enjoy playing was super rewarding. Now, whenever I look at a website, I have a clearer idea of what's going on behind the scenes to make it work.

[Play the live game here!](https://bookguessinggame.onrender.com/)

[View the source code on GitHub](https://github.com/Raindrop182/BookGuessingGame/)