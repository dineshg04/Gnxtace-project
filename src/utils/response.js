// utils/response.js

exports.sendResponse = (
  res,
  { statusCode = 200, status = "success", data = null,total = 0, message = "" }
) => {
  res.status(statusCode).json({
    status,
    data,
    total,
    message,
  });
};
