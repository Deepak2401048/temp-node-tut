const path = require('path')

// 1. Returns the platform-specific separator (/ for Mac/Linux, \ for Windows)
console.log(path.sep)

// 2. Joins path segments together and normalizes the result
const filePath = path.join('/content/', 'subfolder', 'test.txt')
console.log(filePath)

// 3. Extracts the final part of a path (the filename)
const base = path.basename(filePath)
console.log(base)

// 4. Resolves a sequence of paths into an absolute path
// __dirname is a global variable pointing to the current folder
const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt')
console.log(absolute)