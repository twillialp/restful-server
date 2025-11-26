const express = require('express');
const { searchMovies  } = require('../controllers/movieController');

const router = express.Router();

router.get('/', getAllMovies)

router.get('/api/movies/:id', getMovieById)

router.delete('/api/search', searchMovies)

module.exports = router;