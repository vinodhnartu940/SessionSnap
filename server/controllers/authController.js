const User = require("../models/User");
const { v4: uuidv4 } = require("uuid");
const { generateDeviceHash } = require("../utils/deviceUtils");
const {
  generateAccesstoken,
  refreshTokenSign,
  verifyAccessToken,
} = require("../utils/jwtUtils");
const bcrypt = require("bcrypt");
const RefreshToken = require("../models/RefreshToken");
const { sendSuccess, sendError } = require("../helpers/responseHelper");

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: "Invalid credentials" });

  const tokenId = uuidv4();

  const deviceHash = generateDeviceHash(req.headers["user-agent"], req.ip);

  const accessToken = generateAccesstoken(user._id, user.email);
  const refreshToken = refreshTokenSign(user._id, tokenId);

  await RefreshToken.create({
    tokenId: tokenId,
    deviceHash: deviceHash,
    ip: req.ip,
    userId: user._id,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.json({
    status: true,
    message: "Logging successful",
    accessToken,
    user: {
      fullName: user.fullName,
      email: user.email,
    },
  });
};

exports.refreshToken = async (req, res) => {
  const { refreshToken } = req.cookies;
  if (!refreshToken) return res.status(401).json({ error: "No token" });
  const payload = verifyAccessToken(refreshToken);

  const tokenDoc = await RefreshToken.findOne({ tokenId: payload.tokenId });
  if (!tokenDoc) return res.status(401).json({ error: "Invalid token" });

  const requestDeviceHash = generateDeviceHash(
    req.headers["user-agent"],
    req.ip
  );

  if (tokenDoc.deviceHash !== requestDeviceHash || tokenDoc.ip !== req.ip) {
    await RefreshToken.deleteOne({ tokenId: payload.tokenId });
    return res.status(401).json({ error: "Device/IP mismatch" });
  }

  await RefreshToken.deleteOne({ tokenId: payload.tokenId });

  const newTokenId = uuidv4();
  const newRefreshToken = refreshTokenSign(payload.userId, newTokenId);

  await RefreshToken.create({
    userId: payload.userId,
    tokenId: newTokenId,
    deviceHash: requestDeviceHash,
    ip: req.ip,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  res.cookie("refreshToken", newRefreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return res.json({ accessToken: newAccessToken });
};

exports.forgotPasswordController = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (user) {
    //need to update the password with encrpted
    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();
    sendSuccess(res, "Password updated successfully!");
  } else {
    sendError(res, "User not exists!");
  }
};

exports.userExists = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (user) {
    sendSuccess(res, "User exists!", user.email);
  } else {
    sendError(res, "User not exists!");
  }
};
