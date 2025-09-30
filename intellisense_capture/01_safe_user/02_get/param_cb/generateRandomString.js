module.exports = function generateRandomString(length, radix) {
    const CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split('');
    const result = [];
    radix = radix || CHARS.length;
    if (length) {
        for (let n = 0;n < length;n++) {
            result[n] = CHARS[Math.floor(Math.random() * radix)];
        }
    } else {
        let r;
        result[8] = result[13] = result[18] = result[23] = '-';
        result[14] = '4';
        for (let n = 0;n < 36;n++) {
            if (!result[n]) {
                r = Math.floor(Math.random() * 16);
                result[n] = CHARS[n === 19 ? (r & 0x3) | 0x8 : r];
            }
        }
    }
    return result.join('');
}