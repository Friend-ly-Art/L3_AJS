async function todossort(url) {
    try {
        const link = await fetch(url);

        const todoss = await link.json();
        const arr = [];
        for(let i = 0; i < todoss.length; ++i) {
            if(todoss[i].completed == false) arr.push(todoss[i]);
        }
        return arr;
    }catch {
        throw new Error("Error");
    }
}


(async() => {
    try {
        const todos = await todossort("https://jsonplaceholder.typicode.com/todos");

    console.log("falsy status");
    console.log(todos);
    }catch {
        console.log("Error");
    }
})();