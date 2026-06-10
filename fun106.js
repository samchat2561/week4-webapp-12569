const greet = (name = "John") => { 
    return `Hello, ${name}!`;
}

console.log(greet());// Output: Hello, John!
console.log(greet("Alice"));// Output: Hello, Alice!