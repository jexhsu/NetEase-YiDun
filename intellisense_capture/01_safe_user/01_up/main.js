const generateD = require("./generateD");
const generateN = require("./generateN");

function generatePayload() {
    return JSON.stringify({
        "p": "YD00192283058223",
        "v": "2.0.10_yanzhengma",
        "vk": "d44593ca",
        "n": generateN(),
        "d": generateD()
    });
}

async function getTokenFromUp() {
    try {
        const payload = generatePayload();

        const response = await fetch("https://ir-sdk.dun.163.com/v4/j/up", {
            "headers": {
                "accept": "*/*",
                "accept-language": "en-US,en;q=0.9,zh-CN;q=0.8,zh;q=0.7",
                "cache-control": "no-cache",
                "content-type": "text/plain",
                "pragma": "no-cache",
                "priority": "u=1, i",
                "sec-ch-ua": "\"Chromium\";v=\"140\", \"Not=A?Brand\";v=\"24\", \"Google Chrome\";v=\"140\"",
                "sec-ch-ua-mobile": "?0",
                "sec-ch-ua-platform": "\"Linux\"",
                "sec-fetch-dest": "empty",
                "sec-fetch-mode": "cors",
                "sec-fetch-site": "same-site",
                "Referer": "https://dun.163.com/"
            },
            "body": payload,
            "method": "POST"
        });

        const data = await response.json();

        if (data.code === 200 && data.ok) {
            return data.data.tk;
        } else {
            throw new Error(data.msg || 'Failed to get token');
        }

    } catch (error) {
        console.error("Failed to get token:", error.message);
        throw error;
    }
}

module.exports = getTokenFromUp;