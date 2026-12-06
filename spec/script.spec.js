
const { calculateSum } = require("../script");

describe("Calculator Tests", function () {

    it("should correctly add two numeric string inputs", function () {
        expect(calculateSum("10", "20")).toBe(30);
    });

    it("should reject invalid or empty inputs", function () {
        expect(calculateSum("", "20")).toBeNull();
        expect(calculateSum("abc", "20")).toBeNull();
    });

});
