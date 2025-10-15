function commsort(url) {
    return fetch(url)
    .then(response=> {
        if(!response.ok) {
            throw new Error("Error");
        }
        return response.json();
    })
    .then(comments => {
        return comments.sort((a, b) => {
            if(a.name > b.name) return 1;
            if(a.name < b.name) return -1;
            else return 0;
        })
    })
}


commsort('https://jsonplaceholder.typicode.com/comments')
.then(comments => {
    console.log("Comments:");
    console.log(comments);
})
.catch(()=> {
    console.log("Error");
})