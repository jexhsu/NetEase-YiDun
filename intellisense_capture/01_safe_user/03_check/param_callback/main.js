let counter = 0;

module.exports = function generateCallback() {
    const randomStr = Math.random().toString(36).slice(2, 9);
    counter++;
    return `__JSONP_${randomStr}_${counter}`;
};
