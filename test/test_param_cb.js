const cb = require("../intellisense_capture/01_safe_user/03_check/param_cb/main")
// console.log(cb())
__SEED_KEY__ = "fd6a43ae25f74398b61c03c83be37449"
__ROUND_KEY__ = "037606da0296055c"
__SBOX__ = "a7be3f3933fa8c5fcf86c4b6908b569ba1e26c1a6d7cfbf60ae4b00e074a194dac4b73e7f898541159a39d08183b76eedee3ed341e6685d2357440158394b1ff03a9004cbbb5ca7dcb7f41489a16e03dcc9c71eb3c9796685b1d01b4d56193a6e1f1a2470445c191ae49c5d82765dc82c350f263387a24a502fcbf442e2dddaad0e936d9ea22b89275307b42518fbc3a626ba806d4ecd6d725f50cc8c72fefa4551ccd6fc9b2b7ab954f815c7264c6e51f4eaf99885a79892b1b60a0b3526e57ba5d178d370958847eb9fd28f9ce0bc023f4148a2adfe632126769057043d3bd8eda0df7872629f3809ef05310e83113216afe202c460fc23e789f77d1addb5e"
__BASE64_ALPHABET__ = "MB.CfHUzEeJpsuGkgNwhqiSaI4Fd9L6jYKZAxn1/Vml0c5rbXRP+8tD3QTO2vWyo"
__BASE64_PADDING__ = 7



str = "yv9Td8KsOifjnvZ5LCyhMFngE64XxLr6"


function toSignedByte(val) {
    return val < -128 ? toSignedByte(256 + val)
        : val > 127 ? toSignedByte(val - 256)
            : val;
}
function random4Bytes() {
    const arr = [];
    for (let i = 0;i < 4;i++) {
        arr[i] = toSignedByte(Math.floor(Math.random() * 256));
    }
    return [1, 1, 1, 1];
}

function normalizeToSignedByte(val) {
    return val < -128 ? normalizeToSignedByte(256 + val)
        : val > 127 ? normalizeToSignedByte(val - 256)
            : val;
}
function stringToByteArray(str) {
    str = encodeURIComponent(str);
    const bytes = [];
    for (let i = 0;i < str.length;i++) {
        if (str.charAt(i) === '%' && i + 2 < str.length) {
            bytes.push(parseInt(str.charAt(++i) + str.charAt(++i), 16));
        } else {
            bytes.push(normalizeToSignedByte(str.charCodeAt(i)));
        }
    }
    return bytes;
}

function normalize64(arr) {
    if (!arr.length) return zeroArray(64);
    if (arr.length >= 64) return arr.splice(0, 64);
    const out = [];
    for (let i = 0;i < 64;i++) out[i] = arr[i % arr.length];
    return out;
} function xorByte(a, b) {
    return toSignedByte(toSignedByte(a) ^ toSignedByte(b));
}
function xorArrays(a = [], b = []) {
    const res = [];
    const blen = b.length;
    for (let i = 0;i < a.length;i++) {
        res[i] = xorByte(a[i], b[i % blen]);
    }
    return res;
}


function buildKeyMaterial() {
    const seed = "fd6a43ae25f74398b61c03c83be37449";
    let key = stringToByteArray(seed); // 前面定义的 stringToByteArray
    const salt = random4Bytes();
    key = normalize64(key);
    key = xorArrays(key, normalize64(salt));
    key = normalize64(key);
    return [key, salt];
}


safeDestructure = (function () {
    function takeFromIterator(iterable, limit) {
        const result = [];
        let error, step, done = false;
        try {
            const it = iterable[Symbol.iterator]();
            while (!(done = (step = it.next()).done)) {
                result.push(step.value);
                if (limit && result.length === limit) break;
            }
        } catch (e) {
            error = e;
        } finally {
            try {
                if (!done && iterable.return) iterable.return();
            } finally {
                if (error) throw error;
            }
        }
        return result;
    }

    return function (input, limit) {
        if (Array.isArray(input)) return input;
        if (Symbol.iterator in Object(input)) return takeFromIterator(input, limit);
        throw new TypeError("Invalid attempt to destructure non-iterable instance");
    };
})();


