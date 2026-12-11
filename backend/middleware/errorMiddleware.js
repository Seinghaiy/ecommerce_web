exports.notFound = (req, res) => res.status(404).json({ message: "Not found" });

exports.errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? "Server error. Check the backend terminal." : err.message });
};

exports.httpError = (status, message) => Object.assign(new Error(message), { status });
