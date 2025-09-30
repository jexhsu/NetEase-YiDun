// ------------------------
// 自定义 Base64-like 编码
// ------------------------

// 自定义字符表
const CUSTOM_BASE64_CHARS = 'MB.CfHUzEeJpsuGkgNwhqiSaI4Fd9L6jYKZAxn1/Vml0c5rbXRP+8tD3QTO2vWyo';
// 填充符
const PADDING_CHAR = '7';

/**
 * 将 1~3 个字节数组编码为 4 个字符
 * @param {number[]} bytes
 * @param {string[]} charTable
 * @param {string} padding
 * @returns {string}
 */
function encodeBlock(bytes, charTable, padding) {
    let output = [];
    let b1 = bytes[0], b2 = bytes[1] || 0, b3 = bytes[2] || 0;

    switch (bytes.length) {
        case 1:
            output.push(
                charTable[b1 >>> 2 & 0x3f],
                charTable[((b1 << 4) & 0x30) | (0 >>> 4 & 0xf)],
                padding,
                padding
            );
            break;
        case 2:
            output.push(
                charTable[b1 >>> 2 & 0x3f],
                charTable[((b1 << 4) & 0x30) | (b2 >>> 4 & 0xf)],
                charTable[((b2 << 2) & 0x3c) | (0 >>> 6 & 0x3)],
                padding
            );
            break;
        case 3:
            output.push(
                charTable[b1 >>> 2 & 0x3f],
                charTable[((b1 << 4) & 0x30) | (b2 >>> 4 & 0xf)],
                charTable[((b2 << 2) & 0x3c) | (b3 >>> 6 & 0x3)],
                charTable[b3 & 0x3f]
            );
            break;
    }

    return output.join('');
}

/**
 * 对整个数组进行编码
 * @param {number[]} input
 * @param {string} charTable
 * @param {string|number} padding
 * @returns {string}
 */
module.exports = function customBase64Encode(input, charTable = CUSTOM_BASE64_CHARS, padding = PADDING_CHAR) {
    if (!input || input.length === 0) return '';
    let output = [];

    for (let i = 0;i < input.length;) {
        let slice = input.slice(i, i + 3);
        output.push(encodeBlock(slice, charTable.split(''), padding));
        i += 3;
    }

    return output.join('');
}