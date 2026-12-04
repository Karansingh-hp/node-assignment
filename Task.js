//  Create a Basic HTTP Server (4 Marks)
// Create a Node.js server using the HTTP module.


// const http = require('http')


// const server = http. createServer((req,res)=>{
// if(req.url==="/"){

//  console.log("Welcome to Node.js Server")
//     res.end( "Welcome to Node.js Server")
// }


// })
// server.listen(8008);






// Q2. Create Multiple Routes (4 Marks)
// Create a server with the following routes:


// const route = http.createServer((req,res)=>{

// if( req.url === "/home"){
//    res.end('Welcome to Home Page')
// }
// if( req.url === "/about"){
//    res.end('about This is About Page')
// }
// if( req.url === "/services"){
//    res.end('services Our Services')
// }
// if( req.url === "/contact"){
//    res.end('contact Contact Us')
// }


// })
// route.listen(8007);






// Q3. Read an HTML File (4 Marks)

// Create an index.html file and read it using fs.readFile().

// const fs = require('fs')
// const http = require('http')
// const server=http.createServer((req,res)=>{

// fs.readFile('index.html','utf-8',(err,data)=>{

// if(err){
   
//     res.end('Error: HTML file not found');
         
// }
// if(data){

// res.end(data)
// }
// })



// })
// server.listen(4000)




// Q4. Create and Write a File (4 Marks)

// Use fs.writeFile() to create a file named student.txt.



// const fs = require('fs');

// const data = `Student Name: Amit
// Course: Node.js
// Duration: 3 Months`;

// fs.writeFile('student.txt', data, (err) => {

//     if (err) {
//         console.log('Error creating file:', err);
//     } else {
//         console.log('File created successfully!');
//     }

// });







// Q5. Read and Display File Data (4 Marks)

// Use fs.readFile() to read student.txt and display its content in the terminal using console.log().


// const fs = require('fs')

// fs.readFile('student.txt','utf-8',(err,data)=>{

//    if(err){
//          console.log('Error reading file:',err);
         
//    }
//    else{
//       console.log(data);
      
//    }
// })





// Q1. Dynamic Routing (5 Marks)

// Create an HTTP server with the following conditions:
// - / should display Home Page.
// - /profile should display User Profile.
// - /dashboard should display Dashboard.
// - Any other URL should display Page Not Found


// const http = require ("http")
// const server = http.createServer((req,res)=>{

//    if(req.url==='/'){
//       res.end('this is home page ')
//    }
//    if(req.url === '/Profile'){
//       res.end('Profile page')
//    }
//    if(req.url ==='/dashboard'){
//       res.end('dashboard pages side')
//    }
// })
// server.listen(5000)








// Q2. Student Registration File (5 Marks)

// Create a Node.js program that:
// - Accepts student name, email, and phone number as predefined variables.
// - Stores the information in students.txt using fs.appendFile().
// - Adds a new student without deleting previous records.
// - Reads the file and displays all student records.


// const fs = require('fs');


// const name = 'karan';
// const email = 'karan@gmail.com';
// const phone = '4544544664';

// const data = `Name: ${name}
// Email: ${email}
// Phone: ${phone}

// `;


// fs.appendFile('students.txt', data, (err) => {

//     if (err) {
//         console.log('Error:', err);
//         return;
//     }

//     console.log('Student added successfully!');

    
//     fs.readFile('students.txt', 'utf8', (err, result) => {

//         if (err) {
//             console.log('Error:', err);
//         } else {
//             console.log('All Student Records:');
//             console.log(result);
//         }

//     });

// });






// Q3. File Management (5 Marks)

// Perform the following operations using the FS module:
// - Create a file named data.txt.
// - Write some text into it.
// - Append additional text.
// - Read the updated file.
// - Rename the file to newData.txt.

// const fs = require('fs');

// fs.writeFile('data.txt', 'Hello, Welcome to Node.js!', (err) => {

//     if (err) {
//         console.log(err);
//         return;
//     }

//     console.log('File created successfully!');

//     fs.appendFile('data.txt', '\nLearning File Management.', (err) => {

//         if (err) {
//             console.log(err);
//             return;
//         }

//         console.log('Text appended successfully!');

        
//         fs.readFile('data.txt', 'utf8', (err, data) => {

//             if (err) {
//                 console.log(err);
//                 return;
//             }

//             console.log('File Content:');
//             console.log(data);

            
//             fs.rename('data.txt', 'newData.txt', (err) => {

//                 if (err) {
//                     console.log(err);
//                 } else {
//                     console.log('File renamed successfully!');
//                 }

//             });

//         });

//     });

// });
