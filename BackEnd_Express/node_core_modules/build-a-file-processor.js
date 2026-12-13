// Starter file — add your code here
const fs = require('fs');
const path = require('path');
const fsPromises = require("fs/promises");
const filePath = path.join(__dirname, 'text', 'poem.txt');
//fs.readFileSync reads a file synchronously and returns its contents as a Buffer by default:
const data = fs.readFile(filePath, { encoding: "utf-8" }, (err, data) => {
    console.log(data);
});

async function main() {
    const data = await fsPromises.readFile('text/poem.txt',{encoding:"utf-8"});
    console.log(data);
}
main();

fs.writeFileSync("text/output.txt", "Hello, freeCodeCamp!");
fs.appendFileSync("text/output.txt", "\nSecond line");

//fs.existsSync checks whether a file or directory exists and returns a boolean:
const exists = fs.existsSync("text/output.txt");
console.log(exists);

const entries = fs.readdirSync('assets');
console.log(entries);

let  buf = Buffer.from('Hello, Node!');
console.log(buf);
console.log(buf.toString('hex'));
console.log(buf.toString('base64'));
buf = Buffer.alloc(8, 0xff);
console.log(buf);
//You can decode a base64 string back to readable text by creating a Buffer from the base64 string
//  and then calling .toString('utf8'):
const decoded = Buffer.from("ZnJlZUNvZGVDYW1w", "base64").toString("utf8");
console.log(decoded);