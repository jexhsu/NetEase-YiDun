
// 将值规范化到有符号字节范围 [-128, 127]
function normalizeToSignedByte(val) {
    if (val < -128) {
        return normalizeToSignedByte(256 + val);
    } else if (val > 127) {
        return normalizeToSignedByte(val - 256);
    }
    return val;
}

// 将字符串转为字节数组（先做 URI 编码再逐字解析）
function stringToByteArray(str) {
    str = encodeURIComponent(str);
    const bytes = [];
    for (let i = 0;i < str.length;i++) {
        if (str.charAt(i) === "%") {
            if (i + 2 < str.length) {
                const hex = str.charAt(++i) + str.charAt(++i);
                const val = parseInt(hex, 16);
                bytes.push(normalizeToSignedByte(val));
            }
        } else {
            bytes.push(str.charCodeAt(i));
        }
    }
    return bytes;
}

// XOR 两个字节（均保证在有符号字节范围内）
function xorSignedByte(a, b) {
    return normalizeToSignedByte(
        normalizeToSignedByte(a) ^ normalizeToSignedByte(b)
    );
}

// 对两个字节数组做循环异或
function xorByteArrays(arr1 = [], arr2 = []) {
    const result = [];
    const keyLen = arr2.length;
    for (let i = 0;i < arr1.length;i++) {
        result[i] = xorSignedByte(arr1[i], arr2[i % keyLen]);
    }
    return result;
}

// 将 1~3 字节转为 4 个编码字符（Base64 类似逻辑）
function encode3BytesTo4Chars(bytes, alphabet, paddingChar) {
    let b1, b2, b3;
    const chars = [];
    switch (bytes.length) {
        case 1:
            b1 = bytes[0];
            b2 = b3 = 0;
            chars.push(
                alphabet[b1 >>> 2 & 0x3f],
                alphabet[(b1 << 4 & 0x30) + (b2 >>> 4 & 0xf)],
                paddingChar,
                paddingChar
            );
            break;
        case 2:
            b1 = bytes[0];
            b2 = bytes[1];
            b3 = 0;
            chars.push(
                alphabet[b1 >>> 2 & 0x3f],
                alphabet[(b1 << 4 & 0x30) + (b2 >>> 4 & 0xf)],
                alphabet[(b2 << 2 & 0x3c) + (b3 >>> 6 & 0x3)],
                paddingChar
            );
            break;
        case 3:
            b1 = bytes[0];
            b2 = bytes[1];
            b3 = bytes[2];
            chars.push(
                alphabet[b1 >>> 2 & 0x3f],
                alphabet[(b1 << 4 & 0x30) + (b2 >>> 4 & 0xf)],
                alphabet[(b2 << 2 & 0x3c) + (b3 >>> 6 & 0x3)],
                alphabet[b3 & 0x3f]
            );
            break;
        default:
            return '';
    }
    return chars.join('');
}

// 将任意字节数组转为编码字符串
function encodeBytes(bytes, alphabet, paddingChar) {
    if (!bytes || bytes.length === 0) return '';
    try {
        const result = [];
        for (let i = 0;i < bytes.length;) {
            if (i + 3 <= bytes.length) {
                const chunk = bytes.slice(i, i + 3);
                result.push(encode3BytesTo4Chars(chunk, alphabet, paddingChar));
                i += 3;
            } else {
                const chunk = bytes.slice(i);
                result.push(encode3BytesTo4Chars(chunk, alphabet, paddingChar));
                break;
            }
        }
        return result.join('');
    } catch {
        return '';
    }
}

// 使用自定义字符表和填充符做编码
function customBase64Encode(bytes) {
    const alphabet = [
        'i', '/', 'x', '1', 'X', 'g', 'U', '0', 'z', '7', 'k', '8', 'N', '+', 'l', 'C',
        'p', 'O', 'n', 'P', 'r', 'v', '6', '\\', 'q', 'u', '2', 'G', 'j', '9', 'H', 'R',
        'c', 'w', 'T', 'Y', 'Z', '4', 'b', 'f', 'S', 'J', 'B', 'h', 'a', 'W', 's', 't',
        'A', 'e', 'o', 'M', 'I', 'E', 'Q', '5', 'm', 'D', 'd', 'V', 'F', 'L', 'K', 'y'
    ];
    const paddingChar = '3';
    return encodeBytes(bytes, alphabet, paddingChar);
}

// 主函数：将两个字符串异或并做编码
function encrypt(inputStr, keyStr) {
    const keyBytes = stringToByteArray(keyStr);
    const inputBytes = stringToByteArray(inputStr);
    const xorResult = xorByteArrays(keyBytes, inputBytes);
    return customBase64Encode(xorResult);
}

module.exports = encrypt


