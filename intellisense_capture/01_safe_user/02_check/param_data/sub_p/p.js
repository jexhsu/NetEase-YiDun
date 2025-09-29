const encrypt = require("../../common/encypt");
const encodeWithKeyMaterial = require("../../common/encodeWithKeyMaterial");
const traceDataList = require("./traceData"); // 导入采集数据

module.exports = function generateP(token) {
    const randomTrace = traceDataList[Math.floor(Math.random() * traceDataList.length)];
    const currentTime = Date.now();
    const beginTime = currentTime - (Math.floor(Math.random() * 301) + 300); // 随机 300~600 毫秒

    const relativeX = randomTrace[0] - randomTrace[2];
    const relativeY = randomTrace[1] - randomTrace[3];
    const timeOffset = currentTime - beginTime;
    const isTrustedFlag = 1;

    return encodeWithKeyMaterial(
        encrypt(token, [relativeX, relativeY, timeOffset, isTrustedFlag].join(''))
    );
};
