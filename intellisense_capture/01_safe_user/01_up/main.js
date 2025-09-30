const generateD = require("./generateD")
const generateN = require("./generateN")

module.exports = function () {
    return JSON.stringify({
        "p": "YD00192283058223",
        "v": "2.0.10_yanzhengma",
        "vk": "d44593ca",
        "n": generateN(),
        "d": generateD()
    });
}