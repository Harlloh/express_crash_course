import express from 'express';
import { createPost, deletePost, getPost, updatePost } from '../controllers/postControllers.js';

const router = express.Router();

//Middlewares




router.get('/', getPost)

router.post('/', createPost)

//Update post
router.put('/:id', updatePost)

//Delete Post
router.delete('/:id', deletePost)


router.get('/:id', (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.id === id)
    if (!post) {
        const error = new Error('Post not found');
        error.status = 404
        return next(error)
    }
    res.status(200).send(post)
});

export default router;