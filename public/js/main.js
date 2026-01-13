const output = document.querySelector('#output')
const getPostBtn = document.querySelector('#get-post-btn')
const form = document.querySelector('#add-post-form')

//Event Listener
getPostBtn.addEventListener('click', showPost);
form.addEventListener('submit', addPost);


//Get and show post
async function showPost() {
    try {
        const res = await fetch('http://localhost:8000/api/posts');
        if (!res.ok) {
            throw new Error('Network response was not ok');
        }
        const posts = await res.json();
        output.innerHTML = '';
        posts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.textContent = post.title;
            output.appendChild(postElement);
        })
    } catch (error) {
        console.log('Error fetching post: ', error);
    }
}


async function addPost(e) {
    e.preventDefault()
    const formData = new FormData(this)
    const title = formData.get('title')
    try {
        const res = await fetch('http://localhost:8000/api/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title })
        });
        if (!res.ok) {
            throw new Error('An Error occured with the request')
        }
        const newPost = await res.json();

        const postEl = document.createElement('div')
        postEl.textContent = newPost.title;
        output.appendChild(postEl)

        showPost();
    } catch (error) {
        console.log(error);
    }
}
