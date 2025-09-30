module.exports = function generateN() {
    return "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx"['replace'](/[xy]/g, function (r) {
        var n = 16 * Math['random']() | 0;
        return ("x" === r ? n : 3 & n | 8)['toString'](16)
    })
}

const payload = require("../intellisense_capture/01_safe_user/01_get/main")


fetch("https://ir-sdk.dun.163.com/v4/j/up", {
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
}).then(response => response.json())  // 解析JSON响应
    .then(data => {
        console.log("响应数据:", data);  // 打印结果
    })
    .catch(error => {
        console.error("请求错误:", error);  // 打印错误
    });