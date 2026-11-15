import express from 'express';

const router = express.Router();

router.route('/')
    .get((request, response, next) => {
        response.render('resume');
        next();
    });

export default router;