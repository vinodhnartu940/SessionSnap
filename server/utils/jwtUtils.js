const jwt = require("jsonwebtoken");
const fs = require("fs");
const { ACCESS_TOKEN_EXPIRY, REFRESH_TOKEN_EXPIRY_DAYS } = require("../config");

const privatekey = fs.readFileSync("./keys/private.key", "utf-8");
const publikey = fs.readFileSync("./keys/public.key", "utf-8");

function generateAccesstoken(userId, email) {
  return jwt.sign({ _id: userId, email: email }, privatekey, {
    algorithm: "RS256",
    expiresIn: ACCESS_TOKEN_EXPIRY,
  });
}

function refreshTokenSign(userId, tokenId) {
  return jwt.sign({ userId, tokenId }, privatekey, {
    algorithm: "RS256",
    expiresIn: `${REFRESH_TOKEN_EXPIRY_DAYS}d`,
  });
}

function verifyAccessToken(token) {
  return jwt.verify(token, publikey, { algorithms: ["RS256"] });
}

module.exports = { verifyAccessToken, generateAccesstoken, refreshTokenSign };
