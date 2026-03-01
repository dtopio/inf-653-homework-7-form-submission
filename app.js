const express = require('express');
const { engine } = require('express-handlebars');
const multiparty = require('multiparty');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = 3000;

// Set up Handlebars
app.engine('hbs', engine({ extname: '.hbs', defaultLayout: 'main' }));
app.set('view engine', 'hbs');

// Middleware to serve static files
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
    res.redirect('/register');
});

app.get('/register', (req, res) => {
    res.render('register');
});

app.post('/register', (req, res) => {
    const form = new multiparty.Form({
        uploadDir: './public/uploads'
    });

    form.parse(req, async (err, fields, files) => {
        if (err) {
            console.error('Error parsing form:', err);
            return res.status(500).send('Error parsing form data.');
        }

        // Validate mandatory fields
        const fullName = fields.fullName ? fields.fullName[0] : null;
        const email = fields.email ? fields.email[0] : null;
        const courseTrack = fields.courseTrack ? fields.courseTrack[0] : null;

        if (!fullName || !email || !courseTrack) {
            return res.status(400).send('Missing registration details.');
        }

        // Validate file upload
        const profilePicArray = files.profilePic;
        if (!profilePicArray || profilePicArray.length === 0 || profilePicArray[0].size === 0) {
            // Delete potential empty files if multiparty created them due to uploadDir
            if (profilePicArray && profilePicArray[0]) {
                await fs.unlink(profilePicArray[0].path).catch(() => {});
            }
            return res.status(400).send('Please upload a profile picture.');
        }

        const uploadedFile = profilePicArray[0];
        
        // Optional: Check if file is an image
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedTypes.includes(uploadedFile.headers['content-type'])) {
            await fs.unlink(uploadedFile.path).catch(() => {});
            return res.status(400).send('Invalid file type. Please upload a .jpg, .jpeg, or .png image.');
        }

        // Move the file from temp to final destination (already in uploads, so rename it for consistency)
        const fileExt = path.extname(uploadedFile.originalFilename);
        const newFileName = `profile_${Date.now()}${fileExt}`;
        const finalPath = path.join(__dirname, 'public', 'uploads', newFileName);

        try {
            await fs.rename(uploadedFile.path, finalPath);

            // Render profile view
            res.render('profile', {
                name: fullName,
                email: email,
                course: courseTrack,
                profilePicPath: `/uploads/${newFileName}`
            });
        } catch (error) {
            console.error('Error moving file:', error);
            res.status(500).send('Error saving file.');
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
