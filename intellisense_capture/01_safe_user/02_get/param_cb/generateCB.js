const encodeWithKeyMaterial = require("../common/encodeWithKeyMaterial");
const generateRandomString = require("./generateRandomString");


module.exports = function generateCB() {
    const code = "vfnv46";
    const positions = [1, 10, 12, 13, 26, 31];
    let base = generateRandomString(32).split('');

    positions.forEach((pos, i) => {
        if (pos >= 0 && pos < base.length) base[pos] = code.charAt(i);
    });

    return encodeWithKeyMaterial(base.join(''));
}
