// router.js
const { motoGP } = require("./data");

// helper: grouping by country
function groupByCountry(data) {
  // hasil: { "Italy": [obj1, obj2], "UK": [...], ... }
  return data.reduce((acc, item) => {
    const country = item.winner.country || "Unknown";
    if (!acc[country]) acc[country] = [];
    acc[country].push(item);
    return acc;
  }, {});
}

// helper: grouping by winner full name
function groupByName(data) {
  return data.reduce((acc, item) => {
    const name = `${item.winner.firstName} ${item.winner.lastName}`;
    if (!acc[name]) acc[name] = [];
    acc[name].push(item);
    return acc;
  }, {});
}

// handleRequest: (req, res) => void
function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname.replace(/\/+$/, ""); // remove trailing slash
  const method = req.method;

  // Only allow GET (sesuai soal)
  if (method !== "GET") {
    res.writeHead(405, { "Content-Type": "text/plain" });
    res.end("Method Not Allowed");
    return;
  }

  if (pathname === "" || pathname === "/") {
    // route: GET /
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(motoGP, null, 2));
    return;
  }

  if (pathname === "/country") {
    const grouped = groupByCountry(motoGP);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(grouped, null, 2));
    return;
  }

  if (pathname === "/name") {
    const grouped = groupByName(motoGP);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(grouped, null, 2));
    return;
  }

  // selain itu => Bad Request (sesuai soal)
  res.writeHead(400, { "Content-Type": "text/plain" });
  res.end("Bad Request");
}

module.exports = { handleRequest, groupByCountry, groupByName };
