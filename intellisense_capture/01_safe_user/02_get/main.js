const generateFP = require("./generateFP");
const generateCB = require("./param_cb/generateCB");
const generateCallback = require("./generateCallback");
const parseJSONP = require("./common/parseJSONP")
function buildGetParams(token) {
    return {
        referer: "https://dun.163.com/trial/sense",
        zoneId: "CN31",
        id: "74b1d03fcaf944b4aa3a862b2a1893e1",
        version: "2.28.5",
        loadVersion: "2.5.3",
        iv: "4",
        user: "",
        https: "true",
        dt: "zBcQExiu4PxFQ0ARUUOHgoY/GY/w16bn",
        cb: generateCB(),
        callback: generateCallback(),
        fp: generateFP(),
        irToken: token,
        type: "",
        width: "0",
        sizeType: "10",
        dpr: "2.1875",
        dev: "1",
        ipv6: "false",
        group: "",
        scene: "",
        sdkVersion: "",
        smsVersion: "v3"
    };
}
async function getTokenFromGet(token) {
    try {
        const params = buildGetParams(token);
        const url = `https://c.dun.163.com/api/v3/get?${new URLSearchParams(params)}`;

        const response = await fetch(url, {
            headers: {
                "pragma": "no-cache",
                "cache-control": "no-cache",
                "sec-ch-ua-platform": "\"Linux\"",
                "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
                "sec-ch-ua": "\"Chromium\";v=\"140\", \"Not=A?Brand\";v=\"24\", \"Google Chrome\";v=\"140\"",
                "sec-ch-ua-mobile": "?0",
                "accept": "*/*",
                "sec-fetch-site": "same-site",
                "sec-fetch-mode": "no-cors",
                "sec-fetch-dest": "script",
                "referer": "https://dun.163.com/",
                "accept-encoding": "gzip, deflate, br, zstd",
                "accept-language": "en-US,en;q=0.9,zh-CN;q=0.8,zh;q=0.7"
            }
        });
        const text = await response.text();

        const parsedData = parseJSONP(text);

        return parsedData.data.token;
    } catch (error) {
        console.error("Failed to get request:", error.message);
        throw error;
    }
}

module.exports = getTokenFromGet;