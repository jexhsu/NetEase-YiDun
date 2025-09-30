const getToken = require("./01_up/getToken");
const generateFP = require("./02_get/generateFP");
const generateData = require("./03_check/param_data/main");
const generateCB = require("./03_check/param_cb/main");
const generateCallback = require("./03_check/param_callback/main");

// 配置常量
const CONFIG = {
    BASE_URL: "https://c.dun.163.com/api/v3",
    REQUEST_INTERVAL: 2000,
    COMMON_PARAMS: {
        referer: "https://dun.163.com/trial/sense",
        zoneId: "CN31",
        id: "74b1d03fcaf944b4aa3a862b2a1893e1",
        version: "2.28.5",
        loadVersion: "2.5.3",
        iv: "4",
        user: "",
        https: "true",
        dt: "zBcQExiu4PxFQ0ARUUOHgoY/GY/w16bn"
    },
    HEADERS: {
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
};

class NeteaseCaptchaClient {
    constructor() {
        this.requestCount = 1;
        this.stats = {
            total: 0,
            success: 0,
            failed: 0
        };
    }

    buildParams(type, token) {
        const baseParams = {
            ...CONFIG.COMMON_PARAMS,
            cb: generateCB(),
            callback: generateCallback(this.requestCount++)
        };

        const typeSpecificParams = type === "get" ? {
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
        } : {
            token,
            type: "5",
            width: "320",
            data: generateData(token),
            bf: "0",
            sdkVersion: "undefined",
            extraData: ""
        };

        return { ...baseParams, ...typeSpecificParams };
    }

    extractToken(responseText) {
        try {
            const jsonStr = responseText.replace(/^__JSONP_\w+_\d+\(/, '').replace(/\);$/, '');
            const data = JSON.parse(jsonStr);
            return data.data?.token || null;
        } catch (error) {
            console.error("Token extraction failed:", error.message);
            return null;
        }
    }

    extractValidate(responseText) {
        try {
            const jsonStr = responseText.replace(/^__JSONP_\w+_\d+\(/, '').replace(/\);$/, '');
            const data = JSON.parse(jsonStr);
            return {
                validate: data.data?.validate || "",
                result: data.data?.result || false,
                token: data.data?.token || ""
            };
        } catch (error) {
            console.error("Validate extraction failed:", error.message);
            return { validate: "", result: false, token: "" };
        }
    }

    async makeRequest(type, token) {
        try {
            const params = this.buildParams(type, token);
            const endpoint = type === "get" ? "/get" : "/check";
            const url = `${CONFIG.BASE_URL}${endpoint}?${new URLSearchParams(params)}`;

            const response = await fetch(url, { headers: CONFIG.HEADERS });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            return await response.text();
        } catch (error) {
            console.error(`Request failed (${type}):`, error.message);
            throw error;
        }
    }

    async getCaptchaToken() {
        try {
            const initialToken = await getToken();
            const response = await this.makeRequest("get", initialToken);
            console.log("🔹 Get Response:", response);

            const token = this.extractToken(response);
            if (!token) {
                throw new Error("Failed to extract captcha token");
            }

            return token;
        } catch (error) {
            console.error("Get captcha token failed:", error.message);
            throw error;
        }
    }

    async verifyCaptcha(token) {
        try {
            const response = await this.makeRequest("check", token);
            console.log("🔸 Check Response:", response);

            const result = this.extractValidate(response);
            return {
                ...result,
                rawResponse: response
            };
        } catch (error) {
            console.error("Verify captcha failed:", error.message);
            throw error;
        }
    }

    async executeSingleCycle() {
        this.stats.total++;

        try {
            const token = await this.getCaptchaToken();
            const verification = await this.verifyCaptcha(token);

            this.stats.success++;

            return {
                success: true,
                token,
                validate: verification.validate,
                result: verification.result,
                hasValidate: !!verification.validate
            };
        } catch (error) {
            this.stats.failed++;
            return {
                success: false,
                error: error.message
            };
        }
    }

    printStats() {
        const successRate = ((this.stats.success / this.stats.total) * 100).toFixed(1);
        console.log(`📊 Stats: ${this.stats.success}/${this.stats.total} (${successRate}%)`);
    }

    async startInfiniteLoop(interval = CONFIG.REQUEST_INTERVAL) {
        console.log("🚀 Starting NetEase Captcha Infinite Loop...");

        while (true) {
            const startTime = Date.now();
            const cycleResult = await this.executeSingleCycle();

            if (cycleResult.success) {
                const status = cycleResult.hasValidate ? "✅" : "⚠️";
                console.log(`${status} Cycle completed: ${cycleResult.validate ? cycleResult.validate.substring(0, 30) + "..." : "No validate"}`);
            } else {
                console.log(`❌ Cycle failed: ${cycleResult.error}`);
            }

            // 每10次打印统计信息
            if (this.stats.total % 10 === 0) {
                this.printStats();
            }

            // 精确间隔控制
            const elapsed = Date.now() - startTime;
            const delay = Math.max(0, interval - elapsed);
            await this.delay(delay);
        }
    }

    async delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// 使用示例
(async () => {
    const client = new NeteaseCaptchaClient();

    // 处理进程退出
    process.on('SIGINT', () => {
        console.log('\n🛑 Stopping captcha client...');
        client.printStats();
        process.exit(0);
    });

    try {
        await client.startInfiniteLoop();
    } catch (error) {
        console.error("Fatal error:", error);
        process.exit(1);
    }
})();