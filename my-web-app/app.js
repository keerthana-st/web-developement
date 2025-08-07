const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Define the HTML form for user input
const htmlForm = `
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Web Application</title>
</head>
<body>
  <h1>Submit your name</h1>
  <form method="POST" action="/submit">
    <label for="name">Enter your name: </label>
    <input type="text" id="name" name="name" required>
    <button type="submit">Submit</button>
  </form>
</body>
</html>
`;

// Home route to display the form
app.get('/', (req, res) => {
  res.send(htmlForm);
});

// Submit route to handle form submission
app.post('/submit', (req, res) => {
  const userName = req.body.name;  // HTTP Request to get user input
  res.send(`Hello, ${userName}! Your form has been submitted successfully.`);  // HTTP Response
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