// 整数转字节数组
function intToBytes(num) {
    return [
        toSignedByte((num >>> 24) & 0xff),
        toSignedByte((num >>> 16) & 0xff),
        toSignedByte((num >>> 8) & 0xff),
        toSignedByte(num & 0xff)
    ];
}

// 单字节转十六进制
function byteToHex(b) {
    const hexMap = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'];
    return hexMap[(b >>> 4) & 0xf] + hexMap[b & 0xf];
}

// 字节数组转十六进制字符串
function bytesToHex(arr) {
    return arr.map(byteToHex).join('');
}

// CRC32
function crc32(bytes) {
    const table = (function () {
        let tbl = [];
        for (let i = 0;i < 256;i++) {
            let c = i;
            for (let j = 0;j < 8;j++) {
                c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
            }
            tbl[i] = c >>> 0;
        }
        return tbl;
    })();

    let crc = 0xffffffff;
    for (let i = 0;i < bytes.length;i++) {
        crc = (crc >>> 8) ^ table[(crc ^ bytes[i]) & 0xff];
    }
    return bytesToHex(intToBytes((0xffffffff ^ crc) >>> 0));
}


// 将数组拷贝到目标数组
function copyArray(src, srcStart, dst, dstStart, length) {
    for (let i = 0;i < length;i++) {
        dst[dstStart + i] = src[srcStart + i];
    }
}

// 对输入数组进行填充，长度是 64 的倍数，尾部补 0x00 并追加长度信息
function padArray(input) {
    if (!input.length) return new Array(64).fill(0);

    const padded = [];
    const len = input.length;
    const padLen = (len % 64 <= 60) ? 64 - (len % 64) - 4 : 128 - (len % 64) - 4;

    copyArray(input, 0, padded, 0, len);               // 复制原数组
    for (let i = 0;i < padLen;i++) padded[len + i] = 0x00; // 尾部补 0
    copyArray(intToBytes(len), 0, padded, len + padLen, 4); // 追加长度信息

    return padded;
}



function toArray(input) {
    if (Array.isArray(input)) {
        const copy = new Array(input.length);
        for (let i = 0;i < input.length;i++) {
            copy[i] = input[i];
        }
        return copy;
    }
    return Array.from(input);
}
function chunk64(input) {
    if (!Array.isArray(input) || input.length % 64 !== 0) {
        return [];
    }
    const result = [];
    for (let i = 0;i < input.length;i += 64) {
        result.push(input.slice(i, i + 64));
    }
    return result;
}
// 两字节异或
function xorByte(a, b) {
    return toSignedByte(a ^ b);
}

// 单元素加偏移
function addArrayWithKey(inputArray, keyArray) {
    const result = [];
    const keyLength = keyArray.length;

    for (let i = 0;i < inputArray.length;i++) {
        // 对每个字节加上对应的密钥字节（循环使用密钥）
        result[i] = toSignedByte(inputArray[i] + keyArray[i % keyLength]);
    }

    return result;
}


function quickProcess(input) {
    let data = input;

    // 步骤1: 每个字节异或 (118 + index)
    data = data.map((v, i) => toSignedByte(v ^ (118 + i)));

    // 步骤2: 每个字节加 (-38 - index)  
    data = data.map((v, i) => toSignedByte(v + (-38 - i)));

    // 步骤3: 每个字节加 -106
    data = data.map(v => toSignedByte(v + -106));

    // 步骤4: 每个字节异或 (92 - index)
    data = data.map((v, i) => toSignedByte(v ^ (92 - i)));

    return data;
}

function xorArrays(a = [], b = []) {
    const res = [];
    const blen = b.length;
    for (let i = 0;i < a.length;i++) {
        res[i] = xorByte(a[i], b[i % blen]);
    }
    return res;
}

