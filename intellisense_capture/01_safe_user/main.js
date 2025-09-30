const getTokenFromUp = require("./01_up/main")
const getTokenFromGet = require("./02_get/main")
const finalResult = require("./03_check/main")

const DELAY_TIME = 2000

async function run() {
    while (true) {
        try {
            const token1 = await getTokenFromUp()
            const token2 = await getTokenFromGet(token1)
            const result = await finalResult(token2)

            if (result && result.result === true) {
                console.log("✅", result)
            }
        } catch (e) {
            console.log("💥", e.message)
        }
        await new Promise(r => setTimeout(r, DELAY_TIME))
    }
}

run()
