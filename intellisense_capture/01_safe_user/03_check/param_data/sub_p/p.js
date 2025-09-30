const encrypt = require("../../common/encypt");
const encodeWithKeyMaterial = require("../../common/encodeWithKeyMaterial");
const mouseDataArray = require("../../common/collectedMouseData")

module.exports = function generateP(token, index) {
    const traceObj = mouseDataArray[index];

    const currentTime = Date.now();
    const beginTime = currentTime - (Math.floor(Math.random() * 301) + 300);

    const relativeX = Math.round(traceObj.x - traceObj.left);
    const relativeY = Math.round(traceObj.y - traceObj.top);
    const timeOffset = currentTime - beginTime;
    const isTrustedFlag = 0;

    return encodeWithKeyMaterial(
        encrypt(token, [relativeX, relativeY, timeOffset, isTrustedFlag] + "")
    );
};
