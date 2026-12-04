# Personal Blog Platform

## Description

This is a blog where I can write posts, save them, and manage them right in the browser with no backend. You add a post with a title and content, and it shows up on the page with the date and time it was posted. Each post has an Edit button that loads it back into the form so you can update it, and a Delete button that removes it. Both fields are required, and the form shows a custom message under any field that's left empty. Every post is saved in localStorage, so they're still there after you refresh or close the browser.

## How to Run

Open `index.html` in a browser. Nothing else is needed. You can also view it live on GitHub Pages: https://mrg-repo.github.io/SBA5-DOM/

## Reflection

The hardest part of this project was making sure every piece of code was placed in the right spot. I ran into two kinds of problems from code being in the wrong place: syntax errors and logic bugs. With the syntax error, I accidentally deleted part of my submit listener so the browser couldn't read the code at all. With the logic bug, the code ran without any errors but did the wrong thing. I accidentally put my click listener inside itself, so the Edit button only worked on the second click.

I got past these by testing after every step and checking the Console every time something didn't work. Catching problems right away kept small mistakes from turning into bigger ones that would have been much harder to fix down the line.

The biggest thing I learned is that building in JavaScript works like a formula mixed with PEMDAS. All of the pieces work together, but you have to put them in a specific order to get the app working the way you want. Loading the posts, saving them, rendering them, and handling each click all depend on each other.

If I had more time, I would do two things. One, I would be more creative with the CSS so the layout is more user friendly. Two, I would add a way to store deleted posts for a set period of time, so a post deleted by accident could be recovered.
