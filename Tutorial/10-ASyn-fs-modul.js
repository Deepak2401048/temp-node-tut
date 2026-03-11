const { readFile, writeFile } = require('fs');

// Start reading the first file
readFile('./Tutorial /content/first.txt', 'utf8', (err, result) => {
  if (err) {
    console.log(err);
    return;
  }
  const first = result;

  // Start reading the second file inside the first callback
  readFile('./Tutorial/content/second.txt', 'utf8', (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    const second = result;

    // Now write the result to a new file
    writeFile(
      './Tutorial/content/result-async.txt',
      `Here is the result : ${first}, ${second}`,
      (err, result) => {
        if (err) {
          console.log(err);
          return;
        }
        console.log('Task completed successfully!');
      }
    );
  });
});

console.log('Starting next task...');