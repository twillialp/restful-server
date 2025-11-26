const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = 4000;

const { searchMovies, getMovieById } = require("./controllers/movieController");

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to our movie search app!');
});

app.use('/api/search', searchMovies);

app.use('/api/movies/:id', getMovieById);

app.use(express.json)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


