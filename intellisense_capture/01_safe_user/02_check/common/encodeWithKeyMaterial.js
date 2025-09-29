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
// 限制到有符号 8 位整数
function toSignedByte(val) {
    return val < -128 ? toSignedByte(256 + val)
        : val > 127 ? toSignedByte(val - 256)
            : val;
}

// 生成 4 个随机字节
function random4Bytes() {
    const arr = [];
    for (let i = 0;i < 4;i++) {
        arr[i] = toSignedByte(Math.floor(Math.random() * 256));
    }
    return arr;
}

// 构造定长数组
function fillArray(len, value) {
    const arr = [];
    for (let i = 0;i < len;i++) arr.push(value);
    return arr;
}
function zeroArray(len) {
    return fillArray(len, 0);
}

// 扩展/截断数组到 64 长度
function normalize64(arr) {
    if (!arr.length) return zeroArray(64);
    if (arr.length >= 64) return arr.splice(0, 64);
    const out = [];
    for (let i = 0;i < 64;i++) out[i] = arr[i % arr.length];
    return out;
}

// 按字节 XOR
function xorByte(a, b) {
    return toSignedByte(toSignedByte(a) ^ toSignedByte(b));
}

// 两个数组逐位 XOR（循环使用第二个数组）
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

// 规范化为有符号字节
function toSignedByte(val) {
    return val < -128 ? toSignedByte(256 + val)
        : val > 127 ? toSignedByte(val - 256)
            : val;
}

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

function toSignedByte(val) {
    return val < -128 ? toSignedByte(256 + val)
        : val > 127 ? toSignedByte(val - 256)
            : val;
}

// 十六进制两位转字节
function hexPairToByte(hexStr) {
    hexStr = '' + hexStr;
    const high = parseInt(hexStr.charAt(0), 16) << 4;
    const low = parseInt(hexStr.charAt(1), 16);
    return toSignedByte(high + low);
}

// 两字节相加
function addByte(a, b) {
    return toSignedByte(a + b);
}

// 两字节异或
function xorByte(a, b) {
    return toSignedByte(a ^ b);
}

// 单元素加偏移
function addByteWithWrap(byte, offset) {
    return addByte(byte, offset);
}

// 对数组每个元素加上递增偏移
function addIncrementArray(arr, start) {
    if (!arr.length) return [];
    start = toSignedByte(start);
    return arr.map(v => addByte(v, start++));
}

// 对数组每个元素加上递减偏移
function addDecrementArray(arr, start) {
    if (!Array.isArray(arr)) return [];
    start = toSignedByte(start);
    return arr.map(v => addByte(v, start--));
}

// 对数组每个元素异或加递增 key
function xorIncrementArray(input, key) {
    if (!input.length) return [];
    key = toSignedByte(key);
    return input.map(v => xorByte(v, key++));
}

// 对数组每个元素异或再与 0x7f
function xorMaskArray(arr, key) {
    return arr.map(v => (v ^ key) & 0x7f);
}

// 空操作或截取（对应 _0x509c46）
function noopArray(arr, start = 0) {
    if (start + 256 >= 0) return arr;
    return [];
}


function toSignedByte(n) {
    return ((n + 128) & 0xFF) - 128; // 限制在 -128~127
}

function xorByte(a, b) {
    return toSignedByte(toSignedByte(a) ^ toSignedByte(b));
}

function xorDecrementArray(arr, start) {
    if (!arr || !arr.length) return [];
    arr = Array.from(arr); // 确保是标准数组
    start = toSignedByte(start);
    return arr.map(v => xorByte(v, start--));
}

// 主处理函数
function processSequence(input) {
    const operations = [
        noopArray,       // 0
        xorMaskArray,    // 1
        addByteWithWrap, // 2
        xorIncrementArray, // 3
        addIncrementArray, // 4
        xorDecrementArray, // 5
        addDecrementArray  // 6
    ];
    let data = "037606da0296055c"; // 操作序列
    let i = 0;

    while (i < data.length) {
        const chunk = data.substring(i, i + 4);
        const opIndex = parseInt(chunk.substring(0, 2), 16);
        const operand = hexPairToByte(chunk.substring(2, 4));
        input = operations[opIndex](input, operand);
        i += 4;
    }
    return input;
}

// 限制为有符号 8 位
function toSignedByte(val) {
    return val < -128 ? toSignedByte(256 + val)
        : val > 127 ? toSignedByte(val - 256)
            : val;
}

// 两个字节相加并规范为有符号
function addByte(a, b) {
    return toSignedByte(a + b);
}

// 对数组每个元素依次加上对应 key（循环 key 数组）
function addArrayWithKey(array, keyArray) {
    if (!array.length) return [];
    const keyLen = keyArray.length;
    const result = [];
    for (let i = 0;i < array.length;i++) {
        result[i] = addByte(array[i], keyArray[i % keyLen]);
    }
    return result;
} function copySubArray(source, sourceStart, target, targetStart, length) {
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

function toSignedByte(val) {
    return val < -128 ? toSignedByte(256 + val)
        : val > 127 ? toSignedByte(val - 256)
            : val;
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
function encodeWithKeyMaterial(_0x1b0494) {
    for (var _0x1c8e88 = stringToByteArray(_0x1b0494), _0x45dc26 = buildKeyMaterial(), _0x9181b5 = safeDestructure(_0x45dc26, 0x2), _0x51196b = _0x9181b5[0x0], _0x334cfd = _0x9181b5[0x1], _0x28b0cc = stringToByteArray(crc32(_0x1c8e88)), _0x519a2a = padArray([]['concat'](toArray(_0x1c8e88), toArray(_0x28b0cc))), _0x5e1d80 = chunk64(_0x519a2a), _0x7fbfd6 = []['concat'](toArray(_0x334cfd)), _0x18fc8a = _0x51196b, _0x3ae677 = 0x0, _0x161154 = _0x5e1d80["length"];_0x3ae677 < _0x161154;_0x3ae677++) {
        var _0x24a8ff = xorArrays(processSequence(_0x5e1d80[_0x3ae677]), _0x51196b)
            , _0x435af1 = addArrayWithKey(_0x24a8ff, _0x18fc8a);
        _0x24a8ff = xorArrays(_0x435af1, _0x18fc8a),
            _0x18fc8a = mapBytesUsingTable(mapBytesUsingTable(_0x24a8ff)),
            copySubArray(_0x18fc8a, 0x0, _0x7fbfd6, 0x40 * _0x3ae677 + 0x4, 0x40);
    }
    return customBase64Encode(_0x7fbfd6);
}


module.exports = encodeWithKeyMaterial