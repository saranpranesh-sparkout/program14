function logger(req, res, next) {
    console.log(`${req.method} ${req.url} visited`);
    next(); 
}

module.exports = logger;
