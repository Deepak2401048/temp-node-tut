const start = Date.now();

// Set a timer for 10ms
setTimeout(() => {
  console.log(`Timer executed after ${Date.now() - start}ms`);

}, 10);

// A heavy synchronous loop that takes 500ms
console.log("Starting heavy work...");
while (Date.now() - start < 500) {
  // Doing nothing, just blocking the thread
}
const mid=Date.now();
console.log("Main script finished.");