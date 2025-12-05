document.getElementById("saveUser").addEventListener("click", saveUser);

function saveUser() {
    const userName = document.getElementById("userName").value.trim();
    const age = Number(document.getElementById("age").value);
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!userName || !age || !email || !password) {
        alert("Boş göndərmək olmaz!");
        return;
    }

    if (age < 12) {
        alert("Yaş 12-dən kiçik ola bilməz!");
        return;
    }

    fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName, age, email, password })
    })
    .then(res => res.json())
    .then(() => {
        alert("User yaradıldı!");
        getUsers();
    });
}
function getUsers() {
    fetch("http://localhost:3000/users")
        .then(res => res.json())
        .then(data => {
            let html = "";

            data.forEach(user => {
                html += `
                    <div class="card">
                        <h3>${user.userName}</h3>
                        <p>Age: ${user.age}</p>
                        <p>Email: ${user.email}</p>
                    </div>
                `;
            });

            document.getElementById("userCards").innerHTML = html;
        });
}

getUsers();function getPosts() {
    fetch("http://localhost:3000/posts")
        .then(res => res.json())
        .then(posts => {
            let html = "";

            posts.forEach(post => {
                html += `
                    <div class="card">
                        <img src="${post.image}" width="200">
                        <h3>${post.title}</h3>
                        <p>${post.description}</p>
                    </div>
                `;
            });

            document.getElementById("postCards").innerHTML = html;
        });
}

getPosts();

document.getElementById("savePost").addEventListener("click", savePost);

function savePost() {
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const image = document.getElementById("image").value.trim();

    if (!title || !description || !image) {
        alert("Boş göndərilə bilməz!");
        return;
    }

    fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, image })
    })
    .then(res => res.json())
    .then(() => {
        alert("Post yaradıldı!");
        getPosts();
    });
}
function getPosts() {
    fetch("http://localhost:3000/posts")
        .then(res => res.json())
        .then(posts => {
            let html = "";

            posts.forEach(post => {
                html += `
                    <div class="card">
                        <img src="${post.image}" width="200">
                        <h3>${post.title}</h3>
                        <p>${post.description}</p>
                    </div>
                `;
            });

            document.getElementById("postCards").innerHTML = html;
        });
}

getPosts();
