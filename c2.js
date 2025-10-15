async function commsort(url) {
    try {
        const link = await fetch(url);
        if(!link.ok) throw new Error("Error");

        const comments = await link.json();
        return comments.sort((a, b) => {
             if(a.name > b.name) return 1;
            if(a.name < b.name) return -1;
            else return 0;
        })
    }
    catch {
        throw new Error("Error");
    }
}

(async ()=> {
    try {
        const comments = await commsort("https://jsonplaceholder.typicode.com/comments")
        
        console.log("Comments: ");
        console.log(comments);
    }catch {
        console.log("Error");
    }
})();