/**
 * This module helps you handle data efficiently, 
 * especially when the data is too large to load all at once, 
 * like reading a big text file or downloading a large video.
 * 
 * Instead of waiting to read or write all the data before doing anything,
 *  streams process chunks of data as they arrive, similar to how you can start watching a YouTube video
 *  before the whole video finishes loading.
*/

//Types Of streams in Node.js:
//1. Readable streams: These streams let you read data from a source, like reading a file or receiving data from a network request.
//2. Writable streams: These streams let you write data to a destination, like saving data to a file or sending data over a network.
//3. Duplex streams: These streams can both read and write data, like a TCP socket that can send and receive data simultaneously.
//4. Transform streams: These streams are a special type of duplex stream that can modify or transform the data as it passes through, like compressing or encrypting data.

const { Readable, Writable, Transform } = require('stream');
const fs = require('fs');
const path = require('path');
//Using Built-In File Streams
/**
 * Most of the time, you don't need to create custom stream classes yourself.
 * For everyday file operations, built-in methods like fs.createReadStream() and f
 * s.createWriteStream() are usually all you need.
 */
//These two methods take the path of the file to read or write.
//This means you also need the fs and path modules to implement streaming on many occasions.
//Reading Data With a Readable Stream [text/input.txt]
const inputFilePath = path.join(__dirname, 'text', 'input.txt');
const readableStream = fs.createReadStream(inputFilePath, { encoding: 'utf8' });
readableStream.on('data', (chunk) => {
  console.log('Received chunk:', chunk);
});

readableStream.on('end', () => {
  console.log('Finished reading the file.');
});

readableStream.on('error', (err) => {
  console.error('Error reading the file:', err);
});


//Writing Data With a Writable Stream
const outputFilePath = path.join(__dirname, 'text', 'output.txt');
const writableStream = fs.createWriteStream(outputFilePath, { encoding: 'utf8' });
//we will write the data from the input.txt file to the output.txt file using the writable stream.
readableStream.on('data', (chunk) => {
  writableStream.write(chunk);
});

readableStream.on('end', () => {
  writableStream.end();
  console.log('Finished writing to the file.');
});

writableStream.on('error', (err) => {
  console.error('Error writing to the file:', err);
});


const inputFile = path.join(__dirname, 'text', 'input2.txt');
const outFile = path.join(__dirname, 'text', 'output2.txt');

const readStream = fs.createReadStream(inputFile);
const writeStream = fs.createWriteStream(outFile);
readStream.pipe(writeStream);
writeStream.on('finish',()=>
{
    console.log("Write Stream finished");
});
writeStream.on("error",(err)=>
{
    console.error("Error writing to file: ",err);
})