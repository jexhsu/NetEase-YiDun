const encrypt = require("../../common/encypt");
const sampleArray = require("./sample");
const encodeWithKeyMaterial = require("../../common/encodeWithKeyMaterial");
const mouseDataArray = require("../../common/collectedMouseData")

let curEncryptedTraces = []
function generateM(token_from_get, index) {
    const traceObj = mouseDataArray[index];

    curEncryptedTraces = traceObj.trace.map(t => encrypt(token_from_get, t));

    return encodeWithKeyMaterial(sampleArray(curEncryptedTraces).join(':'));
}

module.exports = { generateM, curEncryptedTraces }