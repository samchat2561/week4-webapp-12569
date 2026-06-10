const User = new Function(
    "name",
    "email",
    "password",
    "this.name = name; this.email = email; this.password = password;"
);

const user1 = new User("John Doe", "john.doe@example.com", "password123");

console.log(user1.name); // Output: John Doe
console.log(user1.email); // Output: john.doe@example.com
console.log(user1.password); // Output: password123