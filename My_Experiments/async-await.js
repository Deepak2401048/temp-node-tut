async function getData() {
  try {
    const response = await fetch('https://www.ibm.com/think/topics/data');
    const data = await response.json(); // Wait for the body to be parsed
    console.log(data);
  } catch (error) {
    console.log("Error happened:", error);
  }
}