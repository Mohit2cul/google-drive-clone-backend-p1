const Firebase = require("firebase-admin");
const serviceAccount = require("../drive-1a5c7-firebase-adminsdk-fbsvc-97adf22b1b.json")

const firebase = Firebase.initializeApp({
  credential: Firebase.credential.cert(serviceAccount),
  storageBucket: "drive-1a5c7.appspot.com",
});

module.exports = Firebase;
