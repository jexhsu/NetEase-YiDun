
function stringToCharCodes(str) {
    return Array.from(str).map(char => char.charCodeAt(0));
}

function normalizeByte(byte) {
    if (byte < -128) {
        return normalizeByte(256 + byte);
    }
    if (byte > 127) {
        return normalizeByte(byte - 256);
    }
    return byte;
}

function xorBytes(a, b) {
    return normalizeByte(normalizeByte(a) ^ normalizeByte(b));
}

function base64EncodeChunk(chunk, alphabet, paddingChar) {
    const [b1, b2, b3] = chunk;
    let encoded = [];

    switch (chunk.length) {
        case 1:
            encoded.push(
                alphabet[b1 >>> 2 & 0x3f],
                alphabet[(b1 << 4 & 0x30) + (0 >>> 4 & 0xf)],
                paddingChar,
                paddingChar
            );
            break;
        case 2:
            encoded.push(
                alphabet[b1 >>> 2 & 0x3f],
                alphabet[(b1 << 4 & 0x30) + (b2 >>> 4 & 0xf)],
                alphabet[(b2 << 2 & 0x3c) + (0 >>> 6 & 0x3)],
                paddingChar
            );
            break;
        case 3:
            encoded.push(
                alphabet[b1 >>> 2 & 0x3f],
                alphabet[(b1 << 4 & 0x30) + (b2 >>> 4 & 0xf)],
                alphabet[(b2 << 2 & 0x3c) + (b3 >>> 6 & 0x3)],
                alphabet[0x3f & b3]
            );
            break;
        default:
            return '';
    }
    return encoded.join('');
}

function customBase64Encode(data, alphabet, paddingChar) {
    if (!data || data.length === 0) return '';

    try {
        const chunks = [];
        let i = 0;

        while (i < data.length) {
            if (i + 3 > data.length) {
                const remaining = data.slice(i);
                chunks.push(base64EncodeChunk(remaining, alphabet, paddingChar));
                break;
            }

            const chunk = data.slice(i, i + 3);
            chunks.push(base64EncodeChunk(chunk, alphabet, paddingChar));
            i += 3;
        }

        return chunks.join('');
    } catch (error) {
        return '';
    }
}

function encodeToCustomBase64(data) {
    const alphabet = [
        'i', '/', 'x', '1', 'X', 'g', 'U', '0', 'z', '7', 'k', '8', 'N', '+', 'l', 'C',
        'p', 'O', 'n', 'P', 'r', 'v', '6', '\\', 'q', 'u', '2', 'G', 'j', '9', 'H', 'R',
        'c', 'w', 'T', 'Y', 'Z', '4', 'b', 'f', 'S', 'J', 'B', 'h', 'a', 'W', 's', 't',
        'A', 'e', 'o', 'M', 'I', 'E', 'Q', '5', 'm', 'D', 'd', 'V', 'F', 'L', 'K', 'y'
    ];
    const paddingChar = '3';

    return customBase64Encode(data, alphabet, paddingChar);
}

function xorArrays(array1, array2) {
    const result = [];
    const keyLength = array2.length;

    for (let i = 0;i < array1.length;i++) {
        result[i] = xorBytes(array1[i], array2[i % keyLength]);
    }

    return result;
}

function encrypt(inputStr, keyStr) {
    const keyBytes = stringToCharCodes(keyStr);
    const inputBytes = stringToCharCodes(inputStr);

    const xoredBytes = xorArrays(keyBytes, inputBytes);
    return encodeToCustomBase64(xoredBytes);
}


module.exports = encrypt


