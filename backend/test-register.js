const http = require("http");
const data = JSON.stringify({
  username: "testuser",
  email: "testuser@example.com",
  password: "secret123",
});
const options = {
  hostname: "127.0.0.1",
  port: 5000,
  path: "/auth/register",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(data),
  },
};

const req = http.request(options, (res) => {
  console.log("STATUS", res.statusCode);
  let body = "";
  res.on("data", (chunk) => {
    body += chunk;
  });
  res.on("end", () => {
    console.log("BODY", body);
  });
});

req.on("error", (err) => {
  console.error("REQUEST ERROR", err.message);
});

req.write(data);
req.end();
