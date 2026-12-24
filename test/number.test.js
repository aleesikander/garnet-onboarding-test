const test = require("node:test")
const assert = require("node:assert")
const isNumber = require("is-number")

test("5 is a number", () => assert.equal(isNumber(5), true))
