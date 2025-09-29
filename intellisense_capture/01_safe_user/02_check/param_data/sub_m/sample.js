/**
 * 从数组中等间距抽取指定数量的元素
 * @param {Array} arr - 原始数组
 * @param {number} SAMPLE_NUM - 目标抽取数量
 * @returns {Array} 抽取后的数组
 */
function sampleArray(arr, SAMPLE_NUM = 50) {
    const originalLength = arr.length;

    // 如果目标数量大于等于数组长度，直接返回原数组
    if (originalLength <= SAMPLE_NUM) {
        return arr;
    }

    const sampled = [];
    let sampleIndex = 0;

    // 遍历原数组，根据等间距规则抽取元素
    for (let i = 0;i < originalLength;i++) {
        if (i >= sampleIndex * (originalLength - 1) / (SAMPLE_NUM - 1)) {
            sampled.push(arr[i]);
            sampleIndex++;
        }
    }

    return sampled;
}

module.exports = sampleArray;
