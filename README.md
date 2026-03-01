# Homework 7 - Form Submission

Submission for Backend INF 653 (Spring 2026).

This app lets users register for different course tracks (Web Dev, Data Science, UX Design) and upload a profile picture. It uses Express on the backend and Handlebars for the views.

## How to run it

1. Make sure you have Node.js installed
2. Run `npm install` to get the dependencies (express, express-handlebars, and multiparty)
3. Start the app with `node app.js`
4. Go to `http://localhost:3000/register` in your browser

## How it works

- **The Form**: I used Tailwind CSS for the styling. The form has text inputs, a dropdown for the course track, and a file input for the picture. I made sure to add `enctype="multipart/form-data"` so the file actually sends.
- **The Backend**: I'm using the `multiparty` library to handle the form data since Express doesn't do file uploads by default. When a user submits, the app:
    - Checks that all fields are filled.
    - Makes sure a file was actually uploaded.
    - Checks if the file is an image (jpg/png).
    - Moves the file from the temp folder to `./public/uploads`.
- **The Profile View**: After the upload is successful, it renders the `profile.hbs` page to show the user's info and the image they just uploaded.

## Files
- `app.js`: Main logic and routes
- `views/`: Handlebars templates (layouts, register, profile)
- `public/uploads`: Where the profile pictures go
