const encrypt = require("./common/encypt");
const encodeWithKeyMaterial = require("../02_get/common/encodeWithKeyMaterial");
const mouseDataArray = require("./common/collectedMouseData")


const SAMPLE_NUM = 50
function sampleArray(arr) {
    const originalLength = arr.length;

    if (originalLength <= SAMPLE_NUM) {
        return arr;
    }

    const sampled = [];
    let sampleIndex = 0;

    for (let i = 0;i < originalLength;i++) {
        if (i >= sampleIndex * (originalLength - 1) / (SAMPLE_NUM - 1)) {
            sampled.push(arr[i]);
            sampleIndex++;
        }
    }

    return sampled;
}

let curEncryptedTraces = []
function generateM(token_from_get, index) {
    const traceObj = mouseDataArray[index];

    curEncryptedTraces = traceObj.trace.map(t => encrypt(token_from_get, t));

    return encodeWithKeyMaterial(sampleArray(curEncryptedTraces).join(':'));
}

module.exports = { generateM, curEncryptedTraces }