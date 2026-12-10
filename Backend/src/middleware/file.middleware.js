const multer = require('multer');

const upload = multer({
    storage : multer.memoryStorage(),
    limits:{
        fileSize: 3 * 1024 * 1024 //3MB
    }
})//puts the file in req.file.

module.exports = upload;