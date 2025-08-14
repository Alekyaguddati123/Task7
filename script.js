const userContainer = document.getElementById("user-container");
const reloadBtn = document.getElementById("reloadBtn");

function fetchUsers() {
  userContainer.innerHTML = "<p>Loading...</p>";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => {
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    })
    .then(users => {
      userContainer.innerHTML = "";
      users.forEach(user => {
        const card = document.createElement("div");
        card.classList.add("user-card");
        card.innerHTML = `
          <h3>${user.name}</h3>
          <p>Email: ${user.email}</p>
          <p>Address: ${user.address.street}, ${user.address.city}</p>
        `;
        userContainer.appendChild(card);
      });
    })
    .catch(error => {
      userContainer.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
    });
}

// Initial fetch
fetchUsers();

// Reload button handler
reloadBtn.addEventListener("click", fetchUsers);
