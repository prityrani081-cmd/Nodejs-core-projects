const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 3000;

//Create Server
const server = http.createServer((req, res) => {
  const filepath = path.join(
    __dirname,
    req.url === "/" ? "index.html" : req.url,
  );
  // path.join() :eti diff os model onujayi slesh ba separatior maintain kore.
  //__dirname : eti jei js file run hocche setar exact file er folder path dey

  const extName = path.extname(filepath).toLocaleLowerCase();
  //path : library(Build in module)
  //filepath : amar banano path variable

  let mimeTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".png": "image/png",
  };

  const contentType = mimeTypes[extName] || "application/octet-stream";
  //application/octet-stream : ধরলাম Project-এ note.pdf File আছে,
  // কিন্তু mimeTypes Object-এ ".pdf" Key নেই।
  // তখন fs.readFile() File ঠিকই খুঁজে পাবে এবং Buffer হিসেবে Read করবে,
  // তাই কোনো 404 বা 500 Error হবে না।
  //
  // কিন্তু mimeTypes[".pdf"] undefined হওয়ায়
  // Content-Type হবে "application/octet-stream"।
  //// Browser File-এর আসল Type বুঝতে পারবে না,
  // তাই সাধারণত এটিকে Binary Data ধরে Download করার Option দেবে।

  fs.readFile(filepath, (err, content) => {
    //error part
    //err.code : এখানে code value টি node.js নিজে create করে,যখন file খুঁজে পাও্যা যায়না তখন node.js error obj create করে যেখানে err.code = 'ENOENT'

    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("404 : File not found");

        //res.writeHead : browser এর জন্য, বুঝে নেয় যে 404 মানে ফাইল পাইনি, আউটপুট দেখাতে হবে html এ, তাই "Content-Type": "text/html"
        // res.end() Response Body Browser-এ পাঠায় এবং Response শেষ করে।
      } else {
        res.writeHead(500);
        res.end(`Server Error : ${err.code}`);
      }
    }

    //content Part
    else {
      res.writeHead(200, { "Content-Type": contentType });
      //content-Type : fixed HTTP Header Name
      //contentType : text-html,আমার বানানো variable থেকে আসা value
      res.end(content, "utf-8");
    }
  });
});
server.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
