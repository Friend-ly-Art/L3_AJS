function getuser(url) {
    return fetch(url)
        .then(response => {
            if (!response.ok) throw new Error("Error");
            return response.json();
        })
        .then(array => {
            const arr = [];
            for (let i = 0; i < array.length; i++) {
                const user = array[i];
                arr.push({
                    id: user.id,
                    name: user.name,
                    username: user.username,
                    email: user.email,
                    phone: user.phone
                });
            }
            return arr;
        });
}

getuser("https://jsonplaceholder.typicode.com/users")
    .then(users => {
        console.log("Users:");
        console.log(users);
    })
    .catch(() => {
        console.log("Error");
    });