// 将 2 位十六进制字符串转为字节数组
function hexStringToBytes(hexStr) {
    hexStr = '' + hexStr;
    const bytes = [];
    // 假设 _0x1f8f1d 返回含有 parseInt 的安全对象
    for (let i = 0, j = 0, len = hexStr.length / 2;i < len;i++) {
        const high = parseInt(hexStr.charAt(j++), 16) << 4;
        const low = parseInt(hexStr.charAt(j++), 16);
        bytes[i] = toSignedByte(high + low);
    }
    return bytes;
}
SOME_HEX_TABLE = "a7be3f3933fa8c5fcf86c4b6908b569ba1e26c1a6d7cfbf60ae4b00e074a194dac4b73e7f898541159a39d08183b76eedee3ed341e6685d2357440158394b1ff03a9004cbbb5ca7dcb7f41489a16e03dcc9c71eb3c9796685b1d01b4d56193a6e1f1a2470445c191ae49c5d82765dc82c350f263387a24a502fcbf442e2dddaad0e936d9ea22b89275307b42518fbc3a626ba806d4ecd6d725f50cc8c72fefa4551ccd6fc9b2b7ab954f815c7264c6e51f4eaf99885a79892b1b60a0b3526e57ba5d178d370958847eb9fd28f9ce0bc023f4148a2adfe632126769057043d3bd8eda0df7872629f3809ef05310e83113216afe202c460fc23e789f77d1addb5e"
// 使用映射表对数组进行字节替换
function mapBytesUsingTable(input) {
    const table = hexStringToBytes(SOME_HEX_TABLE); // _0x5bf327 代表预定义的十六进制表
    const lookup = function (byte) {
        return table[(byte >>> 4 & 0xf) * 16 + (byte & 0xf)];
    };
    if (!input.length) return [];
    const output = [];
    for (let i = 0;i < input.length;i++) {
        output[i] = lookup(input[i]);
    }
    return output;
}

function copySubArray(source, sourceStart, target, targetStart, length) {
    const sourceLen = source.length;
    for (let i = 0;i < length;i++) {
        if (sourceStart + i < sourceLen) {
            target[targetStart + i] = source[sourceStart + i];
        }
    }
    return target;
}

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
function customBase64Encode(input, charTable = CUSTOM_BASE64_CHARS, padding = PADDING_CHAR) {
    if (!input || input.length === 0) return '';
    let output = [];

    for (let i = 0;i < input.length;) {
        let slice = input.slice(i, i + 3);
        output.push(encodeBlock(slice, charTable.split(''), padding));
        i += 3;
    }

    return output.join('');
}


function encodeWithKeyMaterial(inputData) {
    // 初始化阶段
    const inputBytes = stringToByteArray(inputData);
    const [encryptionKey, salt] = buildKeyMaterial();
    const crcBytes = stringToByteArray(crc32(inputBytes));

    // 数据准备：原始数据 + CRC校验码
    const dataWithCRC = [...toArray(inputBytes), ...toArray(crcBytes)];
    const paddedData = padArray(dataWithCRC); // 填充到64字节倍数
    const dataChunks = chunk64(paddedData);   // 分成64字节块

    // 初始化输出缓冲区，以盐值开头
    let outputBuffer = [...toArray(salt)];
    let dynamicKey = encryptionKey;

    // 逐块加密处理
    for (let chunkIndex = 0;chunkIndex < dataChunks.length;chunkIndex++) {
        let currentChunk = dataChunks[chunkIndex];

        // 加密步骤1: 对数据块应用操作序列，然后与主密钥XOR
        let processedChunk = xorArrays(quickProcess(currentChunk), encryptionKey);


        // 加密步骤2: 使用动态密钥进行加法加密
        let encryptedChunk = addArrayWithKey(processedChunk, dynamicKey);

        // 加密步骤3: 再次与动态密钥XOR
        processedChunk = xorArrays(encryptedChunk, dynamicKey);


        // 更新动态密钥：对处理后的块应用两次字节映射表
        dynamicKey = mapBytesUsingTable(mapBytesUsingTable(processedChunk));


        // 将结果复制到输出缓冲区（跳过开头的盐值部分）
        const outputOffset = chunkIndex * 64 + salt.length;
        copySubArray(dynamicKey, 0, outputBuffer, outputOffset, 64);
    }

    // 最终编码为自定义Base64格式
    return customBase64Encode(outputBuffer);
}


console.log(encodeWithKeyMaterial("ivGNTorBrbf0nvdrMmiRf0JsGH481Ud6"))

