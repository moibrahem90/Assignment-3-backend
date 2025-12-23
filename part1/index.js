// q1
// const fs = require("node:fs")
// const path = require("node:path")
// const filePath = path.resolve("./data.txt")
// const readFileStream = fs.createReadStream(filePath, { encoding: "utf-8",highWaterMark :10 },)
// readFileStream.on("data", (chunk) => {
//     console.log("=================================");
//     console.log({ chunk });
//     console.log("=================================");
// })
// readFileStream.on("error", (error) => {
//     console.log("=================================");
//     console.log(error);
//     readFileStream.read()
//     console.log("=================================");
// })
// ****************************************************************************************************************************
// q2
// const fs = require("node:fs"); 
// const readStream = fs.createReadStream("source.txt",{ encoding: "utf-8"});
// const writeStream = fs.createWriteStream("destination.txt");

// readStream.on("data", chunk => {
//   writeStream.write(chunk);
//   console.log(chunk);
// });

// readStream.on("end", () => {
//   writeStream.end()})
// ****************************************************************************************************************************
// q3
// const fs = require("node:fs")
// const path = require("node:path")
// const filePath = path.resolve("./data.txt")
// const destpath = path.resolve("./destination.txt");
// const destZIPpath = path.resolve("./destination.txt.gz");
// const readFileStream = fs.createReadStream(filePath, { encoding: "utf-8" },)

// const{createGzip}=require("node:zlib")
// const Zip =createGzip()
// const writeStream =fs.createWriteStream(destpath)
// const writeStreamZIP =fs.createWriteStream(destZIPpath)

// readFileStream.pipe(Zip).pipe(writeStreamZIP)
// readFileStream.on("data", chunk => {
//   writeStream.write(chunk);
//   console.log(chunk);
// });
// ****************************************************************************************************************************








