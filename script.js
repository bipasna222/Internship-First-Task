const apiUrl = "https://jsonplaceholder.typicode.com/users";

const allUsersList = document.getElementById("allUsers");

const filteredUsersList = document.getElementById("filteredUsers");

const foundUser = document.getElementById("foundUser");

const userNamesList = document.getElementById("userNames");

const firstFiveUsersList = document.getElementById("firstFiveUsers");

const newUsersList = document.getElementById("newUsers");


async function getUsers() {
    const response = await fetch(apiUrl);

    const users = await response.json();

    console.log(users);

    const filteredUsers = users.filter(function (user) {  //filter method
        return user.id > 5;
    });

    const userNames = users.map(function (user) {     // map method 
        return user.name;
    });

    const user = users.find(function (user) {      // find method
        return user.id === 3;
    });

    const firstFiveUsers = users.slice(0, 5);   // slice method

    const firstUsers = users.slice(0, 3);

    const lastUsers = users.slice(8, 10);

    const newUsers = firstUsers.concat(lastUsers);   // concat method

    firstFiveUsers.forEach(function (user) {
        const listItem = document.createElement("li");

        listItem.textContent = user.name;

        firstFiveUsersList.appendChild(listItem);
    });

    newUsers.forEach(function (user) {
        const listItem = document.createElement("li");

        listItem.textContent = user.name;

        newUsersList.appendChild(listItem);
    });

    users.forEach(function (user) {
        const listItem = document.createElement("li");

        listItem.textContent = user.name;

        allUsersList.appendChild(listItem);
    });

    filteredUsers.forEach(function (user) {
        const listItem = document.createElement("li");

        listItem.textContent = user.name;

        filteredUsersList.appendChild(listItem);
    });

    const listItem = document.createElement("li");

    listItem.textContent = user.name;

    foundUser.appendChild(listItem);

    userNames.forEach(function (name) {
        const listItem = document.createElement("li");

        listItem.textContent = name;

        userNamesList.appendChild(listItem);
    });



    console.log(filteredUsers);
    console.log(userNames);
    console.log(user);
    console.log(firstFiveUsers);
    console.log(firstUsers);
    console.log(lastUsers);
    console.log(newUsers);
}

getUsers();