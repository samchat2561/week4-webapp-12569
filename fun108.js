const createCounter = () => {
    let count = 0; // Private variable to hold the count
    return {
        increment: () => ++count, // Return the count after incrementing
        decrement: () => --count // Return the count after decrementing
    }
}

const counter = createCounter(); // This will create a new counter
console.log(`COUNTER: ${counter.increment()}`); // Output: 1
console.log(`COUNTER: ${counter.increment()}`); // Output: 2
console.log(`COUNTER: ${counter.increment()}`); // Output: 3
