"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoundingRule = exports.DiscountType = void 0;
var DiscountType;
(function (DiscountType) {
    DiscountType["PERCENT"] = "percent";
    DiscountType["NOMINAL"] = "nominal";
})(DiscountType || (exports.DiscountType = DiscountType = {}));
var RoundingRule;
(function (RoundingRule) {
    RoundingRule["NONE"] = "none";
    RoundingRule["CEIL"] = "ceil";
    RoundingRule["FLOOR"] = "floor";
    RoundingRule["BANKER"] = "banker";
})(RoundingRule || (exports.RoundingRule = RoundingRule = {}));
