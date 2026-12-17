function time() {
  return new Date().toLocaleTimeString();
}

const logger = {
  info(message) {
    console.log(`[${time()}] INFO  ${message}`);
  },
  warn(message) {
    console.warn(`[${time()}] WARN  ${message}`);
  },
  error(message) {
    console.error(`[${time()}] ERROR ${message}`);
  },
};

module.exports = { logger };
