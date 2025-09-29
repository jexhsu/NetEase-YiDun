const encrypt = require("../../common/encypt");
const sampleArray = require("./sample");
const encodeWithKeyMaterial = require("../../common/encodeWithKeyMaterial");
const traceDataList = require("./traceData");

let curEncryptedTraces = [];

function generateM(token) {
    // 随机选一条 traceData 并加密每条
    curEncryptedTraces = traceDataList[Math.floor(Math.random() * traceDataList.length)]
        .map(trace => encrypt(token, trace));

    // 抽样并编码
    return encodeWithKeyMaterial(sampleArray(curEncryptedTraces).join(':'));
}

module.exports = { generateM, curEncryptedTraces };
