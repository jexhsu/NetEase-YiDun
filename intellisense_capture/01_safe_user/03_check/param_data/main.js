const { generateM, curEncryptedTraces } = require("./sub_m/m");
const generateP = require("./sub_p/p");
const generateEXT = require("./sub_ext/ext");
const mouseDataArray = require("../common/collectedMouseData");

module.exports = function (token) {
    const index = Math.floor(Math.random() * mouseDataArray.length);
    return JSON.stringify({
        d: "",
        m: generateM(token, index),
        p: generateP(token, index),
        ext: generateEXT(token, curEncryptedTraces)
    });
};
