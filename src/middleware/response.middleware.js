export const resMiddleware = (req, res, next) => {
  res.success = (message, data = null, sc = 200) => {
    return res.status(sc).json({ status: true, message, data });
  };
  res.error = (message, sc = 500) => {
    return res.status(sc).json({ status: false, message });
  };
  next();
};
