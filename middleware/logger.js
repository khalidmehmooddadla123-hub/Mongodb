

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method    = req.method;
  const url       = req.originalUrl;

  const colors = {
    GET:    "\x1b[32m",
    POST:   "\x1b[34m",
    PUT:    "\x1b[33m",
    DELETE: "\x1b[31m",
    RESET:  "\x1b[0m",
  };

  const color = colors[method] || "\x1b[37m";
  console.log(`${color}[${timestamp}] ${method} ${url}${colors.RESET}`);

  const start = Date.now();
  res.on("finish", () => {
    const ms          = Date.now() - start;
    const statusColor =
      res.statusCode >= 500 ? "\x1b[31m" :
      res.statusCode >= 400 ? "\x1b[33m" : "\x1b[32m";
    console.log(`${statusColor}  ↳ ${res.statusCode} — ${ms}ms${colors.RESET}`);
  });

  next();
};

module.exports = logger;