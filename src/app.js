const http = require("http");
const url = require("url");
const getUsers = require("./modules/users");

const server = http.createServer((request, response) => {
  const parsedUrl = new URL(request.url, `http://${request.headers.host}`);
  const hello = parsedUrl.searchParams.get("hello");
  const hasUsers = parsedUrl.searchParams.has("users");

  if (hello !== null) {
    if (hello === "") {
      response.statusCode = 400;
      response.statusMessage = "Bad Request";
      response.setHeader("Content-Type", "text/plain");
      response.write("Enter a name");
    } else {
      response.statusCode = 200;
      response.statusMessage = "OK";
      response.setHeader("Content-Type", "text/plain");
      response.write(`Hello, ${hello}`);
    }
    response.end();
    return;
  }

  if (hasUsers) {
    try {
      const usersData = getUsers();
      response.statusCode = 200;
      response.statusMessage = "OK";
      response.setHeader("Content-Type", "application/json");
      response.write(usersData);
    } catch (error) {
      response.statusCode = 500;
      response.statusMessage = "Internal Server Error";
      response.setHeader("Content-Type", "text/plain");
      response.write("");
    }
    response.end();
    return;
  }

  if (parsedUrl.searchParams.toString() === "") {
    response.statusCode = 200;
    response.statusMessage = "OK";
    response.setHeader("Content-Type", "text/plain");
    response.write("Hello, World!");
    response.end();
    return;
  }

  response.statusCode = 500;
  response.statusMessage = "Internal Server Error";
  response.setHeader("Content-Type", "text/plain");
  response.write("");
  response.end();
});

server.listen(3003, "127.0.0.1", () => {
  console.log(`Сервер запущен по адресу http://127.0.0.1:3003`);
});
