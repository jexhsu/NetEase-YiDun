SAMPLE_NUM = 50
function sampleArray(arr) {
    const originalLength = arr.length;

    if (originalLength <= SAMPLE_NUM) {
        return arr;
    }

    const sampled = [];
    let sampleIndex = 0;

    for (let i = 0;i < originalLength;i++) {
        if (i >= sampleIndex * (originalLength - 1) / (SAMPLE_NUM - 1)) {
            sampled.push(arr[i]);
            sampleIndex++;
        }
    }

    return sampled;
}

module.exports = sampleArray;
