const multer = require("multer");
const firebaseStorage = require("multer-firebase-storage");
const firebase = require("./firebase.config");
const serviceAccount = require("../drive-1a5c7-firebase-adminsdk-fbsvc-97adf22b1b.json");

const storage = firebaseStorage({
  credentials: firebase.credential.cert(serviceAccount),
  bucketName: "drive-1a5c7.appspot.com",
});

const upload = multer({
  storage: storage,
});

module.exports = upload;
