
// __JSONP_5bfwjdy_2({"data":{"result":true,"zoneId":"CN31","token":"20dc2840829d45179a2820c5d426a381","validate":"WlCRyRMvjQrFYPcIFuAAF/9V4b43AfKiSVJu0jcVfjpaUQ9FfyhzdEK6x1MyeF2El6BZUNkr7FS1SYirkVPO1wqZb7PZhxKPtXoszERgyQO6SEpJRQwoeIusnw0eTVX8k9KJVIiTyeDyHnGbNCzs7UQjv6Z2T4JBrpd4D1NeVqw="},"error":0,"msg":"ok"});


module.exports = function parseJSONP(jsonpString) {
    const match = jsonpString.match(/__JSONP_\w+_\d+\(({.*})\);/);
    if (match && match[1]) {
        return JSON.parse(match[1]);
    }
    throw new Error('Invalid JSONP format');
}