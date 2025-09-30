module.exports = function generateN() {
    return "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx"['replace'](/[xy]/g, function (r) {
        var n = 16 * Math['random']() | 0;
        return ("x" === r ? n : 3 & n | 8)['toString'](16)
    })
}