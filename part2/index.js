// const http = require("node:http")
// const { writeFileSync, readFileSync, createReadStream } = require("node:fs")
// const { resolve } = require("node:path")
// const port = 3000
// let users =[]
// const userfile=resolve("./index.json")
//  try {
//  users = JSON.parse(readFileSync( userfile,{encoding:"utf-8"}))
//  } catch (error) {
//  }
// const server = http.createServer((req, res) => {
//         const { method, url } = req
    
//         // **********************************************************************  start add method
//         // q1.
//         if (method == "POST" && url == "/users") {
//         let data = ``
//         req.on("data", (chunk) => {
//             data += chunk
//         })
//         req.on("end", () => {
//             const { Name, Gmail, age } = JSON.parse(data)
//             const userExist = users.find((users) => {
//                 return users.Gmail === Gmail
//             })
//             if (userExist) {
//                 res.writeHead(409, { "content-type": "application/json" }),
//                     res.write(JSON.stringify({ message: "email already exist" }))
//                 return res.end()
//             }
//             users.push({ Name, Gmail, age })
//             writeFileSync(userfile,JSON.stringify(users))
//             res.writeHead(201, { "content-type": "application/json" }),
//             res.write(JSON.stringify({ message: "User added successfully", users }))
//             return res.end()
//         })
//     }
//     // **********************************************************************  end add method
//     // **********************************************************************  start update method
// // q2.
//     if (method == "PATCH" && url == "/users") {
//         let data = ``
//         req.on("data", (chunk) => {
//             data += chunk
//         })
//         req.on("end", () => {
//             const {Gmail, age } = JSON.parse(data)
//             const user = users.find((user) => {
//                 if (user.Gmail == Gmail) {
//                     user.age = age
//                     return user
//                 }
//             })
//             if (!user) {
//                 res.writeHead(404, { "content-type": "application/json" }),
//                     res.write(JSON.stringify({ message: "user not exist" }))
//                 return res.end()
//             } else {
//                 res.writeHead(200, { "content-type": "application/json" }),
//                     res.write(JSON.stringify({ message: "User age updated", user }))
//                 return res.end()
//             }
//         })
//     }
//     // **********************************************************************  end update method

//     // **********************************************************************  start delete method
//     // q3.
//      if (method == "DELETE" && url == "/users") {
//         let data = ``
//         req.on("data", (chunk) => {
//             data += chunk
//         })
//         req.on("end", () => {
//             const { Gmail } = JSON.parse(data)
//             const userIndex = users.findIndex((user) => {
//                 return user.Gmail == Gmail
//             })
//             if (userIndex == -1) {
//                 res.writeHead(404, { "content-type": "application/json" }),
//                     res.write(JSON.stringify({ message: "user not exist" }))
//                 return res.end()

//             } else {
//                 users.splice(users, 1)
//                 res.writeHead(200, { "content-type": "application/json" }),
//                     res.write(JSON.stringify({ message: "Done", users }))
//                 return res.end()
//             }
//         })
//     }
//     // **********************************************************************  end delete method
//     // **********************************************************************  start get method
//     // q4.
//      if (method == "GET" && url == "/users") {

//         res.writeHead(200, { "content-type": "application/json" }),
//             res.write(JSON.stringify({ message: "Done", users }))
//         return res.end()
//     }
//     // **********************************************************************  end get method
//     // **********************************************************************  start get method by id
// // q5.
//  if (method == "GET" && url == "/users") {
//         let data = ``
//         req.on("data", (chunk) => {
//             data += chunk
//         })
//         req.on("end", () => {
//             const {Gmail } = JSON.parse(data)
//            const user = users.find((user) => user.Gmail == Gmail)

//             if (!user) {
//                 res.writeHead(404, { "content-type": "application/json" }),
//                     res.write(JSON.stringify({ message: "user not exist" }))
//                 return res.end()
//             } else {
//                 res.writeHead(200, { "content-type": "application/json" }),
//                     res.write(JSON.stringify({ message: "Done", user }))
//                 return res.end()
//             }
//         })
//     }
// })
//     // **********************************************************************  end get method by id



// server.listen(port, () => {
//     console.log(`server is running on port ${port}`);
// })

// server.on("error", (error) => {
//     console.log(error);
// })

// server.on("close", () => {
//     console.log("server is closed");

// })