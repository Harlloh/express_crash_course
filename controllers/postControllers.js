let posts = [
    { id: 1, title: 'Post 1' },
    { id: 2, title: 'Post 2' },
    { id: 3, title: 'Post 3' },
]

//@desc GET all post
//@route GET /api/posts
export const getPost = (req, res, next) => {
    const limit = parseInt(req.query.limit);

    if (!isNaN(limit) && limit > 0) {
        res.status(203).json(posts.slice(0, limit));
        return
    }
    res.status(200).json(posts)

}


//@desc GET single post
//@route GET /api/posts/:id
export const getPostById = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.id === id)
    if (!post) {
        const error = new Error('Post not found');
        error.status = 404
        return next(error)
    }
    res.status(200).send(post)
}



//@desc POST single post
//@route POST /api/posts/:id

export const createPost = (req, res) => {
    console.log(req?.body);
    const newPost = {
        id: posts.length + 1,
        title: req?.body.title
    }
    if (!newPost.title) {
        res.status(400).json({ msg: "Please include a title" });
        return
    }
    posts.push(newPost)
    res.status(201).json(posts)
}


//@desc UPDATE single post
//@route UPDATe /api/posts/:id
export const updatePost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((item) => item.id == id)

    if (!post) {
        const error = new Error(`No Post with the id ${id} found`);
        error.status = 404;
        return next(error)
    }
    post.title = req.body.title

    res.status(200).json(posts)
}

//@desc DELETE single post
//@route DELETE /api/posts/:id

export const deletePost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((item) => item.id == id)

    if (!post) {
        const error = new Error(`No Post with the id ${id} found`);
        error.status = 404;
        return next(error)
    }
    posts = posts.filter((item) => item.id !== id)
    res.status(200).json(posts)
}