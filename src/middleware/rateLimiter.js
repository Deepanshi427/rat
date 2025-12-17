const rateLimitStore = new Map();

const rateLimiter = (limit, windowMs) => {
  return (req, res, next) => {
    const ip = req.ip;
    const currentTime = Date.now();

    if (!rateLimitStore.has(ip)) {
      rateLimitStore.set(ip, {
        count: 1,
        startTime: currentTime
      });
      return next();
    }

    const requestData = rateLimitStore.get(ip);

    if (currentTime - requestData.startTime < windowMs) {
      if (requestData.count >= limit) {
        return res.status(429).json({
          success: false,
          message: "Too many requests. Please slow down."
        });
      }

      requestData.count += 1;
      rateLimitStore.set(ip, requestData);
      return next();
    }

    // Reset window
    rateLimitStore.set(ip, {
      count: 1,
      startTime: currentTime
    });

    next();
  };
};

module.exports = rateLimiter;
