async function getuser(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Error");
        }

        const array = await response.json();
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
    } catch (error) {
        throw error; 
    }
}

(async () => {
    try {
        const users = await getuser("https://jsonplaceholder.typicode.com/users");
        console.log("Users:");
        console.log(users);
    } catch {
        console.log("Error");
    }
})();