const { sendSuccess } = require("../helpers/responseHelper");
const User = require("../models/User");

exports.getUser = async (req, res) => {
  const userId = req.user._id;
  if (!userId) res.status({ message: "User is not registred!" });

  const user = await User.findOne({ _id: userId });
  sendSuccess(res, "Get Userino", {
    email: user.email,
    fullName: user.fullName,
  });
};
