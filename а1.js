function postsort(url) {
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Error");
            }
            return response.json();
        })
        .then(posts => {
            return posts.sort((a, b) => a.title.length - b.title.length);
        });
}


postsort('https://jsonplaceholder.typicode.com/posts')
    .then(sortedPosts => {
        console.log('Sorts posts:');
        console.log(sortedPosts);
    })
    .catch(() => {
        console.error("Error");
    });