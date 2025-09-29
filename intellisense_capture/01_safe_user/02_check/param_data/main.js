const { generateM, curEncryptedTraces } = require("./sub_m/m");
const generateP = require("./sub_p/p");
const generateEXT = require("./sub_ext/ext");

// 示例 token（来源：https://c.dun.163.com/api/v3/get）
const token = "0480339101364a178e164d57d00afa21";

module.exports = JSON.stringify({
    d: '',
    m: generateM(token),
    p: generateP(token),
    ext: generateEXT(token, curEncryptedTraces)
});
