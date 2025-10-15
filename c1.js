async function postsort(url) {
    try {
        const link = await fetch(url);
        if (!link.ok) {
            throw new Error("Error");
        }

        const PostsThere = await link.json();
        return PostsThere.sort((a, b) => a.title.length - b.title.length);
    } catch {
        throw new Error("Error");
    }
}

(async () => {
    try {
        const posts = await postsort("https://jsonplaceholder.typicode.com/posts");
        console.log("sorts posts: ");
        console.log(posts);
    } catch {
        console.log("Error");
    }
})();
