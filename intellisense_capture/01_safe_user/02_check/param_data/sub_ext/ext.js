const encrypt = require("../../common/encypt");
const encodeWithKeyMaterial = require("../../common/encodeWithKeyMaterial");

module.exports = function generateEXT(token, curEncryptedTraces) {
    const key = '1,' + curEncryptedTraces.length;
    return encodeWithKeyMaterial(encrypt(token, key), key);
};
