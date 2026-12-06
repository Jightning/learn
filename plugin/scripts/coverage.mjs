#!/usr/bin/env node
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, relative, resolve, sep } from "node:path";
import { createHash } from "node:crypto";
import { homedir } from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
//#region \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
//#endregion
//#region node_modules/js-yaml/dist/js-yaml.mjs
/*! js-yaml 5.4.2 https://github.com/nodeca/js-yaml @license MIT */
/**
* Returned by a scalar resolver when the source does not match its tag.
*
* @category Tags
*/
var NOT_RESOLVED = Symbol("NOT_RESOLVED");
/**
* Create a normalized scalar tag definition.
*
* @category Tags
*/
function defineScalarTag(tagName, options) {
	return {
		tagName,
		nodeKind: "scalar",
		implicit: options.implicit ?? false,
		matchByTagPrefix: options.matchByTagPrefix ?? false,
		implicitFirstChars: options.implicitFirstChars ?? null,
		resolve: options.resolve,
		identify: options.identify,
		represent: options.represent ?? ((data) => String(data)),
		representTagName: options.representTagName ?? (() => tagName)
	};
}
/**
* Create a normalized sequence tag definition.
*
* @category Tags
*/
function defineSequenceTag(tagName, options) {
	const carrierIsResult = options.finalize === void 0;
	return {
		tagName,
		nodeKind: "sequence",
		implicit: false,
		matchByTagPrefix: options.matchByTagPrefix ?? false,
		create: options.create,
		addItem: options.addItem,
		finalize: options.finalize ?? ((carrier) => carrier),
		carrierIsResult,
		identify: options.identify,
		represent: options.represent ?? ((data) => data),
		representTagName: options.representTagName ?? (() => tagName)
	};
}
/**
* Create a normalized mapping tag definition.
*
* @category Tags
*/
function defineMappingTag(tagName, options) {
	const carrierIsResult = options.finalize === void 0;
	return {
		tagName,
		nodeKind: "mapping",
		implicit: false,
		matchByTagPrefix: options.matchByTagPrefix ?? false,
		create: options.create,
		addPair: options.addPair,
		has: options.has,
		keys: options.keys,
		get: options.get,
		finalize: options.finalize ?? ((carrier) => carrier),
		carrierIsResult,
		identify: options.identify,
		represent: options.represent ?? ((data) => data),
		representTagName: options.representTagName ?? (() => tagName)
	};
}
/** @category Tags */
var strTag = defineScalarTag("tag:yaml.org,2002:str", {
	resolve: (source) => source,
	identify: (data) => typeof data === "string"
});
var NULL_VALUES$1 = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
];
/** @category Tags */
var nullCoreTag = defineScalarTag("tag:yaml.org,2002:null", {
	implicit: true,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (source) => {
		if (NULL_VALUES$1.indexOf(source) !== -1) return null;
		return NOT_RESOLVED;
	},
	identify: (object) => object === null,
	represent: () => "null"
});
/** @category Tags */
var nullJsonTag = defineScalarTag("tag:yaml.org,2002:null", {
	implicit: true,
	implicitFirstChars: ["n"],
	resolve: (source, isExplicit) => {
		if (source === "null" || isExplicit && source === "") return null;
		return NOT_RESOLVED;
	},
	identify: (object) => object === null,
	represent: () => "null"
});
var NULL_VALUES = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
];
/** @category Tags */
var nullYaml11Tag = defineScalarTag("tag:yaml.org,2002:null", {
	implicit: true,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (source) => {
		if (NULL_VALUES.indexOf(source) !== -1) return null;
		return NOT_RESOLVED;
	},
	identify: (object) => object === null,
	represent: () => "null"
});
var TRUE_VALUES$2 = [
	"true",
	"True",
	"TRUE"
];
var FALSE_VALUES$2 = [
	"false",
	"False",
	"FALSE"
];
/** @category Tags */
var boolCoreTag = defineScalarTag("tag:yaml.org,2002:bool", {
	implicit: true,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (source) => {
		if (TRUE_VALUES$2.indexOf(source) !== -1) return true;
		if (FALSE_VALUES$2.indexOf(source) !== -1) return false;
		return NOT_RESOLVED;
	},
	identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
	represent: (object) => object ? "true" : "false"
});
var TRUE_VALUES$1 = ["true"];
var FALSE_VALUES$1 = ["false"];
/** @category Tags */
var boolJsonTag = defineScalarTag("tag:yaml.org,2002:bool", {
	implicit: true,
	implicitFirstChars: ["t", "f"],
	resolve: (source) => {
		if (TRUE_VALUES$1.indexOf(source) !== -1) return true;
		if (FALSE_VALUES$1.indexOf(source) !== -1) return false;
		return NOT_RESOLVED;
	},
	identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
	represent: (object) => object ? "true" : "false"
});
var TRUE_VALUES = [
	"true",
	"True",
	"TRUE",
	"y",
	"Y",
	"yes",
	"Yes",
	"YES",
	"on",
	"On",
	"ON"
];
var FALSE_VALUES = [
	"false",
	"False",
	"FALSE",
	"n",
	"N",
	"no",
	"No",
	"NO",
	"off",
	"Off",
	"OFF"
];
/** @category Tags */
var boolYaml11Tag = defineScalarTag("tag:yaml.org,2002:bool", {
	implicit: true,
	implicitFirstChars: [
		"y",
		"Y",
		"n",
		"N",
		"t",
		"T",
		"f",
		"F",
		"o",
		"O"
	],
	resolve: (source) => {
		if (TRUE_VALUES.indexOf(source) !== -1) return true;
		if (FALSE_VALUES.indexOf(source) !== -1) return false;
		return NOT_RESOLVED;
	},
	identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
	represent: (object) => object ? "true" : "false"
});
var YAML_INTEGER_IMPLICIT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
var YAML_INTEGER_EXPLICIT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function parseYamlInteger$2(source) {
	let value = source;
	let sign = 1;
	if (value[0] === "-" || value[0] === "+") {
		if (value[0] === "-") sign = -1;
		value = value.slice(1);
	}
	if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
	if (value.startsWith("0o")) return sign * parseInt(value.slice(2), 8);
	if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
	return sign * parseInt(value, 10);
}
function resolveYamlInteger$2(source, isExplicit) {
	if (isExplicit) {
		if (!YAML_INTEGER_EXPLICIT_PATTERN$1.test(source)) return NOT_RESOLVED;
	} else if (!YAML_INTEGER_IMPLICIT_PATTERN$1.test(source)) return NOT_RESOLVED;
	const result = parseYamlInteger$2(source);
	return Number.isFinite(result) ? result : NOT_RESOLVED;
}
/** @category Tags */
var intCoreTag = defineScalarTag("tag:yaml.org,2002:int", {
	implicit: true,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: resolveYamlInteger$2,
	identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
	represent: (object) => object.toString(10)
});
var YAML_INTEGER_IMPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)$");
var YAML_INTEGER_EXPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function parseYamlInteger$1(source) {
	let value = source;
	let sign = 1;
	if (value[0] === "-" || value[0] === "+") {
		if (value[0] === "-") sign = -1;
		value = value.slice(1);
	}
	if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
	if (value.startsWith("0o")) return sign * parseInt(value.slice(2), 8);
	if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
	return sign * parseInt(value, 10);
}
function resolveYamlInteger$1(source, isExplicit) {
	if (isExplicit) {
		if (!YAML_INTEGER_EXPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
	} else if (!YAML_INTEGER_IMPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
	const result = parseYamlInteger$1(source);
	return Number.isFinite(result) ? result : NOT_RESOLVED;
}
/** @category Tags */
var intJsonTag = defineScalarTag("tag:yaml.org,2002:int", {
	implicit: true,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: resolveYamlInteger$1,
	identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
	represent: (object) => object.toString(10)
});
var YAML_INTEGER_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function parseYamlInteger(source) {
	let value = source.replace(/_/g, "");
	let sign = 1;
	if (value[0] === "-" || value[0] === "+") {
		if (value[0] === "-") sign = -1;
		value = value.slice(1);
	}
	if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
	if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
	if (value.includes(":")) {
		let result = 0;
		for (const part of value.split(":")) result = result * 60 + Number(part);
		return sign * result;
	}
	if (value !== "0" && value[0] === "0") return sign * parseInt(value, 8);
	return sign * parseInt(value, 10);
}
function resolveYamlInteger(source) {
	if (!YAML_INTEGER_PATTERN.test(source)) return NOT_RESOLVED;
	const result = parseYamlInteger(source);
	return Number.isFinite(result) ? result : NOT_RESOLVED;
}
/** @category Tags */
var intYaml11Tag = defineScalarTag("tag:yaml.org,2002:int", {
	implicit: true,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: resolveYamlInteger,
	identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
	represent: (object) => object.toString(10)
});
var YAML_FLOAT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
var YAML_FLOAT_SPECIAL_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function resolveYamlFloat$2(source) {
	if (!YAML_FLOAT_PATTERN$1.test(source)) return NOT_RESOLVED;
	let value = source.toLowerCase();
	const sign = value[0] === "-" ? -1 : 1;
	if ("+-".includes(value[0])) value = value.slice(1);
	if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
	if (value === ".nan") return NaN;
	const result = sign * parseFloat(value);
	if (Number.isFinite(result) || YAML_FLOAT_SPECIAL_PATTERN$1.test(source)) return result;
	return NOT_RESOLVED;
}
function representYamlFloat$2(object) {
	if (isNaN(object)) return ".nan";
	if (object === Number.POSITIVE_INFINITY) return ".inf";
	if (object === Number.NEGATIVE_INFINITY) return "-.inf";
	if (Object.is(object, -0)) return "-0.0";
	const result = object.toString(10);
	return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
}
/** @category Tags */
var floatCoreTag = defineScalarTag("tag:yaml.org,2002:float", {
	implicit: true,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: resolveYamlFloat$2,
	identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
	represent: representYamlFloat$2
});
var YAML_FLOAT_IMPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$");
var YAML_FLOAT_EXPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function resolveYamlFloat$1(source, isExplicit) {
	if (isExplicit) {
		if (!YAML_FLOAT_EXPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
		let value = source.toLowerCase();
		const sign = value[0] === "-" ? -1 : 1;
		if ("+-".includes(value[0])) value = value.slice(1);
		if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
		if (value === ".nan") return NaN;
		const result = sign * parseFloat(value);
		return Number.isFinite(result) ? result : NOT_RESOLVED;
	}
	if (!YAML_FLOAT_IMPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
	const result = Number(source);
	if (Number.isFinite(result)) return result;
	return NOT_RESOLVED;
}
function representYamlFloat$1(object) {
	if (isNaN(object)) return ".nan";
	if (object === Number.POSITIVE_INFINITY) return ".inf";
	if (object === Number.NEGATIVE_INFINITY) return "-.inf";
	if (Object.is(object, -0)) return "-0.0";
	const result = object.toString(10);
	return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
}
/** @category Tags */
var floatJsonTag = defineScalarTag("tag:yaml.org,2002:float", {
	implicit: true,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: resolveYamlFloat$1,
	identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
	represent: representYamlFloat$1
});
var YAML_FLOAT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
var YAML_FLOAT_SPECIAL_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function resolveYamlFloat(source) {
	if (!YAML_FLOAT_PATTERN.test(source)) return NOT_RESOLVED;
	let value = source.toLowerCase().replace(/_/g, "");
	const sign = value[0] === "-" ? -1 : 1;
	if ("+-".includes(value[0])) value = value.slice(1);
	if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
	if (value === ".nan") return NaN;
	let result = 0;
	if (value.includes(":")) {
		for (const part of value.split(":")) result = result * 60 + Number(part);
		result *= sign;
	} else result = sign * parseFloat(value);
	if (Number.isFinite(result) || YAML_FLOAT_SPECIAL_PATTERN.test(source)) return result;
	return NOT_RESOLVED;
}
function representYamlFloat(object) {
	if (isNaN(object)) return ".nan";
	if (object === Number.POSITIVE_INFINITY) return ".inf";
	if (object === Number.NEGATIVE_INFINITY) return "-.inf";
	if (Object.is(object, -0)) return "-0.0";
	const result = object.toString(10);
	return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
}
/** @category Tags */
var floatYaml11Tag = defineScalarTag("tag:yaml.org,2002:float", {
	implicit: true,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: resolveYamlFloat,
	identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
	represent: representYamlFloat
});
/**
* Enables merge keys in {@link CORE_SCHEMA} when added with
* {@link Schema.withTags}.
*
* @category Tags
*/
var mergeTag = defineScalarTag("tag:yaml.org,2002:merge", {
	implicit: true,
	implicitFirstChars: ["<"],
	resolve: (source, isExplicit) => {
		if (source === "<<" || isExplicit && source === "") return "<<";
		return NOT_RESOLVED;
	},
	identify: () => false
});
var BASE64_PATTERN = /^[A-Za-z0-9+/]*={0,2}$/;
function resolveYamlBinary(source) {
	const input = source.replace(/\s/g, "");
	if (input.length % 4 !== 0 || !BASE64_PATTERN.test(input)) return NOT_RESOLVED;
	const binary = atob(input);
	const result = new Uint8Array(binary.length);
	for (let index = 0; index < binary.length; index++) result[index] = binary.charCodeAt(index);
	return result;
}
function representYamlBinary(object) {
	let binary = "";
	for (let index = 0; index < object.length; index++) binary += String.fromCharCode(object[index]);
	return btoa(binary);
}
/**
* The `!!binary` tag, represented as a `Uint8Array`.
*
* @category Tags
*/
var binaryTag = defineScalarTag("tag:yaml.org,2002:binary", {
	resolve: resolveYamlBinary,
	identify: (object) => Object.prototype.toString.call(object) === "[object Uint8Array]",
	represent: representYamlBinary
});
var YAML_DATE_REGEXP = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$");
var YAML_TIMESTAMP_REGEXP = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function makeUtcDate(year, month, day, hour = 0, minute = 0, second = 0, fraction = 0) {
	const date = new Date(Date.UTC(year, month, day, hour, minute, second, fraction));
	date.setUTCFullYear(year, month, day);
	return date;
}
function resolveYamlTimestamp(source) {
	let match = YAML_DATE_REGEXP.exec(source);
	if (match === null) match = YAML_TIMESTAMP_REGEXP.exec(source);
	if (match === null) return NOT_RESOLVED;
	const year = +match[1];
	const month = +match[2] - 1;
	const day = +match[3];
	if (!match[4]) {
		const date = makeUtcDate(year, month, day);
		if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return NOT_RESOLVED;
		return date;
	}
	const hour = +match[4];
	const minute = +match[5];
	const second = +match[6];
	let fraction = 0;
	if (hour > 23 || minute > 59 || second > 59) return NOT_RESOLVED;
	if (match[7]) {
		let value = match[7].slice(0, 3);
		while (value.length < 3) value += "0";
		fraction = +value;
	}
	const date = makeUtcDate(year, month, day, hour, minute, second, fraction);
	if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return NOT_RESOLVED;
	if (match[9]) {
		const offsetHour = +match[10];
		const offsetMinute = +(match[11] || 0);
		if (offsetHour > 23 || offsetMinute > 59) return NOT_RESOLVED;
		const offset = (offsetHour * 60 + offsetMinute) * 6e4;
		date.setTime(date.getTime() - (match[9] === "-" ? -offset : offset));
	}
	return date;
}
/**
* The YAML 1.1 `!!timestamp` tag, represented as a JavaScript `Date`.
*
* @category Tags
*/
var timestampTag = defineScalarTag("tag:yaml.org,2002:timestamp", {
	implicit: true,
	implicitFirstChars: [..."0123456789"],
	resolve: resolveYamlTimestamp,
	identify: (object) => object instanceof Date,
	represent: (object) => object.toISOString()
});
/** @category Tags */
var seqTag = defineSequenceTag("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (container, item) => {
		container.push(item);
	},
	identify: Array.isArray
});
function isPlainObject$1(data) {
	if (data === null || typeof data !== "object" || Array.isArray(data)) return false;
	const prototype = Object.getPrototypeOf(data);
	return prototype === null || prototype === Object.prototype;
}
function pick(object, keys) {
	const result = {};
	for (const key of keys) if (object[key] !== void 0) result[key] = object[key];
	return result;
}
/**
* Provided only for YAML 1.1 compatibility and supported by the loader only.
* JavaScript has no dedicated class to represent this type, so it cannot be
* identified and dumped.
*
* ```yaml
* !!omap
*   - one: 1
*   - two: 2
* ```
*
* is loaded as
*
* ```javascript
* [
*   { one: 1 },
*   { two: 2 }
* ]
* ```
*
* @category Tags
*/
var omapTag = defineSequenceTag("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (carrier, item) => {
		let key;
		if (item instanceof Map) {
			if (item.size !== 1) return "cannot resolve an ordered map item";
			key = item.keys().next().value;
		} else if (isPlainObject$1(item)) {
			const itemKeys = Object.keys(item);
			if (itemKeys.length !== 1) return "cannot resolve an ordered map item";
			key = itemKeys[0];
		} else return "cannot resolve an ordered map item";
		if (carrier.seen.has(key)) return "duplicate key in ordered map";
		carrier.seen.add(key);
		carrier.list.push(item);
		return "";
	},
	finalize: (carrier) => carrier.list,
	identify: () => false
});
/**
* Provided only for YAML 1.1 compatibility and supported by the loader only.
* JavaScript has no dedicated class to represent this type, so it cannot be
* identified and dumped.
*
* ```yaml
* !!pairs
*   - one: 1
*   - two: 2
* ```
*
* is loaded as
*
* ```javascript
* [
*   ['one', 1],
*   ['two', 2]
* ]
* ```
*
* @category Tags
*/
var pairsTag = defineSequenceTag("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (container, item) => {
		if (item instanceof Map) {
			if (item.size !== 1) return "cannot resolve a pairs item";
			container.push(item.entries().next().value);
			return "";
		}
		if (Object.prototype.toString.call(item) !== "[object Object]") return "cannot resolve a pairs item";
		const object = item;
		const keys = Object.keys(object);
		if (keys.length !== 1) return "cannot resolve a pairs item";
		container.push([keys[0], object[keys[0]]]);
		return "";
	},
	identify: () => false
});
/**
* This is the default mapping implementation. It uses `{}` objects and has only
* partial functionality due to language limitations. This choice was made
* because users expect to get JavaScript objects, and it was left unchanged to
* avoid too many breaking changes in the v5 release.
*
* Side effects:
*
* - `Object.hasOwn()` checks or `for...of` loops are required for safe use (to
*   avoid falling through to prototypes).
* - Only scalar string keys are supported properly.
* - Other scalar keys, such as `null` and numbers, are converted to strings.
*   This is historical behaviour, and it can cause side effects such as
*   problems with `!!merge`.
*
* Note that non-string scalar keys may be deprecated in future versions.
*
* Ideally, use {@link realMapTag} instead.
*
* @category Tags
*/
var mapTag = defineMappingTag("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: isPlainObject$1,
	represent: (o) => {
		const map = /* @__PURE__ */ new Map();
		for (const key of Object.keys(o)) map.set(key, o[key]);
		return map;
	},
	addPair: (container, key, value) => {
		if (key !== null && typeof key === "object") return "object-based map does not support complex keys";
		const normalizedKey = String(key);
		if (normalizedKey === "__proto__") Object.defineProperty(container, normalizedKey, {
			value,
			enumerable: true,
			configurable: true,
			writable: true
		});
		else container[normalizedKey] = value;
		return "";
	},
	has: (container, key) => {
		if (key !== null && typeof key === "object") return false;
		return Object.prototype.hasOwnProperty.call(container, String(key));
	},
	keys: (container) => Object.keys(container),
	get: (container, key) => {
		const normalizedKey = String(key);
		if (!Object.prototype.hasOwnProperty.call(container, normalizedKey)) return null;
		return container[normalizedKey];
	}
});
/**
* The YAML 1.1 `!!set` tag, represented as a JavaScript `Set`.
*
* @category Tags
*/
var setTag = defineMappingTag("tag:yaml.org,2002:set", {
	create: () => /* @__PURE__ */ new Set(),
	identify: (data) => data instanceof Set,
	represent: (data) => {
		const map = /* @__PURE__ */ new Map();
		for (const key of data) map.set(key, null);
		return map;
	},
	addPair: (container, key, value) => {
		if (value !== null) return "cannot resolve a set item";
		container.add(key);
		return "";
	},
	has: (container, key) => container.has(key),
	keys: (container) => container.keys(),
	get: () => null
});
function createTagDefinitionMap() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function createTagDefinitionListMap() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function compileTags(tags) {
	const result = [];
	for (const tag of tags) {
		let index = result.length;
		for (let previousIndex = 0; previousIndex < result.length; previousIndex++) {
			const previous = result[previousIndex];
			if (previous.nodeKind === tag.nodeKind && previous.tagName === tag.tagName && previous.matchByTagPrefix === tag.matchByTagPrefix) {
				index = previousIndex;
				break;
			}
		}
		result[index] = tag;
	}
	return result;
}
/**
* Controls tag resolution when loading and type selection when dumping.
*
* @category Schemas
*/
var Schema = class Schema {
	tags;
	/** @internal */
	implicitScalarTags;
	/**
	* Dispatch implicit scalar resolvers by `source.charAt(0)`. Each bucket holds
	* the resolvers that may match that key, in schema order; a key absent from
	* the map uses
	* {@link Schema.implicitScalarAnyFirstChar}
	* (resolvers that declared no first-char constraint, so they apply to any
	* first character).
	*/
	implicitScalarByFirstChar;
	implicitScalarAnyFirstChar;
	/**
	* The default scalar tag (`!!str`), resolved once so the composer's fallback
	* for unresolved plain scalars avoids a keyed lookup per scalar.
	*
	* @internal
	*/
	defaultScalarTag;
	/**
	* The default container tags (`!!seq` / `!!map`), used by the dumper: when a
	* value is identified by its default tag, the tag is implicit and not
	* printed. Undefined if the schema does not define them (then such values
	* can't be dumped).
	*
	* @internal
	*/
	defaultSequenceTag;
	/** @internal */
	defaultMappingTag;
	exact;
	prefix;
	constructor(tags) {
		const compiledTags = compileTags(tags);
		const implicitScalarTags = [];
		const exact = createTagDefinitionMap();
		const prefix = createTagDefinitionListMap();
		for (const tag of compiledTags) {
			if (tag.nodeKind === "scalar" && tag.implicit) {
				if (tag.matchByTagPrefix) throw new Error("Implicit scalar tags cannot match by tag prefix");
				implicitScalarTags.push(tag);
			}
			switch (tag.nodeKind) {
				case "scalar":
					if (tag.matchByTagPrefix) prefix.scalar.push(tag);
					else exact.scalar[tag.tagName] = tag;
					break;
				case "sequence":
					if (tag.matchByTagPrefix) prefix.sequence.push(tag);
					else exact.sequence[tag.tagName] = tag;
					break;
				case "mapping": if (tag.matchByTagPrefix) prefix.mapping.push(tag);
				else exact.mapping[tag.tagName] = tag;
			}
		}
		const implicitScalarAnyFirstChar = implicitScalarTags.filter((tag) => tag.implicitFirstChars === null);
		const keys = /* @__PURE__ */ new Set();
		for (const tag of implicitScalarTags) if (tag.implicitFirstChars !== null) for (const key of tag.implicitFirstChars) keys.add(key);
		const implicitScalarByFirstChar = /* @__PURE__ */ new Map();
		for (const key of keys) implicitScalarByFirstChar.set(key, implicitScalarTags.filter((tag) => tag.implicitFirstChars === null || tag.implicitFirstChars.indexOf(key) !== -1));
		const defaultScalarTag = exact.scalar["tag:yaml.org,2002:str"];
		if (!defaultScalarTag) throw new Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
		this.tags = compiledTags;
		this.implicitScalarTags = implicitScalarTags;
		this.implicitScalarByFirstChar = implicitScalarByFirstChar;
		this.implicitScalarAnyFirstChar = implicitScalarAnyFirstChar;
		this.defaultScalarTag = defaultScalarTag;
		this.defaultSequenceTag = exact.sequence["tag:yaml.org,2002:seq"];
		this.defaultMappingTag = exact.mapping["tag:yaml.org,2002:map"];
		this.exact = exact;
		this.prefix = prefix;
	}
	/** @internal */
	lookupScalarTag(tagName) {
		const exactTag = this.exact.scalar[tagName];
		if (exactTag) return exactTag;
		for (const tag of this.prefix.scalar) if (tagName.startsWith(tag.tagName)) return tag;
	}
	/** @internal */
	lookupSequenceTag(tagName) {
		const exactTag = this.exact.sequence[tagName];
		if (exactTag) return exactTag;
		for (const tag of this.prefix.sequence) if (tagName.startsWith(tag.tagName)) return tag;
	}
	/** @internal */
	lookupMappingTag(tagName) {
		const exactTag = this.exact.mapping[tagName];
		if (exactTag) return exactTag;
		for (const tag of this.prefix.mapping) if (tagName.startsWith(tag.tagName)) return tag;
	}
	/** @internal */
	resolveImplicitScalarTag(source) {
		const candidates = this.implicitScalarByFirstChar.get(source.charAt(0)) ?? this.implicitScalarAnyFirstChar;
		for (const tag of candidates) {
			const value = tag.resolve(source, false, tag.tagName);
			if (value !== NOT_RESOLVED) return {
				value,
				tag
			};
		}
		const tag = this.defaultScalarTag;
		return {
			value: tag.resolve(source, false, tag.tagName),
			tag
		};
	}
	/**
	* Creates a new schema with the specified tags added. If a tag already
	* exists, it is replaced by the specified tag.
	*
	* @example
	*
	* ```javascript
	* import { CORE_SCHEMA, mergeTag, realMapTag } from 'js-yaml'
	*
	* const schema = CORE_SCHEMA.withTags(mergeTag, realMapTag)
	* ```
	*/
	withTags(...tags) {
		let flatTags = [];
		for (const tag of tags) flatTags = flatTags.concat(tag);
		return new Schema([...this.tags, ...flatTags]);
	}
};
/**
* The YAML 1.2 Failsafe Schema: strings, sequences, and mappings.
*
* @category Schemas
*/
var FAILSAFE_SCHEMA = new Schema([
	strTag,
	seqTag,
	mapTag
]);
new Schema([
	...FAILSAFE_SCHEMA.tags,
	nullJsonTag,
	boolJsonTag,
	intJsonTag,
	floatJsonTag
]);
/**
* The default schema for the loaders. Note, {@link CORE_SCHEMA} comes
* without the `!!merge` tag. You can easily enable it if needed.
*
* @example
* Enable {@link mergeTag}:
*
* ```javascript
* import { load, CORE_SCHEMA, mergeTag } from 'js-yaml'
*
* try {
*   load(data, { schema: CORE_SCHEMA.withTags(mergeTag) })
* } catch (e) {
*   console.error(e)
* }
* ```
*
* @category Schemas
*/
var CORE_SCHEMA = new Schema([
	...FAILSAFE_SCHEMA.tags,
	nullCoreTag,
	boolCoreTag,
	intCoreTag,
	floatCoreTag
]);
/**
* The dumper schema for maximum compatibility. It combines all supported type
* variants from YAML 1.1 and YAML 1.2 so strings matching any of them are
* quoted. This makes the generated YAML more compatible with other parsers.
*
* The schema is based on YAML 1.1, but extends `!!int` and `!!float` to accept
* both YAML 1.1 and Core Schema forms, since Core Schema supports some forms
* that YAML 1.1 does not.
*
* @category Schemas
*/
var DUMP_SCHEMA = new Schema([
	...FAILSAFE_SCHEMA.tags,
	nullYaml11Tag,
	boolYaml11Tag,
	intYaml11Tag,
	floatYaml11Tag,
	timestampTag,
	mergeTag,
	binaryTag,
	omapTag,
	pairsTag,
	setTag
]).withTags({
	...intYaml11Tag,
	resolve: (source, isExplicit, tagName) => {
		const result = intYaml11Tag.resolve(source, isExplicit, tagName);
		return result === NOT_RESOLVED ? intCoreTag.resolve(source, isExplicit, tagName) : result;
	}
}, {
	...floatYaml11Tag,
	resolve: (source, isExplicit, tagName) => {
		const result = floatYaml11Tag.resolve(source, isExplicit, tagName);
		return result === NOT_RESOLVED ? floatCoreTag.resolve(source, isExplicit, tagName) : result;
	}
});
defineMappingTag("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (container, key, value) => {
		container.set(key, value);
		return "";
	},
	has: (container, key) => container.has(key),
	keys: (container) => container.keys(),
	get: (container, key) => container.get(key),
	identify: (data) => data instanceof Map || isPlainObject$1(data),
	represent: (data) => {
		if (data instanceof Map) return data;
		const map = /* @__PURE__ */ new Map();
		const obj = data;
		for (const key of Object.keys(obj)) map.set(key, obj[key]);
		return map;
	}
});
function normalizeKey(key) {
	if (Array.isArray(key)) {
		const array = Array.prototype.slice.call(key);
		for (let index = 0; index < array.length; index++) {
			if (Array.isArray(array[index])) return null;
			if (typeof array[index] === "object" && Object.prototype.toString.call(array[index]) === "[object Object]") array[index] = "[object Object]";
		}
		return String(array);
	}
	if (typeof key === "object" && Object.prototype.toString.call(key) === "[object Object]") return "[object Object]";
	return String(key);
}
defineMappingTag("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: isPlainObject$1,
	represent: (o) => {
		const map = /* @__PURE__ */ new Map();
		for (const key of Object.keys(o)) map.set(key, o[key]);
		return map;
	},
	addPair: (container, key, value) => {
		const normalizedKey = normalizeKey(key);
		if (normalizedKey === null) return "nested arrays are not supported inside keys";
		if (normalizedKey === "__proto__") Object.defineProperty(container, normalizedKey, {
			value,
			enumerable: true,
			configurable: true,
			writable: true
		});
		else container[normalizedKey] = value;
		return "";
	},
	has: (container, key) => {
		const normalizedKey = normalizeKey(key);
		return normalizedKey !== null && Object.prototype.hasOwnProperty.call(container, normalizedKey);
	},
	keys: (container) => Object.keys(container),
	get: (container, key) => {
		const normalizedKey = String(key);
		if (!Object.prototype.hasOwnProperty.call(container, normalizedKey)) return null;
		return container[normalizedKey];
	}
});
var DEFAULT_SNIPPET_OPTIONS = {
	maxLength: 79,
	indent: 1,
	linesBefore: 3,
	linesAfter: 2
};
function getLine(buffer, lineStart, lineEnd, position, maxLineLength) {
	let head = "";
	let tail = "";
	const maxHalfLength = Math.floor(maxLineLength / 2) - 1;
	if (position - lineStart > maxHalfLength) {
		head = " ... ";
		lineStart = position - maxHalfLength + head.length;
	}
	if (lineEnd - position > maxHalfLength) {
		tail = " ...";
		lineEnd = position + maxHalfLength - tail.length;
	}
	return {
		str: head + buffer.slice(lineStart, lineEnd).replace(/\t/g, "→") + tail,
		pos: position - lineStart + head.length
	};
}
function padStart(string, max) {
	return " ".repeat(Math.max(max - string.length, 0)) + string;
}
function makeSnippet(mark, options) {
	if (!mark.buffer) return null;
	const opts = {
		...DEFAULT_SNIPPET_OPTIONS,
		...options
	};
	const re = /\r?\n|\r|\0/g;
	const lineStarts = [0];
	const lineEnds = [];
	let match;
	let foundLineNo = -1;
	while (match = re.exec(mark.buffer)) {
		lineEnds.push(match.index);
		lineStarts.push(match.index + match[0].length);
		if (mark.position <= match.index && foundLineNo < 0) foundLineNo = lineStarts.length - 2;
	}
	if (foundLineNo < 0) foundLineNo = lineStarts.length - 1;
	let result = "";
	const lineNoLength = Math.min(mark.line + opts.linesAfter, lineEnds.length).toString().length;
	const maxLineLength = opts.maxLength - (opts.indent + lineNoLength + 3);
	for (let i = 1; i <= opts.linesBefore; i++) {
		if (foundLineNo - i < 0) break;
		const line = getLine(mark.buffer, lineStarts[foundLineNo - i], lineEnds[foundLineNo - i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo - i]), maxLineLength);
		result = `${" ".repeat(opts.indent)}${padStart((mark.line - i + 1).toString(), lineNoLength)} | ${line.str}\n${result}`;
	}
	const line = getLine(mark.buffer, lineStarts[foundLineNo], lineEnds[foundLineNo], mark.position, maxLineLength);
	result += `${" ".repeat(opts.indent)}${padStart((mark.line + 1).toString(), lineNoLength)} | ${line.str}\n`;
	result += `${"-".repeat(opts.indent + lineNoLength + 3 + line.pos)}^\n`;
	for (let i = 1; i <= opts.linesAfter; i++) {
		if (foundLineNo + i >= lineEnds.length) break;
		const line = getLine(mark.buffer, lineStarts[foundLineNo + i], lineEnds[foundLineNo + i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo + i]), maxLineLength);
		result += `${" ".repeat(opts.indent)}${padStart((mark.line + i + 1).toString(), lineNoLength)} | ${line.str}\n`;
	}
	return result.replace(/\n$/, "");
}
function formatError(exception, compact) {
	let where = "";
	if (!exception.mark) return exception.reason;
	if (exception.mark.name) where += `in "${exception.mark.name}" `;
	where += `(${exception.mark.line + 1}:${exception.mark.column + 1})`;
	if (!compact && exception.mark.snippet) where += `\n\n${exception.mark.snippet}`;
	return `${exception.reason} ${where}`;
}
/**
* A YAML error. Unlike an ordinary `Error`, it adds a source snippet showing
* the location of the problem to the error message, when available.
*
* @category Main
*/
var YAMLException = class YAMLException extends Error {
	reason;
	mark;
	/**
	* Optional `mark` contains source snippet data. Usually, use
	* {@link YAMLException.throwAt} instead of passing it directly.
	*/
	constructor(reason, mark) {
		super();
		this.name = "YAMLException";
		this.reason = reason;
		this.mark = mark;
		this.message = formatError(this, false);
		if (Error.captureStackTrace) Error.captureStackTrace(this, this.constructor);
	}
	/**
	* Returns the formatted error, omitting the source snippet in compact mode.
	*/
	toString(compact) {
		return `${this.name}: ${formatError(this, compact)}`;
	}
	/**
	* Builds a YAMLException with a source snippet and throws it. `source` is
	* the raw input text; `position` is an offset into it.
	*/
	static throwAt(source, position, message, filename = "") {
		let line = 0;
		let lineStart = 0;
		for (let index = 0; index < position; index++) {
			const ch = source.charCodeAt(index);
			if (ch === 10) {
				line++;
				lineStart = index + 1;
			} else if (ch === 13) {
				line++;
				if (source.charCodeAt(index + 1) === 10) index++;
				lineStart = index + 1;
			}
		}
		const mark = {
			name: filename,
			buffer: source,
			position,
			line,
			column: position - lineStart
		};
		mark.snippet = makeSnippet(mark);
		throw new YAMLException(message, mark);
	}
};
/** @category Events */
var EVENT_ID = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
};
/** @category Nodes */
var SCALAR_STYLE = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
};
/** @category Nodes */
var COLLECTION_STYLE = {
	BLOCK: 1,
	FLOW: 2
};
/** @category Nodes */
var CHOMPING_MODE = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
var NO_RANGE$3 = -1;
function simpleEscapeSequence(c) {
	switch (c) {
		case 48: return "\0";
		case 97: return "\x07";
		case 98: return "\b";
		case 116: return "	";
		case 9: return "	";
		case 110: return "\n";
		case 118: return "\v";
		case 102: return "\f";
		case 114: return "\r";
		case 101: return "\x1B";
		case 32: return " ";
		case 34: return "\"";
		case 47: return "/";
		case 92: return "\\";
		case 78: return "";
		case 95: return "\xA0";
		case 76: return "\u2028";
		case 80: return "\u2029";
		default: return "";
	}
}
var simpleEscapeCheck = new Array(256);
var simpleEscapeMap = new Array(256);
for (let i = 0; i < 256; i++) {
	simpleEscapeCheck[i] = simpleEscapeSequence(i) ? 1 : 0;
	simpleEscapeMap[i] = simpleEscapeSequence(i);
}
function charFromCodepoint(c) {
	if (c <= 65535) return String.fromCharCode(c);
	return String.fromCharCode((c - 65536 >> 10) + 55296, (c - 65536 & 1023) + 56320);
}
function fromHexCode$1(c) {
	if (c >= 48 && c <= 57) return c - 48;
	return (c | 32) - 97 + 10;
}
function escapedHexLen$1(c) {
	if (c === 120) return 2;
	if (c === 117) return 4;
	return 8;
}
function skipFoldedBreaks(input, position, end) {
	let breaks = 0;
	while (position < end) {
		const ch = input.charCodeAt(position);
		if (ch === 10) {
			breaks++;
			position++;
		} else if (ch === 13) {
			breaks++;
			position++;
			if (input.charCodeAt(position) === 10) position++;
		} else if (ch === 32 || ch === 9) position++;
		else break;
	}
	return {
		position,
		breaks
	};
}
function foldedBreaks(count) {
	if (count === 1) return " ";
	return "\n".repeat(count - 1);
}
function getPlainValue(input, start, end) {
	let result = "";
	let position = start;
	let captureStart = start;
	let captureEnd = start;
	while (position < end) {
		const ch = input.charCodeAt(position);
		if (ch === 10 || ch === 13) {
			result += input.slice(captureStart, captureEnd);
			const fold = skipFoldedBreaks(input, position, end);
			result += foldedBreaks(fold.breaks);
			position = captureStart = captureEnd = fold.position;
		} else {
			position++;
			if (ch !== 32 && ch !== 9) captureEnd = position;
		}
	}
	return result + input.slice(captureStart, captureEnd);
}
function getSingleQuotedValue(input, start, end) {
	let result = "";
	let position = start;
	let captureStart = start;
	let captureEnd = start;
	while (position < end) {
		const ch = input.charCodeAt(position);
		if (ch === 39) {
			result += input.slice(captureStart, position) + "'";
			position += 2;
			captureStart = captureEnd = position;
		} else if (ch === 10 || ch === 13) {
			result += input.slice(captureStart, captureEnd);
			const fold = skipFoldedBreaks(input, position, end);
			result += foldedBreaks(fold.breaks);
			position = captureStart = captureEnd = fold.position;
		} else {
			position++;
			if (ch !== 32 && ch !== 9) captureEnd = position;
		}
	}
	return result + input.slice(captureStart, end);
}
function getDoubleQuotedValue(input, start, end) {
	let result = "";
	let position = start;
	let captureStart = start;
	let captureEnd = start;
	while (position < end) {
		const ch = input.charCodeAt(position);
		if (ch === 92) {
			result += input.slice(captureStart, position);
			position++;
			const escaped = input.charCodeAt(position);
			if (escaped === 10 || escaped === 13) position = skipFoldedBreaks(input, position, end).position;
			else if (escaped < 256 && simpleEscapeCheck[escaped]) {
				result += simpleEscapeMap[escaped];
				position++;
			} else {
				let hexLength = escapedHexLen$1(escaped);
				let hexResult = 0;
				for (; hexLength > 0; hexLength--) {
					position++;
					const digit = fromHexCode$1(input.charCodeAt(position));
					hexResult = (hexResult << 4) + digit;
				}
				result += charFromCodepoint(hexResult);
				position++;
			}
			captureStart = captureEnd = position;
		} else if (ch === 10 || ch === 13) {
			result += input.slice(captureStart, captureEnd);
			const fold = skipFoldedBreaks(input, position, end);
			result += foldedBreaks(fold.breaks);
			position = captureStart = captureEnd = fold.position;
		} else {
			position++;
			if (ch !== 32 && ch !== 9) captureEnd = position;
		}
	}
	return result + input.slice(captureStart, end);
}
function getBlockValue(input, start, end, indent, chomping, folded) {
	const textIndent = indent < 0 ? 0 : indent;
	const region = input.slice(start, end).replace(/\r\n?/g, "\n");
	const lines = region === "" ? [] : (region.endsWith("\n") ? region.slice(0, -1) : region).split("\n");
	let result = "";
	let didReadContent = false;
	let emptyLines = 0;
	let atMoreIndented = false;
	for (const line of lines) {
		let column = 0;
		while (column < textIndent && line.charCodeAt(column) === 32) column++;
		if (indent < 0 || column >= line.length) {
			emptyLines++;
			continue;
		}
		const content = line.slice(textIndent);
		const first = content.charCodeAt(0);
		if (folded) if (first === 32 || first === 9) {
			atMoreIndented = true;
			result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
		} else if (atMoreIndented) {
			atMoreIndented = false;
			result += "\n".repeat(emptyLines + 1);
		} else if (emptyLines === 0) {
			if (didReadContent) result += " ";
		} else result += "\n".repeat(emptyLines);
		else result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
		result += content;
		didReadContent = true;
		emptyLines = 0;
	}
	if (chomping === CHOMPING_MODE.KEEP) result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
	else if (chomping !== CHOMPING_MODE.STRIP) {
		if (didReadContent) result += "\n";
	}
	return result;
}
/**
* Decodes the scalar referenced by event offsets in `input`.
*
* @category Events
*/
function getScalarValue(input, scalar) {
	if (scalar.valueStart === NO_RANGE$3) return "";
	const { valueStart, valueEnd } = scalar;
	if (scalar.fast) return input.slice(valueStart, valueEnd);
	switch (scalar.style) {
		case SCALAR_STYLE.SINGLE_QUOTED: return getSingleQuotedValue(input, valueStart, valueEnd);
		case SCALAR_STYLE.DOUBLE_QUOTED: return getDoubleQuotedValue(input, valueStart, valueEnd);
		case SCALAR_STYLE.LITERAL_BLOCK: return getBlockValue(input, valueStart, valueEnd, scalar.indent, scalar.chomping, false);
		case SCALAR_STYLE.FOLDED_BLOCK: return getBlockValue(input, valueStart, valueEnd, scalar.indent, scalar.chomping, true);
		default: return getPlainValue(input, valueStart, valueEnd);
	}
}
var DEFAULT_TAG_HANDLERS = Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
});
function tagPercentEncode(source) {
	return encodeURI(source).replace(/!/g, "%21");
}
function tagNameFull(rawTag, tagHandlers) {
	if (rawTag.startsWith("!<") && rawTag.endsWith(">")) return decodeURIComponent(rawTag.slice(2, -1));
	const handleEnd = rawTag.indexOf("!", 1);
	const handle = handleEnd === -1 ? "!" : rawTag.slice(0, handleEnd + 1);
	const prefix = tagHandlers?.[handle] ?? DEFAULT_TAG_HANDLERS[handle] ?? handle;
	return decodeURIComponent(prefix) + decodeURIComponent(rawTag.slice(handle.length));
}
function tagNameShort(fullTag) {
	let tag = fullTag;
	if (tag.charCodeAt(0) === 33) {
		tag = tag.slice(1);
		return `!${tagPercentEncode(tag)}`;
	}
	if (tag.slice(0, 18) === "tag:yaml.org,2002:") return `!!${tagPercentEncode(tag.slice(18))}`;
	return `!<${tagPercentEncode(tag)}>`;
}
var NO_RANGE$2 = -1;
var MERGE_TAG_NAME = "tag:yaml.org,2002:merge";
var DEFAULT_CONSTRUCTOR_OPTIONS = {
	filename: "",
	schema: CORE_SCHEMA,
	json: false,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
};
function eventPosition$1(event) {
	if ("tagStart" in event && event.tagStart !== NO_RANGE$2) return event.tagStart;
	if ("anchorStart" in event && event.anchorStart !== NO_RANGE$2) return event.anchorStart;
	if ("valueStart" in event && event.valueStart !== NO_RANGE$2) return event.valueStart;
	if ("start" in event) return event.start;
	return 0;
}
function throwError$1(state, message) {
	YAMLException.throwAt(state.source, state.position, message, state.filename);
}
function finalizeCollection(state, position, tag, carrier) {
	try {
		return tag.finalize(carrier);
	} catch (error) {
		if (error instanceof YAMLException) throw error;
		YAMLException.throwAt(state.source, position, error instanceof Error ? error.message : String(error), state.filename);
	}
}
function constructScalar(state, event) {
	const source = getScalarValue(state.source, event);
	const rawTag = event.tagStart === NO_RANGE$2 ? "" : state.source.slice(event.tagStart, event.tagEnd);
	const strTag = state.schema.defaultScalarTag;
	if (rawTag !== "") {
		if (rawTag === "!") return {
			value: source,
			tag: strTag
		};
		const tagName = tagNameFull(rawTag, state.tagHandlers);
		const scalarTag = state.schema.lookupScalarTag(tagName);
		if (scalarTag) {
			const result = scalarTag.resolve(source, true, tagName);
			if (result === NOT_RESOLVED) throwError$1(state, `cannot resolve a node with !<${tagName}> explicit tag`);
			return {
				value: result,
				tag: scalarTag
			};
		}
		const collectionTagDef = state.schema.lookupMappingTag(tagName) ?? state.schema.lookupSequenceTag(tagName);
		if (collectionTagDef) {
			if (source !== "") throwError$1(state, `cannot resolve a node with !<${tagName}> explicit tag`);
			const carrier = collectionTagDef.create(tagName);
			return {
				value: collectionTagDef.carrierIsResult ? carrier : finalizeCollection(state, state.position, collectionTagDef, carrier),
				tag: collectionTagDef
			};
		}
		throwError$1(state, `unknown scalar tag !<${tagName}>`);
	}
	if (event.style === SCALAR_STYLE.PLAIN) return state.schema.resolveImplicitScalarTag(source);
	return {
		value: strTag.resolve(source, false, strTag.tagName),
		tag: strTag
	};
}
function collectionTagName(state, event, defaultTagName) {
	const rawTag = event.tagStart === NO_RANGE$2 ? "" : state.source.slice(event.tagStart, event.tagEnd);
	return rawTag === "" || rawTag === "!" ? defaultTagName : tagNameFull(rawTag, state.tagHandlers);
}
function isMappingTag(tag) {
	return tag.nodeKind === "mapping";
}
function chargeMergeWork(state) {
	state.totalMergeKeys++;
	if (state.maxTotalMergeKeys !== -1 && state.totalMergeKeys > state.maxTotalMergeKeys) throwError$1(state, `merge keys exceeded maxTotalMergeKeys (${state.maxTotalMergeKeys})`);
}
function mergeKeys(state, frame, source, sourceTag) {
	chargeMergeWork(state);
	for (const sourceKey of sourceTag.keys(source)) {
		chargeMergeWork(state);
		if (frame.tag.has(frame.value, sourceKey)) continue;
		const err = frame.tag.addPair(frame.value, sourceKey, sourceTag.get(source, sourceKey));
		if (err) throwError$1(state, err);
		frame.overridable ??= /* @__PURE__ */ new Set();
		frame.overridable.add(sourceKey);
	}
}
function mergeSource(state, frame, source, sourceTag) {
	state.position = frame.keyPosition;
	if (isMappingTag(sourceTag)) mergeKeys(state, frame, source, sourceTag);
	else if (sourceTag.nodeKind === "sequence" && Array.isArray(source)) {
		if (source.length > 100) throwError$1(state, "abnormal merge sequence size");
		for (const element of source) {
			const elementTag = state.nodeTags.get(element);
			if (!elementTag) throwError$1(state, "cannot merge mappings; the provided source object is unacceptable");
			mergeKeys(state, frame, element, elementTag);
		}
	} else throwError$1(state, "cannot merge mappings; the provided source object is unacceptable");
}
function addMappingValue(state, frame, key, value, tag) {
	state.position = frame.keyPosition;
	if (frame.keyIsMerge) {
		mergeSource(state, frame, value, tag);
		return;
	}
	if (!state.json && frame.tag.has(frame.value, key) && !frame.overridable?.has(key)) throwError$1(state, "duplicated mapping key");
	const err = frame.tag.addPair(frame.value, key, value);
	if (err) throwError$1(state, err);
	frame.overridable?.delete(key);
}
function addValue(state, value, tag) {
	const frame = state.frames[state.frames.length - 1];
	if (frame.kind === "document") {
		frame.value = value;
		frame.hasValue = true;
	} else if (frame.kind === "sequence") {
		if (isMappingTag(tag)) state.nodeTags.set(value, tag);
		const err = frame.tag.addItem(frame.value, value, frame.index++);
		if (err) throwError$1(state, err);
	} else if (frame.hasKey) {
		const key = frame.key;
		frame.key = void 0;
		frame.hasKey = false;
		addMappingValue(state, frame, key, value, tag);
	} else {
		frame.key = value;
		frame.keyPosition = state.position;
		frame.hasKey = true;
		frame.keyIsMerge = tag.tagName === MERGE_TAG_NAME;
	}
}
function storeAnchor(state, event, value, tag, isValueFinal) {
	if (event.anchorStart !== NO_RANGE$2) {
		const anchor = {
			value,
			tag,
			isValueFinal
		};
		state.anchors.set(state.source.slice(event.anchorStart, event.anchorEnd), anchor);
		return anchor;
	}
	return null;
}
/**
* Constructs JavaScript documents directly from parser events, without an
* intermediate AST.
*
* @category Events
*/
function constructFromEvents(events, options) {
	const state = {
		...DEFAULT_CONSTRUCTOR_OPTIONS,
		...options,
		events,
		documents: [],
		eventIndex: 0,
		position: 0,
		frames: [],
		anchors: /* @__PURE__ */ new Map(),
		nodeTags: /* @__PURE__ */ new Map(),
		tagHandlers: Object.create(null),
		totalMergeKeys: 0,
		aliasCount: 0
	};
	while (state.eventIndex < state.events.length) {
		const event = state.events[state.eventIndex++];
		state.position = eventPosition$1(event);
		switch (event.type) {
			case EVENT_ID.DOCUMENT:
				state.anchors = /* @__PURE__ */ new Map();
				state.nodeTags = /* @__PURE__ */ new Map();
				state.aliasCount = 0;
				state.tagHandlers = Object.create(null);
				for (const directive of event.directives) if (directive.kind === "tag") state.tagHandlers[directive.handle] = directive.prefix;
				state.frames.push({
					kind: "document",
					position: state.position,
					value: void 0,
					hasValue: false
				});
				break;
			case EVENT_ID.SCALAR: {
				const { value, tag } = constructScalar(state, event);
				storeAnchor(state, event, value, tag, true);
				addValue(state, value, tag);
				break;
			}
			case EVENT_ID.SEQUENCE: {
				const tagName = collectionTagName(state, event, "tag:yaml.org,2002:seq");
				const tag = state.schema.lookupSequenceTag(tagName);
				if (!tag) throwError$1(state, `unknown sequence tag !<${tagName}>`);
				const value = tag.create(tagName);
				const anchor = storeAnchor(state, event, value, tag, tag.carrierIsResult);
				state.frames.push({
					kind: "sequence",
					position: state.position,
					value,
					tag,
					anchor,
					index: 0
				});
				break;
			}
			case EVENT_ID.MAPPING: {
				const tagName = collectionTagName(state, event, "tag:yaml.org,2002:map");
				const tag = state.schema.lookupMappingTag(tagName);
				if (!tag) throwError$1(state, `unknown mapping tag !<${tagName}>`);
				const value = tag.create(tagName);
				const anchor = storeAnchor(state, event, value, tag, tag.carrierIsResult);
				state.frames.push({
					kind: "mapping",
					position: state.position,
					value,
					tag,
					anchor,
					key: void 0,
					keyPosition: state.position,
					hasKey: false,
					keyIsMerge: false,
					overridable: null
				});
				break;
			}
			case EVENT_ID.ALIAS: {
				if (state.maxAliases !== -1 && ++state.aliasCount > state.maxAliases) throwError$1(state, `aliases exceeded maxAliases (${state.maxAliases})`);
				const name = state.source.slice(event.anchorStart, event.anchorEnd);
				const anchor = state.anchors.get(name);
				if (!anchor) throwError$1(state, `unidentified alias "${name}"`);
				if (!anchor.isValueFinal) throwError$1(state, `recursive alias "${name}" is not supported for tag ${anchor.tag.tagName} because it uses finalize()`);
				addValue(state, anchor.value, anchor.tag);
				break;
			}
			case EVENT_ID.POP: {
				const frame = state.frames.pop();
				if (frame.kind === "mapping" && frame.hasKey) {
					state.position = frame.keyPosition;
					throwError$1(state, "incomplete mapping pair in event stream");
				}
				if (frame.kind === "document") state.documents.push(frame.value);
				else {
					const value = frame.tag.carrierIsResult ? frame.value : finalizeCollection(state, frame.position, frame.tag, frame.value);
					if (frame.anchor) {
						frame.anchor.value = value;
						frame.anchor.isValueFinal = true;
					}
					addValue(state, value, frame.tag);
				}
				break;
			}
		}
	}
	return state.documents;
}
var NO_RANGE$1 = -1;
var HAS_OWN = Object.prototype.hasOwnProperty;
var CONTEXT_FLOW_IN = 1;
var CONTEXT_FLOW_OUT = 2;
var CONTEXT_BLOCK_IN = 3;
var CONTEXT_BLOCK_OUT = 4;
var PATTERN_NON_PRINTABLE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
var PATTERN_FLOW_INDICATORS = /[,\[\]{}]/;
var PATTERN_TAG_HANDLE = /^(?:!|!!|![0-9A-Za-z-]+!)$/;
var NS_URI_CHAR = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`;
var NS_TAG_CHAR = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
var PATTERN_TAG_URI = new RegExp(`^(?:${NS_URI_CHAR})*$`);
var PATTERN_TAG_SUFFIX = new RegExp(`^(?:${NS_TAG_CHAR})+$`);
var PATTERN_TAG_PREFIX = new RegExp(`^(?:!(?:${NS_URI_CHAR})*|${NS_TAG_CHAR}(?:${NS_URI_CHAR})*)$`);
var DEFAULT_PARSER_OPTIONS = {
	filename: "",
	maxDepth: 100
};
function addDocumentEvent(state, explicitStart, explicitEnd) {
	state.events.push({
		type: EVENT_ID.DOCUMENT,
		explicitStart,
		explicitEnd,
		directives: state.directives
	});
}
function addSequenceEvent(state, start, anchorStart, anchorEnd, tagStart, tagEnd, style) {
	state.events.push({
		type: EVENT_ID.SEQUENCE,
		start,
		anchorStart,
		anchorEnd,
		tagStart,
		tagEnd,
		style
	});
}
function addMappingEvent(state, start, anchorStart, anchorEnd, tagStart, tagEnd, style) {
	state.events.push({
		type: EVENT_ID.MAPPING,
		start,
		anchorStart,
		anchorEnd,
		tagStart,
		tagEnd,
		style
	});
}
function insertFlowPairMappingEvent(state, snapshot) {
	state.events.splice(snapshot.eventsLength, 0, {
		type: EVENT_ID.MAPPING,
		start: snapshot.position,
		anchorStart: NO_RANGE$1,
		anchorEnd: NO_RANGE$1,
		tagStart: NO_RANGE$1,
		tagEnd: NO_RANGE$1,
		style: COLLECTION_STYLE.FLOW
	});
}
function addScalarEvent(state, valueStart, valueEnd, anchorStart, anchorEnd, tagStart, tagEnd, style, chomping = CHOMPING_MODE.CLIP, indent = -1, fast = false) {
	state.events.push({
		type: EVENT_ID.SCALAR,
		valueStart,
		valueEnd,
		anchorStart,
		anchorEnd,
		tagStart,
		tagEnd,
		style,
		chomping,
		indent,
		fast
	});
}
function addAliasEvent(state, anchorStart, anchorEnd) {
	state.events.push({
		type: EVENT_ID.ALIAS,
		anchorStart,
		anchorEnd
	});
}
function addPopEvent(state) {
	state.events.push({ type: EVENT_ID.POP });
}
function addEmptyScalarEvent(state) {
	addScalarEvent(state, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, SCALAR_STYLE.PLAIN);
}
function emptyProperties() {
	return {
		anchorStart: NO_RANGE$1,
		anchorEnd: NO_RANGE$1,
		tagStart: NO_RANGE$1,
		tagEnd: NO_RANGE$1
	};
}
function snapshotState(state) {
	return {
		position: state.position,
		line: state.line,
		lineStart: state.lineStart,
		lineIndent: state.lineIndent,
		firstTabInLine: state.firstTabInLine,
		eventsLength: state.events.length
	};
}
function restoreState(state, snapshot) {
	state.position = snapshot.position;
	state.line = snapshot.line;
	state.lineStart = snapshot.lineStart;
	state.lineIndent = snapshot.lineIndent;
	state.firstTabInLine = snapshot.firstTabInLine;
	state.events.length = snapshot.eventsLength;
}
function throwError(state, message) {
	YAMLException.throwAt(state.input.slice(0, state.length), state.position, message, state.filename);
}
function isEol(c) {
	return c === 10 || c === 13;
}
function isWhiteSpace(c) {
	return c === 9 || c === 32;
}
function isWsOrEol(c) {
	return isWhiteSpace(c) || isEol(c);
}
function isWsOrEolOrEnd(c) {
	return c === 0 || isWsOrEol(c);
}
function isFlowIndicator(c) {
	return c === 44 || c === 91 || c === 93 || c === 123 || c === 125;
}
function fromDecimalCode(c) {
	return c >= 48 && c <= 57 ? c - 48 : -1;
}
function fromHexCode(c) {
	if (c >= 48 && c <= 57) return c - 48;
	const lc = c | 32;
	if (lc >= 97 && lc <= 102) return lc - 97 + 10;
	return -1;
}
function escapedHexLen(c) {
	if (c === 120) return 2;
	if (c === 117) return 4;
	if (c === 85) return 8;
	return 0;
}
function isSimpleEscape(c) {
	return c === 48 || c === 97 || c === 98 || c === 116 || c === 9 || c === 110 || c === 118 || c === 102 || c === 114 || c === 101 || c === 32 || c === 34 || c === 47 || c === 92 || c === 78 || c === 95 || c === 76 || c === 80;
}
function consumeLineBreak(state) {
	if (state.input.charCodeAt(state.position) === 10) state.position++;
	else {
		state.position++;
		if (state.input.charCodeAt(state.position) === 10) state.position++;
	}
	state.line++;
	state.lineStart = state.position;
	state.lineIndent = 0;
	state.firstTabInLine = -1;
}
function skipSeparationSpace(state, allowComments) {
	let lineBreaks = 0;
	let ch = state.input.charCodeAt(state.position);
	let hasSeparation = state.position === state.lineStart || isWsOrEol(state.input.charCodeAt(state.position - 1));
	while (ch !== 0) {
		while (isWhiteSpace(ch)) {
			hasSeparation = true;
			if (ch === 9 && state.firstTabInLine === -1) state.firstTabInLine = state.position;
			ch = state.input.charCodeAt(++state.position);
		}
		if (allowComments && hasSeparation && ch === 35) do
			ch = state.input.charCodeAt(++state.position);
		while (!isEol(ch) && ch !== 0);
		if (!isEol(ch)) break;
		consumeLineBreak(state);
		lineBreaks++;
		hasSeparation = true;
		ch = state.input.charCodeAt(state.position);
		while (ch === 32) {
			state.lineIndent++;
			ch = state.input.charCodeAt(++state.position);
		}
	}
	return lineBreaks;
}
function testDocumentSeparator(state, position = state.position) {
	const ch = state.input.charCodeAt(position);
	if ((ch === 45 || ch === 46) && ch === state.input.charCodeAt(position + 1) && ch === state.input.charCodeAt(position + 2)) {
		const following = state.input.charCodeAt(position + 3);
		return following === 0 || isWsOrEol(following);
	}
	return false;
}
function skipByteOrderMark(state) {
	if (state.position === state.lineStart && state.input.charCodeAt(state.position) === 65279) {
		state.position++;
		state.lineStart = state.position;
	}
}
function testDocumentBoundary(state) {
	if (state.position !== state.lineStart) return false;
	if (testDocumentSeparator(state)) return true;
	if (state.input.charCodeAt(state.position) !== 65279) return false;
	const snapshot = snapshotState(state);
	skipByteOrderMark(state);
	skipSeparationSpace(state, true);
	const ch = state.input.charCodeAt(state.position);
	const result = state.position === state.lineStart && (ch === 37 || ch === 45 && testDocumentSeparator(state));
	restoreState(state, snapshot);
	return result;
}
function skipUntilLineEnd(state) {
	let ch = state.input.charCodeAt(state.position);
	while (ch !== 0 && !isEol(ch)) ch = state.input.charCodeAt(++state.position);
}
function checkPrintable(state, start, end) {
	if (PATTERN_NON_PRINTABLE.test(state.input.slice(start, end))) throwError(state, "the stream contains non-printable characters");
}
function readTagProperty(state, props, inFlow) {
	if (state.input.charCodeAt(state.position) !== 33) return false;
	if (props.tagStart !== NO_RANGE$1) throwError(state, "duplication of a tag property");
	const start = state.position;
	let isVerbatim = false;
	let isNamed = false;
	let tagHandle = "!";
	let ch = state.input.charCodeAt(++state.position);
	if (ch === 60) {
		isVerbatim = true;
		ch = state.input.charCodeAt(++state.position);
	} else if (ch === 33) {
		isNamed = true;
		tagHandle = "!!";
		ch = state.input.charCodeAt(++state.position);
	}
	let suffixStart = state.position;
	let tagName;
	if (isVerbatim) {
		while (ch !== 0 && ch !== 62) ch = state.input.charCodeAt(++state.position);
		if (ch !== 62) throwError(state, "unexpected end of the stream within a verbatim tag");
		tagName = state.input.slice(suffixStart, state.position);
		state.position++;
	} else {
		while (ch !== 0 && !isWsOrEol(ch) && !(inFlow && isFlowIndicator(ch))) {
			if (ch === 33) if (!isNamed) {
				tagHandle = state.input.slice(suffixStart - 1, state.position + 1);
				if (!PATTERN_TAG_HANDLE.test(tagHandle)) throwError(state, "named tag handle cannot contain such characters");
				isNamed = true;
				suffixStart = state.position + 1;
			} else throwError(state, "tag suffix cannot contain exclamation marks");
			ch = state.input.charCodeAt(++state.position);
		}
		tagName = state.input.slice(suffixStart, state.position);
		if (PATTERN_FLOW_INDICATORS.test(tagName)) throwError(state, "tag suffix cannot contain flow indicator characters");
	}
	if (tagName && !(isVerbatim ? PATTERN_TAG_URI.test(tagName) : PATTERN_TAG_SUFFIX.test(tagName))) throwError(state, `tag name cannot contain such characters: ${tagName}`);
	if (!isVerbatim && tagHandle !== "!" && tagHandle !== "!!" && !HAS_OWN.call(state.tagHandlers, tagHandle)) throwError(state, `undeclared tag handle "${tagHandle}"`);
	props.tagStart = start;
	props.tagEnd = state.position;
	return true;
}
function readAnchorProperty(state, props) {
	if (state.input.charCodeAt(state.position) !== 38) return false;
	if (props.anchorStart !== NO_RANGE$1) throwError(state, "duplication of an anchor property");
	state.position++;
	const start = state.position;
	while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position)) && !isFlowIndicator(state.input.charCodeAt(state.position))) state.position++;
	if (state.position === start) throwError(state, "name of an anchor node must contain at least one character");
	props.anchorStart = start;
	props.anchorEnd = state.position;
	return true;
}
function readAlias(state, props) {
	if (state.input.charCodeAt(state.position) !== 42) return false;
	if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) throwError(state, "alias node should not have any properties");
	state.position++;
	const start = state.position;
	while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position)) && !isFlowIndicator(state.input.charCodeAt(state.position))) state.position++;
	if (state.position === start) throwError(state, "name of an alias node must contain at least one character");
	addAliasEvent(state, start, state.position);
	return true;
}
function readFlowScalarBreak(state, nodeIndent) {
	skipSeparationSpace(state, false);
	if (state.lineIndent < nodeIndent) throwError(state, "deficient indentation");
}
function readSingleQuotedScalar(state, nodeIndent, props) {
	if (state.input.charCodeAt(state.position) !== 39) return false;
	state.position++;
	const start = state.position;
	let simple = true;
	while (state.input.charCodeAt(state.position) !== 0) {
		const ch = state.input.charCodeAt(state.position);
		if (ch === 39) {
			if (state.input.charCodeAt(state.position + 1) === 39) {
				simple = false;
				state.position += 2;
				continue;
			}
			const end = state.position;
			state.position++;
			addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.SINGLE_QUOTED, CHOMPING_MODE.CLIP, -1, simple);
			return true;
		}
		if (isEol(ch)) {
			simple = false;
			readFlowScalarBreak(state, nodeIndent);
		} else if (state.position === state.lineStart && testDocumentSeparator(state)) throwError(state, "unexpected end of the document within a single quoted scalar");
		else if (ch !== 9 && ch < 32) throwError(state, "expected valid JSON character");
		else state.position++;
	}
	throwError(state, "unexpected end of the stream within a single quoted scalar");
}
function readDoubleQuotedScalar(state, nodeIndent, props) {
	if (state.input.charCodeAt(state.position) !== 34) return false;
	state.position++;
	const start = state.position;
	let simple = true;
	while (state.input.charCodeAt(state.position) !== 0) {
		const ch = state.input.charCodeAt(state.position);
		if (ch === 34) {
			const end = state.position;
			state.position++;
			addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.DOUBLE_QUOTED, CHOMPING_MODE.CLIP, -1, simple);
			return true;
		}
		if (ch === 92) {
			simple = false;
			const escaped = state.input.charCodeAt(++state.position);
			if (isEol(escaped)) readFlowScalarBreak(state, nodeIndent);
			else if (isSimpleEscape(escaped)) state.position++;
			else {
				let hexLength = escapedHexLen(escaped);
				if (hexLength === 0) throwError(state, "unknown escape sequence");
				while (hexLength-- > 0) {
					state.position++;
					if (fromHexCode(state.input.charCodeAt(state.position)) < 0) throwError(state, "expected hexadecimal character");
				}
				state.position++;
			}
		} else if (isEol(ch)) {
			simple = false;
			readFlowScalarBreak(state, nodeIndent);
		} else if (state.position === state.lineStart && testDocumentSeparator(state)) throwError(state, "unexpected end of the document within a double quoted scalar");
		else if (ch !== 9 && ch < 32) throwError(state, "expected valid JSON character");
		else state.position++;
	}
	throwError(state, "unexpected end of the stream within a double quoted scalar");
}
function readBlockScalar(state, parentIndent, props) {
	const ch = state.input.charCodeAt(state.position);
	let chomping = CHOMPING_MODE.CLIP;
	let indent = -1;
	let detectedIndent = false;
	if (ch !== 124 && ch !== 62) return false;
	const style = ch === 124 ? SCALAR_STYLE.LITERAL_BLOCK : SCALAR_STYLE.FOLDED_BLOCK;
	state.position++;
	while (state.input.charCodeAt(state.position) !== 0) {
		const current = state.input.charCodeAt(state.position);
		const digit = fromDecimalCode(current);
		if (current === 43 || current === 45) {
			if (chomping !== CHOMPING_MODE.CLIP) throwError(state, "repeat of a chomping mode identifier");
			chomping = current === 43 ? CHOMPING_MODE.KEEP : CHOMPING_MODE.STRIP;
			state.position++;
		} else if (digit >= 0) {
			if (digit === 0) throwError(state, "bad explicit indentation width of a block scalar; it cannot be less than one");
			if (detectedIndent) throwError(state, "repeat of an indentation width identifier");
			indent = parentIndent + digit - 1;
			detectedIndent = true;
			state.position++;
		} else break;
	}
	let hadWhitespace = false;
	while (isWhiteSpace(state.input.charCodeAt(state.position))) {
		hadWhitespace = true;
		state.position++;
	}
	if (hadWhitespace && state.input.charCodeAt(state.position) === 35) skipUntilLineEnd(state);
	if (isEol(state.input.charCodeAt(state.position))) consumeLineBreak(state);
	else if (state.input.charCodeAt(state.position) !== 0) throwError(state, "a line break is expected");
	let contentIndent = detectedIndent ? indent : -1;
	let maxLeadingIndent = 0;
	const valueStart = state.position;
	let valueEnd = state.position;
	while (state.input.charCodeAt(state.position) !== 0) {
		const linePosition = state.position;
		let column = 0;
		while (state.input.charCodeAt(linePosition + column) === 32) column++;
		const first = state.input.charCodeAt(linePosition + column);
		if (first === 0) {
			if (contentIndent >= 0) {
				if (column > contentIndent) valueEnd = linePosition + column;
			} else if (column > 0) valueEnd = linePosition + column;
			break;
		}
		if (testDocumentBoundary(state)) break;
		if (!detectedIndent && contentIndent === -1 && isEol(first)) maxLeadingIndent = Math.max(maxLeadingIndent, column);
		if (!detectedIndent && contentIndent === -1 && !isEol(first)) {
			if (first === 9 && column < parentIndent) {
				state.position = linePosition + column;
				throwError(state, "tab characters must not be used in indentation");
			}
			if (column < maxLeadingIndent) {
				state.position = linePosition + column;
				throwError(state, "bad indentation of a mapping entry");
			}
		}
		if (contentIndent === -1 && first !== 0 && !isEol(first) && column < parentIndent) {
			state.lineIndent = column;
			state.position = linePosition + column;
			break;
		}
		if (!detectedIndent && first !== 0 && !isEol(first) && contentIndent === -1) contentIndent = column;
		const requiredIndent = contentIndent === -1 ? parentIndent + 1 : contentIndent;
		if (first !== 0 && !isEol(first) && column < requiredIndent) {
			state.lineIndent = column;
			state.position = linePosition + column;
			break;
		}
		skipUntilLineEnd(state);
		valueEnd = state.position;
		if (isEol(state.input.charCodeAt(state.position))) {
			consumeLineBreak(state);
			valueEnd = state.position;
		}
	}
	checkPrintable(state, valueStart, valueEnd);
	addScalarEvent(state, valueStart, valueEnd, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, style, chomping, contentIndent);
	return true;
}
function canStartPlainScalar(state, nodeContext) {
	const ch = state.input.charCodeAt(state.position);
	const inFlow = nodeContext === CONTEXT_FLOW_IN;
	if (ch === 0 || isWsOrEol(ch) || ch === 35 || ch === 38 || ch === 42 || ch === 33 || ch === 124 || ch === 62 || ch === 39 || ch === 34 || ch === 37 || ch === 64 || ch === 96 || inFlow && isFlowIndicator(ch)) return false;
	if (ch === 63 || ch === 45) {
		const following = state.input.charCodeAt(state.position + 1);
		if (isWsOrEolOrEnd(following) || inFlow && isFlowIndicator(following)) return false;
	}
	return true;
}
function readPlainScalar(state, nodeIndent, nodeContext, props) {
	if (!canStartPlainScalar(state, nodeContext)) return false;
	const start = state.position;
	let end = state.position;
	let ch = state.input.charCodeAt(state.position);
	const inFlow = nodeContext === CONTEXT_FLOW_IN;
	let multiline = false;
	while (ch !== 0) {
		if (testDocumentBoundary(state)) break;
		if (ch === 58) {
			const following = state.input.charCodeAt(state.position + 1);
			if (isWsOrEolOrEnd(following) || inFlow && isFlowIndicator(following)) break;
		} else if (ch === 35) {
			if (isWsOrEol(state.input.charCodeAt(state.position - 1))) break;
		} else if (inFlow && isFlowIndicator(ch)) break;
		else if (isEol(ch)) {
			const savedPosition = state.position;
			const savedLine = state.line;
			const savedLineStart = state.lineStart;
			const savedLineIndent = state.lineIndent;
			skipSeparationSpace(state, false);
			if (state.lineIndent >= nodeIndent) {
				multiline = true;
				ch = state.input.charCodeAt(state.position);
				continue;
			}
			state.position = savedPosition;
			state.line = savedLine;
			state.lineStart = savedLineStart;
			state.lineIndent = savedLineIndent;
			break;
		}
		if (!isWhiteSpace(ch)) end = state.position + 1;
		ch = state.input.charCodeAt(++state.position);
	}
	if (end === start) return false;
	checkPrintable(state, start, end);
	addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.PLAIN, CHOMPING_MODE.CLIP, -1, !multiline);
	return true;
}
function skipFlowSeparationSpace(state, nodeIndent) {
	const startLine = state.line;
	skipSeparationSpace(state, true);
	if (state.line > startLine && state.lineIndent < nodeIndent || state.firstTabInLine !== -1 && state.lineIndent < nodeIndent) throwError(state, "deficient indentation");
}
function readFlowCollection(state, nodeIndent, props) {
	const ch = state.input.charCodeAt(state.position);
	const isMapping = ch === 123;
	const start = state.position;
	let readNext = true;
	if (ch !== 91 && ch !== 123) return false;
	const terminator = isMapping ? 125 : 93;
	if (isMapping) addMappingEvent(state, start, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.FLOW);
	else addSequenceEvent(state, start, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.FLOW);
	state.position++;
	while (state.input.charCodeAt(state.position) !== 0) {
		skipFlowSeparationSpace(state, nodeIndent);
		let ch = state.input.charCodeAt(state.position);
		if (ch === terminator) {
			state.position++;
			addPopEvent(state);
			return true;
		} else if (!readNext) throwError(state, "missed comma between flow collection entries");
		else if (ch === 44) throwError(state, "expected the node content, but found ','");
		let isPair = false;
		let isExplicitPair = false;
		if (ch === 63 && isWsOrEol(state.input.charCodeAt(state.position + 1))) {
			isPair = isExplicitPair = true;
			state.position += 1;
			skipFlowSeparationSpace(state, nodeIndent);
		}
		const entryLine = state.line;
		const entryStart = snapshotState(state);
		const keyWasRead = parseNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
		skipFlowSeparationSpace(state, nodeIndent);
		ch = state.input.charCodeAt(state.position);
		if ((isMapping || isExplicitPair || state.line === entryLine) && ch === 58) {
			isPair = true;
			state.position++;
			skipFlowSeparationSpace(state, nodeIndent);
			if (!isMapping) {
				insertFlowPairMappingEvent(state, entryStart);
				if (!keyWasRead) addEmptyScalarEvent(state);
			} else if (!keyWasRead) addEmptyScalarEvent(state);
			if (!parseNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true)) addEmptyScalarEvent(state);
			skipFlowSeparationSpace(state, nodeIndent);
			if (!isMapping) addPopEvent(state);
		} else if (isMapping && isPair) {
			if (!keyWasRead) addEmptyScalarEvent(state);
			addEmptyScalarEvent(state);
		} else if (isMapping) addEmptyScalarEvent(state);
		else if (isPair) {
			insertFlowPairMappingEvent(state, entryStart);
			if (!keyWasRead) addEmptyScalarEvent(state);
			addEmptyScalarEvent(state);
			addPopEvent(state);
		}
		ch = state.input.charCodeAt(state.position);
		if (ch === 44) {
			readNext = true;
			state.position++;
		} else readNext = false;
	}
	throwError(state, "unexpected end of the stream within a flow collection");
}
function readBlockSequence(state, nodeIndent, props) {
	if (state.firstTabInLine !== -1 || state.input.charCodeAt(state.position) !== 45 || !isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) return false;
	addSequenceEvent(state, state.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.BLOCK);
	while (state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) {
		if (state.firstTabInLine !== -1) {
			state.position = state.firstTabInLine;
			throwError(state, "tab characters must not be used in indentation");
		}
		const entryLine = state.line;
		state.position++;
		const hadBreak = skipSeparationSpace(state, true) > 0;
		if (state.firstTabInLine !== -1 && state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) throwError(state, "bad indentation of a sequence entry");
		if (hadBreak && state.lineIndent <= nodeIndent) addEmptyScalarEvent(state);
		else parseNode(state, nodeIndent, CONTEXT_BLOCK_IN, false, true);
		skipSeparationSpace(state, true);
		if (state.lineIndent < nodeIndent || state.position >= state.length) break;
		if (state.lineIndent > nodeIndent) throwError(state, "bad indentation of a sequence entry");
		if (state.line === entryLine && state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) throwError(state, "bad indentation of a sequence entry");
	}
	addPopEvent(state);
	return true;
}
function readBlockMapping(state, nodeIndent, flowIndent, props) {
	let atExplicitKey = false;
	let detected = false;
	let mappingOpened = false;
	let pendingExplicitKey = false;
	if (state.firstTabInLine !== -1) return false;
	let ch = state.input.charCodeAt(state.position);
	while (ch !== 0) {
		if (!atExplicitKey && state.firstTabInLine !== -1) {
			state.position = state.firstTabInLine;
			throwError(state, "tab characters must not be used in indentation");
		}
		const following = state.input.charCodeAt(state.position + 1);
		const entryLine = state.line;
		if ((ch === 63 || ch === 58) && isWsOrEolOrEnd(following)) {
			if (!mappingOpened) {
				addMappingEvent(state, state.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.BLOCK);
				mappingOpened = true;
			}
			if (ch === 63) {
				if (atExplicitKey) addEmptyScalarEvent(state);
				detected = true;
				atExplicitKey = true;
			} else if (atExplicitKey) atExplicitKey = false;
			else {
				addEmptyScalarEvent(state);
				detected = true;
				atExplicitKey = false;
			}
			state.position += 1;
			pendingExplicitKey = true;
		} else {
			if (atExplicitKey) {
				addEmptyScalarEvent(state);
				atExplicitKey = false;
			}
			const beforeKey = snapshotState(state);
			if (!parseNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true)) break;
			if (state.line === entryLine) {
				ch = state.input.charCodeAt(state.position);
				while (isWhiteSpace(ch)) ch = state.input.charCodeAt(++state.position);
				if (ch === 58) {
					ch = state.input.charCodeAt(++state.position);
					if (!isWsOrEolOrEnd(ch)) throwError(state, "a whitespace character is expected after the key-value separator within a block mapping");
					if (!mappingOpened) {
						restoreState(state, beforeKey);
						addMappingEvent(state, beforeKey.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.BLOCK);
						mappingOpened = true;
						parseNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true);
						ch = state.input.charCodeAt(state.position);
						while (isWhiteSpace(ch)) ch = state.input.charCodeAt(++state.position);
						state.position++;
					}
					detected = true;
					atExplicitKey = false;
					pendingExplicitKey = false;
				} else if (detected) throwError(state, "expected ':' after a mapping key");
				else {
					if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) {
						restoreState(state, beforeKey);
						return false;
					}
					return true;
				}
			} else if (detected) throwError(state, "can not read a block mapping entry; a multiline key may not be an implicit key");
			else {
				if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) {
					restoreState(state, beforeKey);
					return false;
				}
				return true;
			}
		}
		if (parseNode(state, nodeIndent, CONTEXT_BLOCK_OUT, true, pendingExplicitKey)) pendingExplicitKey = false;
		if (!atExplicitKey) {
			if (pendingExplicitKey) {
				addEmptyScalarEvent(state);
				pendingExplicitKey = false;
			}
		}
		skipSeparationSpace(state, true);
		ch = state.input.charCodeAt(state.position);
		if ((state.line === entryLine || state.lineIndent > nodeIndent) && ch !== 0) throwError(state, "bad indentation of a mapping entry");
		else if (state.lineIndent < nodeIndent) break;
	}
	if (!detected) return false;
	if (atExplicitKey) addEmptyScalarEvent(state);
	if (mappingOpened) addPopEvent(state);
	return true;
}
function parseNode(state, parentIndent, nodeContext, allowToSeek, allowCompact, allowPropertyMapping = true) {
	if (state.depth >= state.maxDepth) throwError(state, `nesting exceeded maxDepth (${state.maxDepth})`);
	state.depth++;
	let indentStatus = 1;
	let atNewLine = false;
	let hasContent = false;
	let propertyStart = null;
	const props = emptyProperties();
	let allowBlockScalars = nodeContext === CONTEXT_BLOCK_OUT || nodeContext === CONTEXT_BLOCK_IN;
	let allowBlockCollections = allowBlockScalars;
	const allowBlockStyles = allowBlockScalars;
	if (allowToSeek && skipSeparationSpace(state, true)) {
		atNewLine = true;
		if (state.lineIndent > parentIndent) indentStatus = 1;
		else if (state.lineIndent === parentIndent) indentStatus = 0;
		else indentStatus = -1;
	}
	if (indentStatus === 1) while (true) {
		const ch = state.input.charCodeAt(state.position);
		const propertyState = snapshotState(state);
		if (atNewLine && indentStatus !== 1 && (ch === 33 || ch === 38)) break;
		if (atNewLine && allowBlockStyles && (props.tagStart !== NO_RANGE$1 || props.anchorStart !== NO_RANGE$1) && (ch === 33 || ch === 38)) {
			const fallbackState = snapshotState(state);
			const flowIndent = parentIndent + 1;
			if (readBlockMapping(state, state.position - state.lineStart, flowIndent, props) && state.events[fallbackState.eventsLength]?.type === EVENT_ID.MAPPING) {
				state.depth--;
				return true;
			}
			restoreState(state, fallbackState);
		}
		if (atNewLine && (ch === 33 && props.tagStart !== NO_RANGE$1 || ch === 38 && props.anchorStart !== NO_RANGE$1)) break;
		if (!readTagProperty(state, props, nodeContext === CONTEXT_FLOW_IN) && !readAnchorProperty(state, props)) break;
		if (propertyStart === null) propertyStart = propertyState;
		if (skipSeparationSpace(state, true)) {
			atNewLine = true;
			allowBlockCollections = allowBlockStyles;
			if (state.lineIndent > parentIndent) indentStatus = 1;
			else if (state.lineIndent === parentIndent) indentStatus = 0;
			else indentStatus = -1;
		} else allowBlockCollections = false;
	}
	if (allowBlockCollections) allowBlockCollections = atNewLine || allowCompact;
	if (indentStatus === 1 || nodeContext === CONTEXT_BLOCK_OUT) {
		const flowIndent = nodeContext === CONTEXT_FLOW_IN || nodeContext === CONTEXT_FLOW_OUT ? parentIndent : parentIndent + 1;
		const blockIndent = state.position - state.lineStart;
		if (indentStatus === 1) if (allowBlockCollections && (readBlockSequence(state, blockIndent, props) || readBlockMapping(state, blockIndent, flowIndent, props)) || readFlowCollection(state, flowIndent, props)) hasContent = true;
		else {
			const ch = state.input.charCodeAt(state.position);
			if (propertyStart !== null && allowPropertyMapping && allowBlockStyles && !allowBlockCollections && ch !== 124 && ch !== 62) {
				const fallbackState = snapshotState(state);
				const propertyIndent = propertyStart.position - propertyStart.lineStart;
				restoreState(state, propertyStart);
				if (readBlockMapping(state, propertyIndent, flowIndent, emptyProperties()) && state.events[fallbackState.eventsLength]?.type === EVENT_ID.MAPPING) hasContent = true;
				else restoreState(state, fallbackState);
			}
			if (!hasContent && (allowBlockScalars && readBlockScalar(state, flowIndent, props) || readSingleQuotedScalar(state, flowIndent, props) || readDoubleQuotedScalar(state, flowIndent, props) || readAlias(state, props) || readPlainScalar(state, flowIndent, nodeContext, props))) hasContent = true;
		}
		else if (indentStatus === 0) hasContent = allowBlockCollections && readBlockSequence(state, blockIndent, props);
	}
	allowBlockScalars = allowBlockScalars && !hasContent;
	if (!hasContent && (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1 || allowBlockScalars)) {
		addScalarEvent(state, NO_RANGE$1, NO_RANGE$1, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.PLAIN);
		hasContent = true;
	}
	state.depth--;
	return hasContent || props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1;
}
function readDirective(state) {
	if (state.lineIndent > 0 || state.input.charCodeAt(state.position) !== 37) return false;
	state.position++;
	const nameStart = state.position;
	while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position))) state.position++;
	const name = state.input.slice(nameStart, state.position);
	const args = [];
	if (name.length === 0) throwError(state, "directive name must not be less than one character in length");
	while (state.input.charCodeAt(state.position) !== 0 && !isEol(state.input.charCodeAt(state.position))) {
		while (isWhiteSpace(state.input.charCodeAt(state.position))) state.position++;
		if (state.input.charCodeAt(state.position) === 35 || isEol(state.input.charCodeAt(state.position)) || state.input.charCodeAt(state.position) === 0) break;
		const start = state.position;
		while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position))) state.position++;
		args.push(state.input.slice(start, state.position));
	}
	if (isEol(state.input.charCodeAt(state.position))) consumeLineBreak(state);
	if (name === "YAML") {
		if (state.directives.some((directive) => directive.kind === "yaml")) throwError(state, "duplication of %YAML directive");
		if (args.length !== 1) throwError(state, "YAML directive accepts exactly one argument");
		const match = /^([0-9]+)\.([0-9]+)$/.exec(args[0]);
		if (match === null) throwError(state, "ill-formed argument of the YAML directive");
		if (parseInt(match[1], 10) !== 1) throwError(state, "unacceptable YAML version of the document");
		state.directives.push({
			kind: "yaml",
			version: args[0]
		});
	} else if (name === "TAG") {
		if (args.length !== 2) throwError(state, "TAG directive accepts exactly two arguments");
		const [handle, prefix] = args;
		if (!PATTERN_TAG_HANDLE.test(handle)) throwError(state, "ill-formed tag handle (first argument) of the TAG directive");
		if (HAS_OWN.call(state.tagHandlers, handle)) throwError(state, `there is a previously declared suffix for "${handle}" tag handle`);
		if (!PATTERN_TAG_PREFIX.test(prefix)) throwError(state, "ill-formed tag prefix (second argument) of the TAG directive");
		state.tagHandlers[handle] = prefix;
		state.directives.push({
			kind: "tag",
			handle,
			prefix
		});
	}
	return true;
}
function readDocument(state) {
	state.directives = [];
	state.tagHandlers = Object.create(null);
	let hasDirectives = false;
	skipSeparationSpace(state, true);
	while (readDirective(state)) {
		hasDirectives = true;
		skipSeparationSpace(state, true);
	}
	let explicitStart = false;
	let explicitEnd = false;
	let allowCompact = true;
	if (state.lineIndent === 0 && state.input.charCodeAt(state.position) === 45 && state.input.charCodeAt(state.position + 1) === 45 && state.input.charCodeAt(state.position + 2) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 3))) {
		explicitStart = true;
		const markerLine = state.line;
		state.position += 3;
		skipSeparationSpace(state, true);
		allowCompact = state.line > markerLine;
	} else if (hasDirectives) throwError(state, "directives end mark is expected");
	const documentEventIndex = state.events.length;
	if (!explicitStart && state.position === state.lineStart && state.input.charCodeAt(state.position) === 46 && testDocumentSeparator(state)) {
		state.position += 3;
		skipSeparationSpace(state, true);
		return;
	}
	addDocumentEvent(state, explicitStart, false);
	if (!parseNode(state, state.lineIndent - 1, CONTEXT_BLOCK_OUT, false, allowCompact, allowCompact)) addEmptyScalarEvent(state);
	skipSeparationSpace(state, true);
	if (state.position === state.lineStart && testDocumentSeparator(state)) {
		explicitEnd = state.input.charCodeAt(state.position) === 46;
		if (explicitEnd) {
			const markerLine = state.line;
			state.position += 3;
			skipSeparationSpace(state, true);
			if (state.line === markerLine && state.position < state.length) throwError(state, "end of the stream or a document separator is expected");
		}
	}
	const documentEvent = state.events[documentEventIndex];
	if (documentEvent?.type === EVENT_ID.DOCUMENT) documentEvent.explicitEnd = explicitEnd;
	addPopEvent(state);
	if (!explicitEnd && state.position < state.length && !testDocumentBoundary(state)) throwError(state, "end of the stream or a document separator is expected");
}
/**
* Parses YAML into a flat event stream referencing source text by offsets.
*
* @category Events
*/
function parseEvents(input, options) {
	const length = input.length;
	const state = {
		...DEFAULT_PARSER_OPTIONS,
		...options,
		input: `${input}\0`,
		length,
		position: 0,
		line: 0,
		lineStart: 0,
		lineIndent: 0,
		firstTabInLine: -1,
		depth: 0,
		directives: [],
		tagHandlers: Object.create(null),
		events: []
	};
	const nullpos = input.indexOf("\0");
	if (nullpos !== -1) YAMLException.throwAt(input, nullpos, "null byte is not allowed in input", state.filename);
	while (state.position < state.length) {
		skipByteOrderMark(state);
		skipSeparationSpace(state, true);
		if (state.position >= state.length) break;
		const documentStart = state.position;
		readDocument(state);
		if (state.position === documentStart)
 /* c8 ignore next */
		throwError(state, "can not read a document");
	}
	return state.events;
}
var DEFAULT_LOAD_OPTIONS = {
	...DEFAULT_PARSER_OPTIONS,
	...DEFAULT_CONSTRUCTOR_OPTIONS
};
function loadDocuments(input, options = {}) {
	const opts = {
		...DEFAULT_LOAD_OPTIONS,
		...options
	};
	const source = String(input);
	const PARSER_OPT_KEYS = Object.keys(DEFAULT_PARSER_OPTIONS);
	const CONSTRUCTOR_OPT_KEYS = Object.keys(DEFAULT_CONSTRUCTOR_OPTIONS);
	return constructFromEvents(parseEvents(source, pick(opts, PARSER_OPT_KEYS)), {
		...pick(opts, CONSTRUCTOR_OPT_KEYS),
		source
	});
}
/**
* Parses `string` as a single YAML document. Throws {@link YAMLException} on
* error. This function does not understand multi-document or empty sources; it
* throws an exception on those.
*
* > [!NOTE]
* > 1. When processing untrusted input, see the
* >    [security considerations](../docs/safety.md).
* > 2. All exceptions MUST be caught, not just {@link YAMLException}.
* > 3. The default {@link CORE_SCHEMA} comes without the `!!merge` tag. You can
* >    easily enable it if needed.
* > 4. The default {@link mapTag} is `{}`-object based, with known limitations
* >    (see description). For full compatibility use {@link realMapTag}
* >    instead (it uses native JS `Map`).
*
* @example
* Enable {@link mergeTag} and {@link realMapTag}:
*
* ```javascript
* import { load, CORE_SCHEMA, mergeTag, realMapTag } from 'js-yaml'
*
* try {
*   load(data, { schema: CORE_SCHEMA.withTags(mergeTag, realMapTag) })
* } catch (e) {
*   console.error(e)
* }
* ```
*
* @category Main
*/
function load(input, options) {
	const documents = loadDocuments(input, options);
	if (documents.length === 0) throw new YAMLException("expected a document, but the input is empty");
	if (documents.length === 1) return documents[0];
	throw new YAMLException("expected a single document in the stream, but found more");
}
var INVALID = Symbol("INVALID");
function buildRepresentTypes(schema) {
	const defaultTags = new Set([
		schema.defaultScalarTag,
		schema.defaultSequenceTag,
		schema.defaultMappingTag
	].filter((t) => t !== void 0));
	const implicitScalars = schema.implicitScalarTags;
	const explicitTags = schema.tags.filter((t) => !(t.nodeKind === "scalar" && t.implicit) && !defaultTags.has(t));
	const defaultTagsLast = schema.tags.filter((t) => defaultTags.has(t));
	return [
		...implicitScalars.map((tag) => ({
			tag,
			implicitTag: true
		})),
		...explicitTags.map((tag) => ({
			tag,
			implicitTag: false
		})),
		...defaultTagsLast.map((tag) => ({
			tag,
			implicitTag: true
		}))
	];
}
function matchTag(state, object) {
	for (let index = 0, length = state.representTypes.length; index < length; index += 1) {
		const { tag, implicitTag } = state.representTypes[index];
		if (tag.identify(object)) {
			let tagName;
			if (tag.matchByTagPrefix) tagName = tag.representTagName(object);
			else tagName = tag.tagName;
			return {
				tag,
				tagName,
				implicitTag
			};
		}
	}
	return null;
}
function build(state, object) {
	if (!state.noRefs && object !== null && typeof object === "object") {
		const existing = state.refs.get(object);
		if (existing) {
			if (existing.anchor === void 0) existing.anchor = `ref_${state.refCounter++}`;
			return {
				kind: "alias",
				anchor: existing.anchor
			};
		}
	}
	const matched = matchTag(state, object);
	if (!matched) {
		if (object === void 0) return INVALID;
		if (state.skipInvalid) return INVALID;
		throw new YAMLException(`unacceptable kind of an object to dump ${Object.prototype.toString.call(object)}`);
	}
	const { tag, tagName, implicitTag } = matched;
	const nodeTagName = implicitTag ? tagName : tagNameShort(tagName);
	if (tag.nodeKind === "scalar") return {
		kind: "scalar",
		tag: nodeTagName,
		tagged: !implicitTag,
		style: SCALAR_STYLE.PLAIN,
		value: tag.represent(object)
	};
	if (tag.nodeKind === "sequence") {
		const container = tag.represent(object);
		const node = {
			kind: "sequence",
			tag: nodeTagName,
			tagged: !implicitTag,
			style: COLLECTION_STYLE.BLOCK,
			items: []
		};
		if (!state.noRefs) state.refs.set(object, node);
		for (let index = 0, length = container.length; index < length; index += 1) {
			let item = build(state, container[index]);
			if (item === INVALID && container[index] === void 0) item = build(state, null);
			if (item === INVALID) continue;
			node.items.push(item);
		}
		return node;
	}
	const map = tag.represent(object);
	const node = {
		kind: "mapping",
		tag: nodeTagName,
		tagged: !implicitTag,
		style: COLLECTION_STYLE.BLOCK,
		items: []
	};
	if (!state.noRefs) state.refs.set(object, node);
	for (const [objectKey, objectValue] of map) {
		const key = build(state, objectKey);
		if (key === INVALID) continue;
		const value = build(state, objectValue);
		if (value === INVALID) continue;
		node.items.push({
			key,
			value
		});
	}
	return node;
}
/**
* Convert JS object to AST. A JS value is one YAML document. An unrepresentable
* root becomes an empty document, which the presenter renders as an empty
* string.
*
* @category AST
*/
function jsToAst(input, schema, options = {}) {
	const root = build({
		representTypes: buildRepresentTypes(schema),
		noRefs: options.noRefs ?? false,
		skipInvalid: options.skipInvalid ?? false,
		refs: /* @__PURE__ */ new Map(),
		refCounter: 0
	}, input);
	return [{
		contents: root === INVALID ? null : root,
		directives: []
	}];
}
/**
* Return from a visitor to stop the whole traversal.
*
* @category AST
*/
var VISIT_BREAK = Symbol("visit:break");
/**
* Return from a visitor to skip the current node's children.
*
* @category AST
*/
var VISIT_SKIP = Symbol("visit:skip");
function visitNode(node, visitor, ctx) {
	const control = visitor(node, ctx);
	if (control === VISIT_BREAK) return true;
	if (control === VISIT_SKIP) return false;
	const depth = ctx.depth + 1;
	switch (node.kind) {
		case "sequence":
			for (const item of node.items) if (visitNode(item, visitor, {
				depth,
				parent: node,
				isKey: false
			})) return true;
			break;
		case "mapping": for (const { key, value } of node.items) {
			if (visitNode(key, visitor, {
				depth,
				parent: node,
				isKey: true
			})) return true;
			if (visitNode(value, visitor, {
				depth,
				parent: node,
				isKey: false
			})) return true;
		}
	}
	return false;
}
/**
* Walk every node in the documents, calling {@link Visitor} once per
* node (pre-order).
*
* @category AST
*/
function visit(documents, visitor) {
	for (const doc of documents) if (doc.contents && visitNode(doc.contents, visitor, {
		depth: 0,
		parent: null,
		isKey: false
	})) return;
}
function hasBit(mask, bit) {
	return (mask & 1 << bit) !== 0;
}
/**
* Default scalar styling rules in application order.
* See [Scalar styling](../../docs/scalar_styling.md) for usage details.
*
* @category AST
*/
var DEFAULT_SCALAR_STYLE_RULES = {
	applyQuoteFlowKeysOption,
	doubleQuoteForInvisibles,
	doubleQuoteWhitespaceOnly,
	applyForceQuotesOption,
	tryLongOrMultilineAsBlock,
	quoteInvalidPlain,
	fallbackToDoubleQuoted
};
function _preferredQuotedStyle(layout) {
	if (layout.presenterOptions.quoteStyle === "single" && hasBit(layout.allowedStylesMask, SCALAR_STYLE.SINGLE_QUOTED)) return SCALAR_STYLE.SINGLE_QUOTED;
	return SCALAR_STYLE.DOUBLE_QUOTED;
}
function applyQuoteFlowKeysOption(layout) {
	if (!layout.presenterOptions.quoteFlowKeys) return;
	if (!layout.isKey || !layout.flowOnly || layout.style !== SCALAR_STYLE.PLAIN) return;
	layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
}
function doubleQuoteForInvisibles(layout) {
	if (layout.style === SCALAR_STYLE.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(layout.node.value)) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
}
function doubleQuoteWhitespaceOnly(layout) {
	if (layout.style === SCALAR_STYLE.PLAIN && /^\s+$/.test(layout.node.value)) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
}
function applyForceQuotesOption(layout) {
	if (!layout.presenterOptions.forceQuotes) return;
	if (layout.isKey || layout.style !== SCALAR_STYLE.PLAIN) return;
	if (layout.node.tag !== layout.presenterOptions.schema.defaultScalarTag.tagName) return;
	layout.style = layout.node.value.includes("\n") ? SCALAR_STYLE.DOUBLE_QUOTED : _preferredQuotedStyle(layout);
}
function tryLongOrMultilineAsBlock(layout) {
	if (layout.style !== SCALAR_STYLE.PLAIN || layout.isKey) return;
	const value = layout.node.value;
	const multiline = value.indexOf("\n") !== -1;
	if (!hasBit(layout.allowedStylesMask, SCALAR_STYLE.LITERAL_BLOCK)) {
		if (multiline) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
		return;
	}
	const w = layout.presenterOptions.lineWidth;
	if (w === -1) {
		if (multiline) layout.style = SCALAR_STYLE.LITERAL_BLOCK;
		return;
	}
	const availableWidth = Math.max(Math.min(w, 40), w - layout.shiftOfContent);
	let position = 0;
	let shouldFold = false;
	while (position <= value.length) {
		let lineEnd = value.length;
		const nextLineBreak = value.indexOf("\n", position);
		if (nextLineBreak !== -1) lineEnd = nextLineBreak;
		const line = value.slice(position, lineEnd);
		if (line.length > availableWidth && line[0] !== " " && / [^ \t]/.test(line)) shouldFold = true;
		if (nextLineBreak === -1) break;
		position = nextLineBreak + 1;
	}
	if (shouldFold) layout.style = SCALAR_STYLE.FOLDED_BLOCK;
	else if (multiline) layout.style = SCALAR_STYLE.LITERAL_BLOCK;
}
function quoteInvalidPlain(layout) {
	if (layout.style === SCALAR_STYLE.PLAIN && !hasBit(layout.allowedStylesMask, SCALAR_STYLE.PLAIN)) layout.style = _preferredQuotedStyle(layout);
}
function fallbackToDoubleQuoted(layout) {
	if (!hasBit(layout.allowedStylesMask, layout.style)) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
}
function setBit(mask, bit) {
	return mask | 1 << bit;
}
var SRC_C_PRINTABLE = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]";
var SRC_B_CHAR = "[\\n\\r]";
var SRC_C_BYTE_ORDER_MARK = "\\uFEFF";
var SRC_S_WHITE = "[ \\t]";
var SRC_NB_CHAR = `(?:(?!(?:${SRC_B_CHAR}|${SRC_C_BYTE_ORDER_MARK}))${SRC_C_PRINTABLE})`;
var SRC_NS_CHAR = `(?:(?!${SRC_S_WHITE})${SRC_NB_CHAR})`;
var SRC_NB_JSON = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]";
var SRC_C_INDICATOR = "[-?:,\\[\\]{}#&*!|>'\"%@`]";
var SRC_C_FLOW_INDICATOR = "[,\\[\\]{}]";
var SRC_NS_PLAIN_SAFE_FLOW_OUT = SRC_NS_CHAR;
var SRC_NS_PLAIN_SAFE_FLOW_IN = `(?:(?!${SRC_C_FLOW_INDICATOR})${SRC_NS_CHAR})`;
var SRC_NS_PLAIN_FIRST_FLOW_OUT = `(?:(?:(?!${SRC_C_INDICATOR})${SRC_NS_CHAR})|[?:-](?=${SRC_NS_PLAIN_SAFE_FLOW_OUT}))`;
var SRC_NS_PLAIN_FIRST_FLOW_IN = `(?:(?:(?!${SRC_C_INDICATOR})${SRC_NS_CHAR})|[?:-](?=${SRC_NS_PLAIN_SAFE_FLOW_IN}))`;
var SRC_NS_PLAIN_CHAR_FLOW_OUT = `(?:(?:(?![:#])${SRC_NS_PLAIN_SAFE_FLOW_OUT})|:(?=${SRC_NS_PLAIN_SAFE_FLOW_OUT}))#*`;
var SRC_NS_PLAIN_CHAR_FLOW_IN = `(?:(?:(?![:#])${SRC_NS_PLAIN_SAFE_FLOW_IN})|:(?=${SRC_NS_PLAIN_SAFE_FLOW_IN}))#*`;
var SRC_NB_NS_PLAIN_IN_LINE_FLOW_OUT = `(?:${SRC_S_WHITE}*${SRC_NS_PLAIN_CHAR_FLOW_OUT})*`;
var SRC_NB_NS_PLAIN_IN_LINE_FLOW_IN = `(?:${SRC_S_WHITE}*${SRC_NS_PLAIN_CHAR_FLOW_IN})*`;
var SRC_NS_PLAIN_ONE_LINE_FLOW_OUT = `${SRC_NS_PLAIN_FIRST_FLOW_OUT}#*${SRC_NB_NS_PLAIN_IN_LINE_FLOW_OUT}`;
var SRC_NS_PLAIN_ONE_LINE_FLOW_IN = `${SRC_NS_PLAIN_FIRST_FLOW_IN}#*${SRC_NB_NS_PLAIN_IN_LINE_FLOW_IN}`;
var SRC_NS_PLAIN_ONE_LINE_BLOCK_KEY = SRC_NS_PLAIN_ONE_LINE_FLOW_OUT;
var SRC_NS_PLAIN_ONE_LINE_FLOW_KEY = SRC_NS_PLAIN_ONE_LINE_FLOW_IN;
var SRC_S_NS_PLAIN_NEXT_LINE_FLOW_OUT = `\\n+${SRC_NS_PLAIN_CHAR_FLOW_OUT}${SRC_NB_NS_PLAIN_IN_LINE_FLOW_OUT}`;
var SRC_S_NS_PLAIN_NEXT_LINE_FLOW_IN = `\\n+${SRC_NS_PLAIN_CHAR_FLOW_IN}${SRC_NB_NS_PLAIN_IN_LINE_FLOW_IN}`;
var SRC_NS_PLAIN_MULTI_LINE_FLOW_OUT = `${SRC_NS_PLAIN_ONE_LINE_FLOW_OUT}(?:${SRC_S_NS_PLAIN_NEXT_LINE_FLOW_OUT})*`;
var SRC_NS_PLAIN_MULTI_LINE_FLOW_IN = `${SRC_NS_PLAIN_ONE_LINE_FLOW_IN}(?:${SRC_S_NS_PLAIN_NEXT_LINE_FLOW_IN})*`;
var NS_PLAIN_FLOW_OUT = new RegExp(`^(?:${SRC_NS_PLAIN_MULTI_LINE_FLOW_OUT})$`, "u");
var NS_PLAIN_FLOW_IN = new RegExp(`^(?:${SRC_NS_PLAIN_MULTI_LINE_FLOW_IN})$`, "u");
var NS_PLAIN_BLOCK_KEY = new RegExp(`^(?:${SRC_NS_PLAIN_ONE_LINE_BLOCK_KEY})$`, "u");
var NS_PLAIN_FLOW_KEY = new RegExp(`^(?:${SRC_NS_PLAIN_ONE_LINE_FLOW_KEY})$`, "u");
var NB_SINGLE_ONE_LINE = new RegExp(`^(?:${SRC_NB_JSON})*$`, "u");
var NB_SINGLE_MULTI_LINE = new RegExp(`^(?:${SRC_NB_JSON}|\\n)*$`, "u");
var BLOCK_SCALAR_CONTENT = new RegExp(`^(?:${SRC_NB_CHAR}|\\n)*$`, "u");
var C_FORBIDDEN_FIRST_LINE = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/;
var C_FORBIDDEN_CONTENT = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/m;
function canUsePlain(layout) {
	const str = layout.node.value;
	if (str !== "") {
		if (!(layout.isKey ? layout.flowOnly ? NS_PLAIN_FLOW_KEY : NS_PLAIN_BLOCK_KEY : layout.flowOnly ? NS_PLAIN_FLOW_IN : NS_PLAIN_FLOW_OUT).test(str)) return false;
		if (layout.shiftOfFirstLine === 0 && C_FORBIDDEN_FIRST_LINE.test(str)) return false;
		if (layout.shiftOfContent === 0) {
			const firstLineBreak = str.indexOf("\n");
			if (firstLineBreak !== -1) {
				const content = str.slice(firstLineBreak + 1);
				if (C_FORBIDDEN_CONTENT.test(content)) return false;
			}
		}
	}
	const resolvedTag = layout.presenterOptions.schema.resolveImplicitScalarTag(str).tag.tagName;
	if (!layout.node.tagged && resolvedTag !== layout.node.tag) return false;
	if (!layout.node.tagged && str === "=" && resolvedTag === layout.presenterOptions.schema.defaultScalarTag.tagName) return false;
	return true;
}
function canUseSingleQuoted(layout) {
	const str = layout.node.value;
	if (!(layout.isKey ? NB_SINGLE_ONE_LINE : NB_SINGLE_MULTI_LINE).test(str)) return false;
	if (/[ \t]\n|\n[ \t]/.test(str)) return false;
	if (!layout.isKey && layout.shiftOfContent === 0) {
		const firstLineBreak = str.indexOf("\n");
		if (firstLineBreak !== -1 && C_FORBIDDEN_CONTENT.test(str.slice(firstLineBreak + 1))) return false;
	}
	return true;
}
function canUseBlock(layout) {
	if (layout.flowOnly || !BLOCK_SCALAR_CONTENT.test(layout.node.value)) return false;
	const contentIndent = layout.shiftOfContent - layout.shiftOfParent;
	if (contentIndent < 1) return false;
	if (contentIndent > 9 && /^\n* /.test(layout.node.value)) return false;
	if (layout.shiftOfContent === 0 && C_FORBIDDEN_CONTENT.test(layout.node.value)) return false;
	return true;
}
function detectAllowedStyles(layout) {
	let mask = setBit(0, SCALAR_STYLE.DOUBLE_QUOTED);
	if (canUsePlain(layout)) mask = setBit(mask, SCALAR_STYLE.PLAIN);
	if (canUseSingleQuoted(layout)) mask = setBit(mask, SCALAR_STYLE.SINGLE_QUOTED);
	if (canUseBlock(layout)) mask = setBit(setBit(mask, SCALAR_STYLE.LITERAL_BLOCK), SCALAR_STYLE.FOLDED_BLOCK);
	layout.allowedStylesMask = mask;
}
function renderScalar(layout) {
	switch (layout.style) {
		case SCALAR_STYLE.PLAIN: return renderPlain(layout);
		case SCALAR_STYLE.SINGLE_QUOTED: return renderSingleQuoted(layout);
		case SCALAR_STYLE.LITERAL_BLOCK: return renderLiteralBlock(layout);
		case SCALAR_STYLE.FOLDED_BLOCK: return renderFoldedBlock(layout);
		case SCALAR_STYLE.DOUBLE_QUOTED: return renderDoubleQuoted(layout);
	}
}
function renderPlain(layout) {
	return encodeFlowBreaks(layout.node.value, layout.shiftOfContent);
}
function renderSingleQuoted(layout) {
	return `'${encodeFlowBreaks(layout.node.value, layout.shiftOfContent).replace(/'/g, "''")}'`;
}
function renderLiteralBlock(layout) {
	const value = layout.node.value;
	return "|" + blockHeader(value, layout.shiftOfParent, layout.shiftOfContent) + dropEndingNewline(indentString(value, layout.shiftOfContent));
}
function renderFoldedBlock(layout) {
	const value = layout.node.value;
	const w = layout.presenterOptions.lineWidth;
	let availableWidth = Infinity;
	if (w !== -1) availableWidth = Math.max(Math.min(w, 40), w - layout.shiftOfContent);
	return ">" + blockHeader(value, layout.shiftOfParent, layout.shiftOfContent) + dropEndingNewline(indentString(foldBlockScalar(value, availableWidth), layout.shiftOfContent));
}
function renderDoubleQuoted(layout) {
	return `"${escapeString(layout.node.value)}"`;
}
function encodeFlowBreaks(string, shiftOfContent) {
	let nextLF = string.indexOf("\n");
	if (nextLF === -1) return string;
	const pad = " ".repeat(shiftOfContent);
	let result = string.slice(0, nextLF);
	const lineRe = /(\n+)([^\n]*)/g;
	lineRe.lastIndex = nextLF;
	let match;
	while (match = lineRe.exec(string)) {
		const breaks = match[1].length;
		const line = match[2];
		result += "\n".repeat(breaks + 1) + pad + line;
	}
	return result;
}
function indentString(string, spaces) {
	const indent = " ".repeat(spaces);
	let position = 0;
	let result = "";
	const length = string.length;
	while (position < length) {
		let line;
		const next = string.indexOf("\n", position);
		if (next === -1) {
			line = string.slice(position);
			position = length;
		} else {
			line = string.slice(position, next + 1);
			position = next + 1;
		}
		if (line.length && line !== "\n") result += indent;
		result += line;
	}
	return result;
}
function needIndentIndicator(string) {
	return /^\n* /.test(string);
}
function blockHeader(string, shiftOfParent, shiftOfContent) {
	const indentIndicator = needIndentIndicator(string) ? String(shiftOfContent - shiftOfParent) : "";
	const clip = string[string.length - 1] === "\n";
	return `${indentIndicator}${clip && (string[string.length - 2] === "\n" || string === "\n") ? "+" : clip ? "" : "-"}\n`;
}
function dropEndingNewline(string) {
	return string[string.length - 1] === "\n" ? string.slice(0, -1) : string;
}
function isMoreIndented(char) {
	return char === " " || char === "	";
}
function foldLine(line, width) {
	if (line === "" || isMoreIndented(line[0])) return line;
	const breakRe = / [^ \t]/g;
	let match;
	let start = 0;
	let end;
	let curr = 0;
	let next = 0;
	let result = "";
	while (match = breakRe.exec(line)) {
		next = match.index;
		if (next - start > width) {
			end = curr > start ? curr : next;
			result += `\n${line.slice(start, end)}`;
			start = end + 1;
		}
		curr = next;
	}
	result += "\n";
	if (line.length - start > width && curr > start) result += `${line.slice(start, curr)}\n${line.slice(curr + 1)}`;
	else result += line.slice(start);
	return result.slice(1);
}
function foldBlockScalar(string, width) {
	const lineRe = /(\n+)([^\n]*)/g;
	let nextLF = string.indexOf("\n");
	if (nextLF === -1) nextLF = string.length;
	lineRe.lastIndex = nextLF;
	let result = foldLine(string.slice(0, nextLF), width);
	let prevMoreIndented = string[0] === "\n" || isMoreIndented(string[0]);
	let moreIndented;
	let match;
	while (match = lineRe.exec(string)) {
		const prefix = match[1];
		const line = match[2];
		moreIndented = line !== "" && isMoreIndented(line[0]);
		result += prefix + (!prevMoreIndented && !moreIndented && line !== "" ? "\n" : "") + foldLine(line, width);
		prevMoreIndented = moreIndented;
	}
	return result;
}
var CHARACTERS_TO_ESCAPE = /["\\\x00-\x1F\x7F-\xA0\u2028\u2029\uD800-\uDFFF\uFEFF\uFFFE\uFFFF]/gu;
function escapeCharacter(character) {
	switch (character) {
		case "\0": return "\\0";
		case "\x07": return "\\a";
		case "\b": return "\\b";
		case "	": return "\\t";
		case "\n": return "\\n";
		case "\v": return "\\v";
		case "\f": return "\\f";
		case "\r": return "\\r";
		case "\x1B": return "\\e";
		case "\"": return "\\\"";
		case "\\": return "\\\\";
		case "": return "\\N";
		case "\xA0": return "\\_";
		case "\u2028": return "\\L";
		case "\u2029": return "\\P";
	}
	const code = character.charCodeAt(0);
	const hex = code.toString(16).toUpperCase();
	if (code <= 255) return `\\x${"0".repeat(2 - hex.length)}${hex}`;
	return `\\u${"0".repeat(4 - hex.length)}${hex}`;
}
function escapeString(string) {
	return string.replace(CHARACTERS_TO_ESCAPE, escapeCharacter);
}
var CHAR_LINE_FEED = 10;
var DEFAULT_PRESENTER_OPTIONS = {
	indent: 2,
	seqNoIndent: false,
	seqInlineFirst: true,
	lineWidth: 80,
	flowBracketPadding: false,
	flowSkipCommaSpace: false,
	flowSkipColonSpace: false,
	quoteFlowKeys: false,
	quoteStyle: "single",
	forceQuotes: false,
	scalarStyleRules: Object.keys(DEFAULT_SCALAR_STYLE_RULES).map((name) => Reflect.get(DEFAULT_SCALAR_STYLE_RULES, name)),
	tagBeforeAnchor: false
};
function nodeTagShort(node) {
	return node.tagged ? node.tag : tagNameShort(node.tag);
}
function createPresenterState(options) {
	const opts = {
		...DEFAULT_PRESENTER_OPTIONS,
		...options
	};
	if (opts.flowSkipColonSpace) opts.quoteFlowKeys = true;
	return {
		...opts,
		defaultScalarTagName: opts.schema.defaultScalarTag.tagName,
		openEnded: false
	};
}
function generateNextLine(state, level) {
	return `\n${" ".repeat(state.indent * level)}`;
}
function scalarLayout(state, node, parent, level, isKey, flowOnly) {
	return {
		node,
		parent,
		level,
		isKey,
		flowOnly,
		shiftOfParent: level === 0 ? -1 : state.indent * (level - 1),
		shiftOfContent: state.indent * Math.max(1, level),
		shiftOfFirstLine: level === 0 ? 0 : state.indent * level,
		presenterOptions: state,
		allowedStylesMask: 0,
		style: node.style
	};
}
function writeFlowSequence(state, level, node) {
	let result = "";
	for (let index = 0, length = node.items.length; index < length; index += 1) {
		const item = writeNode(state, level, node.items[index], node, {}).text;
		if (index > 0) result += `,${!state.flowSkipCommaSpace ? " " : ""}`;
		result += item;
	}
	const pad = state.flowBracketPadding && node.items.length > 0 ? " " : "";
	return `[${pad}${result}${pad}]`;
}
function writeBlockSequence(state, level, node, compact) {
	let result = "";
	for (let index = 0, length = node.items.length; index < length; index += 1) {
		const item = writeNode(state, level + 1, node.items[index], node, {
			block: true,
			compact: state.seqInlineFirst,
			isblockseq: true
		}).text;
		if (!compact || result !== "") result += generateNextLine(state, level);
		if (item === "" || CHAR_LINE_FEED === item.charCodeAt(0)) result += "-";
		else result += "- ";
		result += item;
	}
	return result;
}
function writeFlowMapping(state, level, node) {
	let result = "";
	for (const { key, value } of node.items) {
		let pairBuffer = "";
		if (result !== "") pairBuffer += `,${!state.flowSkipCommaSpace ? " " : ""}`;
		const keyRender = writeNode(state, level, key, node, { iskey: true });
		const keyText = keyRender.text;
		const valueText = writeNode(state, level, value, node, {}).text;
		const sep = state.flowSkipColonSpace || valueText === "" ? "" : " ";
		const keyIsBareProps = key.kind === "scalar" && keyRender.noBody && (key.tagged || key.anchor !== void 0);
		const keyColonSep = key.kind === "alias" || keyIsBareProps ? " " : "";
		pairBuffer += `${keyText}${keyColonSep}:${sep}${valueText}`;
		result += pairBuffer;
	}
	const pad = state.flowBracketPadding && result !== "" ? " " : "";
	return `{${pad}${result}${pad}}`;
}
function writeBlockMapping(state, level, node, compact) {
	let result = "";
	for (let index = 0, length = node.items.length; index < length; index += 1) {
		let pairBuffer = "";
		if (!compact || result !== "") pairBuffer += generateNextLine(state, level);
		const { key, value } = node.items[index];
		const keyIsBlock = (key.kind === "mapping" || key.kind === "sequence") && key.style === COLLECTION_STYLE.BLOCK && key.items.length !== 0 || key.kind === "scalar" && (key.style === SCALAR_STYLE.LITERAL_BLOCK || key.style === SCALAR_STYLE.FOLDED_BLOCK);
		const keyRender = keyIsBlock ? writeNode(state, level + 1, key, node, {
			block: true,
			compact: true,
			isblockseq: !cannotBeCompact(state, key, level + 1)
		}) : writeNode(state, level + 1, key, node, {
			block: true,
			compact: true,
			iskey: true
		});
		const keyText = keyRender.text;
		const keyHasLineBreak = key.kind === "scalar" && key.value.indexOf("\n") !== -1;
		const keyIsTooLong = keyText.length > 1024 && /^[\s\S]{1025}/u.test(keyText);
		const explicitPair = keyIsBlock || keyHasLineBreak || keyIsTooLong;
		if (explicitPair) if (keyText && CHAR_LINE_FEED === keyText.charCodeAt(0)) pairBuffer += "?";
		else pairBuffer += "? ";
		pairBuffer += keyText;
		if (explicitPair) pairBuffer += generateNextLine(state, level);
		const valueText = writeNode(state, level + 1, value, node, {
			block: true,
			compact: explicitPair,
			isblockseq: explicitPair && !cannotBeCompact(state, value, level + 1)
		}).text;
		const keyIsBareProps = key.kind === "scalar" && keyRender.noBody && (key.tagged || key.anchor !== void 0);
		const keyColonSep = !explicitPair && (key.kind === "alias" || keyIsBareProps) ? " " : "";
		if (valueText === "" || CHAR_LINE_FEED === valueText.charCodeAt(0)) pairBuffer += `${keyColonSep}:`;
		else pairBuffer += `${keyColonSep}: `;
		pairBuffer += valueText;
		result += pairBuffer;
	}
	return result;
}
function cannotBeCompact(state, node, level) {
	if (node.kind === "alias") return true;
	return node.tagged || node.anchor !== void 0 || state.indent < 2 && level > 0;
}
function writeNode(state, level, node, parent, ctx) {
	if (node.kind === "alias") {
		state.openEnded = false;
		return {
			text: `*${node.anchor}`,
			noBody: false
		};
	}
	const { block = false, iskey = false, isblockseq = false } = ctx;
	let compact = ctx.compact ?? false;
	const hasAnchor = node.anchor !== void 0;
	if (cannotBeCompact(state, node, level)) compact = false;
	let body;
	let shouldPrintTag = node.tagged;
	const useBlockCollection = block && (node.kind === "mapping" || node.kind === "sequence") && node.style === COLLECTION_STYLE.BLOCK && node.items.length !== 0;
	if (node.kind === "mapping") if (useBlockCollection) body = writeBlockMapping(state, level, node, compact);
	else body = writeFlowMapping(state, level, node);
	else if (node.kind === "sequence") if (useBlockCollection) if (state.seqNoIndent && !isblockseq && level > 0) body = writeBlockSequence(state, level - 1, node, compact);
	else body = writeBlockSequence(state, level, node, compact);
	else body = writeFlowSequence(state, level, node);
	else {
		const layout = scalarLayout(state, node, parent, level, iskey, !block);
		detectAllowedStyles(layout);
		for (const rule of state.scalarStyleRules) rule(layout);
		body = renderScalar(layout);
		state.openEnded = (layout.style === SCALAR_STYLE.LITERAL_BLOCK || layout.style === SCALAR_STYLE.FOLDED_BLOCK) && (node.value === "\n" || node.value.endsWith("\n\n"));
		shouldPrintTag = node.tagged || body === "" && layout.flowOnly && parent?.kind === "sequence" && !hasAnchor || layout.style !== SCALAR_STYLE.PLAIN && node.tag !== state.defaultScalarTagName;
	}
	if ((node.kind === "mapping" || node.kind === "sequence") && !useBlockCollection) state.openEnded = false;
	if (useBlockCollection && compact && level > 0 && state.indent > 2) body = `${" ".repeat(state.indent - 2)}${body}`;
	const noBody = body === "";
	let text = body;
	if (shouldPrintTag || hasAnchor) {
		const props = [];
		const tag = shouldPrintTag ? nodeTagShort(node) : null;
		const anchor = hasAnchor ? `&${node.anchor}` : null;
		if (state.tagBeforeAnchor) {
			if (tag !== null) props.push(tag);
			if (anchor !== null) props.push(anchor);
		} else {
			if (anchor !== null) props.push(anchor);
			if (tag !== null) props.push(tag);
		}
		const sep = body === "" || body.charCodeAt(0) === CHAR_LINE_FEED ? "" : " ";
		text = `${props.join(" ")}${sep}${body}`;
	}
	return {
		text,
		noBody
	};
}
function rootStartsOwnLine(node) {
	return (node.kind === "sequence" || node.kind === "mapping") && node.style === COLLECTION_STYLE.BLOCK && node.items.length !== 0 && !node.tagged && node.anchor === void 0;
}
function writeDocumentDirectives(doc) {
	let result = "";
	for (const directive of doc.directives) {
		if (directive.kind === "yaml") {
			result += `%YAML ${directive.version}\n`;
			continue;
		}
		const { handle, prefix } = directive;
		result += `%TAG ${handle} ${prefix}\n`;
	}
	return result;
}
/**
* Build YAML from AST.
*
* @category AST
*/
function present(documents, options) {
	const state = createPresenterState(options);
	let result = "";
	let previousEnded = false;
	for (let index = 0; index < documents.length; index += 1) {
		const doc = documents[index];
		state.openEnded = false;
		const directives = writeDocumentDirectives(doc);
		const hasDirectives = directives !== "";
		const marker = doc.explicitStart || hasDirectives || index > 0 && !previousEnded;
		result += directives;
		if (doc.contents === null) {
			if (marker) result += "---\n";
		} else if (marker) {
			const body = writeNode(state, 0, doc.contents, null, {
				block: true,
				compact: true
			}).text;
			const sep = body === "" ? "" : hasDirectives || rootStartsOwnLine(doc.contents) ? "\n" : " ";
			result += `---${sep}${body}\n`;
		} else result += writeNode(state, 0, doc.contents, null, {
			block: true,
			compact: true
		}).text + "\n";
		previousEnded = doc.explicitEnd || state.openEnded;
		if (previousEnded) result += "...\n";
	}
	return result;
}
var DEFAULT_DUMP_OPTIONS = {
	...DEFAULT_PRESENTER_OPTIONS,
	schema: DUMP_SCHEMA,
	skipInvalid: false,
	noRefs: false,
	flowLevel: -1,
	sortKeys: false,
	transform: () => {}
};
function defaultCompareFn(a, b) {
	const x = String(a);
	const y = String(b);
	if (x < y) return -1;
	if (x > y) return 1;
	return 0;
}
/**
* Serializes JS object as a YAML document. By default it can dump every
* supported YAML type, so it throws an exception if you try to dump regexps or
* functions. However, you can disable exceptions by setting the
* {@link DumpOptions.skipInvalid} option to `true`.
*
* @category Main
*/
function dump(input, options = {}) {
	const opts = {
		...DEFAULT_DUMP_OPTIONS,
		...options
	};
	const documents = jsToAst(input, opts.schema, {
		noRefs: opts.noRefs,
		skipInvalid: opts.skipInvalid
	});
	if (opts.flowLevel >= 0) visit(documents, (node, ctx) => {
		if (ctx.depth < opts.flowLevel) return;
		if (node.kind === "sequence" || node.kind === "mapping") node.style = COLLECTION_STYLE.FLOW;
		return VISIT_SKIP;
	});
	if (opts.sortKeys) {
		const compareFn = opts.sortKeys === true ? defaultCompareFn : opts.sortKeys;
		visit(documents, (node) => {
			if (node.kind !== "mapping") return;
			node.items.sort((a, b) => compareFn(a.key.kind === "scalar" ? a.key.value : "", b.key.kind === "scalar" ? b.key.value : ""));
		});
	}
	opts.transform(documents);
	return present(documents, {
		...pick(opts, Object.keys(DEFAULT_PRESENTER_OPTIONS)),
		schema: opts.schema
	});
}
EVENT_ID.DOCUMENT;
EVENT_ID.SEQUENCE;
EVENT_ID.MAPPING;
EVENT_ID.SCALAR;
EVENT_ID.ALIAS;
EVENT_ID.POP;
SCALAR_STYLE.PLAIN;
SCALAR_STYLE.SINGLE_QUOTED;
SCALAR_STYLE.DOUBLE_QUOTED;
SCALAR_STYLE.LITERAL_BLOCK;
SCALAR_STYLE.FOLDED_BLOCK;
COLLECTION_STYLE.BLOCK;
COLLECTION_STYLE.FLOW;
CHOMPING_MODE.CLIP;
CHOMPING_MODE.STRIP;
CHOMPING_MODE.KEEP;
//#endregion
//#region src/lib/mastery-schema.js
const MASTERY_CAPABILITIES = Object.freeze({
	"mastery.targets": 1,
	"mastery.policies": 1
});
//#endregion
//#region src/lib/activity-schema.js
const ACTIVITY_ADAPTERS = Object.freeze({
	question: 1,
	"external-submission": 1,
	"written-defense": 1
});
Object.freeze({
	...MASTERY_CAPABILITIES,
	"mastery.activities": 1,
	...Object.fromEntries(Object.entries(ACTIVITY_ADAPTERS).map(([id, version]) => [`adapter.${id}`, version]))
});
Object.freeze({
	text: 32768,
	artifacts: 8,
	artifactBytes: 1e8,
	criteria: 64
});
//#endregion
//#region node_modules/marked/lib/marked.esm.js
/**
* marked v18.1.1 - a markdown parser
* Copyright (c) 2018-2026, MarkedJS. (MIT License)
* Copyright (c) 2011-2018, Christopher Jeffrey. (MIT License)
* https://github.com/markedjs/marked
*/
/**
* DO NOT EDIT THIS FILE
* The code in this file is generated from files in ./src/
*/
function B() {
	return {
		async: !1,
		breaks: !1,
		extensions: null,
		gfm: !0,
		hooks: null,
		pedantic: !1,
		renderer: null,
		silent: !1,
		tokenizer: null,
		walkTokens: null
	};
}
var y = B();
function V(a) {
	y = a;
}
var M = { exec: () => null };
function D(a) {
	let e = [];
	return (t) => {
		let n = Math.max(0, Math.min(3, t - 1)), i = e[n];
		return i || (i = a(n), e[n] = i), i;
	};
}
function h(a, e = "") {
	let t = typeof a == "string" ? a : a.source, n = {
		replace: (i, r) => {
			let o = typeof r == "string" ? r : r.source;
			return o = o.replace(x.caret, "$1"), t = t.replace(i, o), n;
		},
		getRegex: () => new RegExp(t, e)
	};
	return n;
}
var ze = ((a = "") => {
	try {
		return !!new RegExp("(?<=1)(?<!1)" + a);
	} catch {
		return !1;
	}
})();
var x = {
	codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm,
	outputLinkReplace: /\\([\[\]])/g,
	indentCodeCompensation: /^(\s+)(?:```)/,
	beginningSpace: /^\s+/,
	endingHash: /#$/,
	startingSpaceChar: /^ /,
	endingSpaceChar: / $/,
	endingSpaceTabChar: /[ \t]$/,
	nonSpaceChar: /[^ ]/,
	newLineCharGlobal: /\n/g,
	tabCharGlobal: /\t/g,
	leadingSpaceTab: /^[ \t]+/,
	multipleSpaceGlobal: /\s+/g,
	blankLine: /^[ \t]*$/,
	doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
	blockquoteStart: /^ {0,3}>/,
	blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
	blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
	listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
	listIsTask: /^\[[ xX]\] +\S/,
	listReplaceTask: /^\[[ xX]\] +/,
	listTaskCheckbox: /\[[ xX]\]/,
	anyLine: /\n.*\n/,
	hrefBrackets: /^<(.*)>$/,
	tableDelimiter: /[:|]/,
	tableAlignChars: /^\||\| *$/g,
	tableRowBlankLine: /\n[ \t]*$/,
	tableAlignRight: /^ *-+: *$/,
	tableAlignCenter: /^ *:-+: *$/,
	tableAlignLeft: /^ *:-+ *$/,
	startATag: /^<a /i,
	endATag: /^<\/a>/i,
	startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
	endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
	startAngleBracket: /^</,
	endAngleBracket: />$/,
	pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
	unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
	numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,
	numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	escapeTest: /[&<>"']/,
	escapeReplace: /[&<>"']/g,
	escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
	escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	caret: /(^|[^\[])\^/g,
	percentDecode: /%25/g,
	findPipe: /\|/g,
	splitPipe: / \|/,
	slashPipe: /\\\|/g,
	carriageReturn: /\r\n|\r/g,
	spaceLine: /^ +$/gm,
	notSpaceStart: /^\S*/,
	endingNewline: /\n$/,
	listItemRegex: (a) => new RegExp(`^( {0,3}${a})((?:[	 ][^\\n]*)?(?:\\n|$))`),
	nextBulletRegex: D((a) => new RegExp(`^ {0,${a}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),
	hrRegex: D((a) => new RegExp(`^ {0,${a}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),
	fencesBeginRegex: D((a) => new RegExp(`^ {0,${a}}(?:\`\`\`|~~~)`)),
	headingBeginRegex: D((a) => new RegExp(`^ {0,${a}}#`)),
	htmlBeginRegex: D((a) => new RegExp(`^ {0,${a}}(?:</?(?:${Q})(?: +|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")),
	blockquoteBeginRegex: D((a) => new RegExp(`^ {0,${a}}>`))
};
var Ee = /^(?:[ \t]*(?:\n|$))+/;
var Me = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/;
var Ce = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/;
var N = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/;
var Ie = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/;
var Y = / {0,3}(?:[*+-]|\d{1,9}[.)])/;
var fe = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/;
var me = h(fe).replace(/bull/g, Y).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}(?:\s|$)/).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex();
var Be = h(fe).replace(/bull/g, Y).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}(?:\s|$)/).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex();
var ee = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/;
var De = /^[^\n]+/;
var te = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/;
var qe = h(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", te).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex();
var Ze = h(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, Y).getRegex();
var Q = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
var ne = /<!--(?:-?>|[\s\S]*?(?:-->|$))/;
var ve = h("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", ne).replace("tag", Q).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex();
var xe = (a) => h(ee).replace("hr", N).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", a).replace("html", " {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", Q).getRegex();
var He = xe(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/);
var Ge = xe(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/);
var re = {
	blockquote: h(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Ge).getRegex(),
	code: Me,
	def: qe,
	fences: Ce,
	heading: Ie,
	hr: N,
	html: ve,
	lheading: me,
	list: Ze,
	newline: Ee,
	paragraph: He,
	table: M,
	text: De
};
var de = h("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", N).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html", " {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", Q).getRegex();
var Qe = {
	...re,
	lheading: Be,
	table: de,
	paragraph: h(ee).replace("hr", N).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", de).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html", " {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", Q).getRegex()
};
var je = {
	...re,
	html: h(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", ne).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: M,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: h(ee).replace("hr", N).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", me).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
};
var Fe = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/;
var Ue = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/;
var be = /^( {2,}|\\)\n(?!\s*$)[ \t]*/;
var Ke = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/;
var S = /[\p{P}\p{S}]/u;
var q = /[\s\p{P}\p{S}]/u;
var j = /[^\s\p{P}\p{S}]/u;
var Xe = h(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, q).getRegex();
var We = /[\p{Pi}\p{Ps}"']/u;
var Re = /(?!~)[\p{P}\p{S}]/u;
var Ve = /(?!~)[\s\p{P}\p{S}]/u;
var Je = /(?:[^\s\p{P}\p{S}]|~)/u;
var Ye = h(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", ze ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex();
var Te = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/;
var et = h(Te, "u").replace(/punct/g, S).getRegex();
var tt = h(Te, "u").replace(/punct/g, Re).getRegex();
var rt = h(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/, "u").replace(/openQuote/g, We).replace(/punct/g, S).getRegex();
var Oe = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)";
var st = h(Oe, "gu").replace(/notPunctSpace/g, j).replace(/punctSpace/g, q).replace(/punct/g, S).getRegex();
var it = h(Oe, "gu").replace(/notPunctSpace/g, Je).replace(/punctSpace/g, Ve).replace(/punct/g, Re).getRegex();
var at$1 = h("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, j).replace(/punctSpace/g, q).replace(/punct/g, S).getRegex();
var lt = h("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, j).replace(/punctSpace/g, q).replace(/punct/g, S).getRegex();
var pt = h("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, j).replace(/punctSpace/g, q).replace(/punct/g, S).getRegex();
var ct = h(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, S).getRegex();
var dt = h("^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, j).replace(/punctSpace/g, q).replace(/punct/g, S).getRegex();
var kt = h(/\\(punct)/, "gu").replace(/punct/g, S).getRegex();
var gt = h(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, S).getRegex();
var ft = h(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex();
var mt = h(ne).replace("(?:-->|$)", "-->").getRegex();
var xt = h("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", mt).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex();
var we = /\[(?:\\[\s\S]|[^\[\]\\])*\]/;
var K = h(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", we).getRegex();
var bt = h(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", K).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex();
var Rt = h(/^!?\[(label)\]\[(ref)\]/).replace("label", K).replace("ref", te).getRegex();
var Tt = h(/^!?\[(ref)\](?:\[\])?/).replace("ref", te).getRegex();
var ke = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/;
var Ot = h(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", we).getRegex();
var wt = h("reflink|nolink(?!\\()", "g").replace("reflink", h(/^!?\[(label)\]\[(ref)\]/).replace("label", Ot).replace("ref", ke).getRegex()).replace("nolink", h(/^!?\[(ref)\](?:\[\])?/).replace("ref", ke).getRegex()).getRegex();
var ge = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/;
var yt = h(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, /[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex();
var se = {
	_backpedal: M,
	anyPunctuation: kt,
	anyPunctuationOutsideCode: gt,
	autolink: ft,
	blockSkip: Ye,
	br: be,
	code: Ue,
	del: M,
	delLDelim: M,
	delRDelim: M,
	emStrongLDelim: et,
	emStrongRDelimAst: st,
	emStrongRDelimUnd: lt,
	escape: Fe,
	link: bt,
	nolink: Tt,
	punctuation: Xe,
	reflink: Rt,
	reflinkSearch: wt,
	tag: xt,
	text: Ke,
	url: M
};
var St = {
	...se,
	emStrongLDelim: rt,
	emStrongRDelimAst: at$1,
	emStrongRDelimUnd: pt,
	link: h(/^!?\[(label)\]\((.*?)\)/).replace("label", K).getRegex(),
	reflink: h(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", K).getRegex()
};
var J = {
	...se,
	emStrongRDelimAst: it,
	emStrongLDelim: tt,
	delLDelim: ct,
	delRDelim: dt,
	url: h(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol", yt).replace("protocol", ge).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),
	_backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
	del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
	text: h(/^(?:[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol", ge).replace(/emailProtocol/g, /(?:mailto|xmpp):/).getRegex()
};
var _t = {
	...J,
	br: h(be).replace("{2,}", "*").getRegex(),
	text: h(J.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
};
var F = {
	normal: re,
	gfm: Qe,
	pedantic: je
};
var Z = {
	normal: se,
	gfm: J,
	breaks: _t,
	pedantic: St
};
var $t = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
var Pe = (a) => $t[a];
function w(a, e) {
	if (e) {
		if (x.escapeTest.test(a)) return a.replace(x.escapeReplace, Pe);
	} else if (x.escapeTestNoEncode.test(a)) return a.replace(x.escapeReplaceNoEncode, Pe);
	return a;
}
function ye(a) {
	return x.numericCharacterReference.test(a) ? a.replace(x.numericCharacterReferenceOrAmpersand, (e, t, n) => {
		if (t === void 0 && n === void 0) return "&amp;";
		let i = t === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
		return i === 0 || i > 1114111 || i >= 55296 && i <= 57343 ? "�" : i === 38 ? "&amp;" : String.fromCodePoint(i);
	}) : a;
}
function ie(a) {
	try {
		a = encodeURI(a).replace(x.percentDecode, "%");
	} catch {
		return null;
	}
	return a;
}
function oe(a, e) {
	let n = a.replace(x.findPipe, (r, o, s) => {
		let l = !1, u = o;
		for (; --u >= 0 && s[u] === "\\";) l = !l;
		return l ? "|" : " |";
	}).split(x.splitPipe), i = 0;
	if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), e) if (n.length > e) n.splice(e);
	else for (; n.length < e;) n.push("");
	for (; i < n.length; i++) n[i] = n[i].trim().replace(x.slashPipe, "|");
	return n;
}
function A(a, e, t) {
	let n = a.length;
	if (n === 0) return "";
	let i = 0;
	for (; i < n;) {
		let r = a.charAt(n - i - 1);
		if (r === e && !t) i++;
		else if (r !== e && t) i++;
		else break;
	}
	return a.slice(0, n - i);
}
function ae(a) {
	let e = a.split(`
`), t = e.length - 1;
	for (; t >= 0 && x.blankLine.test(e[t]);) t--;
	return e.length - t <= 2 ? a : e.slice(0, t + 1).join(`
`);
}
function v(a) {
	return a.trim().toLowerCase().toUpperCase().toLowerCase();
}
function le(a, e) {
	if (a.indexOf(e[0]) === -1 && a.indexOf(e[1]) === -1) return -1;
	let t = 0;
	for (let n = 0; n < a.length; n++) if (a[n] === "\\") n++;
	else if (a[n] === e[0]) t++;
	else if (a[n] === e[1] && (t--, t < 0)) return n;
	return t > 0 ? -2 : -1;
}
function X(a, e = 0) {
	let t = e, n = "";
	for (let i of a) if (i === "	") {
		let r = 4 - t % 4;
		n += " ".repeat(r), t += r;
	} else n += i, t++;
	return n;
}
function Se(a, e, t, n, i) {
	let r = e.href, o = e.title || null, s = a[1].replace(i.other.outputLinkReplace, "$1"), l = a[0].charAt(0) === "!", u = n.state.inLink, c = n.state.linkEmitted, p = n.state.inRawBlock;
	n.state.inLink = !0, n.state.linkEmitted = !1;
	let d = n.inlineTokens(s), g = n.state.linkEmitted;
	if (n.state.linkEmitted = c, n.state.inLink = u, !l) {
		if (g) {
			n.state.inRawBlock = p;
			return;
		}
		n.state.linkEmitted = !0;
	}
	return {
		type: l ? "image" : "link",
		raw: t,
		href: r,
		title: o,
		text: s,
		tokens: d
	};
}
function Lt(a, e, t) {
	let n = a.match(t.other.indentCodeCompensation);
	if (n === null) return e;
	let i = n[1];
	return e.split(`
`).map((r) => {
		let o = r.match(t.other.beginningSpace);
		if (o === null) return r;
		let [s] = o;
		return r.slice(Math.min(s.length, i.length));
	}).join(`
`);
}
function _e(a, e, t, n) {
	if (!e.includes("<")) return !1;
	for (let i = 0; i < e.length; i++) {
		if (e[i] === "\\") {
			i++;
			continue;
		}
		if (e[i] === "`") {
			let s = n.inline.code.exec(e.slice(i));
			if (s) {
				i += s[0].length - 1;
				continue;
			}
		}
		if (e[i] !== "<") continue;
		let r = a.slice(t + i), o = n.inline.tag.exec(r) || n.inline.autolink.exec(r);
		if (o) {
			if (o[0].length > e.length - i) return !0;
			i += o[0].length - 1;
		}
	}
	return !1;
}
var _ = class {
	options;
	rules;
	lexer;
	constructor(e) {
		this.options = e || y;
	}
	space(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return {
			type: "space",
			raw: t[0]
		};
	}
	code(e) {
		let t = this.rules.block.code.exec(e);
		if (t) {
			let n = this.options.pedantic ? t[0] : ae(t[0]);
			return {
				type: "code",
				raw: n,
				codeBlockStyle: "indented",
				text: n.replace(this.rules.other.codeRemoveIndent, "")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let n = t[0], i = Lt(n, t[3] || "", this.rules);
			return {
				type: "code",
				raw: n,
				lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
				text: i
			};
		}
	}
	heading(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let n = t[2].trim();
			if (this.rules.other.endingHash.test(n)) {
				let i = A(n, "#");
				(this.options.pedantic || !i || this.rules.other.endingSpaceTabChar.test(i)) && (n = i.trim());
			}
			return {
				type: "heading",
				raw: A(t[0], `
`),
				depth: t[1].length,
				text: n,
				tokens: this.lexer.inline(n)
			};
		}
	}
	hr(e) {
		let t = this.rules.block.hr.exec(e);
		if (t) return {
			type: "hr",
			raw: A(t[0], `
`)
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let n = A(t[0], `
`).split(`
`), i = "", r = "", o = [];
			for (; n.length > 0;) {
				let s = !1, l = [], u;
				for (u = 0; u < n.length; u++) if (this.rules.other.blockquoteStart.test(n[u])) l.push(n[u]), s = !0;
				else if (!s) l.push(n[u]);
				else break;
				n = n.slice(u);
				let c = l.join(`
`), p = c.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
				i = i ? `${i}
${c}` : c, r = r ? `${r}
${p}` : p;
				let d = this.lexer.state.top;
				if (this.lexer.state.top = !0, this.lexer.blockTokens(p, o, !0), this.lexer.state.top = d, n.length === 0) break;
				let g = o.at(-1);
				if (g?.type === "code" || g?.type === "heading" || g?.type === "hr" || g?.type === "html") break;
				if (g?.type === "blockquote") {
					let k = g, P = n.join(`
`), R = k.raw + `
` + P.replace(this.rules.other.blockquoteSetextReplace2, ""), m = this.blockquote(R);
					o[o.length - 1] = m;
					let E = R.substring(m.raw.length).replace(/^\n/, ""), b = E ? E.split(`
`).length : 0, H = b ? n.slice(0, -b) : n;
					H.length > 0 && (i = `${i}
${H.join(`
`)}`), r = r.substring(0, r.length - k.text.length) + m.text;
					break;
				} else if (g?.type === "list") {
					let k = g, P = k.raw + `
` + n.join(`
`), R = this.list(P);
					o[o.length - 1] = R, i = i.substring(0, i.length - g.raw.length) + R.raw, r = r.substring(0, r.length - k.raw.length) + R.raw, n = P.substring(o.at(-1).raw.length).split(`
`);
					continue;
				}
			}
			return {
				type: "blockquote",
				raw: i,
				tokens: o,
				text: r
			};
		}
	}
	list(e) {
		let t = this.rules.block.list.exec(e);
		if (t) {
			let n = e, i = () => n.length - e.length, r = t[1].trim(), o = r.length > 1, s = {
				type: "list",
				raw: "",
				ordered: o,
				start: o ? +r.slice(0, -1) : "",
				loose: !1,
				items: []
			};
			r = o ? `\\d{1,9}\\${r.slice(-1)}` : `\\${r}`, this.options.pedantic && (r = o ? r : "[*+-]");
			let l = this.rules.other.listItemRegex(r), u = !1;
			for (; e;) {
				let p = !1, d = "";
				if (!(t = l.exec(e)) || this.rules.block.hr.test(e)) break;
				let g = i();
				e = e.substring(t[0].length);
				let k = t[2].split(`
`, 1)[0], P = t[1].length, R = this.options.pedantic ? X(k, P) : k.replace(this.rules.other.leadingSpaceTab, (W) => X(W, P)), m = e.split(`
`, 1)[0], E = !R.trim(), b = 0;
				if (this.options.pedantic ? (b = 2, d = R.trimStart()) : E ? b = P + 1 : (b = R.search(this.rules.other.nonSpaceChar), b = b > 4 ? 1 : b, d = R.slice(b), b += P), E && this.rules.other.blankLine.test(m) && (e = e.substring(m.length + 1), p = !0), !p) {
					let W = this.rules.other.nextBulletRegex(b), ue = this.rules.other.hrRegex(b), pe = this.rules.other.fencesBeginRegex(b), ce = this.rules.other.headingBeginRegex(b), $e = this.rules.other.htmlBeginRegex(b), Le = this.rules.other.blockquoteBeginRegex(b);
					for (; e;) {
						let he = e.split(`
`, 1)[0], G;
						if (m = he, this.options.pedantic ? (m = m.replace(this.rules.other.listReplaceNesting, "  "), G = m) : G = m.replace(this.rules.other.leadingSpaceTab, (Ae) => X(Ae)), pe.test(m) || ce.test(m) || $e.test(m) || Le.test(m) || W.test(m) || ue.test(m)) break;
						if (G.search(this.rules.other.nonSpaceChar) >= b || !m.trim()) d += `
` + G.slice(b);
						else {
							if (E || R.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || pe.test(R) || ce.test(R) || ue.test(R)) break;
							d += `
` + m;
						}
						E = !m.trim(), e = e.substring(he.length + 1), R = G.slice(b);
					}
				}
				let H = n.slice(g, i());
				s.loose || (u ? s.loose = !0 : this.rules.other.doubleBlankLine.test(H) && (u = !0)), s.items.push({
					type: "list_item",
					raw: H,
					task: !!this.options.gfm && this.rules.other.listIsTask.test(d),
					loose: !1,
					text: d,
					tokens: []
				});
			}
			let c = s.items.at(-1);
			if (c) c.raw = c.raw.trimEnd(), c.text = c.text.trimEnd();
			else return;
			s.raw = n.slice(0, i()).trimEnd();
			for (let p of s.items) if (this.lexer.state.top = !1, p.tokens = this.lexer.blockTokens(p.text, []), !s.loose) {
				let d = p.tokens.filter((k) => k.type === "space");
				s.loose = d.length > 0 && d.some((k) => this.rules.other.anyLine.test(k.raw));
			}
			for (let p of s.items) {
				let d = p.tokens[0];
				if (p.task && (d?.type === "text" || d?.type === "paragraph")) {
					p.text = p.text.replace(this.rules.other.listReplaceTask, ""), d.raw = d.raw.replace(this.rules.other.listReplaceTask, ""), d.text = d.text.replace(this.rules.other.listReplaceTask, "");
					for (let k = this.lexer.inlineQueue.length - 1; k >= 0; k--) if (this.rules.other.listIsTask.test(this.lexer.inlineQueue[k].src)) {
						this.lexer.inlineQueue[k].src = this.lexer.inlineQueue[k].src.replace(this.rules.other.listReplaceTask, "");
						break;
					}
					let g = this.rules.other.listTaskCheckbox.exec(p.raw);
					if (g) {
						let k = {
							type: "checkbox",
							raw: g[0] + " ",
							checked: g[0] !== "[ ]"
						};
						p.checked = k.checked, s.loose ? p.tokens[0] && ["paragraph", "text"].includes(p.tokens[0].type) && "tokens" in p.tokens[0] && p.tokens[0].tokens ? (p.tokens[0].raw = k.raw + p.tokens[0].raw, p.tokens[0].text = k.raw + p.tokens[0].text, p.tokens[0].tokens.unshift(k)) : p.tokens.unshift({
							type: "paragraph",
							raw: k.raw,
							text: k.raw,
							tokens: [k]
						}) : p.tokens.unshift(k);
					}
				} else p.task && (p.task = !1);
			}
			if (s.loose) for (let p of s.items) {
				p.loose = !0;
				for (let d of p.tokens) d.type === "text" && (d.type = "paragraph");
			}
			return s;
		}
	}
	html(e) {
		let t = this.rules.block.html.exec(e);
		if (t) {
			let n = ae(t[0]);
			return {
				type: "html",
				block: !0,
				raw: n,
				pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
				text: n
			};
		}
	}
	def(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			if (!this.rules.other.startAngleBracket.test(t[2]) && le(t[2], "()") !== -1) return;
			let n = v(t[1]).replace(this.rules.other.multipleSpaceGlobal, " "), i = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
			return {
				type: "def",
				tag: n,
				raw: A(t[0], `
`),
				href: i,
				title: r
			};
		}
	}
	table(e) {
		let t = this.rules.block.table.exec(e);
		if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
		let n = oe(t[1]), i = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), r = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], o = {
			type: "table",
			raw: A(t[0], `
`),
			header: [],
			align: [],
			rows: []
		};
		if (n.length === i.length) {
			for (let s of i) this.rules.other.tableAlignRight.test(s) ? o.align.push("right") : this.rules.other.tableAlignCenter.test(s) ? o.align.push("center") : this.rules.other.tableAlignLeft.test(s) ? o.align.push("left") : o.align.push(null);
			for (let s = 0; s < n.length; s++) o.header.push({
				text: n[s],
				tokens: this.lexer.inline(n[s]),
				header: !0,
				align: o.align[s]
			});
			for (let s of r) o.rows.push(oe(s, o.header.length).map((l, u) => ({
				text: l,
				tokens: this.lexer.inline(l),
				header: !1,
				align: o.align[u]
			})));
			return o;
		}
	}
	lheading(e) {
		let t = this.rules.block.lheading.exec(e);
		if (t) {
			let n = t[1].trim();
			return {
				type: "heading",
				raw: A(t[0], `
`),
				depth: t[2].charAt(0) === "=" ? 1 : 2,
				text: n,
				tokens: this.lexer.inline(n)
			};
		}
	}
	paragraph(e) {
		let t = this.rules.block.paragraph.exec(e);
		if (t) {
			let n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
			return {
				type: "paragraph",
				raw: t[0],
				text: n,
				tokens: this.lexer.inline(n)
			};
		}
	}
	text(e) {
		let t = this.rules.block.text.exec(e);
		if (t) return {
			type: "text",
			raw: t[0],
			text: t[0],
			tokens: this.lexer.inline(t[0])
		};
	}
	escape(e) {
		let t = this.rules.inline.escape.exec(e);
		if (t) return {
			type: "escape",
			raw: t[0],
			text: t[1]
		};
	}
	tag(e) {
		let t = this.rules.inline.tag.exec(e);
		if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
			type: "html",
			raw: t[0],
			inLink: this.lexer.state.inLink,
			inRawBlock: this.lexer.state.inRawBlock,
			block: !1,
			text: t[0]
		};
	}
	link(e) {
		if (this.lexer.state.linkParenPossible === !1) return;
		let t = this.rules.inline.link.exec(e);
		if (t) {
			let n = t[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && _e(e, t[1], n, this.rules)) return;
			let i = t[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(i)) {
				if (!this.rules.other.endAngleBracket.test(i)) return;
				let s = A(i.slice(0, -1), "\\");
				if ((i.length - s.length) % 2 === 0) return;
			} else {
				let s = le(t[2], "()");
				if (s === -2) return;
				if (s > -1) {
					let u = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + s;
					t[2] = t[2].substring(0, s), t[0] = t[0].substring(0, u).trim(), t[3] = "";
				}
			}
			let r = t[2], o = "";
			if (this.options.pedantic) {
				let s = this.rules.other.pedanticHrefTitle.exec(r);
				s && (r = s[1], o = s[3]);
			} else o = t[3] ? t[3].slice(1, -1) : "";
			return r = r.trim(), this.rules.other.startAngleBracket.test(r) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(i) ? r = r.slice(1) : r = r.slice(1, -1)), Se(t, {
				href: r && r.replace(this.rules.inline.anyPunctuation, "$1"),
				title: o && o.replace(this.rules.inline.anyPunctuation, "$1")
			}, t[0], this.lexer, this.rules);
		}
	}
	reflink(e, t) {
		let n;
		if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
			let i = n[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && _e(e, n[1], i, this.rules)) return;
			let o = t[v((n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "))];
			if (!o) {
				let s = n[0].charAt(0);
				return {
					type: "text",
					raw: s,
					text: s
				};
			}
			return Se(n, o, n[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let i = this.rules.inline.emStrongLDelim.exec(e);
		if (!i || !i[1] && !i[2] && !i[3] && !i[4] || i[4] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
		if (!(i[1] || i[3] || "") || !n || this.rules.inline.punctuation.exec(n)) {
			let o = [...i[0]].length - 1, s, l, u = o, c = 0, p = i[0][0], d = n === p, g = p === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
			for (g.lastIndex = 0, t = t.slice(-1 * e.length + o); (i = g.exec(t)) !== null;) {
				if (s = i[1] || i[2] || i[3] || i[4] || i[5] || i[6], !s) continue;
				if (l = [...s].length, i[3] || i[4]) {
					u += l;
					continue;
				} else if (i[5] || i[6]) {
					if (o % 3 && !((o + l) % 3)) {
						c += l;
						continue;
					}
					if (d) break;
				}
				if (u -= l, u > 0) continue;
				l = Math.min(l, l + u + c);
				let k = [...i[0]][0].length, P = e.slice(0, o + i.index + k + l);
				if (Math.min(o, l) % 2) {
					let m = P.slice(1, -1);
					return {
						type: "em",
						raw: P,
						text: m,
						tokens: this.lexer.inlineTokens(m)
					};
				}
				let R = P.slice(2, -2);
				return {
					type: "strong",
					raw: P,
					text: R,
					tokens: this.lexer.inlineTokens(R)
				};
			}
		}
	}
	codespan(e) {
		let t = this.rules.inline.code.exec(e);
		if (t) {
			let n = t[2].replace(this.rules.other.newLineCharGlobal, " "), i = this.rules.other.nonSpaceChar.test(n), r = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
			return i && r && (n = n.substring(1, n.length - 1)), {
				type: "codespan",
				raw: t[0],
				text: n
			};
		}
	}
	br(e) {
		let t = this.rules.inline.br.exec(e);
		if (t) return {
			type: "br",
			raw: t[0]
		};
	}
	del(e, t, n = "") {
		let i = this.rules.inline.delLDelim.exec(e);
		if (!i) return;
		if (!(i[1] || "") || !n || this.rules.inline.punctuation.exec(n)) {
			let o = [...i[0]].length - 1, s, l, u = o, c = this.rules.inline.delRDelim;
			for (c.lastIndex = 0, t = t.slice(-1 * e.length + o); (i = c.exec(t)) !== null;) {
				if (s = i[1] || i[2] || i[3] || i[4] || i[5] || i[6], !s || (l = [...s].length, l !== o)) continue;
				if (i[3] || i[4]) {
					u += l;
					continue;
				}
				if (u -= l, u > 0) continue;
				l = Math.min(l, l + u);
				let p = [...i[0]][0].length, d = e.slice(0, o + i.index + p + l), g = d.slice(o, -o);
				return {
					type: "del",
					raw: d,
					text: g,
					tokens: this.lexer.inlineTokens(g)
				};
			}
		}
	}
	autolink(e) {
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let n, i;
			return t[2] === "@" ? (n = t[1], i = "mailto:" + n) : (n = t[1], i = n), {
				type: "link",
				raw: t[0],
				text: n,
				href: i,
				autolink: !0,
				tokens: [{
					type: "text",
					raw: n,
					text: n
				}]
			};
		}
	}
	url(e) {
		let t;
		if (t = this.rules.inline.url.exec(e)) {
			let n, i;
			if (t[2] === "@") n = t[0], i = "mailto:" + n;
			else {
				let r;
				do
					r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
				while (r !== t[0]);
				n = t[0], t[1] === "www." ? i = "http://" + t[0] : i = t[0];
			}
			return {
				type: "link",
				raw: t[0],
				text: n,
				href: i,
				autolink: !0,
				tokens: [{
					type: "text",
					raw: n,
					text: n
				}]
			};
		}
	}
	inlineText(e) {
		let t = this.rules.inline.text.exec(e);
		if (t) {
			let n = this.lexer.state.inRawBlock;
			return {
				type: "text",
				raw: t[0],
				text: n ? t[0] : ye(t[0]),
				escaped: n
			};
		}
	}
};
var T = class a {
	tokens;
	options;
	state;
	inlineQueue;
	tokenizer;
	constructor(e) {
		this.tokens = [], this.tokens.links = Object.create(null), this.options = e || y, this.options.tokenizer = this.options.tokenizer || new _(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			linkEmitted: !1,
			linkParenPossible: !0,
			top: !0
		};
		let t = {
			other: x,
			block: F.normal,
			inline: Z.normal
		};
		this.options.pedantic ? (t.block = F.pedantic, t.inline = Z.pedantic) : this.options.gfm && (t.block = F.gfm, this.options.breaks ? t.inline = Z.breaks : t.inline = Z.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: F,
			inline: Z
		};
	}
	static lex(e, t) {
		return new a(t).lex(e);
	}
	static lexInline(e, t) {
		return new a(t).inlineTokens(e);
	}
	lex(e) {
		e = e.replace(x.carriageReturn, `
`), this.blockTokens(e, this.tokens);
		for (let t = 0; t < this.inlineQueue.length; t++) {
			let n = this.inlineQueue[t];
			this.inlineTokens(n.src, n.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		this.tokenizer.lexer = this, this.options.pedantic && (e = e.replace(x.tabCharGlobal, "    ").replace(x.spaceLine, ""));
		let i = 1 / 0;
		for (; e;) {
			if (e.length < i) i = e.length;
			else {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
			let r;
			if (this.options.extensions?.block?.some((s) => (r = s.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if (r = this.tokenizer.space(e)) {
				e = e.substring(r.raw.length);
				let s = t.at(-1);
				r.raw.length === 1 && s !== void 0 ? s.raw += `
` : t.push(r);
				continue;
			}
			if (r = this.tokenizer.code(e)) {
				e = e.substring(r.raw.length);
				let s = t.at(-1);
				s?.type === "paragraph" || s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.text, this.inlineQueue.at(-1).src = s.text) : t.push(r);
				continue;
			}
			if (r = this.tokenizer.fences(e)) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.heading(e)) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.hr(e)) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.blockquote(e)) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.list(e)) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.html(e)) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.def(e)) {
				e = e.substring(r.raw.length);
				let s = t.at(-1);
				s?.type === "paragraph" || s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.raw, this.inlineQueue.at(-1).src = s.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
					href: r.href,
					title: r.title
				}, t.push(r));
				continue;
			}
			if (r = this.tokenizer.table(e)) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.lheading(e)) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let o = e;
			if (this.options.extensions?.startBlock) {
				let s = 1 / 0, l = e.slice(1), u;
				this.options.extensions.startBlock.forEach((c) => {
					u = c.call({ lexer: this }, l), typeof u == "number" && u >= 0 && (s = Math.min(s, u));
				}), s < 1 / 0 && s >= 0 && (o = e.substring(0, s + 1));
			}
			if (this.state.top && (r = this.tokenizer.paragraph(o))) {
				let s = t.at(-1);
				n && s?.type === "paragraph" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = s.text) : t.push(r), n = o.length !== e.length, e = e.substring(r.raw.length);
				continue;
			}
			if (r = this.tokenizer.text(e)) {
				e = e.substring(r.raw.length);
				let s = t.at(-1);
				s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = s.text) : t.push(r);
				continue;
			}
			if (e) {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
		}
		return this.state.top = !0, t;
	}
	inline(e, t = []) {
		return this.inlineQueue.push({
			src: e,
			tokens: t
		}), t;
	}
	linkInText(e) {
		if (!e.includes("[")) return !1;
		let t = this.tokenizer.rules.inline.link;
		for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t.test(n[0]) && e.charAt(n.index - 1) !== "!") return !0;
		for (let n of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
			let i = n[0], r = i.lastIndexOf("[");
			if (!(i.charAt(0) === "!" || !Object.hasOwn(this.tokens.links, v(i.slice(r + 1, -1)))) && !(r > 1 && this.linkInText(i.slice(1, r - 1)))) return !0;
		}
		return !1;
	}
	inlineTokens(e, t = []) {
		this.tokenizer.lexer = this;
		let n = this.state.linkParenPossible;
		this.state.linkParenPossible = n && e.includes(")");
		try {
			return this.#e(e, t);
		} finally {
			this.state.linkParenPossible = n;
		}
	}
	#e(e, t) {
		let n = e;
		if (this.tokens.links && e.includes("[")) {
			let s = this.tokenizer.rules.inline.reflinkSearch, l = (u) => {
				let c = u.lastIndexOf("[");
				if (!Object.hasOwn(this.tokens.links, v(u.slice(c + 1, -1)))) return u;
				if (c > 1 && u.charAt(0) !== "!") {
					let p = u.slice(1, c - 1);
					if (this.linkInText(p)) return "[" + p.replace(s, l) + "][" + "a".repeat(u.length - c - 2) + "]";
				}
				return "[" + "a".repeat(u.length - 2) + "]";
			};
			n = n.replace(s, l);
		}
		n = n.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode, (s, l, u) => u ? "+".repeat(s.length) : l ? l + s.slice(l.length, -l.length).replace(/`/g, "+") + l : s), n = n.replace(this.tokenizer.rules.inline.blockSkip, (s, l, u) => {
			let c = u ? u.length : 0;
			return s.slice(0, c) + "[" + "a".repeat(s.length - c - 2) + "]";
		}), n = this.options.hooks?.emStrongMask?.call({ lexer: this }, n) ?? n;
		let i = !1, r = "", o = 1 / 0;
		for (; e;) {
			if (e.length < o) o = e.length;
			else {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
			i || (r = ""), i = !1;
			let s;
			if (this.options.extensions?.inline?.some((u) => (s = u.call({ lexer: this }, e, t)) ? (e = e.substring(s.raw.length), t.push(s), !0) : !1)) continue;
			if (s = this.tokenizer.escape(e)) {
				e = e.substring(s.raw.length), t.push(s);
				continue;
			}
			if (s = this.tokenizer.tag(e)) {
				e = e.substring(s.raw.length), t.push(s);
				continue;
			}
			if (s = this.tokenizer.link(e)) {
				e = e.substring(s.raw.length), t.push(s);
				continue;
			}
			if (s = this.tokenizer.reflink(e, this.tokens.links)) {
				e = e.substring(s.raw.length);
				let u = t.at(-1);
				s.type === "text" && u?.type === "text" ? (u.raw += s.raw, u.text += s.text) : t.push(s);
				continue;
			}
			if (s = this.tokenizer.emStrong(e, n, r)) {
				e = e.substring(s.raw.length), t.push(s);
				continue;
			}
			if (s = this.tokenizer.codespan(e)) {
				e = e.substring(s.raw.length), t.push(s);
				continue;
			}
			if (s = this.tokenizer.br(e)) {
				e = e.substring(s.raw.length), t.push(s);
				continue;
			}
			if (s = this.tokenizer.del(e, n, r)) {
				e = e.substring(s.raw.length), t.push(s);
				continue;
			}
			if (s = this.tokenizer.autolink(e)) {
				e = e.substring(s.raw.length), t.push(s);
				continue;
			}
			if (!this.state.inLink && (s = this.tokenizer.url(e))) {
				e = e.substring(s.raw.length), t.push(s);
				continue;
			}
			let l = e;
			if (this.options.extensions?.startInline) {
				let u = 1 / 0, c = e.slice(1), p;
				this.options.extensions.startInline.forEach((d) => {
					p = d.call({ lexer: this }, c), typeof p == "number" && p >= 0 && (u = Math.min(u, p));
				}), u < 1 / 0 && u >= 0 && (l = e.substring(0, u + 1));
			}
			if (s = this.tokenizer.inlineText(l)) {
				e = e.substring(s.raw.length), s.raw.slice(-1) !== "_" && (r = s.raw.slice(-1)), i = !0;
				let u = t.at(-1);
				u?.type === "text" ? (u.raw += s.raw, u.text += s.text) : t.push(s);
				continue;
			}
			if (e) {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
		}
		return t;
	}
	infiniteLoopError(e) {
		let t = "Infinite loop on byte: " + e;
		if (this.options.silent) console.error(t);
		else throw new Error(t);
	}
};
var $ = class {
	options;
	parser;
	constructor(e) {
		this.options = e || y;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let i = (t || "").match(x.notSpaceStart)?.[0], r = e ? e.replace(x.endingNewline, "") + `
` : "";
		return i ? "<pre><code class=\"language-" + w(i) + "\">" + (n ? r : w(r, !0)) + `</code></pre>
` : "<pre><code>" + (n ? r : w(r, !0)) + `</code></pre>
`;
	}
	blockquote({ tokens: e }) {
		return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
	}
	html({ text: e }) {
		return e;
	}
	def(e) {
		return "";
	}
	heading({ tokens: e, depth: t }) {
		return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
	}
	hr(e) {
		return `<hr>
`;
	}
	list(e) {
		let t = e.ordered, n = e.start, i = "";
		for (let s = 0; s < e.items.length; s++) {
			let l = e.items[s];
			i += this.listitem(l);
		}
		let r = t ? "ol" : "ul", o = t && n !== 1 ? " start=\"" + n + "\"" : "";
		return "<" + r + o + `>
` + i + "</" + r + `>
`;
	}
	listitem(e) {
		return `<li>${this.parser.parse(e.tokens)}</li>
`;
	}
	checkbox({ checked: e }) {
		return "<input " + (e ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\"> ";
	}
	paragraph({ tokens: e }) {
		return `<p>${this.parser.parseInline(e)}</p>
`;
	}
	table(e) {
		let t = "", n = "";
		for (let r = 0; r < e.header.length; r++) n += this.tablecell(e.header[r]);
		t += this.tablerow({ text: n });
		let i = "";
		for (let r = 0; r < e.rows.length; r++) {
			let o = e.rows[r];
			n = "";
			for (let s = 0; s < o.length; s++) n += this.tablecell(o[s]);
			i += this.tablerow({ text: n });
		}
		return i && (i = `<tbody>${i}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + i + `</table>
`;
	}
	tablerow({ text: e }) {
		return `<tr>
${e}</tr>
`;
	}
	tablecell(e) {
		let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
		return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
	}
	strong({ tokens: e }) {
		return `<strong>${this.parser.parseInline(e)}</strong>`;
	}
	em({ tokens: e }) {
		return `<em>${this.parser.parseInline(e)}</em>`;
	}
	codespan({ text: e }) {
		return `<code>${w(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, text: n, tokens: i, autolink: r }) {
		let o = r ? w(n, !0) : this.parser.parseInline(i), s = ie(e);
		if (s === null) return o;
		e = w(s, r);
		let l = "<a href=\"" + e + "\"";
		return t && (l += " title=\"" + w(t) + "\""), l += ">" + o + "</a>", l;
	}
	image({ href: e, title: t, text: n, tokens: i }) {
		i && (n = this.parser.parseInline(i, this.parser.textRenderer));
		let r = ie(e);
		if (r === null) return w(n);
		e = r;
		let o = `<img src="${w(e)}" alt="${w(n)}"`;
		return t && (o += ` title="${w(t)}"`), o += ">", o;
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : w(e.text);
	}
};
var z = class {
	strong({ text: e }) {
		return e;
	}
	em({ text: e }) {
		return e;
	}
	codespan({ text: e }) {
		return e;
	}
	del({ text: e }) {
		return e;
	}
	html({ text: e }) {
		return e;
	}
	text({ text: e }) {
		return e;
	}
	link({ text: e }) {
		return "" + e;
	}
	image({ text: e }) {
		return "" + e;
	}
	br() {
		return "";
	}
	checkbox({ raw: e }) {
		return e;
	}
};
var O = class a {
	options;
	renderer;
	textRenderer;
	constructor(e) {
		this.options = e || y, this.options.renderer = this.options.renderer || new $(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new z();
	}
	static parse(e, t) {
		return new a(t).parse(e);
	}
	static parseInline(e, t) {
		return new a(t).parseInline(e);
	}
	parse(e) {
		this.renderer.parser = this;
		let t = "";
		for (let n = 0; n < e.length; n++) {
			let i = e[n];
			if (this.options.extensions?.renderers?.[i.type]) {
				let o = i, s = this.options.extensions.renderers[o.type].call({ parser: this }, o);
				if (s !== !1 || ![
					"space",
					"hr",
					"heading",
					"code",
					"table",
					"blockquote",
					"list",
					"checkbox",
					"html",
					"def",
					"paragraph",
					"text"
				].includes(o.type)) {
					t += s || "";
					continue;
				}
			}
			let r = i;
			switch (r.type) {
				case "space":
					t += this.renderer.space(r);
					break;
				case "hr":
					t += this.renderer.hr(r);
					break;
				case "heading":
					t += this.renderer.heading(r);
					break;
				case "code":
					t += this.renderer.code(r);
					break;
				case "table":
					t += this.renderer.table(r);
					break;
				case "blockquote":
					t += this.renderer.blockquote(r);
					break;
				case "list":
					t += this.renderer.list(r);
					break;
				case "checkbox":
					t += this.renderer.checkbox(r);
					break;
				case "html":
					t += this.renderer.html(r);
					break;
				case "def":
					t += this.renderer.def(r);
					break;
				case "paragraph":
					t += this.renderer.paragraph(r);
					break;
				case "text":
					t += this.renderer.text(r);
					break;
				default: {
					let o = "Token with \"" + r.type + "\" type was not found.";
					if (this.options.silent) return console.error(o), "";
					throw new Error(o);
				}
			}
		}
		return t;
	}
	parseInline(e, t = this.renderer) {
		this.renderer.parser = this;
		let n = "";
		for (let i = 0; i < e.length; i++) {
			let r = e[i];
			if (this.options.extensions?.renderers?.[r.type]) {
				let s = this.options.extensions.renderers[r.type].call({ parser: this }, r);
				if (s !== !1 || ![
					"escape",
					"html",
					"link",
					"image",
					"checkbox",
					"strong",
					"em",
					"codespan",
					"br",
					"del",
					"text"
				].includes(r.type)) {
					n += s || "";
					continue;
				}
			}
			let o = r;
			switch (o.type) {
				case "escape":
					n += t.text(o);
					break;
				case "html":
					n += t.html(o);
					break;
				case "link":
					n += t.link(o);
					break;
				case "image":
					n += t.image(o);
					break;
				case "checkbox":
					n += t.checkbox(o);
					break;
				case "strong":
					n += t.strong(o);
					break;
				case "em":
					n += t.em(o);
					break;
				case "codespan":
					n += t.codespan(o);
					break;
				case "br":
					n += t.br(o);
					break;
				case "del":
					n += t.del(o);
					break;
				case "text":
					n += t.text(o);
					break;
				default: {
					let s = "Token with \"" + o.type + "\" type was not found.";
					if (this.options.silent) return console.error(s), "";
					throw new Error(s);
				}
			}
		}
		return n;
	}
};
var L = class {
	options;
	block;
	constructor(e) {
		this.options = e || y;
	}
	static passThroughHooks = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens",
		"emStrongMask"
	]);
	static passThroughHooksRespectAsync = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens"
	]);
	preprocess(e) {
		return e;
	}
	postprocess(e) {
		return e;
	}
	processAllTokens(e) {
		return e;
	}
	emStrongMask(e) {
		return e;
	}
	provideLexer(e = this.block) {
		return e ? T.lex : T.lexInline;
	}
	provideParser(e = this.block) {
		return e ? O.parse : O.parseInline;
	}
};
function C(a, e) {
	if (Array.isArray(e)) for (let t = 0; t < e.length; t++) a.push(e[t]);
	else a.push(e);
}
var U = class {
	defaults = B();
	options = this.setOptions;
	parse = this.parseMarkdown(!0);
	parseInline = this.parseMarkdown(!1);
	Parser = O;
	Renderer = $;
	TextRenderer = z;
	Lexer = T;
	Tokenizer = _;
	Hooks = L;
	constructor(...e) {
		this.use(...e);
	}
	walkTokens(e, t) {
		let n = [];
		for (let i of e) switch (C(n, t.call(this, i)), i.type) {
			case "table": {
				let r = i;
				for (let o of r.header) C(n, this.walkTokens(o.tokens, t));
				for (let o of r.rows) for (let s of o) C(n, this.walkTokens(s.tokens, t));
				break;
			}
			case "list": {
				let r = i;
				C(n, this.walkTokens(r.items, t));
				break;
			}
			default: {
				let r = i;
				this.defaults.extensions?.childTokens?.[r.type] ? this.defaults.extensions.childTokens[r.type].forEach((o) => {
					let s = r[o].flat(1 / 0);
					C(n, this.walkTokens(s, t));
				}) : r.tokens && C(n, this.walkTokens(r.tokens, t));
			}
		}
		return n;
	}
	use(...e) {
		let t = this.defaults.extensions || {
			renderers: {},
			childTokens: {}
		};
		return e.forEach((n) => {
			let i = { ...n };
			if (i.async = this.defaults.async || i.async || !1, n.extensions && (n.extensions.forEach((r) => {
				if (!r.name) throw new Error("extension name required");
				if ("renderer" in r) {
					let o = t.renderers[r.name];
					o ? t.renderers[r.name] = function(...s) {
						let l = r.renderer.apply(this, s);
						return l === !1 && (l = o.apply(this, s)), l;
					} : t.renderers[r.name] = r.renderer;
				}
				if ("tokenizer" in r) {
					if (!r.level || r.level !== "block" && r.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
					let o = t[r.level];
					o ? o.unshift(r.tokenizer) : t[r.level] = [r.tokenizer], r.start && (r.level === "block" ? t.startBlock ? t.startBlock.push(r.start) : t.startBlock = [r.start] : r.level === "inline" && (t.startInline ? t.startInline.push(r.start) : t.startInline = [r.start]));
				}
				"childTokens" in r && r.childTokens && (t.childTokens[r.name] = r.childTokens);
			}), i.extensions = t), n.renderer) {
				let r = this.defaults.renderer || new $(this.defaults);
				for (let o in n.renderer) {
					if (!(o in r)) throw new Error(`renderer '${o}' does not exist`);
					if (["options", "parser"].includes(o)) continue;
					let s = o, l = n.renderer[s], u = r[s];
					r[s] = (...c) => {
						let p = l.apply(r, c);
						return p === !1 && (p = u.apply(r, c)), p || "";
					};
				}
				i.renderer = r;
			}
			if (n.tokenizer) {
				let r = this.defaults.tokenizer || new _(this.defaults);
				for (let o in n.tokenizer) {
					if (!(o in r)) throw new Error(`tokenizer '${o}' does not exist`);
					if ([
						"options",
						"rules",
						"lexer"
					].includes(o)) continue;
					let s = o, l = n.tokenizer[s], u = r[s];
					r[s] = (...c) => {
						let p = l.apply(r, c);
						return p === !1 && (p = u.apply(r, c)), p;
					};
				}
				i.tokenizer = r;
			}
			if (n.hooks) {
				let r = this.defaults.hooks || new L();
				for (let o in n.hooks) {
					if (!(o in r)) throw new Error(`hook '${o}' does not exist`);
					if (["options", "block"].includes(o)) continue;
					let s = o, l = n.hooks[s], u = r[s];
					L.passThroughHooks.has(o) ? r[s] = (c) => {
						if (this.defaults.async && L.passThroughHooksRespectAsync.has(o)) return (async () => {
							let d = await l.call(r, c);
							return u.call(r, d);
						})();
						let p = l.call(r, c);
						return u.call(r, p);
					} : r[s] = (...c) => {
						if (this.defaults.async) return (async () => {
							let d = await l.apply(r, c);
							return d === !1 && (d = await u.apply(r, c)), d;
						})();
						let p = l.apply(r, c);
						return p === !1 && (p = u.apply(r, c)), p;
					};
				}
				i.hooks = r;
			}
			if (n.walkTokens) {
				let r = this.defaults.walkTokens, o = n.walkTokens;
				i.walkTokens = function(s) {
					let l = [];
					return l.push(o.call(this, s)), r && C(l, r.call(this, s)), l;
				};
			}
			this.defaults = {
				...this.defaults,
				...i
			};
		}), this;
	}
	setOptions(e) {
		return this.defaults = {
			...this.defaults,
			...e
		}, this;
	}
	lexer(e, t) {
		return T.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return O.parse(e, t ?? this.defaults);
	}
	parseMarkdown(e) {
		return (n, i) => {
			let r = { ...i }, o = {
				...this.defaults,
				...r
			}, s = this.onError(!!o.silent, !!o.async);
			if (this.defaults.async === !0 && r.async === !1) return s(/* @__PURE__ */ new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
			if (typeof n > "u" || n === null) return s(/* @__PURE__ */ new Error("marked(): input parameter is undefined or null"));
			if (typeof n != "string") return s(/* @__PURE__ */ new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
			if (o.hooks && (o.hooks.options = o, o.hooks.block = e), o.async) return (async () => {
				let l = o.hooks ? await o.hooks.preprocess(n) : n, c = await (o.hooks ? await o.hooks.provideLexer(e) : e ? T.lex : T.lexInline)(l, o), p = o.hooks ? await o.hooks.processAllTokens(c) : c;
				o.walkTokens && await Promise.all(this.walkTokens(p, o.walkTokens));
				let g = await (o.hooks ? await o.hooks.provideParser(e) : e ? O.parse : O.parseInline)(p, o);
				return o.hooks ? await o.hooks.postprocess(g) : g;
			})().catch(s);
			try {
				o.hooks && (n = o.hooks.preprocess(n));
				let u = (o.hooks ? o.hooks.provideLexer(e) : e ? T.lex : T.lexInline)(n, o);
				o.hooks && (u = o.hooks.processAllTokens(u)), o.walkTokens && this.walkTokens(u, o.walkTokens);
				let p = (o.hooks ? o.hooks.provideParser(e) : e ? O.parse : O.parseInline)(u, o);
				return o.hooks && (p = o.hooks.postprocess(p)), p;
			} catch (l) {
				return s(l);
			}
		};
	}
	onError(e, t) {
		return (n) => {
			if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
				let i = "<p>An error occurred:</p><pre>" + w(n.message + "", !0) + "</pre>";
				return t ? Promise.resolve(i) : i;
			}
			if (t) return Promise.reject(n);
			throw n;
		};
	}
};
var I = new U();
function f(a, e) {
	return I.parse(a, e);
}
f.options = f.setOptions = function(a) {
	return I.setOptions(a), f.defaults = I.defaults, V(f.defaults), f;
};
f.getDefaults = B;
f.defaults = y;
function At(...a) {
	return I.use(...a), f.defaults = I.defaults, V(f.defaults), f;
}
f.use = At;
f.walkTokens = function(a, e) {
	return I.walkTokens(a, e);
};
f.parseInline = I.parseInline;
f.Parser = O;
f.parser = O.parse;
f.Renderer = $;
f.TextRenderer = z;
f.Lexer = T;
f.lexer = T.lex;
f.Tokenizer = _;
f.Hooks = L;
f.parse = f;
f.options;
f.setOptions;
f.walkTokens;
f.parseInline;
O.parse;
T.lex;
//#endregion
//#region node_modules/highlight.js/lib/core.js
var require_core = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function deepFreeze(obj) {
		if (obj instanceof Map) obj.clear = obj.delete = obj.set = function() {
			throw new Error("map is read-only");
		};
		else if (obj instanceof Set) obj.add = obj.clear = obj.delete = function() {
			throw new Error("set is read-only");
		};
		Object.freeze(obj);
		Object.getOwnPropertyNames(obj).forEach((name) => {
			const prop = obj[name];
			const type = typeof prop;
			if ((type === "object" || type === "function") && !Object.isFrozen(prop)) deepFreeze(prop);
		});
		return obj;
	}
	/** @typedef {import('highlight.js').CallbackResponse} CallbackResponse */
	/** @typedef {import('highlight.js').CompiledMode} CompiledMode */
	/** @implements CallbackResponse */
	var Response = class {
		/**
		* @param {CompiledMode} mode
		*/
		constructor(mode) {
			if (mode.data === void 0) mode.data = {};
			this.data = mode.data;
			this.isMatchIgnored = false;
		}
		ignoreMatch() {
			this.isMatchIgnored = true;
		}
	};
	/**
	* @param {string} value
	* @returns {string}
	*/
	function escapeHTML(value) {
		return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
	}
	/**
	* performs a shallow merge of multiple objects into one
	*
	* @template T
	* @param {T} original
	* @param {Record<string,any>[]} objects
	* @returns {T} a single new object
	*/
	function inherit$1(original, ...objects) {
		/** @type Record<string,any> */
		const result = Object.create(null);
		for (const key in original) result[key] = original[key];
		objects.forEach(function(obj) {
			for (const key in obj) result[key] = obj[key];
		});
		return result;
	}
	/**
	* @typedef {object} Renderer
	* @property {(text: string) => void} addText
	* @property {(node: Node) => void} openNode
	* @property {(node: Node) => void} closeNode
	* @property {() => string} value
	*/
	/** @typedef {{scope?: string, language?: string, sublanguage?: boolean}} Node */
	/** @typedef {{walk: (r: Renderer) => void}} Tree */
	/** */
	const SPAN_CLOSE = "</span>";
	/**
	* Determines if a node needs to be wrapped in <span>
	*
	* @param {Node} node */
	const emitsWrappingTags = (node) => {
		return !!node.scope;
	};
	/**
	*
	* @param {string} name
	* @param {{prefix:string}} options
	*/
	const scopeToCSSClass = (name, { prefix }) => {
		if (name.startsWith("language:")) return name.replace("language:", "language-");
		if (name.includes(".")) {
			const pieces = name.split(".");
			return [`${prefix}${pieces.shift()}`, ...pieces.map((x, i) => `${x}${"_".repeat(i + 1)}`)].join(" ");
		}
		return `${prefix}${name}`;
	};
	/** @type {Renderer} */
	var HTMLRenderer = class {
		/**
		* Creates a new HTMLRenderer
		*
		* @param {Tree} parseTree - the parse tree (must support `walk` API)
		* @param {{classPrefix: string}} options
		*/
		constructor(parseTree, options) {
			this.buffer = "";
			this.classPrefix = options.classPrefix;
			parseTree.walk(this);
		}
		/**
		* Adds texts to the output stream
		*
		* @param {string} text */
		addText(text) {
			this.buffer += escapeHTML(text);
		}
		/**
		* Adds a node open to the output stream (if needed)
		*
		* @param {Node} node */
		openNode(node) {
			if (!emitsWrappingTags(node)) return;
			const className = scopeToCSSClass(node.scope, { prefix: this.classPrefix });
			this.span(className);
		}
		/**
		* Adds a node close to the output stream (if needed)
		*
		* @param {Node} node */
		closeNode(node) {
			if (!emitsWrappingTags(node)) return;
			this.buffer += SPAN_CLOSE;
		}
		/**
		* returns the accumulated buffer
		*/
		value() {
			return this.buffer;
		}
		/**
		* Builds a span element
		*
		* @param {string} className */
		span(className) {
			this.buffer += `<span class="${className}">`;
		}
	};
	/** @typedef {{scope?: string, language?: string, children: Node[]} | string} Node */
	/** @typedef {{scope?: string, language?: string, children: Node[]} } DataNode */
	/** @typedef {import('highlight.js').Emitter} Emitter */
	/**  */
	/** @returns {DataNode} */
	const newNode = (opts = {}) => {
		/** @type DataNode */
		const result = { children: [] };
		Object.assign(result, opts);
		return result;
	};
	var TokenTree = class TokenTree {
		constructor() {
			/** @type DataNode */
			this.rootNode = newNode();
			this.stack = [this.rootNode];
		}
		get top() {
			return this.stack[this.stack.length - 1];
		}
		get root() {
			return this.rootNode;
		}
		/** @param {Node} node */
		add(node) {
			this.top.children.push(node);
		}
		/** @param {string} scope */
		openNode(scope) {
			/** @type Node */
			const node = newNode({ scope });
			this.add(node);
			this.stack.push(node);
		}
		closeNode() {
			if (this.stack.length > 1) return this.stack.pop();
		}
		closeAllNodes() {
			while (this.closeNode());
		}
		toJSON() {
			return JSON.stringify(this.rootNode, null, 4);
		}
		/**
		* @typedef { import("./html_renderer").Renderer } Renderer
		* @param {Renderer} builder
		*/
		walk(builder) {
			return this.constructor._walk(builder, this.rootNode);
		}
		/**
		* @param {Renderer} builder
		* @param {Node} node
		*/
		static _walk(builder, node) {
			if (typeof node === "string") builder.addText(node);
			else if (node.children) {
				builder.openNode(node);
				node.children.forEach((child) => this._walk(builder, child));
				builder.closeNode(node);
			}
			return builder;
		}
		/**
		* @param {Node} node
		*/
		static _collapse(node) {
			if (typeof node === "string") return;
			if (!node.children) return;
			if (node.children.every((el) => typeof el === "string")) node.children = [node.children.join("")];
			else node.children.forEach((child) => {
				TokenTree._collapse(child);
			});
		}
	};
	/**
	Currently this is all private API, but this is the minimal API necessary
	that an Emitter must implement to fully support the parser.
	
	Minimal interface:
	
	- addText(text)
	- __addSublanguage(emitter, subLanguageName)
	- startScope(scope)
	- endScope()
	- finalize()
	- toHTML()
	
	*/
	/**
	* @implements {Emitter}
	*/
	var TokenTreeEmitter = class extends TokenTree {
		/**
		* @param {*} options
		*/
		constructor(options) {
			super();
			this.options = options;
		}
		/**
		* @param {string} text
		*/
		addText(text) {
			if (text === "") return;
			this.add(text);
		}
		/** @param {string} scope */
		startScope(scope) {
			this.openNode(scope);
		}
		endScope() {
			this.closeNode();
		}
		/**
		* @param {Emitter & {root: DataNode}} emitter
		* @param {string} name
		*/
		__addSublanguage(emitter, name) {
			/** @type DataNode */
			const node = emitter.root;
			if (name) node.scope = `language:${name}`;
			this.add(node);
		}
		toHTML() {
			return new HTMLRenderer(this, this.options).value();
		}
		finalize() {
			this.closeAllNodes();
			return true;
		}
	};
	/**
	* @param {string} value
	* @returns {RegExp}
	* */
	/**
	* @param {RegExp | string } re
	* @returns {string}
	*/
	function source(re) {
		if (!re) return null;
		if (typeof re === "string") return re;
		return re.source;
	}
	/**
	* @param {RegExp | string } re
	* @returns {string}
	*/
	function lookahead(re) {
		return concat("(?=", re, ")");
	}
	/**
	* @param {RegExp | string } re
	* @returns {string}
	*/
	function anyNumberOfTimes(re) {
		return concat("(?:", re, ")*");
	}
	/**
	* @param {RegExp | string } re
	* @returns {string}
	*/
	function optional(re) {
		return concat("(?:", re, ")?");
	}
	/**
	* @param {...(RegExp | string) } args
	* @returns {string}
	*/
	function concat(...args) {
		return args.map((x) => source(x)).join("");
	}
	/**
	* @param { Array<string | RegExp | Object> } args
	* @returns {object}
	*/
	function stripOptionsFromArgs(args) {
		const opts = args[args.length - 1];
		if (typeof opts === "object" && opts.constructor === Object) {
			args.splice(args.length - 1, 1);
			return opts;
		} else return {};
	}
	/** @typedef { {capture?: boolean} } RegexEitherOptions */
	/**
	* Any of the passed expresssions may match
	*
	* Creates a huge this | this | that | that match
	* @param {(RegExp | string)[] | [...(RegExp | string)[], RegexEitherOptions]} args
	* @returns {string}
	*/
	function either(...args) {
		return "(" + (stripOptionsFromArgs(args).capture ? "" : "?:") + args.map((x) => source(x)).join("|") + ")";
	}
	/**
	* @param {RegExp | string} re
	* @returns {number}
	*/
	function countMatchGroups(re) {
		return new RegExp(re.toString() + "|").exec("").length - 1;
	}
	/**
	* Does lexeme start with a regular expression match at the beginning
	* @param {RegExp} re
	* @param {string} lexeme
	*/
	function startsWith(re, lexeme) {
		const match = re && re.exec(lexeme);
		return match && match.index === 0;
	}
	const BACKREF_RE = new RegExp(either(/\[(?:[^\\\]]|\\.)*\]/, /\(\?<(?![=!])[^>]+>/, /\(\?'[^']+'/, /\(\??/, /\\([1-9][0-9]*)/, /\\./));
	/**
	* @param {(string | RegExp)[]} regexps
	* @param {{joinWith: string}} opts
	* @returns {string}
	*/
	function _rewriteBackreferences(regexps, { joinWith }) {
		let numCaptures = 0;
		return regexps.map((regex) => {
			numCaptures += 1;
			const offset = numCaptures;
			let re = source(regex);
			let out = "";
			while (re.length > 0) {
				const match = BACKREF_RE.exec(re);
				if (!match) {
					out += re;
					break;
				}
				out += re.substring(0, match.index);
				re = re.substring(match.index + match[0].length);
				if (match[0][0] === "\\" && match[1]) out += "\\" + String(Number(match[1]) + offset);
				else {
					out += match[0];
					if (match[0] === "(" || /^\(\?[<']/.test(match[0])) numCaptures++;
				}
			}
			return out;
		}).map((re) => `(${re})`).join(joinWith);
	}
	/** @typedef {import('highlight.js').Mode} Mode */
	/** @typedef {import('highlight.js').ModeCallback} ModeCallback */
	const MATCH_NOTHING_RE = /\b\B/;
	const IDENT_RE = "[a-zA-Z]\\w*";
	const UNDERSCORE_IDENT_RE = "[a-zA-Z_]\\w*";
	const NUMBER_RE = "\\b\\d+(\\.\\d+)?";
	const C_NUMBER_RE = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)";
	const BINARY_NUMBER_RE = "\\b(0b[01]+)";
	const RE_STARTERS_RE = "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~";
	/**
	* @param { Partial<Mode> & {binary?: string | RegExp} } opts
	*/
	const SHEBANG = (opts = {}) => {
		const beginShebang = /^#![ ]*\//;
		if (opts.binary) opts.begin = concat(beginShebang, /.*\b/, opts.binary, /\b.*/);
		return inherit$1({
			scope: "meta",
			begin: beginShebang,
			end: /$/,
			relevance: 0,
			/** @type {ModeCallback} */
			"on:begin": (m, resp) => {
				if (m.index !== 0) resp.ignoreMatch();
			}
		}, opts);
	};
	const BACKSLASH_ESCAPE = {
		begin: "\\\\[\\s\\S]",
		relevance: 0
	};
	const APOS_STRING_MODE = {
		scope: "string",
		begin: "'",
		end: "'",
		illegal: "\\n",
		contains: [BACKSLASH_ESCAPE]
	};
	const QUOTE_STRING_MODE = {
		scope: "string",
		begin: "\"",
		end: "\"",
		illegal: "\\n",
		contains: [BACKSLASH_ESCAPE]
	};
	const PHRASAL_WORDS_MODE = { begin: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/ };
	/**
	* Creates a comment mode
	*
	* @param {string | RegExp} begin
	* @param {string | RegExp} end
	* @param {Mode | {}} [modeOptions]
	* @returns {Partial<Mode>}
	*/
	const COMMENT = function(begin, end, modeOptions = {}) {
		const mode = inherit$1({
			scope: "comment",
			begin,
			end,
			contains: []
		}, modeOptions);
		mode.contains.push({
			scope: "doctag",
			begin: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
			end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
			excludeBegin: true,
			relevance: 0
		});
		const ENGLISH_WORD = either("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
		mode.contains.push({ begin: concat(/[ ]+/, "(", ENGLISH_WORD, /[.]?[:]?([.][ ]|[ ])/, "){3}") });
		return mode;
	};
	const C_LINE_COMMENT_MODE = COMMENT("//", "$");
	const C_BLOCK_COMMENT_MODE = COMMENT("/\\*", "\\*/");
	const HASH_COMMENT_MODE = COMMENT("#", "$");
	const NUMBER_MODE = {
		scope: "number",
		begin: NUMBER_RE,
		relevance: 0
	};
	const C_NUMBER_MODE = {
		scope: "number",
		begin: C_NUMBER_RE,
		relevance: 0
	};
	const BINARY_NUMBER_MODE = {
		scope: "number",
		begin: BINARY_NUMBER_RE,
		relevance: 0
	};
	const REGEXP_MODE = {
		scope: "regexp",
		begin: /\/(?=[^/\n]*\/)/,
		end: /\/[gimuy]*/,
		contains: [BACKSLASH_ESCAPE, {
			begin: /\[/,
			end: /\]/,
			relevance: 0,
			contains: [BACKSLASH_ESCAPE]
		}]
	};
	const TITLE_MODE = {
		scope: "title",
		begin: IDENT_RE,
		relevance: 0
	};
	const UNDERSCORE_TITLE_MODE = {
		scope: "title",
		begin: UNDERSCORE_IDENT_RE,
		relevance: 0
	};
	const METHOD_GUARD = {
		begin: "\\.\\s*[a-zA-Z_]\\w*",
		relevance: 0
	};
	/**
	* Adds end same as begin mechanics to a mode
	*
	* Your mode must include at least a single () match group as that first match
	* group is what is used for comparison
	* @param {Partial<Mode>} mode
	*/
	const END_SAME_AS_BEGIN = function(mode) {
		return Object.assign(mode, {
			/** @type {ModeCallback} */
			"on:begin": (m, resp) => {
				resp.data._beginMatch = m[1];
			},
			/** @type {ModeCallback} */
			"on:end": (m, resp) => {
				if (resp.data._beginMatch !== m[1]) resp.ignoreMatch();
			}
		});
	};
	var MODES = /*#__PURE__*/ Object.freeze({
		__proto__: null,
		APOS_STRING_MODE,
		BACKSLASH_ESCAPE,
		BINARY_NUMBER_MODE,
		BINARY_NUMBER_RE,
		COMMENT,
		C_BLOCK_COMMENT_MODE,
		C_LINE_COMMENT_MODE,
		C_NUMBER_MODE,
		C_NUMBER_RE,
		END_SAME_AS_BEGIN,
		HASH_COMMENT_MODE,
		IDENT_RE,
		MATCH_NOTHING_RE,
		METHOD_GUARD,
		NUMBER_MODE,
		NUMBER_RE,
		PHRASAL_WORDS_MODE,
		QUOTE_STRING_MODE,
		REGEXP_MODE,
		RE_STARTERS_RE,
		SHEBANG,
		TITLE_MODE,
		UNDERSCORE_IDENT_RE,
		UNDERSCORE_TITLE_MODE
	});
	/**
	@typedef {import('highlight.js').CallbackResponse} CallbackResponse
	@typedef {import('highlight.js').CompilerExt} CompilerExt
	*/
	/**
	* Skip a match if it has a preceding dot
	*
	* This is used for `beginKeywords` to prevent matching expressions such as
	* `bob.keyword.do()`. The mode compiler automatically wires this up as a
	* special _internal_ 'on:begin' callback for modes with `beginKeywords`
	* @param {RegExpMatchArray} match
	* @param {CallbackResponse} response
	*/
	function skipIfHasPrecedingDot(match, response) {
		if (match.input[match.index - 1] === ".") response.ignoreMatch();
	}
	/**
	*
	* @type {CompilerExt}
	*/
	function scopeClassName(mode, _parent) {
		if (mode.className !== void 0) {
			mode.scope = mode.className;
			delete mode.className;
		}
	}
	/**
	* `beginKeywords` syntactic sugar
	* @type {CompilerExt}
	*/
	function beginKeywords(mode, parent) {
		if (!parent) return;
		if (!mode.beginKeywords) return;
		mode.begin = "\\b(" + mode.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)";
		mode.__beforeBegin = skipIfHasPrecedingDot;
		mode.keywords = mode.keywords || mode.beginKeywords;
		delete mode.beginKeywords;
		if (mode.relevance === void 0) mode.relevance = 0;
	}
	/**
	* Allow `illegal` to contain an array of illegal values
	* @type {CompilerExt}
	*/
	function compileIllegal(mode, _parent) {
		if (!Array.isArray(mode.illegal)) return;
		mode.illegal = either(...mode.illegal);
	}
	/**
	* `match` to match a single expression for readability
	* @type {CompilerExt}
	*/
	function compileMatch(mode, _parent) {
		if (!mode.match) return;
		if (mode.begin || mode.end) throw new Error("begin & end are not supported with match");
		mode.begin = mode.match;
		delete mode.match;
	}
	/**
	* provides the default 1 relevance to all modes
	* @type {CompilerExt}
	*/
	function compileRelevance(mode, _parent) {
		if (mode.relevance === void 0) mode.relevance = 1;
	}
	const beforeMatchExt = (mode, parent) => {
		if (!mode.beforeMatch) return;
		if (mode.starts) throw new Error("beforeMatch cannot be used with starts");
		const originalMode = Object.assign({}, mode);
		Object.keys(mode).forEach((key) => {
			delete mode[key];
		});
		mode.keywords = originalMode.keywords;
		mode.begin = concat(originalMode.beforeMatch, lookahead(originalMode.begin));
		mode.starts = {
			relevance: 0,
			contains: [Object.assign(originalMode, { endsParent: true })]
		};
		mode.relevance = 0;
		delete originalMode.beforeMatch;
	};
	const COMMON_KEYWORDS = [
		"of",
		"and",
		"for",
		"in",
		"not",
		"or",
		"if",
		"then",
		"parent",
		"list",
		"value"
	];
	const DEFAULT_KEYWORD_SCOPE = "keyword";
	/**
	* Given raw keywords from a language definition, compile them.
	*
	* @param {string | Record<string,string|string[]> | Array<string>} rawKeywords
	* @param {boolean} caseInsensitive
	*/
	function compileKeywords(rawKeywords, caseInsensitive, scopeName = DEFAULT_KEYWORD_SCOPE) {
		/** @type {import("highlight.js/private").KeywordDict} */
		const compiledKeywords = Object.create(null);
		if (typeof rawKeywords === "string") compileList(scopeName, rawKeywords.split(" "));
		else if (Array.isArray(rawKeywords)) compileList(scopeName, rawKeywords);
		else Object.keys(rawKeywords).forEach(function(scopeName) {
			Object.assign(compiledKeywords, compileKeywords(rawKeywords[scopeName], caseInsensitive, scopeName));
		});
		return compiledKeywords;
		/**
		* Compiles an individual list of keywords
		*
		* Ex: "for if when while|5"
		*
		* @param {string} scopeName
		* @param {Array<string>} keywordList
		*/
		function compileList(scopeName, keywordList) {
			if (caseInsensitive) keywordList = keywordList.map((x) => x.toLowerCase());
			keywordList.forEach(function(keyword) {
				const pair = keyword.split("|");
				compiledKeywords[pair[0]] = [scopeName, scoreForKeyword(pair[0], pair[1])];
			});
		}
	}
	/**
	* Returns the proper score for a given keyword
	*
	* Also takes into account comment keywords, which will be scored 0 UNLESS
	* another score has been manually assigned.
	* @param {string} keyword
	* @param {string} [providedScore]
	*/
	function scoreForKeyword(keyword, providedScore) {
		if (providedScore) return Number(providedScore);
		return commonKeyword(keyword) ? 0 : 1;
	}
	/**
	* Determines if a given keyword is common or not
	*
	* @param {string} keyword */
	function commonKeyword(keyword) {
		return COMMON_KEYWORDS.includes(keyword.toLowerCase());
	}
	/**
	* @type {Record<string, boolean>}
	*/
	const seenDeprecations = {};
	/**
	* @param {string} message
	*/
	const error = (message) => {
		console.error(message);
	};
	/**
	* @param {string} message
	* @param {any} args
	*/
	const warn = (message, ...args) => {
		console.log(`WARN: ${message}`, ...args);
	};
	/**
	* @param {string} version
	* @param {string} message
	*/
	const deprecated = (version, message) => {
		if (seenDeprecations[`${version}/${message}`]) return;
		console.log(`Deprecated as of ${version}. ${message}`);
		seenDeprecations[`${version}/${message}`] = true;
	};
	/**
	@typedef {import('highlight.js').CompiledMode} CompiledMode
	*/
	const MultiClassError = /* @__PURE__ */ new Error();
	/**
	* Renumbers labeled scope names to account for additional inner match
	* groups that otherwise would break everything.
	*
	* Lets say we 3 match scopes:
	*
	*   { 1 => ..., 2 => ..., 3 => ... }
	*
	* So what we need is a clean match like this:
	*
	*   (a)(b)(c) => [ "a", "b", "c" ]
	*
	* But this falls apart with inner match groups:
	*
	* (a)(((b)))(c) => ["a", "b", "b", "b", "c" ]
	*
	* Our scopes are now "out of alignment" and we're repeating `b` 3 times.
	* What needs to happen is the numbers are remapped:
	*
	*   { 1 => ..., 2 => ..., 5 => ... }
	*
	* We also need to know that the ONLY groups that should be output
	* are 1, 2, and 5.  This function handles this behavior.
	*
	* @param {CompiledMode} mode
	* @param {Array<RegExp | string>} regexes
	* @param {{key: "beginScope"|"endScope"}} opts
	*/
	function remapScopeNames(mode, regexes, { key }) {
		let offset = 0;
		const scopeNames = mode[key];
		/** @type Record<number,boolean> */
		const emit = {};
		/** @type Record<number,string> */
		const positions = {};
		for (let i = 1; i <= regexes.length; i++) {
			positions[i + offset] = scopeNames[i];
			emit[i + offset] = true;
			offset += countMatchGroups(regexes[i - 1]);
		}
		mode[key] = positions;
		mode[key]._emit = emit;
		mode[key]._multi = true;
	}
	/**
	* @param {CompiledMode} mode
	*/
	function beginMultiClass(mode) {
		if (!Array.isArray(mode.begin)) return;
		if (mode.skip || mode.excludeBegin || mode.returnBegin) {
			error("skip, excludeBegin, returnBegin not compatible with beginScope: {}");
			throw MultiClassError;
		}
		if (typeof mode.beginScope !== "object" || mode.beginScope === null) {
			error("beginScope must be object");
			throw MultiClassError;
		}
		remapScopeNames(mode, mode.begin, { key: "beginScope" });
		mode.begin = _rewriteBackreferences(mode.begin, { joinWith: "" });
	}
	/**
	* @param {CompiledMode} mode
	*/
	function endMultiClass(mode) {
		if (!Array.isArray(mode.end)) return;
		if (mode.skip || mode.excludeEnd || mode.returnEnd) {
			error("skip, excludeEnd, returnEnd not compatible with endScope: {}");
			throw MultiClassError;
		}
		if (typeof mode.endScope !== "object" || mode.endScope === null) {
			error("endScope must be object");
			throw MultiClassError;
		}
		remapScopeNames(mode, mode.end, { key: "endScope" });
		mode.end = _rewriteBackreferences(mode.end, { joinWith: "" });
	}
	/**
	* this exists only to allow `scope: {}` to be used beside `match:`
	* Otherwise `beginScope` would necessary and that would look weird
	
	{
	match: [ /def/, /\w+/ ]
	scope: { 1: "keyword" , 2: "title" }
	}
	
	* @param {CompiledMode} mode
	*/
	function scopeSugar(mode) {
		if (mode.scope && typeof mode.scope === "object" && mode.scope !== null) {
			mode.beginScope = mode.scope;
			delete mode.scope;
		}
	}
	/**
	* @param {CompiledMode} mode
	*/
	function MultiClass(mode) {
		scopeSugar(mode);
		if (typeof mode.beginScope === "string") mode.beginScope = { _wrap: mode.beginScope };
		if (typeof mode.endScope === "string") mode.endScope = { _wrap: mode.endScope };
		beginMultiClass(mode);
		endMultiClass(mode);
	}
	/**
	@typedef {import('highlight.js').Mode} Mode
	@typedef {import('highlight.js').CompiledMode} CompiledMode
	@typedef {import('highlight.js').Language} Language
	@typedef {import('highlight.js').HLJSPlugin} HLJSPlugin
	@typedef {import('highlight.js').CompiledLanguage} CompiledLanguage
	*/
	/**
	* Compiles a language definition result
	*
	* Given the raw result of a language definition (Language), compiles this so
	* that it is ready for highlighting code.
	* @param {Language} language
	* @returns {CompiledLanguage}
	*/
	function compileLanguage(language) {
		/**
		* Builds a regex with the case sensitivity of the current language
		*
		* @param {RegExp | string} value
		* @param {boolean} [global]
		*/
		function langRe(value, global) {
			return new RegExp(source(value), "m" + (language.case_insensitive ? "i" : "") + (language.unicodeRegex ? "u" : "") + (global ? "g" : ""));
		}
		/**
		Stores multiple regular expressions and allows you to quickly search for
		them all in a string simultaneously - returning the first match.  It does
		this by creating a huge (a|b|c) regex - each individual item wrapped with ()
		and joined by `|` - using match groups to track position.  When a match is
		found checking which position in the array has content allows us to figure
		out which of the original regexes / match groups triggered the match.
		
		The match object itself (the result of `Regex.exec`) is returned but also
		enhanced by merging in any meta-data that was registered with the regex.
		This is how we keep track of which mode matched, and what type of rule
		(`illegal`, `begin`, end, etc).
		*/
		class MultiRegex {
			constructor() {
				this.matchIndexes = {};
				this.regexes = [];
				this.matchAt = 1;
				this.position = 0;
			}
			addRule(re, opts) {
				opts.position = this.position++;
				this.matchIndexes[this.matchAt] = opts;
				this.regexes.push([opts, re]);
				this.matchAt += countMatchGroups(re) + 1;
			}
			compile() {
				if (this.regexes.length === 0) this.exec = () => null;
				const terminators = this.regexes.map((el) => el[1]);
				this.matcherRe = langRe(_rewriteBackreferences(terminators, { joinWith: "|" }), true);
				this.lastIndex = 0;
			}
			/** @param {string} s */
			exec(s) {
				this.matcherRe.lastIndex = this.lastIndex;
				const match = this.matcherRe.exec(s);
				if (!match) return null;
				const i = match.findIndex((el, i) => i > 0 && el !== void 0);
				const matchData = this.matchIndexes[i];
				match.splice(0, i);
				return Object.assign(match, matchData);
			}
		}
		class ResumableMultiRegex {
			constructor() {
				this.rules = [];
				this.multiRegexes = [];
				this.count = 0;
				this.lastIndex = 0;
				this.regexIndex = 0;
			}
			getMatcher(index) {
				if (this.multiRegexes[index]) return this.multiRegexes[index];
				const matcher = new MultiRegex();
				this.rules.slice(index).forEach(([re, opts]) => matcher.addRule(re, opts));
				matcher.compile();
				this.multiRegexes[index] = matcher;
				return matcher;
			}
			resumingScanAtSamePosition() {
				return this.regexIndex !== 0;
			}
			considerAll() {
				this.regexIndex = 0;
			}
			addRule(re, opts) {
				this.rules.push([re, opts]);
				if (opts.type === "begin") this.count++;
			}
			/** @param {string} s */
			exec(s) {
				const m = this.getMatcher(this.regexIndex);
				m.lastIndex = this.lastIndex;
				let result = m.exec(s);
				if (this.resumingScanAtSamePosition()) {
					if (result && result.index === this.lastIndex);
					else {
						const m2 = this.getMatcher(0);
						m2.lastIndex = this.lastIndex + 1;
						result = m2.exec(s);
					}
				}
				if (result) {
					this.regexIndex += result.position + 1;
					if (this.regexIndex === this.count) this.considerAll();
				}
				return result;
			}
		}
		/**
		* Given a mode, builds a huge ResumableMultiRegex that can be used to walk
		* the content and find matches.
		*
		* @param {CompiledMode} mode
		* @returns {ResumableMultiRegex}
		*/
		function buildModeRegex(mode) {
			const mm = new ResumableMultiRegex();
			mode.contains.forEach((term) => mm.addRule(term.begin, {
				rule: term,
				type: "begin"
			}));
			if (mode.terminatorEnd) mm.addRule(mode.terminatorEnd, { type: "end" });
			if (mode.illegal) mm.addRule(mode.illegal, { type: "illegal" });
			return mm;
		}
		/** skip vs abort vs ignore
		*
		* @skip   - The mode is still entered and exited normally (and contains rules apply),
		*           but all content is held and added to the parent buffer rather than being
		*           output when the mode ends.  Mostly used with `sublanguage` to build up
		*           a single large buffer than can be parsed by sublanguage.
		*
		*             - The mode begin ands ends normally.
		*             - Content matched is added to the parent mode buffer.
		*             - The parser cursor is moved forward normally.
		*
		* @abort  - A hack placeholder until we have ignore.  Aborts the mode (as if it
		*           never matched) but DOES NOT continue to match subsequent `contains`
		*           modes.  Abort is bad/suboptimal because it can result in modes
		*           farther down not getting applied because an earlier rule eats the
		*           content but then aborts.
		*
		*             - The mode does not begin.
		*             - Content matched by `begin` is added to the mode buffer.
		*             - The parser cursor is moved forward accordingly.
		*
		* @ignore - Ignores the mode (as if it never matched) and continues to match any
		*           subsequent `contains` modes.  Ignore isn't technically possible with
		*           the current parser implementation.
		*
		*             - The mode does not begin.
		*             - Content matched by `begin` is ignored.
		*             - The parser cursor is not moved forward.
		*/
		/**
		* Compiles an individual mode
		*
		* This can raise an error if the mode contains certain detectable known logic
		* issues.
		* @param {Mode} mode
		* @param {CompiledMode | null} [parent]
		* @returns {CompiledMode | never}
		*/
		function compileMode(mode, parent) {
			const cmode = mode;
			if (mode.isCompiled) return cmode;
			[
				scopeClassName,
				compileMatch,
				MultiClass,
				beforeMatchExt
			].forEach((ext) => ext(mode, parent));
			language.compilerExtensions.forEach((ext) => ext(mode, parent));
			mode.__beforeBegin = null;
			[
				beginKeywords,
				compileIllegal,
				compileRelevance
			].forEach((ext) => ext(mode, parent));
			mode.isCompiled = true;
			let keywordPattern = null;
			if (typeof mode.keywords === "object" && mode.keywords.$pattern) {
				mode.keywords = Object.assign({}, mode.keywords);
				keywordPattern = mode.keywords.$pattern;
				delete mode.keywords.$pattern;
			}
			keywordPattern = keywordPattern || /\w+/;
			if (mode.keywords) mode.keywords = compileKeywords(mode.keywords, language.case_insensitive);
			cmode.keywordPatternRe = langRe(keywordPattern, true);
			if (parent) {
				if (!mode.begin) mode.begin = /\B|\b/;
				cmode.beginRe = langRe(cmode.begin);
				if (!mode.end && !mode.endsWithParent) mode.end = /\B|\b/;
				if (mode.end) cmode.endRe = langRe(cmode.end);
				cmode.terminatorEnd = source(cmode.end) || "";
				if (mode.endsWithParent && parent.terminatorEnd) cmode.terminatorEnd += (mode.end ? "|" : "") + parent.terminatorEnd;
			}
			if (mode.illegal) cmode.illegalRe = langRe(mode.illegal);
			if (!mode.contains) mode.contains = [];
			mode.contains = [].concat(...mode.contains.map(function(c) {
				return expandOrCloneMode(c === "self" ? mode : c);
			}));
			mode.contains.forEach(function(c) {
				compileMode(c, cmode);
			});
			if (mode.starts) compileMode(mode.starts, parent);
			cmode.matcher = buildModeRegex(cmode);
			return cmode;
		}
		if (!language.compilerExtensions) language.compilerExtensions = [];
		if (language.contains && language.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
		language.classNameAliases = inherit$1(language.classNameAliases || {});
		return compileMode(language);
	}
	/**
	* Determines if a mode has a dependency on it's parent or not
	*
	* If a mode does have a parent dependency then often we need to clone it if
	* it's used in multiple places so that each copy points to the correct parent,
	* where-as modes without a parent can often safely be re-used at the bottom of
	* a mode chain.
	*
	* @param {Mode | null} mode
	* @returns {boolean} - is there a dependency on the parent?
	* */
	function dependencyOnParent(mode) {
		if (!mode) return false;
		return mode.endsWithParent || dependencyOnParent(mode.starts);
	}
	/**
	* Expands a mode or clones it if necessary
	*
	* This is necessary for modes with parental dependenceis (see notes on
	* `dependencyOnParent`) and for nodes that have `variants` - which must then be
	* exploded into their own individual modes at compile time.
	*
	* @param {Mode} mode
	* @returns {Mode | Mode[]}
	* */
	function expandOrCloneMode(mode) {
		if (mode.variants && !mode.cachedVariants) mode.cachedVariants = mode.variants.map(function(variant) {
			return inherit$1(mode, { variants: null }, variant);
		});
		if (mode.cachedVariants) return mode.cachedVariants;
		if (dependencyOnParent(mode)) return inherit$1(mode, { starts: mode.starts ? inherit$1(mode.starts) : null });
		if (Object.isFrozen(mode)) return inherit$1(mode);
		return mode;
	}
	var version = "11.12.0";
	var HTMLInjectionError = class extends Error {
		constructor(reason, html) {
			super(reason);
			this.name = "HTMLInjectionError";
			this.html = html;
		}
	};
	/**
	@typedef {import('highlight.js').Mode} Mode
	@typedef {import('highlight.js').CompiledMode} CompiledMode
	@typedef {import('highlight.js').CompiledScope} CompiledScope
	@typedef {import('highlight.js').Language} Language
	@typedef {import('highlight.js').HLJSApi} HLJSApi
	@typedef {import('highlight.js').HLJSPlugin} HLJSPlugin
	@typedef {import('highlight.js').PluginEvent} PluginEvent
	@typedef {import('highlight.js').HLJSOptions} HLJSOptions
	@typedef {import('highlight.js').LanguageFn} LanguageFn
	@typedef {import('highlight.js').HighlightedHTMLElement} HighlightedHTMLElement
	@typedef {import('highlight.js').BeforeHighlightContext} BeforeHighlightContext
	@typedef {import('highlight.js/private').MatchType} MatchType
	@typedef {import('highlight.js/private').KeywordData} KeywordData
	@typedef {import('highlight.js/private').EnhancedMatch} EnhancedMatch
	@typedef {import('highlight.js/private').AnnotatedError} AnnotatedError
	@typedef {import('highlight.js').AutoHighlightResult} AutoHighlightResult
	@typedef {import('highlight.js').HighlightOptions} HighlightOptions
	@typedef {import('highlight.js').HighlightResult} HighlightResult
	*/
	const escape = escapeHTML;
	const inherit = inherit$1;
	const NO_MATCH = Symbol("nomatch");
	const MAX_KEYWORD_HITS = 7;
	/**
	* @param {any} hljs - object that is extended (legacy)
	* @returns {HLJSApi}
	*/
	const HLJS = function(hljs) {
		/** @type {Record<string, Language>} */
		const languages = Object.create(null);
		/** @type {Record<string, string>} */
		const aliases = Object.create(null);
		/** @type {HLJSPlugin[]} */
		const plugins = [];
		let SAFE_MODE = true;
		const LANGUAGE_NOT_FOUND = "Could not find the language '{}', did you forget to load/include a language module?";
		/** @type {Language} */
		const PLAINTEXT_LANGUAGE = {
			disableAutodetect: true,
			name: "Plain text",
			contains: []
		};
		/** @type HLJSOptions */
		let options = {
			ignoreUnescapedHTML: false,
			throwUnescapedHTML: false,
			noHighlightRe: /^(no-?highlight)$/i,
			languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
			classPrefix: "hljs-",
			cssSelector: "pre code",
			languages: null,
			__emitter: TokenTreeEmitter
		};
		/**
		* Tests a language name to see if highlighting should be skipped
		* @param {string} languageName
		*/
		function shouldNotHighlight(languageName) {
			return options.noHighlightRe.test(languageName);
		}
		/**
		* @param {HighlightedHTMLElement} block - the HTML element to determine language for
		*/
		function blockLanguage(block) {
			let classes = block.className + " ";
			classes += block.parentNode ? block.parentNode.className : "";
			const match = options.languageDetectRe.exec(classes);
			if (match) {
				const language = getLanguage(match[1]);
				if (!language) {
					warn(LANGUAGE_NOT_FOUND.replace("{}", match[1]));
					warn("Falling back to no-highlight mode for this block.", block);
				}
				return language ? match[1] : "no-highlight";
			}
			return classes.split(/\s+/).find((_class) => shouldNotHighlight(_class) || getLanguage(_class));
		}
		/**
		* Core highlighting function.
		*
		* OLD API
		* highlight(lang, code, ignoreIllegals, continuation)
		*
		* NEW API
		* highlight(code, {lang, ignoreIllegals})
		*
		* @param {string} codeOrLanguageName - the language to use for highlighting
		* @param {string | HighlightOptions} optionsOrCode - the code to highlight
		* @param {boolean} [ignoreIllegals] - whether to ignore illegal matches, default is to bail
		*
		* @returns {HighlightResult} Result - an object that represents the result
		* @property {string} language - the language name
		* @property {number} relevance - the relevance score
		* @property {string} value - the highlighted HTML code
		* @property {string} code - the original raw code
		* @property {CompiledMode} top - top of the current mode stack
		* @property {boolean} illegal - indicates whether any illegal matches were found
		*/
		function highlight(codeOrLanguageName, optionsOrCode, ignoreIllegals) {
			let code = "";
			let languageName = "";
			if (typeof optionsOrCode === "object") {
				code = codeOrLanguageName;
				ignoreIllegals = optionsOrCode.ignoreIllegals;
				languageName = optionsOrCode.language;
			} else {
				deprecated("10.7.0", "highlight(lang, code, ...args) has been deprecated.");
				deprecated("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277");
				languageName = codeOrLanguageName;
				code = optionsOrCode;
			}
			if (ignoreIllegals === void 0) ignoreIllegals = true;
			/** @type {BeforeHighlightContext} */
			const context = {
				code,
				language: languageName
			};
			fire("before:highlight", context);
			const result = context.result ? context.result : _highlight(context.language, context.code, ignoreIllegals);
			result.code = context.code;
			fire("after:highlight", result);
			return result;
		}
		/**
		* private highlight that's used internally and does not fire callbacks
		*
		* @param {string} languageName - the language to use for highlighting
		* @param {string} codeToHighlight - the code to highlight
		* @param {boolean?} [ignoreIllegals] - whether to ignore illegal matches, default is to bail
		* @param {CompiledMode?} [continuation] - current continuation mode, if any
		* @returns {HighlightResult} - result of the highlight operation
		*/
		function _highlight(languageName, codeToHighlight, ignoreIllegals, continuation) {
			const keywordHits = Object.create(null);
			/**
			* Return keyword data if a match is a keyword
			* @param {CompiledMode} mode - current mode
			* @param {string} matchText - the textual match
			* @returns {KeywordData | false}
			*/
			function keywordData(mode, matchText) {
				return mode.keywords[matchText];
			}
			function processKeywords() {
				if (!top.keywords) {
					emitter.addText(modeBuffer);
					return;
				}
				let lastIndex = 0;
				top.keywordPatternRe.lastIndex = 0;
				let match = top.keywordPatternRe.exec(modeBuffer);
				let buf = "";
				while (match) {
					buf += modeBuffer.substring(lastIndex, match.index);
					const word = language.case_insensitive ? match[0].toLowerCase() : match[0];
					const data = keywordData(top, word);
					if (data) {
						const [kind, keywordRelevance] = data;
						emitter.addText(buf);
						buf = "";
						keywordHits[word] = (keywordHits[word] || 0) + 1;
						if (keywordHits[word] <= MAX_KEYWORD_HITS) relevance += keywordRelevance;
						if (kind.startsWith("_")) buf += match[0];
						else {
							const cssClass = language.classNameAliases[kind] || kind;
							emitKeyword(match[0], cssClass);
						}
					} else buf += match[0];
					lastIndex = top.keywordPatternRe.lastIndex;
					match = top.keywordPatternRe.exec(modeBuffer);
				}
				buf += modeBuffer.substring(lastIndex);
				emitter.addText(buf);
			}
			function processSubLanguage() {
				if (modeBuffer === "") return;
				/** @type HighlightResult */
				let result = null;
				if (typeof top.subLanguage === "string") {
					if (!languages[top.subLanguage]) {
						emitter.addText(modeBuffer);
						return;
					}
					result = _highlight(top.subLanguage, modeBuffer, true, continuations[top.subLanguage]);
					continuations[top.subLanguage] = result._top;
				} else result = highlightAuto(modeBuffer, top.subLanguage.length ? top.subLanguage : null);
				if (top.relevance > 0) relevance += result.relevance;
				emitter.__addSublanguage(result._emitter, result.language);
			}
			function processBuffer() {
				if (top.subLanguage != null) processSubLanguage();
				else processKeywords();
				modeBuffer = "";
			}
			/**
			* @param {string} text
			* @param {string} scope
			*/
			function emitKeyword(keyword, scope) {
				if (keyword === "") return;
				emitter.startScope(scope);
				emitter.addText(keyword);
				emitter.endScope();
			}
			/**
			* @param {CompiledScope} scope
			* @param {RegExpMatchArray} match
			*/
			function emitMultiClass(scope, match) {
				let i = 1;
				const max = match.length - 1;
				while (i <= max) {
					if (!scope._emit[i]) {
						i++;
						continue;
					}
					const klass = language.classNameAliases[scope[i]] || scope[i];
					const text = match[i];
					if (klass) emitKeyword(text, klass);
					else {
						modeBuffer = text;
						processKeywords();
						modeBuffer = "";
					}
					i++;
				}
			}
			/**
			* @param {CompiledMode} mode - new mode to start
			* @param {RegExpMatchArray} match
			*/
			function startNewMode(mode, match) {
				if (mode.scope && typeof mode.scope === "string") emitter.openNode(language.classNameAliases[mode.scope] || mode.scope);
				if (mode.beginScope) {
					if (mode.beginScope._wrap) {
						emitKeyword(modeBuffer, language.classNameAliases[mode.beginScope._wrap] || mode.beginScope._wrap);
						modeBuffer = "";
					} else if (mode.beginScope._multi) {
						emitMultiClass(mode.beginScope, match);
						modeBuffer = "";
					}
				}
				top = Object.create(mode, { parent: { value: top } });
				return top;
			}
			/**
			* @param {CompiledMode } mode - the mode to potentially end
			* @param {RegExpMatchArray} match - the latest match
			* @param {string} matchPlusRemainder - match plus remainder of content
			* @returns {CompiledMode | void} - the next mode, or if void continue on in current mode
			*/
			function endOfMode(mode, match, matchPlusRemainder) {
				let matched = startsWith(mode.endRe, matchPlusRemainder);
				if (matched) {
					if (mode["on:end"]) {
						const resp = new Response(mode);
						mode["on:end"](match, resp);
						if (resp.isMatchIgnored) matched = false;
					}
					if (matched) {
						while (mode.endsParent && mode.parent) mode = mode.parent;
						return mode;
					}
				}
				if (mode.endsWithParent) return endOfMode(mode.parent, match, matchPlusRemainder);
			}
			/**
			* Handle matching but then ignoring a sequence of text
			*
			* @param {string} lexeme - string containing full match text
			*/
			function doIgnore(lexeme) {
				if (top.matcher.regexIndex === 0) {
					modeBuffer += lexeme[0];
					return 1;
				} else {
					resumeScanAtSamePosition = true;
					return 0;
				}
			}
			/**
			* Handle the start of a new potential mode match
			*
			* @param {EnhancedMatch} match - the current match
			* @returns {number} how far to advance the parse cursor
			*/
			function doBeginMatch(match) {
				const lexeme = match[0];
				const newMode = match.rule;
				const resp = new Response(newMode);
				const beforeCallbacks = [newMode.__beforeBegin, newMode["on:begin"]];
				for (const cb of beforeCallbacks) {
					if (!cb) continue;
					cb(match, resp);
					if (resp.isMatchIgnored) return doIgnore(lexeme);
				}
				if (newMode.skip) modeBuffer += lexeme;
				else {
					if (newMode.excludeBegin) modeBuffer += lexeme;
					processBuffer();
					if (!newMode.returnBegin && !newMode.excludeBegin) modeBuffer = lexeme;
				}
				startNewMode(newMode, match);
				return newMode.returnBegin ? 0 : lexeme.length;
			}
			/**
			* Handle the potential end of mode
			*
			* @param {RegExpMatchArray} match - the current match
			*/
			function doEndMatch(match) {
				const lexeme = match[0];
				const matchPlusRemainder = codeToHighlight.substring(match.index);
				const endMode = endOfMode(top, match, matchPlusRemainder);
				if (!endMode) return NO_MATCH;
				const origin = top;
				if (top.endScope && top.endScope._wrap) {
					processBuffer();
					emitKeyword(lexeme, top.endScope._wrap);
				} else if (top.endScope && top.endScope._multi) {
					processBuffer();
					emitMultiClass(top.endScope, match);
				} else if (origin.skip) modeBuffer += lexeme;
				else {
					if (!(origin.returnEnd || origin.excludeEnd)) modeBuffer += lexeme;
					processBuffer();
					if (origin.excludeEnd) modeBuffer = lexeme;
				}
				do {
					if (top.scope) emitter.closeNode();
					if (!top.skip && !top.subLanguage) relevance += top.relevance;
					top = top.parent;
				} while (top !== endMode.parent);
				if (endMode.starts) startNewMode(endMode.starts, match);
				return origin.returnEnd ? 0 : lexeme.length;
			}
			function processContinuations() {
				const list = [];
				for (let current = top; current !== language; current = current.parent) if (current.scope) list.unshift(current.scope);
				list.forEach((item) => emitter.openNode(item));
			}
			/** @type {{type?: MatchType, index?: number, rule?: Mode}}} */
			let lastMatch = {};
			/**
			*  Process an individual match
			*
			* @param {string} textBeforeMatch - text preceding the match (since the last match)
			* @param {EnhancedMatch} [match] - the match itself
			*/
			function processLexeme(textBeforeMatch, match) {
				const lexeme = match && match[0];
				modeBuffer += textBeforeMatch;
				if (lexeme == null) {
					processBuffer();
					return 0;
				}
				if (lastMatch.type === "begin" && match.type === "end" && lastMatch.index === match.index && lexeme === "") {
					modeBuffer += codeToHighlight.slice(match.index, match.index + 1);
					if (!SAFE_MODE) {
						/** @type {AnnotatedError} */
						const err = /* @__PURE__ */ new Error(`0 width match regex (${languageName})`);
						err.languageName = languageName;
						err.badRule = lastMatch.rule;
						throw err;
					}
					return 1;
				}
				lastMatch = match;
				if (match.type === "begin") return doBeginMatch(match);
				else if (match.type === "illegal" && !ignoreIllegals) {
					/** @type {AnnotatedError} */
					const err = /* @__PURE__ */ new Error("Illegal lexeme \"" + lexeme + "\" for mode \"" + (top.scope || "<unnamed>") + "\"");
					err.mode = top;
					throw err;
				} else if (match.type === "end") {
					const processed = doEndMatch(match);
					if (processed !== NO_MATCH) return processed;
				}
				if (match.type === "illegal" && lexeme === "") {
					if (match.index === codeToHighlight.length);
					else modeBuffer += "\n";
					return 1;
				}
				if (iterations > 1e5 && iterations > match.index * 3) throw /* @__PURE__ */ new Error("potential infinite loop, way more iterations than matches");
				modeBuffer += lexeme;
				return lexeme.length;
			}
			const language = getLanguage(languageName);
			if (!language) {
				error(LANGUAGE_NOT_FOUND.replace("{}", languageName));
				throw new Error("Unknown language: \"" + languageName + "\"");
			}
			const md = compileLanguage(language);
			let result = "";
			/** @type {CompiledMode} */
			let top = continuation || md;
			/** @type Record<string,CompiledMode> */
			const continuations = {};
			const emitter = new options.__emitter(options);
			processContinuations();
			let modeBuffer = "";
			let relevance = 0;
			let index = 0;
			let iterations = 0;
			let resumeScanAtSamePosition = false;
			try {
				if (!language.__emitTokens) {
					top.matcher.considerAll();
					for (;;) {
						iterations++;
						if (resumeScanAtSamePosition) resumeScanAtSamePosition = false;
						else top.matcher.considerAll();
						top.matcher.lastIndex = index;
						const match = top.matcher.exec(codeToHighlight);
						if (!match) break;
						const processedCount = processLexeme(codeToHighlight.substring(index, match.index), match);
						index = match.index + processedCount;
					}
					processLexeme(codeToHighlight.substring(index));
				} else language.__emitTokens(codeToHighlight, emitter);
				emitter.finalize();
				result = emitter.toHTML();
				return {
					language: languageName,
					value: result,
					relevance,
					illegal: false,
					_emitter: emitter,
					_top: top
				};
			} catch (err) {
				if (err.message && err.message.includes("Illegal")) return {
					language: languageName,
					value: escape(codeToHighlight),
					illegal: true,
					relevance: 0,
					_illegalBy: {
						message: err.message,
						index,
						context: codeToHighlight.slice(index - 100, index + 100),
						mode: err.mode,
						resultSoFar: result
					},
					_emitter: emitter
				};
				else if (SAFE_MODE) return {
					language: languageName,
					value: escape(codeToHighlight),
					illegal: false,
					relevance: 0,
					errorRaised: err,
					_emitter: emitter,
					_top: top
				};
				else throw err;
			}
		}
		/**
		* returns a valid highlight result, without actually doing any actual work,
		* auto highlight starts with this and it's possible for small snippets that
		* auto-detection may not find a better match
		* @param {string} code
		* @returns {HighlightResult}
		*/
		function justTextHighlightResult(code) {
			const result = {
				value: escape(code),
				illegal: false,
				relevance: 0,
				_top: PLAINTEXT_LANGUAGE,
				_emitter: new options.__emitter(options)
			};
			result._emitter.addText(code);
			return result;
		}
		/**
		Highlighting with language detection. Accepts a string with the code to
		highlight. Returns an object with the following properties:
		
		- language (detected language)
		- relevance (int)
		- value (an HTML string with highlighting markup)
		- secondBest (object with the same structure for second-best heuristically
		detected language, may be absent)
		
		@param {string} code
		@param {Array<string>} [languageSubset]
		@returns {AutoHighlightResult}
		*/
		function highlightAuto(code, languageSubset) {
			languageSubset = languageSubset || options.languages || Object.keys(languages);
			const plaintext = justTextHighlightResult(code);
			const results = languageSubset.filter(getLanguage).filter(autoDetection).map((name) => _highlight(name, code, false));
			results.unshift(plaintext);
			const [best, secondBest] = results.sort((a, b) => {
				if (a.relevance !== b.relevance) return b.relevance - a.relevance;
				if (a.language && b.language) {
					if (getLanguage(a.language).supersetOf === b.language) return 1;
					else if (getLanguage(b.language).supersetOf === a.language) return -1;
				}
				return 0;
			});
			/** @type {AutoHighlightResult} */
			const result = best;
			result.secondBest = secondBest;
			return result;
		}
		/**
		* Builds new class name for block given the language name
		*
		* @param {HTMLElement} element
		* @param {string} [currentLang]
		* @param {string} [resultLang]
		*/
		function updateClassName(element, currentLang, resultLang) {
			const language = currentLang && aliases[currentLang] || resultLang;
			element.classList.add("hljs");
			element.classList.add(`language-${language}`);
		}
		/**
		* Applies highlighting to a DOM node containing code.
		*
		* @param {HighlightedHTMLElement} element - the HTML element to highlight
		*/
		function highlightElement(element) {
			/** @type HTMLElement */
			let node = null;
			const language = blockLanguage(element);
			if (shouldNotHighlight(language)) return;
			fire("before:highlightElement", {
				el: element,
				language
			});
			if (element.dataset.highlighted) {
				console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", element);
				return;
			}
			if (element.children.length > 0) {
				if (!options.ignoreUnescapedHTML) {
					console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk.");
					console.warn("https://github.com/highlightjs/highlight.js/wiki/security");
					console.warn("The element with unescaped HTML:");
					console.warn(element);
				}
				if (options.throwUnescapedHTML) throw new HTMLInjectionError("One of your code blocks includes unescaped HTML.", element.innerHTML);
			}
			node = element;
			const text = node.textContent;
			const result = language ? highlight(text, {
				language,
				ignoreIllegals: true
			}) : highlightAuto(text);
			element.innerHTML = result.value;
			element.dataset.highlighted = "yes";
			updateClassName(element, language, result.language);
			element.result = {
				language: result.language,
				re: result.relevance,
				relevance: result.relevance
			};
			if (result.secondBest) element.secondBest = {
				language: result.secondBest.language,
				relevance: result.secondBest.relevance
			};
			fire("after:highlightElement", {
				el: element,
				result,
				text
			});
		}
		/**
		* Updates highlight.js global options with the passed options
		*
		* @param {Partial<HLJSOptions>} userOptions
		*/
		function configure(userOptions) {
			options = inherit(options, userOptions);
		}
		const initHighlighting = () => {
			highlightAll();
			deprecated("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.");
		};
		function initHighlightingOnLoad() {
			highlightAll();
			deprecated("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.");
		}
		let wantsHighlight = false;
		/**
		* auto-highlights all pre>code elements on the page
		*/
		function highlightAll() {
			function boot() {
				highlightAll();
			}
			if (document.readyState === "loading") {
				if (!wantsHighlight) window.addEventListener("DOMContentLoaded", boot, false);
				wantsHighlight = true;
				return;
			}
			document.querySelectorAll(options.cssSelector).forEach(highlightElement);
		}
		/**
		* Register a language grammar module
		*
		* @param {string} languageName
		* @param {LanguageFn} languageDefinition
		*/
		function registerLanguage(languageName, languageDefinition) {
			let lang = null;
			try {
				lang = languageDefinition(hljs);
			} catch (error$1) {
				error("Language definition for '{}' could not be registered.".replace("{}", languageName));
				if (!SAFE_MODE) throw error$1;
				else error(error$1);
				lang = PLAINTEXT_LANGUAGE;
			}
			if (!lang.name) lang.name = languageName;
			languages[languageName] = lang;
			lang.rawDefinition = languageDefinition.bind(null, hljs);
			if (lang.aliases) registerAliases(lang.aliases, { languageName });
		}
		/**
		* Remove a language grammar module
		*
		* @param {string} languageName
		*/
		function unregisterLanguage(languageName) {
			delete languages[languageName];
			for (const alias of Object.keys(aliases)) if (aliases[alias] === languageName) delete aliases[alias];
		}
		/**
		* @returns {string[]} List of language internal names
		*/
		function listLanguages() {
			return Object.keys(languages);
		}
		/**
		* @param {string} name - name of the language to retrieve
		* @returns {Language | undefined}
		*/
		function getLanguage(name) {
			name = (name || "").toLowerCase();
			return languages[name] || languages[aliases[name]];
		}
		/**
		*
		* @param {string|string[]} aliasList - single alias or list of aliases
		* @param {{languageName: string}} opts
		*/
		function registerAliases(aliasList, { languageName }) {
			if (typeof aliasList === "string") aliasList = [aliasList];
			aliasList.forEach((alias) => {
				aliases[alias.toLowerCase()] = languageName;
			});
		}
		/**
		* Determines if a given language has auto-detection enabled
		* @param {string} name - name of the language
		*/
		function autoDetection(name) {
			const lang = getLanguage(name);
			return lang && !lang.disableAutodetect;
		}
		/**
		* Upgrades the old highlightBlock plugins to the new
		* highlightElement API
		* @param {HLJSPlugin} plugin
		*/
		function upgradePluginAPI(plugin) {
			if (plugin["before:highlightBlock"] && !plugin["before:highlightElement"]) plugin["before:highlightElement"] = (data) => {
				plugin["before:highlightBlock"](Object.assign({ block: data.el }, data));
			};
			if (plugin["after:highlightBlock"] && !plugin["after:highlightElement"]) plugin["after:highlightElement"] = (data) => {
				plugin["after:highlightBlock"](Object.assign({ block: data.el }, data));
			};
		}
		/**
		* @param {HLJSPlugin} plugin
		*/
		function addPlugin(plugin) {
			upgradePluginAPI(plugin);
			plugins.push(plugin);
		}
		/**
		* @param {HLJSPlugin} plugin
		*/
		function removePlugin(plugin) {
			const index = plugins.indexOf(plugin);
			if (index !== -1) plugins.splice(index, 1);
		}
		/**
		*
		* @param {PluginEvent} event
		* @param {any} args
		*/
		function fire(event, args) {
			const cb = event;
			plugins.forEach(function(plugin) {
				if (plugin[cb]) plugin[cb](args);
			});
		}
		/**
		* DEPRECATED
		* @param {HighlightedHTMLElement} el
		*/
		function deprecateHighlightBlock(el) {
			deprecated("10.7.0", "highlightBlock will be removed entirely in v12.0");
			deprecated("10.7.0", "Please use highlightElement now.");
			return highlightElement(el);
		}
		Object.assign(hljs, {
			highlight,
			highlightAuto,
			highlightAll,
			highlightElement,
			highlightBlock: deprecateHighlightBlock,
			configure,
			initHighlighting,
			initHighlightingOnLoad,
			registerLanguage,
			unregisterLanguage,
			listLanguages,
			getLanguage,
			registerAliases,
			autoDetection,
			inherit,
			addPlugin,
			removePlugin
		});
		hljs.debugMode = function() {
			SAFE_MODE = false;
		};
		hljs.safeMode = function() {
			SAFE_MODE = true;
		};
		hljs.versionString = version;
		hljs.regex = {
			concat,
			lookahead,
			either,
			optional,
			anyNumberOfTimes
		};
		for (const key in MODES) if (typeof MODES[key] === "object") deepFreeze(MODES[key]);
		Object.assign(hljs, MODES);
		return hljs;
	};
	const highlight = HLJS({});
	highlight.newInstance = () => HLJS({});
	module.exports = highlight;
	highlight.HighlightJS = highlight;
	highlight.default = highlight;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/xml.js
var require_xml = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function xml(hljs) {
		const regex = hljs.regex;
		const TAG_NAME_RE = regex.concat(/[\p{L}_]/u, regex.optional(/[\p{L}0-9_.-]*:/u), /[\p{L}0-9_.-]*/u);
		const XML_IDENT_RE = /[\p{L}0-9._:-]+/u;
		const XML_ENTITIES = {
			className: "symbol",
			begin: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/
		};
		const XML_META_KEYWORDS = {
			begin: /\s/,
			contains: [{
				className: "keyword",
				begin: /#?[a-z_][a-z1-9_-]+/,
				illegal: /\n/
			}]
		};
		const XML_META_PAR_KEYWORDS = hljs.inherit(XML_META_KEYWORDS, {
			begin: /\(/,
			end: /\)/
		});
		const APOS_META_STRING_MODE = hljs.inherit(hljs.APOS_STRING_MODE, { className: "string" });
		const QUOTE_META_STRING_MODE = hljs.inherit(hljs.QUOTE_STRING_MODE, { className: "string" });
		const TAG_INTERNALS = {
			endsWithParent: true,
			illegal: /</,
			relevance: 0,
			contains: [{
				className: "attr",
				begin: XML_IDENT_RE,
				relevance: 0
			}, {
				begin: /=\s*/,
				relevance: 0,
				contains: [{
					className: "string",
					endsParent: true,
					variants: [
						{
							begin: /"/,
							end: /"/,
							contains: [XML_ENTITIES]
						},
						{
							begin: /'/,
							end: /'/,
							contains: [XML_ENTITIES]
						},
						{ begin: /[^\s"'=<>`]+/ }
					]
				}]
			}]
		};
		return {
			name: "HTML, XML",
			aliases: [
				"html",
				"xhtml",
				"rss",
				"atom",
				"xjb",
				"xsd",
				"xsl",
				"plist",
				"wsf",
				"svg"
			],
			case_insensitive: true,
			unicodeRegex: true,
			contains: [
				{
					className: "meta",
					begin: /<![a-z]/,
					end: />/,
					relevance: 10,
					contains: [
						XML_META_KEYWORDS,
						QUOTE_META_STRING_MODE,
						APOS_META_STRING_MODE,
						XML_META_PAR_KEYWORDS,
						{
							begin: /\[/,
							end: /\]/,
							contains: [{
								className: "meta",
								begin: /<![a-z]/,
								end: />/,
								contains: [
									XML_META_KEYWORDS,
									XML_META_PAR_KEYWORDS,
									QUOTE_META_STRING_MODE,
									APOS_META_STRING_MODE
								]
							}]
						}
					]
				},
				hljs.COMMENT(/<!--/, /-->/, { relevance: 10 }),
				{
					begin: /<!\[CDATA\[/,
					end: /\]\]>/,
					relevance: 10
				},
				XML_ENTITIES,
				{
					className: "meta",
					end: /\?>/,
					variants: [{
						begin: /<\?xml/,
						relevance: 10,
						contains: [QUOTE_META_STRING_MODE]
					}, { begin: /<\?[a-z][a-z0-9]+/ }]
				},
				{
					className: "tag",
					begin: /<style(?=\s|>)/,
					end: />/,
					keywords: { name: "style" },
					contains: [TAG_INTERNALS],
					starts: {
						end: /<\/style>/,
						returnEnd: true,
						subLanguage: "css"
					}
				},
				{
					className: "tag",
					begin: /<script(?=\s|>)/,
					end: />/,
					keywords: { name: "script" },
					contains: [TAG_INTERNALS],
					starts: {
						end: /<\/script>/,
						returnEnd: true,
						subLanguage: "javascript"
					}
				},
				{
					className: "tag",
					begin: /<>|<\/>/
				},
				{
					className: "tag",
					begin: regex.concat(/</, regex.lookahead(regex.concat(TAG_NAME_RE, regex.either(/\/>/, />/, /\s/)))),
					end: /\/?>/,
					contains: [{
						className: "name",
						begin: TAG_NAME_RE,
						relevance: 0,
						starts: TAG_INTERNALS
					}]
				},
				{
					className: "tag",
					begin: regex.concat(/<\//, regex.lookahead(regex.concat(TAG_NAME_RE, />/))),
					contains: [{
						className: "name",
						begin: TAG_NAME_RE,
						relevance: 0
					}, {
						begin: />/,
						relevance: 0,
						endsParent: true
					}]
				}
			]
		};
	}
	module.exports = xml;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/bash.js
var require_bash = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function bash(hljs) {
		const regex = hljs.regex;
		const VAR = {};
		const BRACED_VAR = {
			begin: /\$\{/,
			end: /\}/,
			contains: ["self", {
				begin: /:-/,
				contains: [VAR]
			}]
		};
		Object.assign(VAR, {
			className: "variable",
			variants: [{ begin: regex.concat(/\$[\w\d#@][\w\d_]*/, `(?![\\w\\d])(?![$])`) }, BRACED_VAR]
		});
		const SUBST = {
			className: "subst",
			begin: /\$\(/,
			end: /\)/,
			contains: [hljs.BACKSLASH_ESCAPE]
		};
		const COMMENT = hljs.inherit(hljs.COMMENT(), {
			match: [/(^|\s)/, /#.*$/],
			scope: { 2: "comment" }
		});
		const HERE_DOC = {
			begin: /<<-?\s*(?=\w+)/,
			starts: { contains: [hljs.END_SAME_AS_BEGIN({
				begin: /(\w+)/,
				end: /(\w+)/,
				className: "string"
			})] }
		};
		const QUOTE_STRING = {
			className: "string",
			begin: /"/,
			end: /"/,
			contains: [
				hljs.BACKSLASH_ESCAPE,
				VAR,
				SUBST
			]
		};
		SUBST.contains.push(QUOTE_STRING);
		const ESCAPED_QUOTE = { match: /\\"/ };
		const APOS_STRING = {
			className: "string",
			begin: /'/,
			end: /'/
		};
		const ESCAPED_APOS = { match: /\\'/ };
		const ARITHMETIC = {
			begin: /\$?\(\(/,
			end: /\)\)/,
			contains: [
				{
					begin: /\d+#[0-9a-f]+/,
					className: "number"
				},
				hljs.NUMBER_MODE,
				VAR
			]
		};
		const KNOWN_SHEBANG = hljs.SHEBANG({
			binary: `(${[
				"fish",
				"bash",
				"zsh",
				"sh",
				"csh",
				"ksh",
				"tcsh",
				"dash",
				"scsh"
			].join("|")})`,
			relevance: 10
		});
		const FUNCTION = {
			className: "function",
			begin: /\w[\w\d_]*\s*\(\s*\)\s*\{/,
			returnBegin: true,
			contains: [hljs.inherit(hljs.TITLE_MODE, { begin: /\w[\w\d_]*/ })],
			relevance: 0
		};
		const KEYWORDS = [
			"if",
			"then",
			"else",
			"elif",
			"fi",
			"time",
			"for",
			"while",
			"until",
			"in",
			"do",
			"done",
			"case",
			"esac",
			"coproc",
			"function",
			"select"
		];
		const LITERALS = ["true", "false"];
		const PATH_MODE = { match: /(\/[a-z._-]+)+/ };
		const SHELL_BUILT_INS = [
			"break",
			"cd",
			"continue",
			"eval",
			"exec",
			"exit",
			"export",
			"getopts",
			"hash",
			"pwd",
			"readonly",
			"return",
			"shift",
			"test",
			"times",
			"trap",
			"umask",
			"unset"
		];
		const BASH_BUILT_INS = [
			"alias",
			"bind",
			"builtin",
			"caller",
			"command",
			"declare",
			"echo",
			"enable",
			"help",
			"let",
			"local",
			"logout",
			"mapfile",
			"printf",
			"read",
			"readarray",
			"source",
			"sudo",
			"type",
			"typeset",
			"ulimit",
			"unalias"
		];
		const ZSH_BUILT_INS = [
			"autoload",
			"bg",
			"bindkey",
			"bye",
			"cap",
			"chdir",
			"clone",
			"comparguments",
			"compcall",
			"compctl",
			"compdescribe",
			"compfiles",
			"compgroups",
			"compquote",
			"comptags",
			"comptry",
			"compvalues",
			"dirs",
			"disable",
			"disown",
			"echotc",
			"echoti",
			"emulate",
			"fc",
			"fg",
			"float",
			"functions",
			"getcap",
			"getln",
			"history",
			"integer",
			"jobs",
			"kill",
			"limit",
			"log",
			"noglob",
			"popd",
			"print",
			"pushd",
			"pushln",
			"rehash",
			"sched",
			"setcap",
			"setopt",
			"stat",
			"suspend",
			"ttyctl",
			"unfunction",
			"unhash",
			"unlimit",
			"unsetopt",
			"vared",
			"wait",
			"whence",
			"where",
			"which",
			"zcompile",
			"zformat",
			"zftp",
			"zle",
			"zmodload",
			"zparseopts",
			"zprof",
			"zpty",
			"zregexparse",
			"zsocket",
			"zstyle",
			"ztcp"
		];
		const GNU_CORE_UTILS = [
			"chcon",
			"chgrp",
			"chown",
			"chmod",
			"cp",
			"dd",
			"df",
			"dir",
			"dircolors",
			"ln",
			"ls",
			"mkdir",
			"mkfifo",
			"mknod",
			"mktemp",
			"mv",
			"realpath",
			"rm",
			"rmdir",
			"shred",
			"sync",
			"touch",
			"truncate",
			"vdir",
			"b2sum",
			"base32",
			"base64",
			"cat",
			"cksum",
			"comm",
			"csplit",
			"cut",
			"expand",
			"fmt",
			"fold",
			"head",
			"join",
			"md5sum",
			"nl",
			"numfmt",
			"od",
			"paste",
			"ptx",
			"pr",
			"sha1sum",
			"sha224sum",
			"sha256sum",
			"sha384sum",
			"sha512sum",
			"shuf",
			"sort",
			"split",
			"sum",
			"tac",
			"tail",
			"tr",
			"tsort",
			"unexpand",
			"uniq",
			"wc",
			"arch",
			"basename",
			"chroot",
			"date",
			"dirname",
			"du",
			"echo",
			"env",
			"expr",
			"factor",
			"groups",
			"hostid",
			"id",
			"link",
			"logname",
			"nice",
			"nohup",
			"nproc",
			"pathchk",
			"pinky",
			"printenv",
			"printf",
			"pwd",
			"readlink",
			"runcon",
			"seq",
			"sleep",
			"stat",
			"stdbuf",
			"stty",
			"tee",
			"test",
			"timeout",
			"tty",
			"uname",
			"unlink",
			"uptime",
			"users",
			"who",
			"whoami",
			"yes"
		];
		return {
			name: "Bash",
			aliases: ["sh", "zsh"],
			keywords: {
				$pattern: /\b[a-z][a-z0-9._-]+\b/,
				keyword: KEYWORDS,
				literal: LITERALS,
				built_in: [
					...SHELL_BUILT_INS,
					...BASH_BUILT_INS,
					"set",
					"shopt",
					...ZSH_BUILT_INS,
					...GNU_CORE_UTILS
				]
			},
			contains: [
				KNOWN_SHEBANG,
				hljs.SHEBANG(),
				FUNCTION,
				ARITHMETIC,
				COMMENT,
				HERE_DOC,
				PATH_MODE,
				QUOTE_STRING,
				ESCAPED_QUOTE,
				APOS_STRING,
				ESCAPED_APOS,
				VAR
			]
		};
	}
	module.exports = bash;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/c.js
var require_c = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function c(hljs) {
		const regex = hljs.regex;
		const C_LINE_COMMENT_MODE = hljs.COMMENT("//", "$", { contains: [{ begin: /\\\n/ }] });
		const DECLTYPE_AUTO_RE = "decltype\\(auto\\)";
		const NAMESPACE_RE = "[a-zA-Z_]\\w*::";
		const FUNCTION_TYPE_RE = "(decltype\\(auto\\)|" + regex.optional(NAMESPACE_RE) + "[a-zA-Z_]\\w*" + regex.optional("<[^<>]+>") + ")";
		const TYPES = {
			className: "type",
			variants: [{ begin: "\\b[a-z\\d_]*_t\\b" }, { match: regex.concat(/\batomic_/, regex.either("bool", "char", "schar", "uchar", "short", "ushort", "int", "uint", "long", "ulong", "llong", "ullong", "char16_t", "char32_t", "wchar_t", "int_least8_t", "uint_least8_t", "int_least16_t", "uint_least16_t", "int_least32_t", "uint_least32_t", "int_least64_t", "uint_least64_t", "int_fast8_t", "uint_fast8_t", "int_fast16_t", "uint_fast16_t", "int_fast32_t", "uint_fast32_t", "int_fast64_t", "uint_fast64_t", "intptr_t", "uintptr_t", "size_t", "ptrdiff_t", "intmax_t", "uintmax_t"), /\b/) }]
		};
		const STRINGS = {
			className: "string",
			variants: [
				{
					begin: "(u8?|U|L)?\"",
					end: "\"",
					illegal: "\\n",
					contains: [hljs.BACKSLASH_ESCAPE]
				},
				{
					begin: "(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)",
					end: "'",
					illegal: "."
				},
				hljs.END_SAME_AS_BEGIN({
					begin: /(?:u8?|U|L)?R"([^()\\\s"]{0,16})\(/,
					end: /\)([^()\\\s"]{0,16})"/
				})
			]
		};
		const NUMBERS = {
			className: "number",
			variants: [
				{ match: /\b(0b[01']+)/ },
				{ match: /(-?)\b([\d']+(\.[\d']*)?|\.[\d']+)((ll|LL|l|L)(u|U)?|(u|U)(ll|LL|l|L)?|f|F|b|B)/ },
				{ match: /(-?)\b(0[xX][a-fA-F0-9]+(?:'[a-fA-F0-9]+)*(?:\.[a-fA-F0-9]*(?:'[a-fA-F0-9]*)*)?(?:[pP][-+]?[0-9]+)?(l|L)?(u|U)?)/ },
				{ match: /(-?)\b\d+(?:'\d+)*(?:\.\d*(?:'\d*)*)?(?:[eE][-+]?\d+)?/ }
			],
			relevance: 0
		};
		const PREPROCESSOR_INCLUDE = {
			scope: "meta",
			begin: /#\s*include\b/,
			end: /$/,
			keywords: { keyword: "include" },
			contains: [
				{ begin: /\\\n/ },
				STRINGS,
				{
					scope: "string",
					begin: /<.*?>/
				},
				C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE
			]
		};
		const PREPROCESSOR = {
			className: "meta",
			begin: /#\s*[a-z]+\b/,
			end: /$/,
			keywords: { keyword: "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef elifdef elifndef include" },
			contains: [
				{
					begin: /\\\n/,
					relevance: 0
				},
				hljs.inherit(STRINGS, { className: "string" }),
				C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE
			]
		};
		const PREPROCESSORS = [PREPROCESSOR_INCLUDE, PREPROCESSOR];
		const TITLE_MODE = {
			className: "title",
			begin: regex.optional(NAMESPACE_RE) + hljs.IDENT_RE,
			relevance: 0
		};
		const FUNCTION_TITLE = regex.optional(NAMESPACE_RE) + hljs.IDENT_RE + "\\s*\\(";
		const KEYWORDS = {
			keyword: [
				"asm",
				"auto",
				"break",
				"case",
				"continue",
				"default",
				"do",
				"else",
				"enum",
				"extern",
				"for",
				"fortran",
				"goto",
				"if",
				"inline",
				"register",
				"restrict",
				"return",
				"sizeof",
				"typeof",
				"typeof_unqual",
				"struct",
				"switch",
				"typedef",
				"union",
				"volatile",
				"while",
				"_Alignas",
				"_Alignof",
				"_Atomic",
				"_Generic",
				"_Noreturn",
				"_Static_assert",
				"_Thread_local",
				"alignas",
				"alignof",
				"noreturn",
				"static_assert",
				"thread_local",
				"_Pragma"
			],
			type: [
				"float",
				"double",
				"signed",
				"unsigned",
				"int",
				"short",
				"long",
				"char",
				"void",
				"_Bool",
				"_BitInt",
				"_Complex",
				"_Imaginary",
				"_Decimal32",
				"_Decimal64",
				"_Decimal96",
				"_Decimal128",
				"_Decimal64x",
				"_Decimal128x",
				"_Float16",
				"_Float32",
				"_Float64",
				"_Float128",
				"_Float32x",
				"_Float64x",
				"_Float128x",
				"const",
				"static",
				"constexpr",
				"complex",
				"bool",
				"imaginary"
			],
			literal: "true false NULL",
			built_in: "std string wstring cin cout cerr clog stdin stdout stderr stringstream istringstream ostringstream auto_ptr deque list queue stack vector map set pair bitset multiset multimap unordered_set unordered_map unordered_multiset unordered_multimap priority_queue make_pair array shared_ptr abort terminate abs acos asin atan2 atan calloc ceil cosh cos exit exp fabs floor fmod fprintf fputs free frexp fscanf future isalnum isalpha iscntrl isdigit isgraph islower isprint ispunct isspace isupper isxdigit tolower toupper labs ldexp log10 log malloc realloc memchr memcmp memcpy memset modf pow printf putchar puts scanf sinh sin snprintf sprintf sqrt sscanf strcat strchr strcmp strcpy strcspn strlen strncat strncmp strncpy strpbrk strrchr strspn strstr tanh tan vfprintf vprintf vsprintf endl initializer_list unique_ptr"
		};
		const EXPRESSION_CONTAINS = [
			...PREPROCESSORS,
			TYPES,
			C_LINE_COMMENT_MODE,
			hljs.C_BLOCK_COMMENT_MODE,
			NUMBERS,
			STRINGS
		];
		const EXPRESSION_CONTEXT = {
			variants: [
				{
					begin: /=/,
					end: /;/
				},
				{
					begin: /\(/,
					end: /\)/
				},
				{
					beginKeywords: "new throw return else",
					end: /;/
				}
			],
			keywords: KEYWORDS,
			contains: EXPRESSION_CONTAINS.concat([{
				begin: /\(/,
				end: /\)/,
				keywords: KEYWORDS,
				contains: EXPRESSION_CONTAINS.concat(["self"]),
				relevance: 0
			}]),
			relevance: 0
		};
		const FUNCTION_DECLARATION = {
			begin: "(" + FUNCTION_TYPE_RE + "[\\*&\\s]+){1,12}" + FUNCTION_TITLE,
			returnBegin: true,
			end: /[{;=]/,
			excludeEnd: true,
			keywords: KEYWORDS,
			illegal: /[^\w\s\*&:<>.]/,
			contains: [
				{
					begin: DECLTYPE_AUTO_RE,
					keywords: KEYWORDS,
					relevance: 0
				},
				{
					begin: FUNCTION_TITLE,
					returnBegin: true,
					contains: [hljs.inherit(TITLE_MODE, { className: "title.function" })],
					relevance: 0
				},
				{
					relevance: 0,
					match: /,/
				},
				{
					className: "params",
					begin: /\(/,
					end: /\)/,
					keywords: KEYWORDS,
					relevance: 0,
					contains: [
						C_LINE_COMMENT_MODE,
						hljs.C_BLOCK_COMMENT_MODE,
						STRINGS,
						NUMBERS,
						TYPES,
						{
							begin: /\(/,
							end: /\)/,
							keywords: KEYWORDS,
							relevance: 0,
							contains: [
								"self",
								C_LINE_COMMENT_MODE,
								hljs.C_BLOCK_COMMENT_MODE,
								STRINGS,
								NUMBERS,
								TYPES
							]
						}
					]
				},
				TYPES,
				C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE,
				...PREPROCESSORS
			]
		};
		return {
			name: "C",
			aliases: ["h"],
			keywords: KEYWORDS,
			disableAutodetect: true,
			illegal: "</",
			contains: [].concat(EXPRESSION_CONTEXT, FUNCTION_DECLARATION, EXPRESSION_CONTAINS, [
				...PREPROCESSORS,
				{
					begin: hljs.IDENT_RE + "::",
					keywords: KEYWORDS
				},
				{
					className: "class",
					beginKeywords: "enum class struct union",
					end: /[{;:<>=]/,
					contains: [{ beginKeywords: "final class struct" }, hljs.TITLE_MODE]
				}
			]),
			exports: {
				preprocessor: PREPROCESSOR,
				strings: STRINGS,
				keywords: KEYWORDS
			}
		};
	}
	module.exports = c;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/cpp.js
var require_cpp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function cpp(hljs) {
		const regex = hljs.regex;
		const C_LINE_COMMENT_MODE = hljs.COMMENT("//", "$", { contains: [{ begin: /\\\n/ }] });
		const DECLTYPE_AUTO_RE = "decltype\\(auto\\)";
		const NAMESPACE_RE = "[a-zA-Z_]\\w*::";
		const FUNCTION_TYPE_RE = "(?!struct)(decltype\\(auto\\)|" + regex.optional(NAMESPACE_RE) + "[a-zA-Z_]\\w*" + regex.optional("<[^<>]+>") + ")";
		const CPP_PRIMITIVE_TYPES = {
			className: "type",
			begin: "\\b[a-z\\d_]*_t\\b"
		};
		const STRINGS = {
			className: "string",
			variants: [
				{
					begin: "(u8?|U|L)?\"",
					end: "\"",
					illegal: "\\n",
					contains: [hljs.BACKSLASH_ESCAPE]
				},
				{
					begin: "(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)",
					end: "'",
					illegal: "."
				},
				hljs.END_SAME_AS_BEGIN({
					begin: /(?:u8?|U|L)?R"([^()\\\s"]{0,16})\(/,
					end: /\)([^()\\\s"]{0,16})"/
				})
			]
		};
		const NUMBERS = {
			className: "number",
			variants: [{ begin: "[+-]?(?:(?:\\b[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|\\b[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|\\b0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)" }, { begin: "[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)" }],
			relevance: 0
		};
		const PREPROCESSORS = [{
			scope: "meta",
			begin: /#\s*include\b/,
			end: /$/,
			keywords: { keyword: "include" },
			contains: [
				{ begin: /\\\n/ },
				STRINGS,
				{
					scope: "string",
					begin: /<.*?>/
				},
				C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE
			]
		}, {
			className: "meta",
			begin: /#\s*[a-z]+\b/,
			end: /$/,
			keywords: { keyword: "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include" },
			contains: [
				{
					begin: /\\\n/,
					relevance: 0
				},
				hljs.inherit(STRINGS, { className: "string" }),
				C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE
			]
		}];
		const TITLE_MODE = {
			className: "title",
			begin: regex.optional(NAMESPACE_RE) + hljs.IDENT_RE,
			relevance: 0
		};
		const FUNCTION_TITLE = regex.optional(NAMESPACE_RE) + hljs.IDENT_RE + "\\s*\\(";
		const RESERVED_KEYWORDS = [
			"alignas",
			"alignof",
			"and",
			"and_eq",
			"asm",
			"atomic_cancel",
			"atomic_commit",
			"atomic_noexcept",
			"auto",
			"bitand",
			"bitor",
			"break",
			"case",
			"catch",
			"class",
			"co_await",
			"co_return",
			"co_yield",
			"compl",
			"concept",
			"const_cast|10",
			"consteval",
			"constexpr",
			"constinit",
			"continue",
			"decltype",
			"default",
			"delete",
			"do",
			"dynamic_cast|10",
			"else",
			"enum",
			"explicit",
			"export",
			"extern",
			"false",
			"final",
			"for",
			"friend",
			"goto",
			"if",
			"import",
			"inline",
			"module",
			"mutable",
			"namespace",
			"new",
			"noexcept",
			"not",
			"not_eq",
			"nullptr",
			"operator",
			"or",
			"or_eq",
			"override",
			"private",
			"protected",
			"public",
			"reflexpr",
			"register",
			"reinterpret_cast|10",
			"requires",
			"return",
			"sizeof",
			"static_assert",
			"static_cast|10",
			"struct",
			"switch",
			"synchronized",
			"template",
			"this",
			"thread_local",
			"throw",
			"transaction_safe",
			"transaction_safe_dynamic",
			"true",
			"try",
			"typedef",
			"typeid",
			"typename",
			"union",
			"using",
			"virtual",
			"volatile",
			"while",
			"xor",
			"xor_eq"
		];
		const RESERVED_TYPES = [
			"bool",
			"char",
			"char16_t",
			"char32_t",
			"char8_t",
			"double",
			"float",
			"int",
			"long",
			"short",
			"void",
			"wchar_t",
			"unsigned",
			"signed",
			"const",
			"static"
		];
		const TYPE_HINTS = [
			"any",
			"auto_ptr",
			"barrier",
			"binary_semaphore",
			"bitset",
			"complex",
			"condition_variable",
			"condition_variable_any",
			"counting_semaphore",
			"deque",
			"false_type",
			"flat_map",
			"flat_set",
			"future",
			"imaginary",
			"initializer_list",
			"istringstream",
			"jthread",
			"latch",
			"lock_guard",
			"multimap",
			"multiset",
			"mutex",
			"optional",
			"ostringstream",
			"packaged_task",
			"pair",
			"promise",
			"priority_queue",
			"queue",
			"recursive_mutex",
			"recursive_timed_mutex",
			"scoped_lock",
			"set",
			"shared_future",
			"shared_lock",
			"shared_mutex",
			"shared_timed_mutex",
			"shared_ptr",
			"stack",
			"string_view",
			"stringstream",
			"timed_mutex",
			"thread",
			"true_type",
			"tuple",
			"unique_lock",
			"unique_ptr",
			"unordered_map",
			"unordered_multimap",
			"unordered_multiset",
			"unordered_set",
			"variant",
			"vector",
			"weak_ptr",
			"wstring",
			"wstring_view"
		];
		const FUNCTION_HINTS = [
			"abort",
			"abs",
			"acos",
			"apply",
			"as_const",
			"asin",
			"atan",
			"atan2",
			"calloc",
			"ceil",
			"cerr",
			"cin",
			"clog",
			"cos",
			"cosh",
			"cout",
			"declval",
			"endl",
			"exchange",
			"exit",
			"exp",
			"fabs",
			"floor",
			"fmod",
			"forward",
			"fprintf",
			"fputs",
			"free",
			"frexp",
			"fscanf",
			"future",
			"invoke",
			"isalnum",
			"isalpha",
			"iscntrl",
			"isdigit",
			"isgraph",
			"islower",
			"isprint",
			"ispunct",
			"isspace",
			"isupper",
			"isxdigit",
			"labs",
			"launder",
			"ldexp",
			"log",
			"log10",
			"make_pair",
			"make_shared",
			"make_shared_for_overwrite",
			"make_tuple",
			"make_unique",
			"malloc",
			"memchr",
			"memcmp",
			"memcpy",
			"memset",
			"modf",
			"move",
			"pow",
			"printf",
			"putchar",
			"puts",
			"realloc",
			"scanf",
			"sin",
			"sinh",
			"snprintf",
			"sprintf",
			"sqrt",
			"sscanf",
			"std",
			"stderr",
			"stdin",
			"stdout",
			"strcat",
			"strchr",
			"strcmp",
			"strcpy",
			"strcspn",
			"strlen",
			"strncat",
			"strncmp",
			"strncpy",
			"strpbrk",
			"strrchr",
			"strspn",
			"strstr",
			"swap",
			"tan",
			"tanh",
			"terminate",
			"to_underlying",
			"tolower",
			"toupper",
			"vfprintf",
			"visit",
			"vprintf",
			"vsprintf"
		];
		const CPP_KEYWORDS = {
			type: RESERVED_TYPES,
			keyword: RESERVED_KEYWORDS,
			literal: [
				"NULL",
				"false",
				"nullopt",
				"nullptr",
				"true"
			],
			built_in: ["_Pragma"],
			_type_hints: TYPE_HINTS
		};
		const FUNCTION_DISPATCH = {
			className: "function.dispatch",
			relevance: 0,
			keywords: { _hint: FUNCTION_HINTS },
			begin: regex.concat(/\b/, `(?!${RESERVED_KEYWORDS.join("|")})`, hljs.IDENT_RE, regex.lookahead(/(<[^<>]+>|)\s*\(/))
		};
		const EXPRESSION_CONTAINS = [
			FUNCTION_DISPATCH,
			...PREPROCESSORS,
			CPP_PRIMITIVE_TYPES,
			C_LINE_COMMENT_MODE,
			hljs.C_BLOCK_COMMENT_MODE,
			NUMBERS,
			STRINGS
		];
		const EXPRESSION_CONTEXT = {
			variants: [
				{
					begin: /=/,
					end: /;/
				},
				{
					begin: /\(/,
					end: /\)/
				},
				{
					beginKeywords: "new throw return else",
					end: /;/
				}
			],
			keywords: CPP_KEYWORDS,
			contains: EXPRESSION_CONTAINS.concat([{
				begin: /\(/,
				end: /\)/,
				keywords: CPP_KEYWORDS,
				contains: EXPRESSION_CONTAINS.concat(["self"]),
				relevance: 0
			}]),
			relevance: 0
		};
		const FUNCTION_DECLARATION = {
			className: "function",
			begin: "(" + FUNCTION_TYPE_RE + "[\\*&\\s]+){1,12}" + FUNCTION_TITLE,
			returnBegin: true,
			end: /[{;=]/,
			excludeEnd: true,
			keywords: CPP_KEYWORDS,
			illegal: /[^\w\s\*&:<>.]/,
			contains: [
				{
					begin: DECLTYPE_AUTO_RE,
					keywords: CPP_KEYWORDS,
					relevance: 0
				},
				{
					begin: FUNCTION_TITLE,
					returnBegin: true,
					contains: [TITLE_MODE],
					relevance: 0
				},
				{
					begin: /::/,
					relevance: 0
				},
				{
					begin: /:/,
					endsWithParent: true,
					contains: [STRINGS, NUMBERS]
				},
				{
					relevance: 0,
					match: /,/
				},
				{
					className: "params",
					begin: /\(/,
					end: /\)/,
					keywords: CPP_KEYWORDS,
					relevance: 0,
					contains: [
						C_LINE_COMMENT_MODE,
						hljs.C_BLOCK_COMMENT_MODE,
						STRINGS,
						NUMBERS,
						CPP_PRIMITIVE_TYPES,
						{
							begin: /\(/,
							end: /\)/,
							keywords: CPP_KEYWORDS,
							relevance: 0,
							contains: [
								"self",
								C_LINE_COMMENT_MODE,
								hljs.C_BLOCK_COMMENT_MODE,
								STRINGS,
								NUMBERS,
								CPP_PRIMITIVE_TYPES
							]
						}
					]
				},
				CPP_PRIMITIVE_TYPES,
				C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE,
				...PREPROCESSORS
			]
		};
		return {
			name: "C++",
			aliases: [
				"cc",
				"c++",
				"h++",
				"hpp",
				"hh",
				"hxx",
				"cxx"
			],
			keywords: CPP_KEYWORDS,
			illegal: "</",
			classNameAliases: { "function.dispatch": "built_in" },
			contains: [].concat(EXPRESSION_CONTEXT, FUNCTION_DECLARATION, FUNCTION_DISPATCH, EXPRESSION_CONTAINS, [
				...PREPROCESSORS,
				{
					begin: "\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)",
					end: ">",
					keywords: CPP_KEYWORDS,
					contains: ["self", CPP_PRIMITIVE_TYPES]
				},
				{
					begin: hljs.IDENT_RE + "::",
					keywords: CPP_KEYWORDS
				},
				{
					match: [
						/\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,
						/\s+/,
						/\w+/
					],
					className: {
						1: "keyword",
						3: "title.class"
					}
				}
			])
		};
	}
	module.exports = cpp;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/csharp.js
var require_csharp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function csharp(hljs) {
		const BUILT_IN_KEYWORDS = [
			"bool",
			"byte",
			"char",
			"decimal",
			"delegate",
			"double",
			"dynamic",
			"enum",
			"float",
			"int",
			"long",
			"nint",
			"nuint",
			"object",
			"sbyte",
			"short",
			"string",
			"ulong",
			"uint",
			"ushort"
		];
		const FUNCTION_MODIFIERS = [
			"public",
			"private",
			"protected",
			"static",
			"internal",
			"protected",
			"abstract",
			"async",
			"extern",
			"override",
			"unsafe",
			"virtual",
			"new",
			"sealed",
			"partial"
		];
		const KEYWORDS = {
			keyword: [
				"abstract",
				"as",
				"base",
				"break",
				"case",
				"catch",
				"class",
				"const",
				"continue",
				"do",
				"else",
				"event",
				"explicit",
				"extern",
				"finally",
				"fixed",
				"for",
				"foreach",
				"goto",
				"if",
				"implicit",
				"in",
				"interface",
				"internal",
				"is",
				"lock",
				"namespace",
				"new",
				"operator",
				"out",
				"override",
				"params",
				"private",
				"protected",
				"public",
				"readonly",
				"record",
				"ref",
				"return",
				"scoped",
				"sealed",
				"sizeof",
				"stackalloc",
				"static",
				"struct",
				"switch",
				"this",
				"throw",
				"try",
				"typeof",
				"unchecked",
				"unsafe",
				"using",
				"virtual",
				"void",
				"volatile",
				"while"
			].concat([
				"add",
				"alias",
				"and",
				"ascending",
				"args",
				"async",
				"await",
				"by",
				"descending",
				"dynamic",
				"equals",
				"file",
				"from",
				"get",
				"global",
				"group",
				"init",
				"into",
				"join",
				"let",
				"nameof",
				"not",
				"notnull",
				"on",
				"or",
				"orderby",
				"partial",
				"record",
				"remove",
				"required",
				"scoped",
				"select",
				"set",
				"unmanaged",
				"value|0",
				"var",
				"when",
				"where",
				"with",
				"yield"
			]),
			built_in: BUILT_IN_KEYWORDS,
			literal: [
				"default",
				"false",
				"null",
				"true"
			]
		};
		const TITLE_MODE = hljs.inherit(hljs.TITLE_MODE, { begin: "[a-zA-Z](\\.?\\w)*" });
		const INTEGER_SUFFIX = "([uU][lL]?|[lL][uU]?)?";
		const NUMBERS = {
			className: "number",
			variants: [
				{ begin: "\\b0[bB]_*[01](_*[01])*" + INTEGER_SUFFIX },
				{ begin: "(-?)\\b0[xX]_*[a-fA-F0-9](_*[a-fA-F0-9])*" + INTEGER_SUFFIX },
				{ begin: "(-?)(\\b\\d(_*\\d)*(\\.(\\d(_*\\d)*)?)?|\\.\\d(_*\\d)*)([eE][-+]?\\d(_*\\d)*)?([fFdDmM]|[uU][lL]?|[lL][uU]?)?" }
			],
			relevance: 0
		};
		const RAW_STRING = {
			className: "string",
			begin: /"""("*)(?!")(.|\n)*?"""\1/,
			relevance: 1
		};
		const VERBATIM_STRING = {
			className: "string",
			begin: "@\"",
			end: "\"",
			contains: [{ begin: "\"\"" }]
		};
		const VERBATIM_STRING_NO_LF = hljs.inherit(VERBATIM_STRING, { illegal: /\n/ });
		const SUBST = {
			className: "subst",
			begin: /\{/,
			end: /\}/,
			keywords: KEYWORDS
		};
		const SUBST_NO_LF = hljs.inherit(SUBST, { illegal: /\n/ });
		const INTERPOLATED_STRING = {
			className: "string",
			begin: /\$"/,
			end: "\"",
			illegal: /\n/,
			contains: [
				{ begin: /\{\{/ },
				{ begin: /\}\}/ },
				hljs.BACKSLASH_ESCAPE,
				SUBST_NO_LF
			]
		};
		const INTERPOLATED_VERBATIM_STRING = {
			className: "string",
			begin: /\$@"/,
			end: "\"",
			contains: [
				{ begin: /\{\{/ },
				{ begin: /\}\}/ },
				{ begin: "\"\"" },
				SUBST
			]
		};
		const INTERPOLATED_VERBATIM_STRING_NO_LF = hljs.inherit(INTERPOLATED_VERBATIM_STRING, {
			illegal: /\n/,
			contains: [
				{ begin: /\{\{/ },
				{ begin: /\}\}/ },
				{ begin: "\"\"" },
				SUBST_NO_LF
			]
		});
		SUBST.contains = [
			INTERPOLATED_VERBATIM_STRING,
			INTERPOLATED_STRING,
			VERBATIM_STRING,
			hljs.APOS_STRING_MODE,
			hljs.QUOTE_STRING_MODE,
			NUMBERS,
			hljs.C_BLOCK_COMMENT_MODE
		];
		SUBST_NO_LF.contains = [
			INTERPOLATED_VERBATIM_STRING_NO_LF,
			INTERPOLATED_STRING,
			VERBATIM_STRING_NO_LF,
			hljs.APOS_STRING_MODE,
			hljs.QUOTE_STRING_MODE,
			NUMBERS,
			hljs.inherit(hljs.C_BLOCK_COMMENT_MODE, { illegal: /\n/ })
		];
		const STRING = { variants: [
			RAW_STRING,
			INTERPOLATED_VERBATIM_STRING,
			INTERPOLATED_STRING,
			VERBATIM_STRING,
			hljs.APOS_STRING_MODE,
			hljs.QUOTE_STRING_MODE
		] };
		const GENERIC_MODIFIER = {
			begin: "<",
			end: ">",
			contains: [{ beginKeywords: "in out" }, TITLE_MODE]
		};
		const TYPE_IDENT_RE = hljs.IDENT_RE + "(<" + hljs.IDENT_RE + "(\\s*,\\s*" + hljs.IDENT_RE + ")*>)?(\\[\\])?";
		const AT_IDENTIFIER = {
			begin: "@" + hljs.IDENT_RE,
			relevance: 0
		};
		return {
			name: "C#",
			aliases: ["cs", "c#"],
			keywords: KEYWORDS,
			illegal: /::/,
			contains: [
				hljs.COMMENT("///", "$", {
					returnBegin: true,
					contains: [{
						className: "doctag",
						variants: [
							{
								begin: "///",
								relevance: 0
							},
							{ begin: "<!--|-->" },
							{
								begin: "</?",
								end: ">"
							}
						]
					}]
				}),
				hljs.C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE,
				{
					className: "meta",
					begin: "#",
					end: "$",
					keywords: { keyword: "if else elif endif define undef warning error line region endregion pragma checksum" }
				},
				STRING,
				NUMBERS,
				{
					beginKeywords: "class interface",
					relevance: 0,
					end: /[{;=]/,
					illegal: /[^\s:,]/,
					contains: [
						{ beginKeywords: "where class" },
						TITLE_MODE,
						GENERIC_MODIFIER,
						hljs.C_LINE_COMMENT_MODE,
						hljs.C_BLOCK_COMMENT_MODE
					]
				},
				{
					beginKeywords: "namespace",
					relevance: 0,
					end: /[{;=]/,
					illegal: /[^\s:]/,
					contains: [
						TITLE_MODE,
						hljs.C_LINE_COMMENT_MODE,
						hljs.C_BLOCK_COMMENT_MODE
					]
				},
				{
					beginKeywords: "record",
					relevance: 0,
					end: /[{;=]/,
					illegal: /[^\s:]/,
					contains: [
						TITLE_MODE,
						GENERIC_MODIFIER,
						hljs.C_LINE_COMMENT_MODE,
						hljs.C_BLOCK_COMMENT_MODE
					]
				},
				{
					className: "meta",
					begin: "^\\s*\\[(?=[\\w])",
					excludeBegin: true,
					end: "\\]",
					excludeEnd: true,
					contains: [{
						className: "string",
						begin: /"/,
						end: /"/
					}]
				},
				{
					beginKeywords: "new return throw await else",
					relevance: 0
				},
				{
					className: "function",
					begin: "(" + TYPE_IDENT_RE + "\\s+)+" + hljs.IDENT_RE + "\\s*(<[^=]+>\\s*)?\\(",
					returnBegin: true,
					end: /\s*[{;=]/,
					excludeEnd: true,
					keywords: KEYWORDS,
					contains: [
						{
							beginKeywords: FUNCTION_MODIFIERS.join(" "),
							relevance: 0
						},
						{
							begin: hljs.IDENT_RE + "\\s*(<[^=]+>\\s*)?\\(",
							returnBegin: true,
							contains: [hljs.TITLE_MODE, GENERIC_MODIFIER],
							relevance: 0
						},
						{ match: /\(\)/ },
						{
							className: "params",
							begin: /\(/,
							end: /\)/,
							excludeBegin: true,
							excludeEnd: true,
							keywords: KEYWORDS,
							relevance: 0,
							contains: [
								STRING,
								NUMBERS,
								hljs.C_BLOCK_COMMENT_MODE
							]
						},
						hljs.C_LINE_COMMENT_MODE,
						hljs.C_BLOCK_COMMENT_MODE
					]
				},
				AT_IDENTIFIER
			]
		};
	}
	module.exports = csharp;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/css.js
var require_css = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const MODES = (hljs) => {
		return {
			IMPORTANT: {
				scope: "meta",
				begin: "!important"
			},
			BLOCK_COMMENT: hljs.C_BLOCK_COMMENT_MODE,
			HEXCOLOR: {
				scope: "number",
				begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/
			},
			UNICODE_RANGE: {
				scope: "number",
				begin: /\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,5}(-[0-9A-Fa-f][0-9A-Fa-f]{0,5})?/
			},
			FUNCTION_DISPATCH: {
				className: "built_in",
				begin: /[\w-]+(?=\()/
			},
			ATTRIBUTE_SELECTOR_MODE: {
				scope: "selector-attr",
				begin: /\[/,
				end: /\]/,
				illegal: "$",
				contains: [hljs.APOS_STRING_MODE, hljs.QUOTE_STRING_MODE]
			},
			CSS_NUMBER_MODE: {
				scope: "number",
				begin: hljs.NUMBER_RE + "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
				relevance: 0
			},
			CSS_VARIABLE: {
				className: "attr",
				begin: /--[A-Za-z_][A-Za-z0-9_-]*/
			}
		};
	};
	const HTML_TAGS = [
		"a",
		"abbr",
		"address",
		"article",
		"aside",
		"audio",
		"b",
		"blockquote",
		"body",
		"button",
		"canvas",
		"caption",
		"cite",
		"code",
		"dd",
		"del",
		"details",
		"dfn",
		"div",
		"dl",
		"dt",
		"em",
		"fieldset",
		"figcaption",
		"figure",
		"footer",
		"form",
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6",
		"header",
		"hgroup",
		"html",
		"i",
		"iframe",
		"img",
		"input",
		"ins",
		"kbd",
		"label",
		"legend",
		"li",
		"main",
		"mark",
		"menu",
		"nav",
		"object",
		"ol",
		"optgroup",
		"option",
		"p",
		"picture",
		"q",
		"quote",
		"samp",
		"section",
		"select",
		"source",
		"span",
		"strong",
		"summary",
		"sup",
		"table",
		"tbody",
		"td",
		"textarea",
		"tfoot",
		"th",
		"thead",
		"time",
		"tr",
		"ul",
		"var",
		"video"
	];
	const SVG_TAGS = [
		"defs",
		"g",
		"marker",
		"mask",
		"pattern",
		"svg",
		"switch",
		"symbol",
		"feBlend",
		"feColorMatrix",
		"feComponentTransfer",
		"feComposite",
		"feConvolveMatrix",
		"feDiffuseLighting",
		"feDisplacementMap",
		"feFlood",
		"feGaussianBlur",
		"feImage",
		"feMerge",
		"feMorphology",
		"feOffset",
		"feSpecularLighting",
		"feTile",
		"feTurbulence",
		"linearGradient",
		"radialGradient",
		"stop",
		"circle",
		"ellipse",
		"image",
		"line",
		"path",
		"polygon",
		"polyline",
		"rect",
		"text",
		"use",
		"textPath",
		"tspan",
		"foreignObject",
		"clipPath"
	];
	const TAGS = [...HTML_TAGS, ...SVG_TAGS];
	const MEDIA_FEATURES = [
		"any-hover",
		"any-pointer",
		"aspect-ratio",
		"color",
		"color-gamut",
		"color-index",
		"device-aspect-ratio",
		"device-height",
		"device-width",
		"display-mode",
		"forced-colors",
		"grid",
		"height",
		"hover",
		"inverted-colors",
		"monochrome",
		"orientation",
		"overflow-block",
		"overflow-inline",
		"pointer",
		"prefers-color-scheme",
		"prefers-contrast",
		"prefers-reduced-motion",
		"prefers-reduced-transparency",
		"resolution",
		"scan",
		"scripting",
		"update",
		"width",
		"min-width",
		"max-width",
		"min-height",
		"max-height"
	].sort().reverse();
	const PSEUDO_CLASSES = [
		"active",
		"any-link",
		"blank",
		"checked",
		"current",
		"default",
		"defined",
		"dir",
		"disabled",
		"drop",
		"empty",
		"enabled",
		"first",
		"first-child",
		"first-of-type",
		"fullscreen",
		"future",
		"focus",
		"focus-visible",
		"focus-within",
		"has",
		"host",
		"host-context",
		"hover",
		"indeterminate",
		"in-range",
		"invalid",
		"is",
		"lang",
		"last-child",
		"last-of-type",
		"left",
		"link",
		"local-link",
		"not",
		"nth-child",
		"nth-col",
		"nth-last-child",
		"nth-last-col",
		"nth-last-of-type",
		"nth-of-type",
		"only-child",
		"only-of-type",
		"optional",
		"out-of-range",
		"past",
		"placeholder-shown",
		"read-only",
		"read-write",
		"required",
		"right",
		"root",
		"scope",
		"target",
		"target-within",
		"user-invalid",
		"valid",
		"visited",
		"where"
	].sort().reverse();
	const PSEUDO_ELEMENTS = [
		"after",
		"backdrop",
		"before",
		"cue",
		"cue-region",
		"first-letter",
		"first-line",
		"grammar-error",
		"marker",
		"part",
		"placeholder",
		"selection",
		"slotted",
		"spelling-error"
	].sort().reverse();
	const ATTRIBUTES = [
		"accent-color",
		"align-content",
		"align-items",
		"align-self",
		"alignment-baseline",
		"all",
		"anchor-name",
		"animation",
		"animation-composition",
		"animation-delay",
		"animation-direction",
		"animation-duration",
		"animation-fill-mode",
		"animation-iteration-count",
		"animation-name",
		"animation-play-state",
		"animation-range",
		"animation-range-end",
		"animation-range-start",
		"animation-timeline",
		"animation-timing-function",
		"appearance",
		"aspect-ratio",
		"backdrop-filter",
		"backface-visibility",
		"background",
		"background-attachment",
		"background-blend-mode",
		"background-clip",
		"background-color",
		"background-image",
		"background-origin",
		"background-position",
		"background-position-x",
		"background-position-y",
		"background-repeat",
		"background-size",
		"baseline-shift",
		"block-size",
		"border",
		"border-block",
		"border-block-color",
		"border-block-end",
		"border-block-end-color",
		"border-block-end-style",
		"border-block-end-width",
		"border-block-start",
		"border-block-start-color",
		"border-block-start-style",
		"border-block-start-width",
		"border-block-style",
		"border-block-width",
		"border-bottom",
		"border-bottom-color",
		"border-bottom-left-radius",
		"border-bottom-right-radius",
		"border-bottom-style",
		"border-bottom-width",
		"border-collapse",
		"border-color",
		"border-end-end-radius",
		"border-end-start-radius",
		"border-image",
		"border-image-outset",
		"border-image-repeat",
		"border-image-slice",
		"border-image-source",
		"border-image-width",
		"border-inline",
		"border-inline-color",
		"border-inline-end",
		"border-inline-end-color",
		"border-inline-end-style",
		"border-inline-end-width",
		"border-inline-start",
		"border-inline-start-color",
		"border-inline-start-style",
		"border-inline-start-width",
		"border-inline-style",
		"border-inline-width",
		"border-left",
		"border-left-color",
		"border-left-style",
		"border-left-width",
		"border-radius",
		"border-right",
		"border-right-color",
		"border-right-style",
		"border-right-width",
		"border-spacing",
		"border-start-end-radius",
		"border-start-start-radius",
		"border-style",
		"border-top",
		"border-top-color",
		"border-top-left-radius",
		"border-top-right-radius",
		"border-top-style",
		"border-top-width",
		"border-width",
		"bottom",
		"box-align",
		"box-decoration-break",
		"box-direction",
		"box-flex",
		"box-flex-group",
		"box-lines",
		"box-ordinal-group",
		"box-orient",
		"box-pack",
		"box-shadow",
		"box-sizing",
		"break-after",
		"break-before",
		"break-inside",
		"caption-side",
		"caret-color",
		"clear",
		"clip",
		"clip-path",
		"clip-rule",
		"color",
		"color-interpolation",
		"color-interpolation-filters",
		"color-profile",
		"color-rendering",
		"color-scheme",
		"column-count",
		"column-fill",
		"column-gap",
		"column-rule",
		"column-rule-color",
		"column-rule-style",
		"column-rule-width",
		"column-span",
		"column-width",
		"columns",
		"contain",
		"contain-intrinsic-block-size",
		"contain-intrinsic-height",
		"contain-intrinsic-inline-size",
		"contain-intrinsic-size",
		"contain-intrinsic-width",
		"container",
		"container-name",
		"container-type",
		"content",
		"content-visibility",
		"corner-bottom-left-shape",
		"corner-bottom-right-shape",
		"corner-shape",
		"corner-top-left-shape",
		"corner-top-right-shape",
		"counter-increment",
		"counter-reset",
		"counter-set",
		"cue",
		"cue-after",
		"cue-before",
		"cursor",
		"cx",
		"cy",
		"direction",
		"display",
		"dominant-baseline",
		"empty-cells",
		"enable-background",
		"field-sizing",
		"fill",
		"fill-opacity",
		"fill-rule",
		"filter",
		"flex",
		"flex-basis",
		"flex-direction",
		"flex-flow",
		"flex-grow",
		"flex-shrink",
		"flex-wrap",
		"float",
		"flood-color",
		"flood-opacity",
		"flow",
		"font",
		"font-display",
		"font-family",
		"font-feature-settings",
		"font-kerning",
		"font-language-override",
		"font-optical-sizing",
		"font-palette",
		"font-size",
		"font-size-adjust",
		"font-smooth",
		"font-smoothing",
		"font-stretch",
		"font-style",
		"font-synthesis",
		"font-synthesis-position",
		"font-synthesis-small-caps",
		"font-synthesis-style",
		"font-synthesis-weight",
		"font-variant",
		"font-variant-alternates",
		"font-variant-caps",
		"font-variant-east-asian",
		"font-variant-emoji",
		"font-variant-ligatures",
		"font-variant-numeric",
		"font-variant-position",
		"font-variation-settings",
		"font-weight",
		"forced-color-adjust",
		"gap",
		"glyph-orientation-horizontal",
		"glyph-orientation-vertical",
		"grid",
		"grid-area",
		"grid-auto-columns",
		"grid-auto-flow",
		"grid-auto-rows",
		"grid-column",
		"grid-column-end",
		"grid-column-start",
		"grid-gap",
		"grid-row",
		"grid-row-end",
		"grid-row-start",
		"grid-template",
		"grid-template-areas",
		"grid-template-columns",
		"grid-template-rows",
		"hanging-punctuation",
		"height",
		"hyphenate-character",
		"hyphenate-limit-chars",
		"hyphens",
		"icon",
		"image-orientation",
		"image-rendering",
		"image-resolution",
		"ime-mode",
		"initial-letter",
		"initial-letter-align",
		"inline-size",
		"inset",
		"inset-area",
		"inset-block",
		"inset-block-end",
		"inset-block-start",
		"inset-inline",
		"inset-inline-end",
		"inset-inline-start",
		"isolation",
		"justify-content",
		"justify-items",
		"justify-self",
		"kerning",
		"left",
		"letter-spacing",
		"lighting-color",
		"line-break",
		"line-height",
		"line-height-step",
		"list-style",
		"list-style-image",
		"list-style-position",
		"list-style-type",
		"margin",
		"margin-block",
		"margin-block-end",
		"margin-block-start",
		"margin-bottom",
		"margin-inline",
		"margin-inline-end",
		"margin-inline-start",
		"margin-left",
		"margin-right",
		"margin-top",
		"margin-trim",
		"marker",
		"marker-end",
		"marker-mid",
		"marker-start",
		"marks",
		"mask",
		"mask-border",
		"mask-border-mode",
		"mask-border-outset",
		"mask-border-repeat",
		"mask-border-slice",
		"mask-border-source",
		"mask-border-width",
		"mask-clip",
		"mask-composite",
		"mask-image",
		"mask-mode",
		"mask-origin",
		"mask-position",
		"mask-repeat",
		"mask-size",
		"mask-type",
		"masonry-auto-flow",
		"math-depth",
		"math-shift",
		"math-style",
		"max-block-size",
		"max-height",
		"max-inline-size",
		"max-width",
		"min-block-size",
		"min-height",
		"min-inline-size",
		"min-width",
		"mix-blend-mode",
		"nav-down",
		"nav-index",
		"nav-left",
		"nav-right",
		"nav-up",
		"none",
		"normal",
		"object-fit",
		"object-position",
		"offset",
		"offset-anchor",
		"offset-distance",
		"offset-path",
		"offset-position",
		"offset-rotate",
		"opacity",
		"order",
		"orphans",
		"outline",
		"outline-color",
		"outline-offset",
		"outline-style",
		"outline-width",
		"overflow",
		"overflow-anchor",
		"overflow-block",
		"overflow-clip-margin",
		"overflow-inline",
		"overflow-wrap",
		"overflow-x",
		"overflow-y",
		"overlay",
		"overscroll-behavior",
		"overscroll-behavior-block",
		"overscroll-behavior-inline",
		"overscroll-behavior-x",
		"overscroll-behavior-y",
		"padding",
		"padding-block",
		"padding-block-end",
		"padding-block-start",
		"padding-bottom",
		"padding-inline",
		"padding-inline-end",
		"padding-inline-start",
		"padding-left",
		"padding-right",
		"padding-top",
		"page",
		"page-break-after",
		"page-break-before",
		"page-break-inside",
		"paint-order",
		"pause",
		"pause-after",
		"pause-before",
		"perspective",
		"perspective-origin",
		"place-content",
		"place-items",
		"place-self",
		"pointer-events",
		"position",
		"position-anchor",
		"position-visibility",
		"print-color-adjust",
		"quotes",
		"r",
		"resize",
		"rest",
		"rest-after",
		"rest-before",
		"right",
		"rotate",
		"row-gap",
		"ruby-align",
		"ruby-position",
		"scale",
		"scroll-behavior",
		"scroll-margin",
		"scroll-margin-block",
		"scroll-margin-block-end",
		"scroll-margin-block-start",
		"scroll-margin-bottom",
		"scroll-margin-inline",
		"scroll-margin-inline-end",
		"scroll-margin-inline-start",
		"scroll-margin-left",
		"scroll-margin-right",
		"scroll-margin-top",
		"scroll-padding",
		"scroll-padding-block",
		"scroll-padding-block-end",
		"scroll-padding-block-start",
		"scroll-padding-bottom",
		"scroll-padding-inline",
		"scroll-padding-inline-end",
		"scroll-padding-inline-start",
		"scroll-padding-left",
		"scroll-padding-right",
		"scroll-padding-top",
		"scroll-snap-align",
		"scroll-snap-stop",
		"scroll-snap-type",
		"scroll-timeline",
		"scroll-timeline-axis",
		"scroll-timeline-name",
		"scrollbar-color",
		"scrollbar-gutter",
		"scrollbar-width",
		"shape-image-threshold",
		"shape-margin",
		"shape-outside",
		"shape-rendering",
		"speak",
		"speak-as",
		"src",
		"stop-color",
		"stop-opacity",
		"stroke",
		"stroke-dasharray",
		"stroke-dashoffset",
		"stroke-linecap",
		"stroke-linejoin",
		"stroke-miterlimit",
		"stroke-opacity",
		"stroke-width",
		"tab-size",
		"table-layout",
		"text-align",
		"text-align-all",
		"text-align-last",
		"text-anchor",
		"text-combine-upright",
		"text-decoration",
		"text-decoration-color",
		"text-decoration-line",
		"text-decoration-skip",
		"text-decoration-skip-ink",
		"text-decoration-style",
		"text-decoration-thickness",
		"text-emphasis",
		"text-emphasis-color",
		"text-emphasis-position",
		"text-emphasis-style",
		"text-indent",
		"text-justify",
		"text-orientation",
		"text-overflow",
		"text-rendering",
		"text-shadow",
		"text-size-adjust",
		"text-transform",
		"text-underline-offset",
		"text-underline-position",
		"text-wrap",
		"text-wrap-mode",
		"text-wrap-style",
		"timeline-scope",
		"top",
		"touch-action",
		"transform",
		"transform-box",
		"transform-origin",
		"transform-style",
		"transition",
		"transition-behavior",
		"transition-delay",
		"transition-duration",
		"transition-property",
		"transition-timing-function",
		"translate",
		"unicode-bidi",
		"unicode-range",
		"user-modify",
		"user-select",
		"vector-effect",
		"vertical-align",
		"view-timeline",
		"view-timeline-axis",
		"view-timeline-inset",
		"view-timeline-name",
		"view-transition-name",
		"visibility",
		"voice-balance",
		"voice-duration",
		"voice-family",
		"voice-pitch",
		"voice-range",
		"voice-rate",
		"voice-stress",
		"voice-volume",
		"white-space",
		"white-space-collapse",
		"widows",
		"width",
		"will-change",
		"word-break",
		"word-spacing",
		"word-wrap",
		"writing-mode",
		"x",
		"y",
		"z-index",
		"zoom"
	].sort().reverse();
	/** @type LanguageFn */
	function css(hljs) {
		const regex = hljs.regex;
		const modes = MODES(hljs);
		const VENDOR_PREFIX = { begin: /-(webkit|moz|ms|o)-(?=[a-z])/ };
		const AT_MODIFIERS = "and or not only";
		const AT_PROPERTY_RE = /@-?\w[\w]*(-\w+)*/;
		const STRINGS = [hljs.APOS_STRING_MODE, hljs.QUOTE_STRING_MODE];
		return {
			name: "CSS",
			case_insensitive: true,
			illegal: /[=|'\$]/,
			keywords: { keyframePosition: "from to" },
			classNameAliases: { keyframePosition: "selector-tag" },
			contains: [
				modes.BLOCK_COMMENT,
				VENDOR_PREFIX,
				modes.CSS_NUMBER_MODE,
				{
					className: "selector-id",
					begin: /#[A-Za-z0-9_-]+/,
					relevance: 0
				},
				{
					className: "selector-class",
					begin: "\\.[a-zA-Z-][a-zA-Z0-9_-]*",
					relevance: 0
				},
				modes.ATTRIBUTE_SELECTOR_MODE,
				{
					className: "selector-pseudo",
					variants: [{ begin: ":(" + PSEUDO_CLASSES.join("|") + ")" }, { begin: ":(:)?(" + PSEUDO_ELEMENTS.join("|") + ")" }]
				},
				modes.CSS_VARIABLE,
				{
					className: "attribute",
					begin: "\\b(" + ATTRIBUTES.join("|") + ")\\b"
				},
				{
					begin: /:/,
					end: /[;}{]/,
					contains: [
						modes.BLOCK_COMMENT,
						modes.HEXCOLOR,
						modes.IMPORTANT,
						modes.CSS_NUMBER_MODE,
						modes.UNICODE_RANGE,
						...STRINGS,
						{
							begin: /(url|data-uri)\(/,
							end: /\)/,
							relevance: 0,
							keywords: { built_in: "url data-uri" },
							contains: [...STRINGS, {
								className: "string",
								begin: /[^)]/,
								endsWithParent: true,
								excludeEnd: true
							}]
						},
						modes.FUNCTION_DISPATCH
					]
				},
				{
					begin: regex.lookahead(/@/),
					end: "[{;]",
					relevance: 0,
					illegal: /:/,
					contains: [{
						className: "keyword",
						begin: AT_PROPERTY_RE
					}, {
						begin: /\s/,
						endsWithParent: true,
						excludeEnd: true,
						relevance: 0,
						keywords: {
							$pattern: /[a-z-]+/,
							keyword: AT_MODIFIERS,
							attribute: MEDIA_FEATURES.join(" ")
						},
						contains: [
							{
								begin: /[a-z-]+(?=:)/,
								className: "attribute"
							},
							...STRINGS,
							modes.CSS_NUMBER_MODE
						]
					}]
				},
				{
					className: "selector-tag",
					begin: "\\b(" + TAGS.join("|") + ")\\b"
				}
			]
		};
	}
	module.exports = css;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/markdown.js
var require_markdown = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function markdown(hljs) {
		const regex = hljs.regex;
		const INLINE_HTML = {
			begin: /<\/?[A-Za-z_]/,
			end: ">",
			subLanguage: "xml",
			relevance: 0
		};
		const HORIZONTAL_RULE = { match: /^ {0,3}([-*_])[ \t]*(?:\1[ \t]*){2,}$/ };
		const CODE = {
			className: "code",
			variants: [
				{ begin: "(`{3,})[^`](.|\\n)*?\\1`*[ ]*" },
				{ begin: "(~{3,})[^~](.|\\n)*?\\1~*[ ]*" },
				{
					begin: "```",
					end: "```+[ ]*$"
				},
				{
					begin: "~~~",
					end: "~~~+[ ]*$"
				},
				{ begin: "`.+?`" },
				{
					begin: "(?=^( {4}|\\t))",
					contains: [{
						begin: "^( {4}|\\t)",
						end: "(\\n)$"
					}],
					relevance: 0
				}
			]
		};
		const LIST = {
			className: "bullet",
			begin: "^[ 	]*([*+-]|(\\d+\\.))(?=\\s+)",
			end: "\\s+",
			excludeEnd: true
		};
		const LINK_REFERENCE = {
			begin: /^\[[^\n]+\]:/,
			returnBegin: true,
			contains: [{
				className: "symbol",
				begin: /\[/,
				end: /\]/,
				excludeBegin: true,
				excludeEnd: true
			}, {
				className: "link",
				begin: /:\s*/,
				end: /$/,
				excludeBegin: true
			}]
		};
		const LINK = {
			variants: [
				{
					begin: /\[.+?\]\[.*?\]/,
					relevance: 0
				},
				{
					begin: /\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,
					relevance: 2
				},
				{
					begin: regex.concat(/\[.+?\]\(/, /[A-Za-z][A-Za-z0-9+.-]*/, /:\/\/.*?\)/),
					relevance: 2
				},
				{
					begin: /\[.+?\]\([./?&#].*?\)/,
					relevance: 1
				},
				{
					begin: /\[.*?\]\(.*?\)/,
					relevance: 0
				}
			],
			returnBegin: true,
			contains: [
				{ match: /\[(?=\])/ },
				{
					className: "string",
					relevance: 0,
					begin: "\\[",
					end: "\\]",
					excludeBegin: true,
					returnEnd: true
				},
				{
					className: "link",
					relevance: 0,
					begin: "\\]\\(",
					end: "\\)",
					excludeBegin: true,
					excludeEnd: true
				},
				{
					className: "symbol",
					relevance: 0,
					begin: "\\]\\[",
					end: "\\]",
					excludeBegin: true,
					excludeEnd: true
				}
			]
		};
		const BOLD = {
			className: "strong",
			contains: [],
			variants: [{
				begin: /_{2}(?!\s)/,
				end: /_{2}/
			}, {
				begin: /\*{2}(?!\s)/,
				end: /\*{2}/
			}]
		};
		const ITALIC = {
			className: "emphasis",
			contains: [],
			variants: [{
				begin: /\*(?![*\s])/,
				end: /\*/
			}, {
				begin: /_(?![_\s])/,
				end: /_/,
				relevance: 0
			}]
		};
		const BOLD_WITHOUT_ITALIC = hljs.inherit(BOLD, { contains: [] });
		const ITALIC_WITHOUT_BOLD = hljs.inherit(ITALIC, { contains: [] });
		BOLD.contains.push(ITALIC_WITHOUT_BOLD);
		ITALIC.contains.push(BOLD_WITHOUT_ITALIC);
		let CONTAINABLE = [INLINE_HTML, LINK];
		[
			BOLD,
			ITALIC,
			BOLD_WITHOUT_ITALIC,
			ITALIC_WITHOUT_BOLD
		].forEach((m) => {
			m.contains = m.contains.concat(CONTAINABLE);
		});
		CONTAINABLE = CONTAINABLE.concat(BOLD, ITALIC);
		return {
			name: "Markdown",
			aliases: [
				"md",
				"mkdown",
				"mkd"
			],
			contains: [
				{
					className: "section",
					variants: [{
						begin: "^#{1,6}",
						end: "$",
						contains: CONTAINABLE
					}, {
						begin: "(?=^.+?\\n[=-]{2,}$)",
						contains: [{ begin: "^[=-]*$" }, {
							begin: "^",
							end: "\\n",
							contains: CONTAINABLE
						}]
					}]
				},
				INLINE_HTML,
				LIST,
				HORIZONTAL_RULE,
				BOLD,
				ITALIC,
				{
					className: "quote",
					begin: "^>\\s+",
					contains: CONTAINABLE,
					end: "$"
				},
				CODE,
				LINK,
				LINK_REFERENCE,
				{
					scope: "literal",
					match: /&([a-zA-Z0-9]+|#[0-9]{1,7}|#[Xx][0-9a-fA-F]{1,6});/
				}
			]
		};
	}
	module.exports = markdown;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/diff.js
var require_diff = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function diff(hljs) {
		const regex = hljs.regex;
		return {
			name: "Diff",
			aliases: ["patch"],
			contains: [
				{
					className: "meta",
					relevance: 10,
					match: regex.either(/^@@ +-\d+,\d+ +\+\d+,\d+ +@@/, /^@@ +-\d+ +\+\d+,\d+ +@@/, /^@@ +-\d+,\d+ +\+\d+ +@@/, /^@@ +-\d+ +\+\d+ +@@/, /^\*\*\* +\d+,\d+ +\*\*\*\*$/, /^--- +\d+,\d+ +----$/)
				},
				{
					className: "comment",
					variants: [{
						begin: regex.either(/Index: /, /^index/, /={3,}/, /^-{3}/, /^\*{3} /, /^\+{3}/, /^diff --git/),
						end: /$/
					}, { match: /^\*{15}$/ }]
				},
				{
					className: "addition",
					begin: /^\+/,
					end: /$/
				},
				{
					className: "deletion",
					begin: /^-/,
					end: /$/
				},
				{
					className: "addition",
					begin: /^!/,
					end: /$/
				}
			]
		};
	}
	module.exports = diff;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/ruby.js
var require_ruby = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function ruby(hljs) {
		const regex = hljs.regex;
		const RUBY_METHOD_RE = "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)";
		const CLASS_NAME_RE = regex.either(/\b([A-Z]+[a-z0-9]+)+/, /\b([A-Z]+[a-z0-9]+)+[A-Z]+/);
		const CLASS_NAME_WITH_NAMESPACE_RE = regex.concat(CLASS_NAME_RE, /(::\w+)*/);
		const RUBY_KEYWORDS = {
			"variable.constant": [
				"__FILE__",
				"__LINE__",
				"__ENCODING__"
			],
			"variable.language": ["self", "super"],
			keyword: [
				"alias",
				"and",
				"begin",
				"BEGIN",
				"break",
				"case",
				"class",
				"defined",
				"do",
				"else",
				"elsif",
				"end",
				"END",
				"ensure",
				"for",
				"if",
				"in",
				"module",
				"next",
				"not",
				"or",
				"redo",
				"require",
				"rescue",
				"retry",
				"return",
				"then",
				"undef",
				"unless",
				"until",
				"when",
				"while",
				"yield",
				...[
					"include",
					"extend",
					"prepend",
					"public",
					"private",
					"protected",
					"raise",
					"throw"
				]
			],
			built_in: [
				"proc",
				"lambda",
				"attr_accessor",
				"attr_reader",
				"attr_writer",
				"define_method",
				"private_constant",
				"module_function"
			],
			literal: [
				"true",
				"false",
				"nil"
			]
		};
		const YARDOCTAG = {
			className: "doctag",
			begin: "@[A-Za-z]+"
		};
		const IRB_OBJECT = {
			begin: "#<",
			end: ">"
		};
		const COMMENT_MODES = [
			hljs.COMMENT("#", "$", { contains: [YARDOCTAG] }),
			hljs.COMMENT("^=begin", "^=end", {
				contains: [YARDOCTAG],
				relevance: 10
			}),
			hljs.COMMENT("^__END__", hljs.MATCH_NOTHING_RE)
		];
		const SUBST = {
			className: "subst",
			begin: /#\{/,
			end: /\}/,
			keywords: RUBY_KEYWORDS
		};
		const STRING = {
			className: "string",
			contains: [hljs.BACKSLASH_ESCAPE, SUBST],
			variants: [
				{
					begin: /'/,
					end: /'/
				},
				{
					begin: /"/,
					end: /"/
				},
				{
					begin: /`/,
					end: /`/
				},
				{
					begin: /%[qQwWx]?\(/,
					end: /\)/
				},
				{
					begin: /%[qQwWx]?\[/,
					end: /\]/
				},
				{
					begin: /%[qQwWx]?\{/,
					end: /\}/
				},
				{
					begin: /%[qQwWx]?</,
					end: />/
				},
				{
					begin: /%[qQwWx]?\//,
					end: /\//
				},
				{
					begin: /%[qQwWx]?%/,
					end: /%/
				},
				{
					begin: /%[qQwWx]?-/,
					end: /-/
				},
				{
					begin: /%[qQwWx]?\|/,
					end: /\|/
				},
				{ begin: /\B\?(\\\d{1,3})/ },
				{ begin: /\B\?(\\x[A-Fa-f0-9]{1,2})/ },
				{ begin: /\B\?(\\u\{?[A-Fa-f0-9]{1,6}\}?)/ },
				{ begin: /\B\?(\\M-\\C-|\\M-\\c|\\c\\M-|\\M-|\\C-\\M-)[\x20-\x7e]/ },
				{ begin: /\B\?\\(c|C-)[\x20-\x7e]/ },
				{ begin: /\B\?\\?\S/ },
				{
					begin: regex.concat(/<<[-~]?'?/, regex.lookahead(/(\w+)(?=\W)[^\n]*\n(?:[^\n]*\n)*?\s*\1\b/)),
					contains: [hljs.END_SAME_AS_BEGIN({
						begin: /(\w+)/,
						end: /(\w+)/,
						contains: [hljs.BACKSLASH_ESCAPE, SUBST]
					})]
				}
			]
		};
		const decimal = "[1-9](_?[0-9])*|0";
		const digits = "[0-9](_?[0-9])*";
		const NUMBER = {
			className: "number",
			relevance: 0,
			variants: [
				{ begin: `\\b(${decimal})(\\.(${digits}))?([eE][+-]?(${digits})|r)?i?\\b` },
				{ begin: "\\b0[dD][0-9](_?[0-9])*r?i?\\b" },
				{ begin: "\\b0[bB][0-1](_?[0-1])*r?i?\\b" },
				{ begin: "\\b0[oO][0-7](_?[0-7])*r?i?\\b" },
				{ begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*r?i?\\b" },
				{ begin: "\\b0(_?[0-7])+r?i?\\b" }
			]
		};
		const PARAMS = { variants: [{ match: /\(\)/ }, {
			className: "params",
			begin: /\(/,
			end: /(?=\))/,
			excludeBegin: true,
			endsParent: true,
			keywords: RUBY_KEYWORDS
		}] };
		const RUBY_DEFAULT_CONTAINS = [
			STRING,
			{
				variants: [{ match: [
					/class\s+/,
					CLASS_NAME_WITH_NAMESPACE_RE,
					/\s+<\s+/,
					CLASS_NAME_WITH_NAMESPACE_RE
				] }, { match: [/\b(class|module)\s+/, CLASS_NAME_WITH_NAMESPACE_RE] }],
				scope: {
					2: "title.class",
					4: "title.class.inherited"
				},
				keywords: RUBY_KEYWORDS
			},
			{
				match: [/(include|extend)\s+/, CLASS_NAME_WITH_NAMESPACE_RE],
				scope: { 2: "title.class" },
				keywords: RUBY_KEYWORDS
			},
			{
				relevance: 0,
				match: [CLASS_NAME_WITH_NAMESPACE_RE, /\.new[. (]/],
				scope: { 1: "title.class" }
			},
			{
				relevance: 0,
				match: /\b[A-Z][A-Z_0-9]+\b/,
				className: "variable.constant"
			},
			{
				relevance: 0,
				match: CLASS_NAME_RE,
				scope: "title.class"
			},
			{
				match: [
					/def/,
					/\s+/,
					RUBY_METHOD_RE
				],
				scope: {
					1: "keyword",
					3: "title.function"
				},
				contains: [PARAMS]
			},
			{ begin: "::" },
			{
				className: "symbol",
				begin: hljs.UNDERSCORE_IDENT_RE + "(!|\\?)?:",
				relevance: 0
			},
			{
				className: "symbol",
				begin: ":(?!\\s)",
				contains: [STRING, { begin: RUBY_METHOD_RE }],
				relevance: 0
			},
			NUMBER,
			{
				className: "variable",
				begin: "(\\$\\W)|((\\$|@@?)(\\w+))(?=[^@$?])(?![A-Za-z])(?![@$?'])"
			},
			{
				className: "params",
				begin: /\|(?!=)/,
				end: /\|/,
				excludeBegin: true,
				excludeEnd: true,
				relevance: 0,
				keywords: RUBY_KEYWORDS
			},
			{
				begin: "(" + hljs.RE_STARTERS_RE + "|unless)\\s*",
				keywords: "unless",
				contains: [{
					className: "regexp",
					contains: [hljs.BACKSLASH_ESCAPE, SUBST],
					illegal: /\n/,
					variants: [
						{
							begin: "/",
							end: "/[a-z]*"
						},
						{
							begin: /%r\{/,
							end: /\}[a-z]*/
						},
						{
							begin: "%r\\(",
							end: "\\)[a-z]*"
						},
						{
							begin: "%r!",
							end: "![a-z]*"
						},
						{
							begin: "%r\\[",
							end: "\\][a-z]*"
						}
					]
				}].concat(IRB_OBJECT, COMMENT_MODES),
				relevance: 0
			}
		].concat(IRB_OBJECT, COMMENT_MODES);
		SUBST.contains = RUBY_DEFAULT_CONTAINS;
		PARAMS.contains = RUBY_DEFAULT_CONTAINS;
		const IRB_DEFAULT = [{
			begin: /^\s*=>/,
			starts: {
				end: "$",
				contains: RUBY_DEFAULT_CONTAINS
			}
		}, {
			className: "meta.prompt",
			begin: "^([>?]>|[\\w#]+\\(\\w+\\):\\d+:\\d+[>*]|(\\w+-)?\\d+\\.\\d+\\.\\d+(p\\d+)?[^\\d][^>]+>)(?=[ ])",
			starts: {
				end: "$",
				keywords: RUBY_KEYWORDS,
				contains: RUBY_DEFAULT_CONTAINS
			}
		}];
		COMMENT_MODES.unshift(IRB_OBJECT);
		return {
			name: "Ruby",
			aliases: [
				"rb",
				"gemspec",
				"podspec",
				"thor",
				"irb"
			],
			keywords: RUBY_KEYWORDS,
			illegal: /\/\*/,
			contains: [hljs.SHEBANG({ binary: "ruby" })].concat(IRB_DEFAULT).concat(COMMENT_MODES).concat(RUBY_DEFAULT_CONTAINS)
		};
	}
	module.exports = ruby;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/go.js
var require_go = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function go(hljs) {
		const KEYWORDS = {
			keyword: [
				"break",
				"case",
				"chan",
				"const",
				"continue",
				"default",
				"defer",
				"else",
				"fallthrough",
				"for",
				"func",
				"go",
				"goto",
				"if",
				"import",
				"interface",
				"map",
				"package",
				"range",
				"return",
				"select",
				"struct",
				"switch",
				"type",
				"var"
			],
			type: [
				"bool",
				"byte",
				"complex64",
				"complex128",
				"error",
				"float32",
				"float64",
				"int8",
				"int16",
				"int32",
				"int64",
				"string",
				"uint8",
				"uint16",
				"uint32",
				"uint64",
				"int",
				"uint",
				"uintptr",
				"rune"
			],
			literal: [
				"true",
				"false",
				"iota",
				"nil"
			],
			built_in: [
				"append",
				"cap",
				"close",
				"complex",
				"copy",
				"imag",
				"len",
				"make",
				"new",
				"panic",
				"print",
				"println",
				"real",
				"recover",
				"delete"
			]
		};
		return {
			name: "Go",
			aliases: ["golang"],
			keywords: KEYWORDS,
			illegal: "</",
			contains: [
				hljs.C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE,
				{
					className: "string",
					variants: [
						hljs.QUOTE_STRING_MODE,
						hljs.APOS_STRING_MODE,
						{
							begin: "`",
							end: "`"
						}
					]
				},
				{
					className: "number",
					variants: [
						{
							match: /-?\b0[xX]\.[a-fA-F0-9](_?[a-fA-F0-9])*[pP][+-]?\d(_?\d)*i?/,
							relevance: 0
						},
						{
							match: /-?\b0[xX](_?[a-fA-F0-9])+((\.([a-fA-F0-9](_?[a-fA-F0-9])*)?)?[pP][+-]?\d(_?\d)*)?i?/,
							relevance: 0
						},
						{
							match: /-?\b0[oO](_?[0-7])*i?/,
							relevance: 0
						},
						{
							match: /-?\b0[bB](_?[01])*i?/,
							relevance: 0
						},
						{
							match: /-?\.\d(_?\d)*([eE][+-]?\d(_?\d)*)?i?/,
							relevance: 0
						},
						{
							match: /-?\b\d(_?\d)*(\.(\d(_?\d)*)?)?([eE][+-]?\d(_?\d)*)?i?/,
							relevance: 0
						}
					]
				},
				{ begin: /:=/ },
				{
					className: "function",
					beginKeywords: "func",
					end: "\\s*(\\{|$)",
					excludeEnd: true,
					contains: [hljs.TITLE_MODE, {
						className: "params",
						begin: /\(/,
						end: /\)/,
						endsParent: true,
						keywords: KEYWORDS,
						illegal: /["']/
					}]
				}
			]
		};
	}
	module.exports = go;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/graphql.js
var require_graphql = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function graphql(hljs) {
		const regex = hljs.regex;
		return {
			name: "GraphQL",
			aliases: ["gql"],
			case_insensitive: true,
			disableAutodetect: false,
			keywords: {
				keyword: [
					"query",
					"mutation",
					"subscription",
					"type",
					"input",
					"schema",
					"directive",
					"interface",
					"union",
					"scalar",
					"fragment",
					"enum",
					"on"
				],
				literal: [
					"true",
					"false",
					"null"
				]
			},
			contains: [
				hljs.HASH_COMMENT_MODE,
				hljs.QUOTE_STRING_MODE,
				hljs.NUMBER_MODE,
				{
					scope: "punctuation",
					match: /[.]{3}/,
					relevance: 0
				},
				{
					scope: "punctuation",
					begin: /[\!\(\)\:\=\[\]\{\|\}]{1}/,
					relevance: 0
				},
				{
					scope: "variable",
					begin: /\$/,
					end: /\W/,
					excludeEnd: true,
					relevance: 0
				},
				{
					scope: "meta",
					match: /@\w+/,
					excludeEnd: true
				},
				{
					scope: "symbol",
					begin: regex.concat(/[_A-Za-z][_0-9A-Za-z]*/, regex.lookahead(/\s*:/)),
					relevance: 0
				}
			],
			illegal: [/[;<']/, /BEGIN/]
		};
	}
	module.exports = graphql;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/ini.js
var require_ini = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function ini(hljs) {
		const regex = hljs.regex;
		const NUMBERS = {
			className: "number",
			relevance: 0,
			variants: [{ begin: /([+-]+)?[\d]+_[\d_]+/ }, { begin: hljs.NUMBER_RE }]
		};
		const COMMENTS = hljs.COMMENT();
		COMMENTS.variants = [{
			begin: /;/,
			end: /$/
		}, {
			begin: /#/,
			end: /$/
		}];
		const VARIABLES = {
			className: "variable",
			variants: [{ begin: /\$[\w\d"][\w\d_]*/ }, { begin: /\$\{(.*?)\}/ }]
		};
		const LITERALS = {
			className: "literal",
			begin: /\bon|off|true|false|yes|no\b/
		};
		const STRINGS = {
			className: "string",
			contains: [hljs.BACKSLASH_ESCAPE],
			variants: [
				{
					begin: "'''",
					end: "'''",
					relevance: 10
				},
				{
					begin: "\"\"\"",
					end: "\"\"\"",
					relevance: 10
				},
				{
					begin: "\"",
					end: "\""
				},
				{
					begin: "'",
					end: "'"
				}
			]
		};
		const ARRAY = {
			begin: /\[/,
			end: /\]/,
			contains: [
				COMMENTS,
				LITERALS,
				VARIABLES,
				STRINGS,
				NUMBERS,
				"self"
			],
			relevance: 0
		};
		const ANY_KEY = regex.either(/[A-Za-z0-9_-]+/, /"(\\"|[^"])*"/, /'[^']*'/);
		return {
			name: "TOML, also INI",
			aliases: ["toml"],
			case_insensitive: true,
			illegal: /\S/,
			contains: [
				COMMENTS,
				{
					className: "section",
					begin: /\[+/,
					end: /\]+/
				},
				{
					begin: regex.concat(ANY_KEY, "(\\s*\\.\\s*", ANY_KEY, ")*", regex.lookahead(/\s*=\s*[^#\s]/)),
					className: "attr",
					starts: {
						end: /$/,
						contains: [
							COMMENTS,
							ARRAY,
							LITERALS,
							VARIABLES,
							STRINGS,
							NUMBERS
						]
					}
				}
			]
		};
	}
	module.exports = ini;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/java.js
var require_java = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var decimalDigits = "[0-9](_*[0-9])*";
	var frac = `\\.(${decimalDigits})`;
	var hexDigits = "[0-9a-fA-F](_*[0-9a-fA-F])*";
	var NUMERIC = {
		className: "number",
		variants: [
			{ begin: `(\\b(${decimalDigits})((${frac})|\\.)?|(${frac}))[eE][+-]?(${decimalDigits})[fFdD]?\\b` },
			{ begin: `\\b(${decimalDigits})((${frac})[fFdD]?\\b|\\.([fFdD]\\b)?)` },
			{ begin: `(${frac})[fFdD]?\\b` },
			{ begin: `\\b(${decimalDigits})[fFdD]\\b` },
			{ begin: `\\b0[xX]((${hexDigits})\\.?|(${hexDigits})?\\.(${hexDigits}))[pP][+-]?(${decimalDigits})[fFdD]?\\b` },
			{ begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b" },
			{ begin: `\\b0[xX](${hexDigits})[lL]?\\b` },
			{ begin: "\\b0(_*[0-7])*[lL]?\\b" },
			{ begin: "\\b0[bB][01](_*[01])*[lL]?\\b" }
		],
		relevance: 0
	};
	/**
	* Allows recursive regex expressions to a given depth
	*
	* ie: recurRegex("(abc~~~)", /~~~/g, 2) becomes:
	* (abc(abc(abc)))
	*
	* @param {string} re
	* @param {RegExp} substitution (should be a g mode regex)
	* @param {number} depth
	* @returns {string}``
	*/
	function recurRegex(re, substitution, depth) {
		if (depth === -1) return "";
		return re.replace(substitution, (_) => {
			return recurRegex(re, substitution, depth - 1);
		});
	}
	/** @type LanguageFn */
	function java(hljs) {
		const regex = hljs.regex;
		const JAVA_IDENT_RE = "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*";
		const ARRAY_BRACKETS_OPTIONAL_RE = "(?:(?:\\s*\\[\\s*])+)?";
		const TYPE_ARG_RE = "(?:\\?(?:\\s+(?:extends|super)\\s+[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*<@@@>(?:(?:\\s*\\[\\s*])+)?)?|[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*<@@@>(?:(?:\\s*\\[\\s*])+)?)";
		const TYPE_ARGS_OPTIONAL_RE = recurRegex("(?:\\s*<\\s*" + TYPE_ARG_RE + "(?:\\s*,\\s*" + TYPE_ARG_RE + ")*\\s*>)?", /<@@@>/g, 2);
		const KEYWORDS = {
			keyword: [
				"synchronized",
				"abstract",
				"private",
				"var",
				"static",
				"if",
				"const ",
				"for",
				"while",
				"strictfp",
				"finally",
				"protected",
				"import",
				"native",
				"final",
				"void",
				"enum",
				"else",
				"break",
				"transient",
				"catch",
				"instanceof",
				"volatile",
				"case",
				"assert",
				"package",
				"default",
				"public",
				"try",
				"switch",
				"continue",
				"throws",
				"protected",
				"public",
				"private",
				"module",
				"requires",
				"exports",
				"do",
				"sealed",
				"yield",
				"permits",
				"goto",
				"when"
			],
			literal: [
				"false",
				"true",
				"null"
			],
			type: [
				"char",
				"boolean",
				"long",
				"float",
				"int",
				"byte",
				"short",
				"double"
			],
			built_in: ["super", "this"]
		};
		const ANNOTATION = {
			className: "meta",
			begin: "@" + JAVA_IDENT_RE,
			contains: [{
				begin: /\(/,
				end: /\)/,
				contains: ["self"]
			}]
		};
		const PARAMS = {
			className: "params",
			begin: /\(/,
			end: /\)/,
			keywords: KEYWORDS,
			relevance: 0,
			contains: [hljs.C_BLOCK_COMMENT_MODE],
			endsParent: true
		};
		return {
			name: "Java",
			aliases: ["jsp"],
			keywords: KEYWORDS,
			illegal: /<\/|#/,
			contains: [
				hljs.COMMENT("/\\*\\*", "\\*/", {
					relevance: 0,
					contains: [{
						begin: /\w+@/,
						relevance: 0
					}, {
						className: "doctag",
						begin: "@[A-Za-z]+"
					}]
				}),
				{
					begin: /import java\.[a-z]+\./,
					keywords: "import",
					relevance: 2
				},
				hljs.C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE,
				{
					begin: /"""/,
					end: /"""/,
					className: "string",
					contains: [hljs.BACKSLASH_ESCAPE]
				},
				hljs.APOS_STRING_MODE,
				hljs.QUOTE_STRING_MODE,
				{
					match: [
						/\b(?:class|interface|enum|extends|implements|new)/,
						/\s+/,
						JAVA_IDENT_RE
					],
					className: {
						1: "keyword",
						3: "title.class"
					}
				},
				{
					match: /non-sealed/,
					scope: "keyword"
				},
				{
					beginKeywords: "new throw return else yield assert",
					relevance: 0
				},
				{
					begin: [
						JAVA_IDENT_RE,
						regex.concat(TYPE_ARGS_OPTIONAL_RE, ARRAY_BRACKETS_OPTIONAL_RE, /\s+/),
						JAVA_IDENT_RE,
						ARRAY_BRACKETS_OPTIONAL_RE,
						/\s*/,
						/=(?!=)/
					],
					className: {
						1: "type",
						3: "variable",
						6: "operator"
					}
				},
				{
					begin: [
						/record/,
						/\s+/,
						JAVA_IDENT_RE
					],
					className: {
						1: "keyword",
						3: "title.class"
					},
					contains: [
						PARAMS,
						hljs.C_LINE_COMMENT_MODE,
						hljs.C_BLOCK_COMMENT_MODE
					]
				},
				{
					begin: [
						JAVA_IDENT_RE,
						regex.concat(TYPE_ARGS_OPTIONAL_RE, ARRAY_BRACKETS_OPTIONAL_RE, /\s+/),
						JAVA_IDENT_RE,
						/\s*(?=\()/
					],
					className: {
						1: "type",
						3: "title.function"
					},
					keywords: KEYWORDS,
					contains: [
						{
							className: "params",
							begin: /\(/,
							end: /\)/,
							keywords: KEYWORDS,
							relevance: 0,
							contains: [
								ANNOTATION,
								hljs.APOS_STRING_MODE,
								hljs.QUOTE_STRING_MODE,
								NUMERIC,
								hljs.C_BLOCK_COMMENT_MODE
							]
						},
						hljs.C_LINE_COMMENT_MODE,
						hljs.C_BLOCK_COMMENT_MODE
					]
				},
				NUMERIC,
				ANNOTATION
			]
		};
	}
	module.exports = java;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/javascript.js
var require_javascript = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const IDENT_RE = "[A-Za-z$_][0-9A-Za-z$_]*";
	const KEYWORDS = [
		"as",
		"in",
		"of",
		"if",
		"for",
		"while",
		"finally",
		"var",
		"new",
		"function",
		"do",
		"return",
		"void",
		"else",
		"break",
		"catch",
		"instanceof",
		"with",
		"throw",
		"case",
		"default",
		"try",
		"switch",
		"continue",
		"typeof",
		"delete",
		"let",
		"yield",
		"const",
		"class",
		"debugger",
		"async",
		"await",
		"static",
		"import",
		"from",
		"export",
		"extends",
		"using"
	];
	const LITERALS = [
		"true",
		"false",
		"null",
		"undefined",
		"NaN",
		"Infinity"
	];
	const TYPES = [
		"Object",
		"Function",
		"Boolean",
		"Symbol",
		"Math",
		"Date",
		"Number",
		"BigInt",
		"String",
		"RegExp",
		"Array",
		"Float32Array",
		"Float64Array",
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Int32Array",
		"Uint16Array",
		"Uint32Array",
		"BigInt64Array",
		"BigUint64Array",
		"Set",
		"Map",
		"WeakSet",
		"WeakMap",
		"ArrayBuffer",
		"SharedArrayBuffer",
		"Atomics",
		"DataView",
		"JSON",
		"Promise",
		"Generator",
		"GeneratorFunction",
		"AsyncFunction",
		"Reflect",
		"Proxy",
		"Intl",
		"WebAssembly"
	];
	const ERROR_TYPES = [
		"Error",
		"EvalError",
		"InternalError",
		"RangeError",
		"ReferenceError",
		"SyntaxError",
		"TypeError",
		"URIError"
	];
	const BUILT_IN_GLOBALS = [
		"setInterval",
		"setTimeout",
		"clearInterval",
		"clearTimeout",
		"require",
		"exports",
		"eval",
		"isFinite",
		"isNaN",
		"parseFloat",
		"parseInt",
		"decodeURI",
		"decodeURIComponent",
		"encodeURI",
		"encodeURIComponent",
		"escape",
		"unescape"
	];
	const BUILT_IN_VARIABLES = [
		"arguments",
		"this",
		"super",
		"console",
		"window",
		"document",
		"localStorage",
		"sessionStorage",
		"module",
		"self",
		"global"
	];
	const BUILT_INS = [].concat(BUILT_IN_GLOBALS, TYPES, ERROR_TYPES);
	/** @type LanguageFn */
	function javascript(hljs) {
		const regex = hljs.regex;
		/**
		* Takes a string like "<Booger" and checks to see
		* if we can find a matching "</Booger" later in the
		* content.
		* @param {RegExpMatchArray} match
		* @param {{after:number}} param1
		*/
		const hasClosingTag = (match, { after }) => {
			const tag = "</" + match[0].slice(1);
			return match.input.indexOf(tag, after) !== -1;
		};
		const IDENT_RE$1 = IDENT_RE;
		const FRAGMENT = {
			begin: "<>",
			end: "</>"
		};
		const XML_SELF_CLOSING = /<[A-Za-z0-9\\._:-]+\s*\/>/;
		const XML_TAG = {
			begin: /<[A-Za-z0-9\\._:-]+/,
			end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
			/**
			* @param {RegExpMatchArray} match
			* @param {CallbackResponse} response
			*/
			isTrulyOpeningTag: (match, response) => {
				const afterMatchIndex = match[0].length + match.index;
				const nextChar = match.input[afterMatchIndex];
				if (nextChar === "<" || nextChar === ",") {
					response.ignoreMatch();
					return;
				}
				if (nextChar === ">") {
					if (!hasClosingTag(match, { after: afterMatchIndex })) response.ignoreMatch();
				}
				let m;
				const afterMatch = match.input.substring(afterMatchIndex);
				if (m = afterMatch.match(/^\s*=/)) {
					response.ignoreMatch();
					return;
				}
				if (m = afterMatch.match(/^\s+extends\s+/)) {
					if (m.index === 0) {
						response.ignoreMatch();
						return;
					}
				}
			}
		};
		const KEYWORDS$1 = {
			$pattern: IDENT_RE,
			keyword: KEYWORDS,
			literal: LITERALS,
			built_in: BUILT_INS,
			"variable.language": BUILT_IN_VARIABLES
		};
		const decimalDigits = "[0-9](_?[0-9])*";
		const frac = `\\.(${decimalDigits})`;
		const decimalInteger = `0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`;
		const NUMBER = {
			className: "number",
			variants: [
				{ begin: `(\\b(${decimalInteger})((${frac})|\\.)?|(${frac}))[eE][+-]?(${decimalDigits})\\b` },
				{ begin: `\\b(${decimalInteger})\\b((${frac})\\b|\\.)?|(${frac})\\b` },
				{ begin: `\\b(0|[1-9](_?[0-9])*)n\\b` },
				{ begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b" },
				{ begin: "\\b0[bB][0-1](_?[0-1])*n?\\b" },
				{ begin: "\\b0[oO][0-7](_?[0-7])*n?\\b" },
				{ begin: "\\b0[0-7]+n?\\b" }
			],
			relevance: 0
		};
		const SUBST = {
			className: "subst",
			begin: "\\$\\{",
			end: "\\}",
			keywords: KEYWORDS$1,
			contains: []
		};
		const HTML_TEMPLATE = {
			begin: ".?html`",
			end: "",
			starts: {
				end: "`",
				returnEnd: false,
				contains: [hljs.BACKSLASH_ESCAPE, SUBST],
				subLanguage: "xml"
			}
		};
		const CSS_TEMPLATE = {
			begin: ".?css`",
			end: "",
			starts: {
				end: "`",
				returnEnd: false,
				contains: [hljs.BACKSLASH_ESCAPE, SUBST],
				subLanguage: "css"
			}
		};
		const GRAPHQL_TEMPLATE = {
			begin: ".?gql`",
			end: "",
			starts: {
				end: "`",
				returnEnd: false,
				contains: [hljs.BACKSLASH_ESCAPE, SUBST],
				subLanguage: "graphql"
			}
		};
		const TEMPLATE_STRING = {
			className: "string",
			begin: "`",
			end: "`",
			contains: [hljs.BACKSLASH_ESCAPE, SUBST]
		};
		const COMMENT = {
			className: "comment",
			variants: [
				hljs.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
					relevance: 0,
					contains: [{
						begin: "(?=@[A-Za-z]+)",
						relevance: 0,
						contains: [
							{
								className: "doctag",
								begin: "@[A-Za-z]+"
							},
							{
								className: "type",
								begin: "\\{",
								end: "\\}",
								excludeEnd: true,
								excludeBegin: true,
								relevance: 0
							},
							{
								className: "variable",
								begin: IDENT_RE$1 + "(?=\\s*(-)|$)",
								endsParent: true,
								relevance: 0
							},
							{
								begin: /(?=[^\n])\s/,
								relevance: 0
							}
						]
					}]
				}),
				hljs.C_BLOCK_COMMENT_MODE,
				hljs.C_LINE_COMMENT_MODE
			]
		};
		const SUBST_INTERNALS = [
			hljs.APOS_STRING_MODE,
			hljs.QUOTE_STRING_MODE,
			HTML_TEMPLATE,
			CSS_TEMPLATE,
			GRAPHQL_TEMPLATE,
			TEMPLATE_STRING,
			{ match: /\$\d+/ },
			NUMBER
		];
		SUBST.contains = SUBST_INTERNALS.concat({
			begin: /\{/,
			end: /\}/,
			keywords: KEYWORDS$1,
			contains: ["self"].concat(SUBST_INTERNALS)
		});
		const SUBST_AND_COMMENTS = [].concat(COMMENT, SUBST.contains);
		const PARAMS_CONTAINS = SUBST_AND_COMMENTS.concat([{
			begin: /(\s*)\(/,
			end: /\)/,
			keywords: KEYWORDS$1,
			contains: ["self"].concat(SUBST_AND_COMMENTS)
		}]);
		const PARAMS = {
			className: "params",
			begin: /(\s*)\(/,
			end: /\)/,
			excludeBegin: true,
			excludeEnd: true,
			keywords: KEYWORDS$1,
			contains: PARAMS_CONTAINS
		};
		const CLASS_OR_EXTENDS = { variants: [{
			match: [
				/class/,
				/\s+/,
				IDENT_RE$1,
				/\s+/,
				/extends/,
				/\s+/,
				regex.concat(IDENT_RE$1, "(", regex.concat(/\./, IDENT_RE$1), ")*")
			],
			scope: {
				1: "keyword",
				3: "title.class",
				5: "keyword",
				7: "title.class.inherited"
			}
		}, {
			match: [
				/class/,
				/\s+/,
				IDENT_RE$1
			],
			scope: {
				1: "keyword",
				3: "title.class"
			}
		}] };
		const CLASS_REFERENCE = {
			relevance: 0,
			match: regex.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
			className: "title.class",
			keywords: { _: [...TYPES, ...ERROR_TYPES] }
		};
		const USE_STRICT = {
			label: "use_strict",
			className: "meta",
			relevance: 10,
			begin: /^\s*['"]use (strict|asm)['"]/
		};
		const FUNCTION_DEFINITION = {
			variants: [{ match: [
				/function/,
				/\s+/,
				IDENT_RE$1,
				/(?=\s*\()/
			] }, { match: [/function/, /\s*(?=\()/] }],
			className: {
				1: "keyword",
				3: "title.function"
			},
			label: "func.def",
			contains: [PARAMS],
			illegal: /%/
		};
		const UPPER_CASE_CONSTANT = {
			relevance: 0,
			match: /\b[A-Z][A-Z_0-9]+\b/,
			className: "variable.constant"
		};
		function noneOf(list) {
			return regex.concat("(?!", list.join("|"), ")");
		}
		const FUNCTION_CALL = {
			match: regex.concat(/\b/, noneOf([
				...BUILT_IN_GLOBALS,
				"super",
				"import",
				"await"
			].map((x) => `${x}\\s*\\(`)), IDENT_RE$1, regex.lookahead(/\s*\(/)),
			className: "title.function",
			relevance: 0
		};
		const PROPERTY_ACCESS = {
			begin: regex.concat(/\./, regex.lookahead(regex.concat(IDENT_RE$1, /(?![0-9A-Za-z$_(])/))),
			end: IDENT_RE$1,
			excludeBegin: true,
			keywords: "prototype",
			className: "property",
			relevance: 0
		};
		const GETTER_OR_SETTER = {
			match: [
				/get|set/,
				/\s+/,
				IDENT_RE$1,
				/(?=\()/
			],
			className: {
				1: "keyword",
				3: "title.function"
			},
			contains: [{ begin: /\(\)/ }, PARAMS]
		};
		const FUNC_LEAD_IN_RE = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + hljs.UNDERSCORE_IDENT_RE + ")\\s*=>";
		const FUNCTION_VARIABLE = {
			match: [
				/const|var|let/,
				/\s+/,
				IDENT_RE$1,
				/\s*/,
				/=\s*/,
				/(async\s*)?/,
				regex.lookahead(FUNC_LEAD_IN_RE)
			],
			keywords: "async",
			className: {
				1: "keyword",
				3: "title.function"
			},
			contains: [PARAMS]
		};
		return {
			name: "JavaScript",
			aliases: [
				"js",
				"jsx",
				"mjs",
				"cjs"
			],
			keywords: KEYWORDS$1,
			exports: {
				PARAMS_CONTAINS,
				CLASS_REFERENCE
			},
			illegal: /#(?![$_A-Za-z])/,
			contains: [
				hljs.SHEBANG({
					label: "shebang",
					binary: "node",
					relevance: 5
				}),
				USE_STRICT,
				hljs.APOS_STRING_MODE,
				hljs.QUOTE_STRING_MODE,
				HTML_TEMPLATE,
				CSS_TEMPLATE,
				GRAPHQL_TEMPLATE,
				TEMPLATE_STRING,
				COMMENT,
				{ match: /\$\d+/ },
				NUMBER,
				CLASS_REFERENCE,
				{
					scope: "attr",
					match: IDENT_RE$1 + regex.lookahead(":"),
					relevance: 0
				},
				FUNCTION_VARIABLE,
				{
					begin: "(" + hljs.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
					keywords: "return throw case",
					relevance: 0,
					contains: [
						COMMENT,
						hljs.REGEXP_MODE,
						{
							className: "function",
							begin: FUNC_LEAD_IN_RE,
							returnBegin: true,
							end: "\\s*=>",
							contains: [{
								className: "params",
								variants: [
									{
										begin: hljs.UNDERSCORE_IDENT_RE,
										relevance: 0
									},
									{
										className: null,
										begin: /\(\s*\)/,
										skip: true
									},
									{
										begin: /(\s*)\(/,
										end: /\)/,
										excludeBegin: true,
										excludeEnd: true,
										keywords: KEYWORDS$1,
										contains: PARAMS_CONTAINS
									}
								]
							}]
						},
						{
							begin: /,/,
							relevance: 0
						},
						{
							match: /\s+/,
							relevance: 0
						},
						{
							variants: [
								{
									begin: FRAGMENT.begin,
									end: FRAGMENT.end
								},
								{ match: XML_SELF_CLOSING },
								{
									begin: XML_TAG.begin,
									"on:begin": XML_TAG.isTrulyOpeningTag,
									end: XML_TAG.end
								}
							],
							subLanguage: "xml",
							contains: [{
								begin: XML_TAG.begin,
								end: XML_TAG.end,
								skip: true,
								contains: ["self"]
							}]
						}
					]
				},
				FUNCTION_DEFINITION,
				{ beginKeywords: "while if switch catch for" },
				{
					begin: "\\b(?!function)" + hljs.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
					returnBegin: true,
					label: "func.def",
					contains: [PARAMS, hljs.inherit(hljs.TITLE_MODE, {
						begin: IDENT_RE$1,
						className: "title.function"
					})]
				},
				{
					match: /\.\.\./,
					relevance: 0
				},
				PROPERTY_ACCESS,
				{
					match: "\\$" + IDENT_RE$1,
					relevance: 0
				},
				{
					match: [/\bconstructor(?=\s*\()/],
					className: { 1: "title.function" },
					contains: [PARAMS]
				},
				FUNCTION_CALL,
				UPPER_CASE_CONSTANT,
				CLASS_OR_EXTENDS,
				GETTER_OR_SETTER,
				{ match: /\$[(.]/ }
			]
		};
	}
	module.exports = javascript;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/json.js
var require_json = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const EXTENDED_NUMBER_MODE = {
		scope: "number",
		match: "([-+]?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)|NaN|[-+]?Infinity",
		relevance: 0
	};
	function json(hljs) {
		const ATTRIBUTE = {
			className: "attr",
			begin: /(("(\\.|[^\\"\r\n])*")|('(\\.|[^\\'\r\n])*'))(?=\s*:)/,
			relevance: 1.01
		};
		const PUNCTUATION = {
			match: /[{}[\],:]/,
			className: "punctuation",
			relevance: 0
		};
		const LITERALS = [
			"true",
			"false",
			"null"
		];
		const LITERALS_MODE = {
			scope: "literal",
			beginKeywords: LITERALS.join(" ")
		};
		return {
			name: "JSON",
			aliases: ["jsonc", "json5"],
			keywords: { literal: LITERALS },
			contains: [
				ATTRIBUTE,
				PUNCTUATION,
				hljs.APOS_STRING_MODE,
				hljs.QUOTE_STRING_MODE,
				LITERALS_MODE,
				EXTENDED_NUMBER_MODE,
				hljs.C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE
			],
			illegal: "\\S"
		};
	}
	module.exports = json;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/kotlin.js
var require_kotlin = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var decimalDigits = "[0-9](_*[0-9])*";
	var frac = `\\.(${decimalDigits})`;
	var hexDigits = "[0-9a-fA-F](_*[0-9a-fA-F])*";
	var NUMERIC = {
		className: "number",
		variants: [
			{ begin: `(\\b(${decimalDigits})((${frac})|\\.)?|(${frac}))[eE][+-]?(${decimalDigits})[fFdD]?\\b` },
			{ begin: `\\b(${decimalDigits})((${frac})[fFdD]?\\b|\\.([fFdD]\\b)?)` },
			{ begin: `(${frac})[fFdD]?\\b` },
			{ begin: `\\b(${decimalDigits})[fFdD]\\b` },
			{ begin: `\\b0[xX]((${hexDigits})\\.?|(${hexDigits})?\\.(${hexDigits}))[pP][+-]?(${decimalDigits})[fFdD]?\\b` },
			{ begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b" },
			{ begin: `\\b0[xX](${hexDigits})[lL]?\\b` },
			{ begin: "\\b0(_*[0-7])*[lL]?\\b" },
			{ begin: "\\b0[bB][01](_*[01])*[lL]?\\b" }
		],
		relevance: 0
	};
	function kotlin(hljs) {
		const KEYWORDS = {
			keyword: "abstract as val var vararg get set class object open private protected public noinline crossinline dynamic final enum if else do while for when throw try catch finally import package is in fun override companion reified inline lateinit init interface annotation data sealed internal infix operator out by constructor super tailrec where const inner suspend typealias external expect actual",
			built_in: "Byte Short Char Int Long Boolean Float Double Void Unit Nothing",
			literal: "true false null"
		};
		const KEYWORDS_WITH_LABEL = {
			className: "keyword",
			begin: /\b(break|continue|return|this)\b/,
			starts: { contains: [{
				className: "symbol",
				begin: /@\w+/
			}] }
		};
		const LABEL = {
			className: "symbol",
			begin: hljs.UNDERSCORE_IDENT_RE + "@"
		};
		const SUBST = {
			className: "subst",
			begin: /\$\{/,
			end: /\}/,
			contains: [hljs.C_NUMBER_MODE]
		};
		const VARIABLE = {
			className: "variable",
			begin: "\\$" + hljs.UNDERSCORE_IDENT_RE
		};
		const STRING = {
			className: "string",
			variants: [
				{
					begin: "\"\"\"",
					end: "\"\"\"(?=[^\"])",
					contains: [VARIABLE, SUBST]
				},
				{
					begin: "'",
					end: "'",
					illegal: /\n/,
					contains: [hljs.BACKSLASH_ESCAPE]
				},
				{
					begin: "\"",
					end: "\"",
					illegal: /\n/,
					contains: [
						hljs.BACKSLASH_ESCAPE,
						VARIABLE,
						SUBST
					]
				}
			]
		};
		SUBST.contains.push(STRING);
		const ANNOTATION_USE_SITE = {
			className: "meta",
			begin: "@(?:file|property|field|get|set|receiver|param|setparam|delegate)\\s*:(?:\\s*" + hljs.UNDERSCORE_IDENT_RE + ")?"
		};
		const ANNOTATION = {
			className: "meta",
			begin: "@" + hljs.UNDERSCORE_IDENT_RE,
			contains: [{
				begin: /\(/,
				end: /\)/,
				contains: [hljs.inherit(STRING, { className: "string" }), "self"]
			}]
		};
		const KOTLIN_NUMBER_MODE = NUMERIC;
		const KOTLIN_NESTED_COMMENT = hljs.COMMENT("/\\*", "\\*/", { contains: [hljs.C_BLOCK_COMMENT_MODE] });
		const KOTLIN_PAREN_TYPE = { variants: [{
			className: "type",
			begin: hljs.UNDERSCORE_IDENT_RE
		}, {
			begin: /\(/,
			end: /\)/,
			contains: []
		}] };
		const KOTLIN_PAREN_TYPE2 = KOTLIN_PAREN_TYPE;
		KOTLIN_PAREN_TYPE2.variants[1].contains = [KOTLIN_PAREN_TYPE];
		KOTLIN_PAREN_TYPE.variants[1].contains = [KOTLIN_PAREN_TYPE2];
		return {
			name: "Kotlin",
			aliases: [
				"kt",
				"kts",
				"ktm",
				"ktx"
			],
			keywords: KEYWORDS,
			contains: [
				hljs.COMMENT("/\\*\\*", "\\*/", {
					relevance: 0,
					contains: [{
						className: "doctag",
						begin: "@[A-Za-z]+"
					}]
				}),
				hljs.C_LINE_COMMENT_MODE,
				KOTLIN_NESTED_COMMENT,
				KEYWORDS_WITH_LABEL,
				LABEL,
				ANNOTATION_USE_SITE,
				ANNOTATION,
				{
					className: "function",
					beginKeywords: "fun",
					end: "[(]|$",
					returnBegin: true,
					excludeEnd: true,
					keywords: KEYWORDS,
					relevance: 5,
					contains: [
						{
							begin: hljs.UNDERSCORE_IDENT_RE + "\\s*\\(",
							returnBegin: true,
							relevance: 0,
							contains: [hljs.UNDERSCORE_TITLE_MODE]
						},
						{
							className: "type",
							begin: /</,
							end: />/,
							keywords: "reified",
							relevance: 0
						},
						{
							className: "params",
							begin: /\(/,
							end: /\)/,
							endsParent: true,
							keywords: KEYWORDS,
							relevance: 0,
							contains: [
								{
									begin: /:/,
									end: /[=,\/]/,
									endsWithParent: true,
									contains: [
										KOTLIN_PAREN_TYPE,
										hljs.C_LINE_COMMENT_MODE,
										KOTLIN_NESTED_COMMENT
									],
									relevance: 0
								},
								hljs.C_LINE_COMMENT_MODE,
								KOTLIN_NESTED_COMMENT,
								ANNOTATION_USE_SITE,
								ANNOTATION,
								STRING,
								hljs.C_NUMBER_MODE
							]
						},
						KOTLIN_NESTED_COMMENT
					]
				},
				{
					begin: [
						/class|interface|trait/,
						/\s+/,
						hljs.UNDERSCORE_IDENT_RE
					],
					beginScope: { 3: "title.class" },
					keywords: "class interface trait",
					end: /[:\{(]|$/,
					excludeEnd: true,
					illegal: "extends implements",
					contains: [
						{ beginKeywords: "public protected internal private constructor" },
						hljs.UNDERSCORE_TITLE_MODE,
						{
							className: "type",
							begin: /</,
							end: />/,
							excludeBegin: true,
							excludeEnd: true,
							relevance: 0
						},
						{
							className: "type",
							begin: /[,:]\s*/,
							end: /[<\(,){\s]|$/,
							excludeBegin: true,
							returnEnd: true
						},
						ANNOTATION_USE_SITE,
						ANNOTATION
					]
				},
				STRING,
				{
					className: "meta",
					begin: "^#!/usr/bin/env",
					end: "$",
					illegal: "\n"
				},
				KOTLIN_NUMBER_MODE
			]
		};
	}
	module.exports = kotlin;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/less.js
var require_less = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const MODES = (hljs) => {
		return {
			IMPORTANT: {
				scope: "meta",
				begin: "!important"
			},
			BLOCK_COMMENT: hljs.C_BLOCK_COMMENT_MODE,
			HEXCOLOR: {
				scope: "number",
				begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/
			},
			UNICODE_RANGE: {
				scope: "number",
				begin: /\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,5}(-[0-9A-Fa-f][0-9A-Fa-f]{0,5})?/
			},
			FUNCTION_DISPATCH: {
				className: "built_in",
				begin: /[\w-]+(?=\()/
			},
			ATTRIBUTE_SELECTOR_MODE: {
				scope: "selector-attr",
				begin: /\[/,
				end: /\]/,
				illegal: "$",
				contains: [hljs.APOS_STRING_MODE, hljs.QUOTE_STRING_MODE]
			},
			CSS_NUMBER_MODE: {
				scope: "number",
				begin: hljs.NUMBER_RE + "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
				relevance: 0
			},
			CSS_VARIABLE: {
				className: "attr",
				begin: /--[A-Za-z_][A-Za-z0-9_-]*/
			}
		};
	};
	const HTML_TAGS = [
		"a",
		"abbr",
		"address",
		"article",
		"aside",
		"audio",
		"b",
		"blockquote",
		"body",
		"button",
		"canvas",
		"caption",
		"cite",
		"code",
		"dd",
		"del",
		"details",
		"dfn",
		"div",
		"dl",
		"dt",
		"em",
		"fieldset",
		"figcaption",
		"figure",
		"footer",
		"form",
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6",
		"header",
		"hgroup",
		"html",
		"i",
		"iframe",
		"img",
		"input",
		"ins",
		"kbd",
		"label",
		"legend",
		"li",
		"main",
		"mark",
		"menu",
		"nav",
		"object",
		"ol",
		"optgroup",
		"option",
		"p",
		"picture",
		"q",
		"quote",
		"samp",
		"section",
		"select",
		"source",
		"span",
		"strong",
		"summary",
		"sup",
		"table",
		"tbody",
		"td",
		"textarea",
		"tfoot",
		"th",
		"thead",
		"time",
		"tr",
		"ul",
		"var",
		"video"
	];
	const SVG_TAGS = [
		"defs",
		"g",
		"marker",
		"mask",
		"pattern",
		"svg",
		"switch",
		"symbol",
		"feBlend",
		"feColorMatrix",
		"feComponentTransfer",
		"feComposite",
		"feConvolveMatrix",
		"feDiffuseLighting",
		"feDisplacementMap",
		"feFlood",
		"feGaussianBlur",
		"feImage",
		"feMerge",
		"feMorphology",
		"feOffset",
		"feSpecularLighting",
		"feTile",
		"feTurbulence",
		"linearGradient",
		"radialGradient",
		"stop",
		"circle",
		"ellipse",
		"image",
		"line",
		"path",
		"polygon",
		"polyline",
		"rect",
		"text",
		"use",
		"textPath",
		"tspan",
		"foreignObject",
		"clipPath"
	];
	const TAGS = [...HTML_TAGS, ...SVG_TAGS];
	const MEDIA_FEATURES = [
		"any-hover",
		"any-pointer",
		"aspect-ratio",
		"color",
		"color-gamut",
		"color-index",
		"device-aspect-ratio",
		"device-height",
		"device-width",
		"display-mode",
		"forced-colors",
		"grid",
		"height",
		"hover",
		"inverted-colors",
		"monochrome",
		"orientation",
		"overflow-block",
		"overflow-inline",
		"pointer",
		"prefers-color-scheme",
		"prefers-contrast",
		"prefers-reduced-motion",
		"prefers-reduced-transparency",
		"resolution",
		"scan",
		"scripting",
		"update",
		"width",
		"min-width",
		"max-width",
		"min-height",
		"max-height"
	].sort().reverse();
	const PSEUDO_CLASSES = [
		"active",
		"any-link",
		"blank",
		"checked",
		"current",
		"default",
		"defined",
		"dir",
		"disabled",
		"drop",
		"empty",
		"enabled",
		"first",
		"first-child",
		"first-of-type",
		"fullscreen",
		"future",
		"focus",
		"focus-visible",
		"focus-within",
		"has",
		"host",
		"host-context",
		"hover",
		"indeterminate",
		"in-range",
		"invalid",
		"is",
		"lang",
		"last-child",
		"last-of-type",
		"left",
		"link",
		"local-link",
		"not",
		"nth-child",
		"nth-col",
		"nth-last-child",
		"nth-last-col",
		"nth-last-of-type",
		"nth-of-type",
		"only-child",
		"only-of-type",
		"optional",
		"out-of-range",
		"past",
		"placeholder-shown",
		"read-only",
		"read-write",
		"required",
		"right",
		"root",
		"scope",
		"target",
		"target-within",
		"user-invalid",
		"valid",
		"visited",
		"where"
	].sort().reverse();
	const PSEUDO_ELEMENTS = [
		"after",
		"backdrop",
		"before",
		"cue",
		"cue-region",
		"first-letter",
		"first-line",
		"grammar-error",
		"marker",
		"part",
		"placeholder",
		"selection",
		"slotted",
		"spelling-error"
	].sort().reverse();
	const ATTRIBUTES = [
		"accent-color",
		"align-content",
		"align-items",
		"align-self",
		"alignment-baseline",
		"all",
		"anchor-name",
		"animation",
		"animation-composition",
		"animation-delay",
		"animation-direction",
		"animation-duration",
		"animation-fill-mode",
		"animation-iteration-count",
		"animation-name",
		"animation-play-state",
		"animation-range",
		"animation-range-end",
		"animation-range-start",
		"animation-timeline",
		"animation-timing-function",
		"appearance",
		"aspect-ratio",
		"backdrop-filter",
		"backface-visibility",
		"background",
		"background-attachment",
		"background-blend-mode",
		"background-clip",
		"background-color",
		"background-image",
		"background-origin",
		"background-position",
		"background-position-x",
		"background-position-y",
		"background-repeat",
		"background-size",
		"baseline-shift",
		"block-size",
		"border",
		"border-block",
		"border-block-color",
		"border-block-end",
		"border-block-end-color",
		"border-block-end-style",
		"border-block-end-width",
		"border-block-start",
		"border-block-start-color",
		"border-block-start-style",
		"border-block-start-width",
		"border-block-style",
		"border-block-width",
		"border-bottom",
		"border-bottom-color",
		"border-bottom-left-radius",
		"border-bottom-right-radius",
		"border-bottom-style",
		"border-bottom-width",
		"border-collapse",
		"border-color",
		"border-end-end-radius",
		"border-end-start-radius",
		"border-image",
		"border-image-outset",
		"border-image-repeat",
		"border-image-slice",
		"border-image-source",
		"border-image-width",
		"border-inline",
		"border-inline-color",
		"border-inline-end",
		"border-inline-end-color",
		"border-inline-end-style",
		"border-inline-end-width",
		"border-inline-start",
		"border-inline-start-color",
		"border-inline-start-style",
		"border-inline-start-width",
		"border-inline-style",
		"border-inline-width",
		"border-left",
		"border-left-color",
		"border-left-style",
		"border-left-width",
		"border-radius",
		"border-right",
		"border-right-color",
		"border-right-style",
		"border-right-width",
		"border-spacing",
		"border-start-end-radius",
		"border-start-start-radius",
		"border-style",
		"border-top",
		"border-top-color",
		"border-top-left-radius",
		"border-top-right-radius",
		"border-top-style",
		"border-top-width",
		"border-width",
		"bottom",
		"box-align",
		"box-decoration-break",
		"box-direction",
		"box-flex",
		"box-flex-group",
		"box-lines",
		"box-ordinal-group",
		"box-orient",
		"box-pack",
		"box-shadow",
		"box-sizing",
		"break-after",
		"break-before",
		"break-inside",
		"caption-side",
		"caret-color",
		"clear",
		"clip",
		"clip-path",
		"clip-rule",
		"color",
		"color-interpolation",
		"color-interpolation-filters",
		"color-profile",
		"color-rendering",
		"color-scheme",
		"column-count",
		"column-fill",
		"column-gap",
		"column-rule",
		"column-rule-color",
		"column-rule-style",
		"column-rule-width",
		"column-span",
		"column-width",
		"columns",
		"contain",
		"contain-intrinsic-block-size",
		"contain-intrinsic-height",
		"contain-intrinsic-inline-size",
		"contain-intrinsic-size",
		"contain-intrinsic-width",
		"container",
		"container-name",
		"container-type",
		"content",
		"content-visibility",
		"corner-bottom-left-shape",
		"corner-bottom-right-shape",
		"corner-shape",
		"corner-top-left-shape",
		"corner-top-right-shape",
		"counter-increment",
		"counter-reset",
		"counter-set",
		"cue",
		"cue-after",
		"cue-before",
		"cursor",
		"cx",
		"cy",
		"direction",
		"display",
		"dominant-baseline",
		"empty-cells",
		"enable-background",
		"field-sizing",
		"fill",
		"fill-opacity",
		"fill-rule",
		"filter",
		"flex",
		"flex-basis",
		"flex-direction",
		"flex-flow",
		"flex-grow",
		"flex-shrink",
		"flex-wrap",
		"float",
		"flood-color",
		"flood-opacity",
		"flow",
		"font",
		"font-display",
		"font-family",
		"font-feature-settings",
		"font-kerning",
		"font-language-override",
		"font-optical-sizing",
		"font-palette",
		"font-size",
		"font-size-adjust",
		"font-smooth",
		"font-smoothing",
		"font-stretch",
		"font-style",
		"font-synthesis",
		"font-synthesis-position",
		"font-synthesis-small-caps",
		"font-synthesis-style",
		"font-synthesis-weight",
		"font-variant",
		"font-variant-alternates",
		"font-variant-caps",
		"font-variant-east-asian",
		"font-variant-emoji",
		"font-variant-ligatures",
		"font-variant-numeric",
		"font-variant-position",
		"font-variation-settings",
		"font-weight",
		"forced-color-adjust",
		"gap",
		"glyph-orientation-horizontal",
		"glyph-orientation-vertical",
		"grid",
		"grid-area",
		"grid-auto-columns",
		"grid-auto-flow",
		"grid-auto-rows",
		"grid-column",
		"grid-column-end",
		"grid-column-start",
		"grid-gap",
		"grid-row",
		"grid-row-end",
		"grid-row-start",
		"grid-template",
		"grid-template-areas",
		"grid-template-columns",
		"grid-template-rows",
		"hanging-punctuation",
		"height",
		"hyphenate-character",
		"hyphenate-limit-chars",
		"hyphens",
		"icon",
		"image-orientation",
		"image-rendering",
		"image-resolution",
		"ime-mode",
		"initial-letter",
		"initial-letter-align",
		"inline-size",
		"inset",
		"inset-area",
		"inset-block",
		"inset-block-end",
		"inset-block-start",
		"inset-inline",
		"inset-inline-end",
		"inset-inline-start",
		"isolation",
		"justify-content",
		"justify-items",
		"justify-self",
		"kerning",
		"left",
		"letter-spacing",
		"lighting-color",
		"line-break",
		"line-height",
		"line-height-step",
		"list-style",
		"list-style-image",
		"list-style-position",
		"list-style-type",
		"margin",
		"margin-block",
		"margin-block-end",
		"margin-block-start",
		"margin-bottom",
		"margin-inline",
		"margin-inline-end",
		"margin-inline-start",
		"margin-left",
		"margin-right",
		"margin-top",
		"margin-trim",
		"marker",
		"marker-end",
		"marker-mid",
		"marker-start",
		"marks",
		"mask",
		"mask-border",
		"mask-border-mode",
		"mask-border-outset",
		"mask-border-repeat",
		"mask-border-slice",
		"mask-border-source",
		"mask-border-width",
		"mask-clip",
		"mask-composite",
		"mask-image",
		"mask-mode",
		"mask-origin",
		"mask-position",
		"mask-repeat",
		"mask-size",
		"mask-type",
		"masonry-auto-flow",
		"math-depth",
		"math-shift",
		"math-style",
		"max-block-size",
		"max-height",
		"max-inline-size",
		"max-width",
		"min-block-size",
		"min-height",
		"min-inline-size",
		"min-width",
		"mix-blend-mode",
		"nav-down",
		"nav-index",
		"nav-left",
		"nav-right",
		"nav-up",
		"none",
		"normal",
		"object-fit",
		"object-position",
		"offset",
		"offset-anchor",
		"offset-distance",
		"offset-path",
		"offset-position",
		"offset-rotate",
		"opacity",
		"order",
		"orphans",
		"outline",
		"outline-color",
		"outline-offset",
		"outline-style",
		"outline-width",
		"overflow",
		"overflow-anchor",
		"overflow-block",
		"overflow-clip-margin",
		"overflow-inline",
		"overflow-wrap",
		"overflow-x",
		"overflow-y",
		"overlay",
		"overscroll-behavior",
		"overscroll-behavior-block",
		"overscroll-behavior-inline",
		"overscroll-behavior-x",
		"overscroll-behavior-y",
		"padding",
		"padding-block",
		"padding-block-end",
		"padding-block-start",
		"padding-bottom",
		"padding-inline",
		"padding-inline-end",
		"padding-inline-start",
		"padding-left",
		"padding-right",
		"padding-top",
		"page",
		"page-break-after",
		"page-break-before",
		"page-break-inside",
		"paint-order",
		"pause",
		"pause-after",
		"pause-before",
		"perspective",
		"perspective-origin",
		"place-content",
		"place-items",
		"place-self",
		"pointer-events",
		"position",
		"position-anchor",
		"position-visibility",
		"print-color-adjust",
		"quotes",
		"r",
		"resize",
		"rest",
		"rest-after",
		"rest-before",
		"right",
		"rotate",
		"row-gap",
		"ruby-align",
		"ruby-position",
		"scale",
		"scroll-behavior",
		"scroll-margin",
		"scroll-margin-block",
		"scroll-margin-block-end",
		"scroll-margin-block-start",
		"scroll-margin-bottom",
		"scroll-margin-inline",
		"scroll-margin-inline-end",
		"scroll-margin-inline-start",
		"scroll-margin-left",
		"scroll-margin-right",
		"scroll-margin-top",
		"scroll-padding",
		"scroll-padding-block",
		"scroll-padding-block-end",
		"scroll-padding-block-start",
		"scroll-padding-bottom",
		"scroll-padding-inline",
		"scroll-padding-inline-end",
		"scroll-padding-inline-start",
		"scroll-padding-left",
		"scroll-padding-right",
		"scroll-padding-top",
		"scroll-snap-align",
		"scroll-snap-stop",
		"scroll-snap-type",
		"scroll-timeline",
		"scroll-timeline-axis",
		"scroll-timeline-name",
		"scrollbar-color",
		"scrollbar-gutter",
		"scrollbar-width",
		"shape-image-threshold",
		"shape-margin",
		"shape-outside",
		"shape-rendering",
		"speak",
		"speak-as",
		"src",
		"stop-color",
		"stop-opacity",
		"stroke",
		"stroke-dasharray",
		"stroke-dashoffset",
		"stroke-linecap",
		"stroke-linejoin",
		"stroke-miterlimit",
		"stroke-opacity",
		"stroke-width",
		"tab-size",
		"table-layout",
		"text-align",
		"text-align-all",
		"text-align-last",
		"text-anchor",
		"text-combine-upright",
		"text-decoration",
		"text-decoration-color",
		"text-decoration-line",
		"text-decoration-skip",
		"text-decoration-skip-ink",
		"text-decoration-style",
		"text-decoration-thickness",
		"text-emphasis",
		"text-emphasis-color",
		"text-emphasis-position",
		"text-emphasis-style",
		"text-indent",
		"text-justify",
		"text-orientation",
		"text-overflow",
		"text-rendering",
		"text-shadow",
		"text-size-adjust",
		"text-transform",
		"text-underline-offset",
		"text-underline-position",
		"text-wrap",
		"text-wrap-mode",
		"text-wrap-style",
		"timeline-scope",
		"top",
		"touch-action",
		"transform",
		"transform-box",
		"transform-origin",
		"transform-style",
		"transition",
		"transition-behavior",
		"transition-delay",
		"transition-duration",
		"transition-property",
		"transition-timing-function",
		"translate",
		"unicode-bidi",
		"unicode-range",
		"user-modify",
		"user-select",
		"vector-effect",
		"vertical-align",
		"view-timeline",
		"view-timeline-axis",
		"view-timeline-inset",
		"view-timeline-name",
		"view-transition-name",
		"visibility",
		"voice-balance",
		"voice-duration",
		"voice-family",
		"voice-pitch",
		"voice-range",
		"voice-rate",
		"voice-stress",
		"voice-volume",
		"white-space",
		"white-space-collapse",
		"widows",
		"width",
		"will-change",
		"word-break",
		"word-spacing",
		"word-wrap",
		"writing-mode",
		"x",
		"y",
		"z-index",
		"zoom"
	].sort().reverse();
	const PSEUDO_SELECTORS = PSEUDO_CLASSES.concat(PSEUDO_ELEMENTS).sort().reverse();
	/** @type LanguageFn */
	function less(hljs) {
		const modes = MODES(hljs);
		const PSEUDO_SELECTORS$1 = PSEUDO_SELECTORS;
		const AT_MODIFIERS = "and or not only";
		const INTERP_IDENT_RE = "([\\w-]+|@\\{[\\w-]+\\})";
		const RULES = [];
		const VALUE_MODES = [];
		const STRING_MODE = function(c) {
			return {
				className: "string",
				begin: "~?" + c + ".*?" + c
			};
		};
		const IDENT_MODE = function(name, begin, relevance) {
			return {
				className: name,
				begin,
				relevance
			};
		};
		const AT_KEYWORDS = {
			$pattern: /[a-z-]+/,
			keyword: AT_MODIFIERS,
			attribute: MEDIA_FEATURES.join(" ")
		};
		const PARENS_MODE = {
			begin: "\\(",
			end: "\\)",
			contains: VALUE_MODES,
			keywords: AT_KEYWORDS,
			relevance: 0
		};
		VALUE_MODES.push(hljs.C_LINE_COMMENT_MODE, hljs.C_BLOCK_COMMENT_MODE, STRING_MODE("'"), STRING_MODE("\""), modes.CSS_NUMBER_MODE, {
			begin: "(url|data-uri)\\(",
			starts: {
				className: "string",
				end: "[\\)\\n]",
				excludeEnd: true
			}
		}, modes.UNICODE_RANGE, modes.HEXCOLOR, PARENS_MODE, IDENT_MODE("variable", "@@?[\\w-]+", 10), IDENT_MODE("variable", "@\\{[\\w-]+\\}"), IDENT_MODE("built_in", "~?`[^`]*?`"), {
			className: "attribute",
			begin: "[\\w-]+\\s*:",
			end: ":",
			returnBegin: true,
			excludeEnd: true
		}, modes.IMPORTANT, { beginKeywords: "and not" }, modes.FUNCTION_DISPATCH);
		const VALUE_WITH_RULESETS = VALUE_MODES.concat({
			begin: /\{/,
			end: /\}/,
			contains: RULES
		});
		const MIXIN_GUARD_MODE = {
			beginKeywords: "when",
			endsWithParent: true,
			contains: [{ beginKeywords: "and not" }].concat(VALUE_MODES)
		};
		const RULE_MODE = {
			begin: INTERP_IDENT_RE + "\\s*:",
			returnBegin: true,
			end: /[;}]/,
			relevance: 0,
			contains: [
				{ begin: /-(webkit|moz|ms|o)-/ },
				modes.CSS_VARIABLE,
				{
					className: "attribute",
					begin: "\\b(" + ATTRIBUTES.join("|") + ")\\b",
					end: /(?=:)/,
					starts: {
						endsWithParent: true,
						illegal: "[<=$]",
						relevance: 0,
						contains: VALUE_MODES
					}
				}
			]
		};
		const AT_RULE_MODE = {
			className: "keyword",
			begin: "@(import|media|charset|font-face|(-[a-z]+-)?keyframes|supports|document|namespace|page|viewport|host)\\b",
			starts: {
				end: "[;{}]",
				keywords: AT_KEYWORDS,
				returnEnd: true,
				contains: VALUE_MODES,
				relevance: 0
			}
		};
		const VAR_RULE_MODE = {
			className: "variable",
			variants: [{
				begin: "@[\\w-]+\\s*:",
				relevance: 15
			}, { begin: "@[\\w-]+" }],
			starts: {
				end: "[;}]",
				returnEnd: true,
				contains: VALUE_WITH_RULESETS
			}
		};
		const SELECTOR_MODE = {
			variants: [{
				begin: "[\\.#:&\\[>]",
				end: "[;{}]"
			}, {
				begin: INTERP_IDENT_RE,
				end: /\{/
			}],
			returnBegin: true,
			returnEnd: true,
			illegal: "[<='$\"]",
			relevance: 0,
			contains: [
				hljs.C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE,
				MIXIN_GUARD_MODE,
				IDENT_MODE("keyword", "all\\b"),
				IDENT_MODE("variable", "@\\{[\\w-]+\\}"),
				{
					begin: "\\b(" + TAGS.join("|") + ")\\b",
					className: "selector-tag"
				},
				modes.CSS_NUMBER_MODE,
				IDENT_MODE("selector-tag", INTERP_IDENT_RE, 0),
				IDENT_MODE("selector-id", "#" + INTERP_IDENT_RE),
				IDENT_MODE("selector-class", "\\." + INTERP_IDENT_RE, 0),
				IDENT_MODE("selector-tag", "&", 0),
				modes.ATTRIBUTE_SELECTOR_MODE,
				{
					className: "selector-pseudo",
					begin: ":(" + PSEUDO_CLASSES.join("|") + ")"
				},
				{
					className: "selector-pseudo",
					begin: ":(:)?(" + PSEUDO_ELEMENTS.join("|") + ")"
				},
				{
					begin: /\(/,
					end: /\)/,
					relevance: 0,
					contains: VALUE_WITH_RULESETS
				},
				{ begin: "!important" },
				modes.FUNCTION_DISPATCH
			]
		};
		const PSEUDO_SELECTOR_MODE = {
			begin: `[\\w-]+:(:)?(${PSEUDO_SELECTORS$1.join("|")})`,
			returnBegin: true,
			contains: [SELECTOR_MODE]
		};
		RULES.push(hljs.C_LINE_COMMENT_MODE, hljs.C_BLOCK_COMMENT_MODE, AT_RULE_MODE, VAR_RULE_MODE, PSEUDO_SELECTOR_MODE, RULE_MODE, SELECTOR_MODE, MIXIN_GUARD_MODE, modes.FUNCTION_DISPATCH);
		return {
			name: "Less",
			case_insensitive: true,
			illegal: "[=>'/<($\"]",
			contains: RULES
		};
	}
	module.exports = less;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/lua.js
var require_lua = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function lua(hljs) {
		const OPENING_LONG_BRACKET = "\\[=*\\[";
		const CLOSING_LONG_BRACKET = "\\]=*\\]";
		const LONG_BRACKETS = {
			begin: OPENING_LONG_BRACKET,
			end: CLOSING_LONG_BRACKET,
			contains: ["self"]
		};
		const COMMENTS = [hljs.COMMENT("--(?!\\[=*\\[)", "$"), hljs.COMMENT("--\\[=*\\[", CLOSING_LONG_BRACKET, {
			contains: [LONG_BRACKETS],
			relevance: 10
		})];
		return {
			name: "Lua",
			aliases: ["pluto"],
			keywords: {
				$pattern: hljs.UNDERSCORE_IDENT_RE,
				literal: "true false nil",
				keyword: "and break do else elseif end for goto if in local global not or repeat return then until while",
				built_in: "_G _ENV _VERSION __index __newindex __mode __call __metatable __tostring __len __gc __add __sub __mul __div __mod __pow __concat __unm __eq __lt __le assert collectgarbage dofile error getfenv getmetatable ipairs load loadfile loadstring module next pairs pcall print rawequal rawget rawset require select setfenv setmetatable tonumber tostring type unpack xpcall arg self coroutine resume yield status wrap create running debug getupvalue debug sethook getmetatable gethook setmetatable setlocal traceback setfenv getinfo setupvalue getlocal getregistry getfenv io lines write close flush open output type read stderr stdin input stdout popen tmpfile math log max acos huge ldexp pi cos tanh pow deg tan cosh sinh random randomseed frexp ceil floor rad abs sqrt modf asin min mod fmod log10 atan2 exp sin atan os exit setlocale date getenv difftime remove time clock tmpname rename execute package preload loadlib loaded loaders cpath config path seeall string sub upper len gfind rep find match char dump gmatch reverse byte format gsub lower table setn insert getn foreachi maxn foreach concat sort remove"
			},
			contains: COMMENTS.concat([
				{
					className: "function",
					beginKeywords: "function",
					end: "\\)",
					contains: [hljs.inherit(hljs.TITLE_MODE, { begin: "([_a-zA-Z]\\w*\\.)*([_a-zA-Z]\\w*:)?[_a-zA-Z]\\w*" }), {
						className: "params",
						begin: "\\(",
						endsWithParent: true,
						contains: COMMENTS
					}].concat(COMMENTS)
				},
				hljs.C_NUMBER_MODE,
				hljs.APOS_STRING_MODE,
				hljs.QUOTE_STRING_MODE,
				{
					className: "string",
					begin: OPENING_LONG_BRACKET,
					end: CLOSING_LONG_BRACKET,
					contains: [LONG_BRACKETS],
					relevance: 5
				}
			])
		};
	}
	module.exports = lua;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/makefile.js
var require_makefile = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function makefile(hljs) {
		const VARIABLE = {
			className: "variable",
			variants: [{
				begin: "\\$\\(" + hljs.UNDERSCORE_IDENT_RE + "\\)",
				contains: [hljs.BACKSLASH_ESCAPE]
			}, { begin: /\$[@%<?\^\+\*]/ }]
		};
		const QUOTE_STRING = {
			className: "string",
			begin: /"/,
			end: /"/,
			contains: [hljs.BACKSLASH_ESCAPE, VARIABLE]
		};
		const FUNC = {
			className: "variable",
			begin: /\$\([\w-]+\s/,
			end: /\)/,
			keywords: { built_in: "subst patsubst strip findstring filter filter-out sort word wordlist firstword lastword dir notdir suffix basename addsuffix addprefix join wildcard realpath abspath error warning shell origin flavor foreach if or and call eval file value" },
			contains: [VARIABLE, QUOTE_STRING]
		};
		const ASSIGNMENT = { begin: "^" + hljs.UNDERSCORE_IDENT_RE + "\\s*(?=[:+?]?=)" };
		const META = {
			className: "meta",
			begin: /^\.PHONY:/,
			end: /$/,
			keywords: {
				$pattern: /[\.\w]+/,
				keyword: ".PHONY"
			}
		};
		const TARGET = {
			className: "section",
			begin: /^[^\s]+:/,
			end: /$/,
			contains: [VARIABLE]
		};
		return {
			name: "Makefile",
			aliases: [
				"mk",
				"mak",
				"make"
			],
			keywords: {
				$pattern: /[\w-]+/,
				keyword: "define endef undefine ifdef ifndef ifeq ifneq else endif include -include sinclude override export unexport private vpath"
			},
			contains: [
				hljs.HASH_COMMENT_MODE,
				VARIABLE,
				QUOTE_STRING,
				FUNC,
				ASSIGNMENT,
				META,
				TARGET
			]
		};
	}
	module.exports = makefile;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/perl.js
var require_perl = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function perl(hljs) {
		const regex = hljs.regex;
		const KEYWORDS = [
			"abs",
			"accept",
			"alarm",
			"and",
			"atan2",
			"bind",
			"binmode",
			"bless",
			"break",
			"caller",
			"chdir",
			"chmod",
			"chomp",
			"chop",
			"chown",
			"chr",
			"chroot",
			"class",
			"close",
			"closedir",
			"connect",
			"continue",
			"cos",
			"crypt",
			"dbmclose",
			"dbmopen",
			"defined",
			"delete",
			"die",
			"do",
			"dump",
			"each",
			"else",
			"elsif",
			"endgrent",
			"endhostent",
			"endnetent",
			"endprotoent",
			"endpwent",
			"endservent",
			"eof",
			"eval",
			"exec",
			"exists",
			"exit",
			"exp",
			"fcntl",
			"field",
			"fileno",
			"flock",
			"for",
			"foreach",
			"fork",
			"format",
			"formline",
			"getc",
			"getgrent",
			"getgrgid",
			"getgrnam",
			"gethostbyaddr",
			"gethostbyname",
			"gethostent",
			"getlogin",
			"getnetbyaddr",
			"getnetbyname",
			"getnetent",
			"getpeername",
			"getpgrp",
			"getpriority",
			"getprotobyname",
			"getprotobynumber",
			"getprotoent",
			"getpwent",
			"getpwnam",
			"getpwuid",
			"getservbyname",
			"getservbyport",
			"getservent",
			"getsockname",
			"getsockopt",
			"given",
			"glob",
			"gmtime",
			"goto",
			"grep",
			"gt",
			"hex",
			"if",
			"index",
			"int",
			"ioctl",
			"join",
			"keys",
			"kill",
			"last",
			"lc",
			"lcfirst",
			"length",
			"link",
			"listen",
			"local",
			"localtime",
			"log",
			"lstat",
			"lt",
			"ma",
			"map",
			"method",
			"mkdir",
			"msgctl",
			"msgget",
			"msgrcv",
			"msgsnd",
			"my",
			"ne",
			"next",
			"no",
			"not",
			"oct",
			"open",
			"opendir",
			"or",
			"ord",
			"our",
			"pack",
			"package",
			"pipe",
			"pop",
			"pos",
			"print",
			"printf",
			"prototype",
			"push",
			"q|0",
			"qq",
			"quotemeta",
			"qw",
			"qx",
			"rand",
			"read",
			"readdir",
			"readline",
			"readlink",
			"readpipe",
			"recv",
			"redo",
			"ref",
			"rename",
			"require",
			"reset",
			"return",
			"reverse",
			"rewinddir",
			"rindex",
			"rmdir",
			"say",
			"scalar",
			"seek",
			"seekdir",
			"select",
			"semctl",
			"semget",
			"semop",
			"send",
			"setgrent",
			"sethostent",
			"setnetent",
			"setpgrp",
			"setpriority",
			"setprotoent",
			"setpwent",
			"setservent",
			"setsockopt",
			"shift",
			"shmctl",
			"shmget",
			"shmread",
			"shmwrite",
			"shutdown",
			"sin",
			"sleep",
			"socket",
			"socketpair",
			"sort",
			"splice",
			"split",
			"sprintf",
			"sqrt",
			"srand",
			"stat",
			"state",
			"study",
			"sub",
			"substr",
			"symlink",
			"syscall",
			"sysopen",
			"sysread",
			"sysseek",
			"system",
			"syswrite",
			"tell",
			"telldir",
			"tie",
			"tied",
			"time",
			"times",
			"tr",
			"truncate",
			"uc",
			"ucfirst",
			"umask",
			"undef",
			"unless",
			"unlink",
			"unpack",
			"unshift",
			"untie",
			"until",
			"use",
			"utime",
			"values",
			"vec",
			"wait",
			"waitpid",
			"wantarray",
			"warn",
			"when",
			"while",
			"write",
			"x|0",
			"xor",
			"y|0"
		];
		const REGEX_MODIFIERS = /[dualxmsipngr]{0,12}/;
		const PERL_KEYWORDS = {
			$pattern: /[\w.]+/,
			keyword: KEYWORDS.join(" ")
		};
		const SUBST = {
			className: "subst",
			begin: "[$@]\\{",
			end: "\\}",
			keywords: PERL_KEYWORDS
		};
		const METHOD = {
			begin: /->\{/,
			end: /\}/
		};
		const ATTR = {
			scope: "attr",
			match: /\s+:\s*\w+(\s*\(.*?\))?/
		};
		const VAR = {
			scope: "variable",
			variants: [
				{ begin: /\$\d/ },
				{ begin: regex.concat(/[$%@](?!")(\^\w\b|#\w+(::\w+)*|\{\w+\}|\w+(::\w*)*)/, `(?![A-Za-z])(?![@$%])`) },
				{
					begin: /[$%@](?!")[^\s\w{=]|\$=/,
					relevance: 0
				}
			],
			contains: [ATTR]
		};
		const NUMBER = {
			className: "number",
			variants: [
				{ match: /0?\.[0-9][0-9_]+\b/ },
				{ match: /\bv?(0|[1-9][0-9_]*(\.[0-9_]+)?|[1-9][0-9_]*)\b/ },
				{ match: /\b0[0-7][0-7_]*\b/ },
				{ match: /\b0x[0-9a-fA-F][0-9a-fA-F_]*\b/ },
				{ match: /\b0b[0-1][0-1_]*\b/ }
			],
			relevance: 0
		};
		const STRING_CONTAINS = [
			hljs.BACKSLASH_ESCAPE,
			SUBST,
			VAR
		];
		const REGEX_DELIMS = [
			/!/,
			/\//,
			/\|/,
			/\?/,
			/'/,
			/"/,
			/#/
		];
		/**
		* @param {string|RegExp} prefix
		* @param {string|RegExp} open
		* @param {string|RegExp} close
		*/
		const PAIRED_DOUBLE_RE = (prefix, open, close = "\\1") => {
			const middle = close === "\\1" ? close : regex.concat(close, open);
			return regex.concat(regex.concat("(?:", prefix, ")"), open, /(?:\\.|[^\\\/])*?/, middle, /(?:\\.|[^\\\/])*?/, close, REGEX_MODIFIERS);
		};
		/**
		* @param {string|RegExp} prefix
		* @param {string|RegExp} open
		* @param {string|RegExp} close
		*/
		const PAIRED_RE = (prefix, open, close) => {
			return regex.concat(regex.concat("(?:", prefix, ")"), open, /(?:\\.|[^\\\/])*?/, close, REGEX_MODIFIERS);
		};
		const PERL_DEFAULT_CONTAINS = [
			VAR,
			hljs.HASH_COMMENT_MODE,
			hljs.COMMENT(/^=\w/, /=cut/, { endsWithParent: true }),
			METHOD,
			{
				className: "string",
				contains: STRING_CONTAINS,
				variants: [
					{
						begin: "q[qwxr]?\\s*\\(",
						end: "\\)",
						relevance: 5
					},
					{
						begin: "q[qwxr]?\\s*\\[",
						end: "\\]",
						relevance: 5
					},
					{
						begin: "q[qwxr]?\\s*\\{",
						end: "\\}",
						relevance: 5
					},
					{
						begin: "q[qwxr]?\\s*\\|",
						end: "\\|",
						relevance: 5
					},
					{
						begin: "q[qwxr]?\\s*<",
						end: ">",
						relevance: 5
					},
					{
						begin: "qw\\s+q",
						end: "q",
						relevance: 5
					},
					{
						begin: "'",
						end: "'",
						contains: [hljs.BACKSLASH_ESCAPE]
					},
					{
						begin: "\"",
						end: "\""
					},
					{
						begin: "`",
						end: "`",
						contains: [hljs.BACKSLASH_ESCAPE]
					},
					{
						begin: /\{\w+\}/,
						relevance: 0
					},
					{
						begin: "-?\\w+\\s*=>",
						relevance: 0
					}
				]
			},
			NUMBER,
			{
				begin: "(\\/\\/|" + hljs.RE_STARTERS_RE + "|\\b(split|return|print|reverse|grep)\\b)\\s*",
				keywords: "split return print reverse grep",
				relevance: 0,
				contains: [
					hljs.HASH_COMMENT_MODE,
					{
						className: "regexp",
						variants: [
							{ begin: PAIRED_DOUBLE_RE("s|tr|y", regex.either(...REGEX_DELIMS, { capture: true })) },
							{ begin: PAIRED_DOUBLE_RE("s|tr|y", "\\(", "\\)") },
							{ begin: PAIRED_DOUBLE_RE("s|tr|y", "\\[", "\\]") },
							{ begin: PAIRED_DOUBLE_RE("s|tr|y", "\\{", "\\}") }
						],
						relevance: 2
					},
					{
						className: "regexp",
						variants: [
							{
								begin: /(m|qr)\/\//,
								relevance: 0
							},
							{ begin: PAIRED_RE("(?:m|qr)?", /\//, /\//) },
							{ begin: PAIRED_RE("m|qr", regex.either(...REGEX_DELIMS, { capture: true }), /\1/) },
							{ begin: PAIRED_RE("m|qr", /\(/, /\)/) },
							{ begin: PAIRED_RE("m|qr", /\[/, /\]/) },
							{ begin: PAIRED_RE("m|qr", /\{/, /\}/) }
						]
					}
				]
			},
			{
				className: "function",
				beginKeywords: "sub method",
				end: "(\\s*\\(.*?\\))?[;{]",
				excludeEnd: true,
				relevance: 5,
				contains: [hljs.TITLE_MODE, ATTR]
			},
			{
				className: "class",
				beginKeywords: "class",
				end: "[;{]",
				excludeEnd: true,
				relevance: 5,
				contains: [
					hljs.TITLE_MODE,
					ATTR,
					NUMBER
				]
			},
			{
				begin: "-\\w\\b",
				relevance: 0
			},
			{
				begin: "^__DATA__$",
				end: "^__END__$",
				subLanguage: "mojolicious",
				contains: [{
					begin: "^@@.*",
					end: "$",
					className: "comment"
				}]
			}
		];
		SUBST.contains = PERL_DEFAULT_CONTAINS;
		METHOD.contains = PERL_DEFAULT_CONTAINS;
		return {
			name: "Perl",
			aliases: ["pl", "pm"],
			keywords: PERL_KEYWORDS,
			contains: PERL_DEFAULT_CONTAINS
		};
	}
	module.exports = perl;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/objectivec.js
var require_objectivec = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function objectivec(hljs) {
		const API_CLASS = {
			className: "built_in",
			begin: "\\b(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)\\w+"
		};
		const IDENTIFIER_RE = /[a-zA-Z@][a-zA-Z0-9_]*/;
		const KEYWORDS = {
			"variable.language": ["this", "super"],
			$pattern: IDENTIFIER_RE,
			keyword: [
				"while",
				"export",
				"sizeof",
				"typedef",
				"const",
				"struct",
				"for",
				"union",
				"volatile",
				"static",
				"mutable",
				"if",
				"do",
				"return",
				"goto",
				"enum",
				"else",
				"break",
				"extern",
				"asm",
				"case",
				"default",
				"register",
				"explicit",
				"typename",
				"switch",
				"continue",
				"inline",
				"readonly",
				"assign",
				"readwrite",
				"self",
				"@synchronized",
				"id",
				"typeof",
				"nonatomic",
				"IBOutlet",
				"IBAction",
				"strong",
				"weak",
				"copy",
				"in",
				"out",
				"inout",
				"bycopy",
				"byref",
				"oneway",
				"__strong",
				"__weak",
				"__block",
				"__autoreleasing",
				"@private",
				"@protected",
				"@public",
				"@try",
				"@property",
				"@end",
				"@throw",
				"@catch",
				"@finally",
				"@autoreleasepool",
				"@synthesize",
				"@dynamic",
				"@selector",
				"@optional",
				"@required",
				"@encode",
				"@package",
				"@import",
				"@defs",
				"@compatibility_alias",
				"__bridge",
				"__bridge_transfer",
				"__bridge_retained",
				"__bridge_retain",
				"__covariant",
				"__contravariant",
				"__kindof",
				"_Nonnull",
				"_Nullable",
				"_Null_unspecified",
				"__FUNCTION__",
				"__PRETTY_FUNCTION__",
				"__attribute__",
				"getter",
				"setter",
				"retain",
				"unsafe_unretained",
				"nonnull",
				"nullable",
				"null_unspecified",
				"null_resettable",
				"class",
				"instancetype",
				"NS_DESIGNATED_INITIALIZER",
				"NS_UNAVAILABLE",
				"NS_REQUIRES_SUPER",
				"NS_RETURNS_INNER_POINTER",
				"NS_INLINE",
				"NS_AVAILABLE",
				"NS_DEPRECATED",
				"NS_ENUM",
				"NS_OPTIONS",
				"NS_SWIFT_UNAVAILABLE",
				"NS_ASSUME_NONNULL_BEGIN",
				"NS_ASSUME_NONNULL_END",
				"NS_REFINED_FOR_SWIFT",
				"NS_SWIFT_NAME",
				"NS_SWIFT_NOTHROW",
				"NS_DURING",
				"NS_HANDLER",
				"NS_ENDHANDLER",
				"NS_VALUERETURN",
				"NS_VOIDRETURN"
			],
			literal: [
				"false",
				"true",
				"FALSE",
				"TRUE",
				"nil",
				"YES",
				"NO",
				"NULL"
			],
			built_in: [
				"dispatch_once_t",
				"dispatch_queue_t",
				"dispatch_sync",
				"dispatch_async",
				"dispatch_once"
			],
			type: [
				"int",
				"float",
				"char",
				"unsigned",
				"signed",
				"short",
				"long",
				"double",
				"wchar_t",
				"unichar",
				"void",
				"bool",
				"BOOL",
				"id|0",
				"_Bool"
			]
		};
		const CLASS_KEYWORDS = {
			$pattern: IDENTIFIER_RE,
			keyword: [
				"@interface",
				"@class",
				"@protocol",
				"@implementation"
			]
		};
		return {
			name: "Objective-C",
			aliases: [
				"mm",
				"objc",
				"obj-c",
				"obj-c++",
				"objective-c++"
			],
			keywords: KEYWORDS,
			illegal: "</",
			contains: [
				API_CLASS,
				hljs.C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE,
				hljs.C_NUMBER_MODE,
				hljs.QUOTE_STRING_MODE,
				hljs.APOS_STRING_MODE,
				{
					className: "string",
					variants: [{
						begin: "@\"",
						end: "\"",
						illegal: "\\n",
						contains: [hljs.BACKSLASH_ESCAPE]
					}]
				},
				{
					className: "meta",
					begin: /#\s*[a-z]+\b/,
					end: /$/,
					keywords: { keyword: "if else elif endif define undef warning error line pragma ifdef ifndef include" },
					contains: [
						{
							begin: /\\\n/,
							relevance: 0
						},
						hljs.inherit(hljs.QUOTE_STRING_MODE, { className: "string" }),
						{
							className: "string",
							begin: /<.*?>/,
							end: /$/,
							illegal: "\\n"
						},
						hljs.C_LINE_COMMENT_MODE,
						hljs.C_BLOCK_COMMENT_MODE
					]
				},
				{
					className: "class",
					begin: "(" + CLASS_KEYWORDS.keyword.join("|") + ")\\b",
					end: /(\{|$)/,
					excludeEnd: true,
					keywords: CLASS_KEYWORDS,
					contains: [hljs.UNDERSCORE_TITLE_MODE]
				},
				{
					begin: "\\." + hljs.UNDERSCORE_IDENT_RE,
					relevance: 0
				}
			]
		};
	}
	module.exports = objectivec;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/php.js
var require_php = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* @param {HLJSApi} hljs
	* @returns {LanguageDetail}
	* */
	function php(hljs) {
		const regex = hljs.regex;
		const NOT_PERL_ETC = /(?![A-Za-z0-9])(?![$])/;
		const IDENT_RE = regex.concat(/[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*/, NOT_PERL_ETC);
		const PASCAL_CASE_CLASS_NAME_RE = regex.concat(/(\\?[A-Z][a-z0-9_\x7f-\xff]+|\\?[A-Z]+(?=[A-Z][a-z0-9_\x7f-\xff])){1,}/, NOT_PERL_ETC);
		const UPCASE_NAME_RE = regex.concat(/[A-Z]+/, NOT_PERL_ETC);
		const VARIABLE = {
			scope: "variable",
			match: "\\$+" + IDENT_RE
		};
		const PREPROCESSOR = {
			scope: "meta",
			variants: [
				{
					begin: /<\?php/,
					relevance: 10
				},
				{ begin: /<\?=/ },
				{
					begin: /<\?/,
					relevance: .1
				},
				{ begin: /\?>/ }
			]
		};
		const SUBST = {
			scope: "subst",
			variants: [{ begin: /\$\w+/ }, {
				begin: /\{\$/,
				end: /\}/
			}]
		};
		const SINGLE_QUOTED = hljs.inherit(hljs.APOS_STRING_MODE, { illegal: null });
		const DOUBLE_QUOTED = hljs.inherit(hljs.QUOTE_STRING_MODE, {
			illegal: null,
			contains: hljs.QUOTE_STRING_MODE.contains.concat(SUBST)
		});
		const HEREDOC = {
			begin: /<<<[ \t]*(?:(\w+)|"(\w+)")\n/,
			end: /[ \t]*(\w+)\b/,
			contains: hljs.QUOTE_STRING_MODE.contains.concat(SUBST),
			"on:begin": (m, resp) => {
				resp.data._beginMatch = m[1] || m[2];
			},
			"on:end": (m, resp) => {
				if (resp.data._beginMatch !== m[1]) resp.ignoreMatch();
			}
		};
		const NOWDOC = hljs.END_SAME_AS_BEGIN({
			begin: /<<<[ \t]*'(\w+)'\n/,
			end: /[ \t]*(\w+)\b/
		});
		const WHITESPACE = "[ 	\n]";
		const STRING = {
			scope: "string",
			variants: [
				DOUBLE_QUOTED,
				SINGLE_QUOTED,
				HEREDOC,
				NOWDOC
			]
		};
		const NUMBER = {
			scope: "number",
			variants: [
				{ begin: `\\b0[bB][01]+(?:_[01]+)*\\b` },
				{ begin: `\\b0[oO][0-7]+(?:_[0-7]+)*\\b` },
				{ begin: `\\b0[xX][\\da-fA-F]+(?:_[\\da-fA-F]+)*\\b` },
				{ begin: `(?:\\b\\d+(?:_\\d+)*(\\.(?:\\d+(?:_\\d+)*))?|\\B\\.\\d+)(?:[eE][+-]?\\d+)?` }
			],
			relevance: 0
		};
		const LITERALS = [
			"false",
			"null",
			"true"
		];
		const KWS = [
			"__CLASS__",
			"__DIR__",
			"__FILE__",
			"__FUNCTION__",
			"__COMPILER_HALT_OFFSET__",
			"__LINE__",
			"__METHOD__",
			"__NAMESPACE__",
			"__TRAIT__",
			"die",
			"echo",
			"exit",
			"include",
			"include_once",
			"print",
			"require",
			"require_once",
			"array",
			"abstract",
			"and",
			"as",
			"binary",
			"bool",
			"boolean",
			"break",
			"callable",
			"case",
			"catch",
			"class",
			"clone",
			"const",
			"continue",
			"declare",
			"default",
			"do",
			"double",
			"else",
			"elseif",
			"empty",
			"enddeclare",
			"endfor",
			"endforeach",
			"endif",
			"endswitch",
			"endwhile",
			"enum",
			"eval",
			"extends",
			"final",
			"finally",
			"float",
			"for",
			"foreach",
			"from",
			"global",
			"goto",
			"if",
			"implements",
			"instanceof",
			"insteadof",
			"int",
			"integer",
			"interface",
			"isset",
			"iterable",
			"list",
			"match|0",
			"mixed",
			"new",
			"never",
			"object",
			"or",
			"private",
			"protected",
			"public",
			"readonly",
			"real",
			"return",
			"string",
			"switch",
			"throw",
			"trait",
			"try",
			"unset",
			"use",
			"var",
			"void",
			"while",
			"xor",
			"yield"
		];
		const BUILT_INS = [
			"Error|0",
			"AppendIterator",
			"ArgumentCountError",
			"ArithmeticError",
			"ArrayIterator",
			"ArrayObject",
			"AssertionError",
			"BadFunctionCallException",
			"BadMethodCallException",
			"CachingIterator",
			"CallbackFilterIterator",
			"CompileError",
			"Countable",
			"DirectoryIterator",
			"DivisionByZeroError",
			"DomainException",
			"EmptyIterator",
			"ErrorException",
			"Exception",
			"FilesystemIterator",
			"FilterIterator",
			"GlobIterator",
			"InfiniteIterator",
			"InvalidArgumentException",
			"IteratorIterator",
			"LengthException",
			"LimitIterator",
			"LogicException",
			"MultipleIterator",
			"NoRewindIterator",
			"OutOfBoundsException",
			"OutOfRangeException",
			"OuterIterator",
			"OverflowException",
			"ParentIterator",
			"ParseError",
			"RangeException",
			"RecursiveArrayIterator",
			"RecursiveCachingIterator",
			"RecursiveCallbackFilterIterator",
			"RecursiveDirectoryIterator",
			"RecursiveFilterIterator",
			"RecursiveIterator",
			"RecursiveIteratorIterator",
			"RecursiveRegexIterator",
			"RecursiveTreeIterator",
			"RegexIterator",
			"RuntimeException",
			"SeekableIterator",
			"SplDoublyLinkedList",
			"SplFileInfo",
			"SplFileObject",
			"SplFixedArray",
			"SplHeap",
			"SplMaxHeap",
			"SplMinHeap",
			"SplObjectStorage",
			"SplObserver",
			"SplPriorityQueue",
			"SplQueue",
			"SplStack",
			"SplSubject",
			"SplTempFileObject",
			"TypeError",
			"UnderflowException",
			"UnexpectedValueException",
			"UnhandledMatchError",
			"ArrayAccess",
			"BackedEnum",
			"Closure",
			"Fiber",
			"Generator",
			"Iterator",
			"IteratorAggregate",
			"Serializable",
			"Stringable",
			"Throwable",
			"Traversable",
			"UnitEnum",
			"WeakReference",
			"WeakMap",
			"Directory",
			"__PHP_Incomplete_Class",
			"parent",
			"php_user_filter",
			"self",
			"static",
			"stdClass"
		];
		/** Dual-case keywords
		*
		* ["then","FILE"] =>
		*     ["then", "THEN", "FILE", "file"]
		*
		* @param {string[]} items */
		const dualCase = (items) => {
			/** @type string[] */
			const result = [];
			items.forEach((item) => {
				result.push(item);
				if (item.toLowerCase() === item) result.push(item.toUpperCase());
				else result.push(item.toLowerCase());
			});
			return result;
		};
		const KEYWORDS = {
			keyword: KWS,
			literal: dualCase(LITERALS),
			built_in: BUILT_INS
		};
		/**
		* @param {string[]} items */
		const normalizeKeywords = (items) => {
			return items.map((item) => {
				return item.replace(/\|\d+$/, "");
			});
		};
		const CONSTRUCTOR_CALL = { variants: [{
			match: [
				/new/,
				regex.concat(WHITESPACE, "+"),
				regex.concat("(?!", normalizeKeywords(BUILT_INS).join("\\b|"), "\\b)"),
				PASCAL_CASE_CLASS_NAME_RE
			],
			scope: {
				1: "keyword",
				4: "title.class"
			}
		}] };
		const CONSTANT_REFERENCE = regex.concat(IDENT_RE, "\\b(?!\\()");
		const LEFT_AND_RIGHT_SIDE_OF_DOUBLE_COLON = { variants: [
			{
				match: [regex.concat(/::/, regex.lookahead(/(?!class\b)/)), CONSTANT_REFERENCE],
				scope: { 2: "variable.constant" }
			},
			{
				match: [/::/, /class/],
				scope: { 2: "variable.language" }
			},
			{
				match: [
					PASCAL_CASE_CLASS_NAME_RE,
					regex.concat(/::/, regex.lookahead(/(?!class\b)/)),
					CONSTANT_REFERENCE
				],
				scope: {
					1: "title.class",
					3: "variable.constant"
				}
			},
			{
				match: [PASCAL_CASE_CLASS_NAME_RE, regex.concat("::", regex.lookahead(/(?!class\b)/))],
				scope: { 1: "title.class" }
			},
			{
				match: [
					PASCAL_CASE_CLASS_NAME_RE,
					/::/,
					/class/
				],
				scope: {
					1: "title.class",
					3: "variable.language"
				}
			}
		] };
		const NAMED_ARGUMENT = {
			scope: "attr",
			match: regex.concat(IDENT_RE, regex.lookahead(":"), regex.lookahead(/(?!::)/))
		};
		const PARAMS_MODE = {
			relevance: 0,
			begin: /\(/,
			end: /\)/,
			keywords: KEYWORDS,
			contains: [
				NAMED_ARGUMENT,
				VARIABLE,
				LEFT_AND_RIGHT_SIDE_OF_DOUBLE_COLON,
				hljs.C_BLOCK_COMMENT_MODE,
				hljs.C_LINE_COMMENT_MODE,
				hljs.HASH_COMMENT_MODE,
				STRING,
				NUMBER,
				CONSTRUCTOR_CALL
			]
		};
		const FUNCTION_INVOKE = {
			relevance: 0,
			match: [
				/\b/,
				regex.concat("(?!fn\\b|function\\b|", normalizeKeywords(KWS).join("\\b|"), "|", normalizeKeywords(BUILT_INS).join("\\b|"), "\\b)"),
				IDENT_RE,
				regex.concat(WHITESPACE, "*"),
				regex.lookahead(/(?=\()/)
			],
			scope: { 3: "title.function.invoke" },
			contains: [PARAMS_MODE]
		};
		PARAMS_MODE.contains.push(FUNCTION_INVOKE);
		const ATTRIBUTE_CONTAINS = [
			NAMED_ARGUMENT,
			LEFT_AND_RIGHT_SIDE_OF_DOUBLE_COLON,
			hljs.C_BLOCK_COMMENT_MODE,
			hljs.C_LINE_COMMENT_MODE,
			hljs.HASH_COMMENT_MODE,
			STRING,
			NUMBER,
			CONSTRUCTOR_CALL
		];
		const ATTRIBUTES = {
			begin: regex.concat(/#\[\s*\\?/, regex.either(PASCAL_CASE_CLASS_NAME_RE, UPCASE_NAME_RE)),
			beginScope: "meta",
			end: /]/,
			endScope: "meta",
			keywords: {
				literal: LITERALS,
				keyword: ["new", "array"]
			},
			contains: [
				{
					begin: /\[/,
					end: /]/,
					keywords: {
						literal: LITERALS,
						keyword: ["new", "array"]
					},
					contains: ["self", ...ATTRIBUTE_CONTAINS]
				},
				...ATTRIBUTE_CONTAINS,
				{
					scope: "meta",
					variants: [{ match: PASCAL_CASE_CLASS_NAME_RE }, { match: UPCASE_NAME_RE }]
				}
			]
		};
		return {
			case_insensitive: false,
			keywords: KEYWORDS,
			contains: [
				ATTRIBUTES,
				hljs.HASH_COMMENT_MODE,
				hljs.COMMENT("//", "$"),
				hljs.COMMENT("/\\*", "\\*/", { contains: [{
					scope: "doctag",
					match: "@[A-Za-z]+"
				}] }),
				{
					match: /__halt_compiler\(\);/,
					keywords: "__halt_compiler",
					starts: {
						scope: "comment",
						end: hljs.MATCH_NOTHING_RE,
						contains: [{
							match: /\?>/,
							scope: "meta",
							endsParent: true
						}]
					}
				},
				PREPROCESSOR,
				{
					scope: "variable.language",
					match: /\$this\b/
				},
				VARIABLE,
				FUNCTION_INVOKE,
				LEFT_AND_RIGHT_SIDE_OF_DOUBLE_COLON,
				{
					match: [
						/const/,
						/\s/,
						IDENT_RE
					],
					scope: {
						1: "keyword",
						3: "variable.constant"
					}
				},
				CONSTRUCTOR_CALL,
				{
					scope: "function",
					relevance: 0,
					beginKeywords: "fn function",
					end: /[;{]/,
					excludeEnd: true,
					illegal: "[$%\\[]",
					contains: [
						{ beginKeywords: "use" },
						hljs.UNDERSCORE_TITLE_MODE,
						{
							begin: "=>",
							endsParent: true
						},
						{
							scope: "params",
							begin: "\\(",
							end: "\\)",
							excludeBegin: true,
							excludeEnd: true,
							keywords: KEYWORDS,
							contains: [
								"self",
								ATTRIBUTES,
								VARIABLE,
								LEFT_AND_RIGHT_SIDE_OF_DOUBLE_COLON,
								hljs.C_BLOCK_COMMENT_MODE,
								hljs.C_LINE_COMMENT_MODE,
								hljs.HASH_COMMENT_MODE,
								STRING,
								NUMBER
							]
						}
					]
				},
				{
					scope: "class",
					variants: [{
						beginKeywords: "enum",
						illegal: /[($"]/
					}, {
						beginKeywords: "class interface trait",
						illegal: /[:($"]/
					}],
					relevance: 0,
					end: /\{/,
					excludeEnd: true,
					contains: [{ beginKeywords: "extends implements" }, hljs.UNDERSCORE_TITLE_MODE]
				},
				{
					beginKeywords: "namespace",
					relevance: 0,
					end: ";",
					illegal: /[.']/,
					contains: [hljs.inherit(hljs.UNDERSCORE_TITLE_MODE, { scope: "title.class" })]
				},
				{
					beginKeywords: "use",
					relevance: 0,
					end: ";",
					contains: [{
						match: /\b(as|const|function)\b/,
						scope: "keyword"
					}, hljs.UNDERSCORE_TITLE_MODE]
				},
				STRING,
				NUMBER
			]
		};
	}
	module.exports = php;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/php-template.js
var require_php_template = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function phpTemplate(hljs) {
		return {
			name: "PHP template",
			subLanguage: "xml",
			contains: [{
				begin: /<\?(php|=)?/,
				end: /\?>/,
				subLanguage: "php",
				contains: [
					{
						begin: "/\\*",
						end: "\\*/",
						skip: true
					},
					{
						begin: "b\"",
						end: "\"",
						skip: true
					},
					{
						begin: "b'",
						end: "'",
						skip: true
					},
					hljs.inherit(hljs.APOS_STRING_MODE, {
						illegal: null,
						className: null,
						contains: null,
						skip: true
					}),
					hljs.inherit(hljs.QUOTE_STRING_MODE, {
						illegal: null,
						className: null,
						contains: null,
						skip: true
					})
				]
			}]
		};
	}
	module.exports = phpTemplate;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/plaintext.js
var require_plaintext = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function plaintext(hljs) {
		return {
			name: "Plain text",
			aliases: ["text", "txt"],
			disableAutodetect: true
		};
	}
	module.exports = plaintext;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/python.js
var require_python = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function python(hljs) {
		const regex = hljs.regex;
		const IDENT_RE = /[\p{XID_Start}_]\p{XID_Continue}*/u;
		const RESERVED_WORDS = [
			"and",
			"as",
			"assert",
			"async",
			"await",
			"break",
			"case",
			"class",
			"continue",
			"def",
			"del",
			"elif",
			"else",
			"except",
			"finally",
			"for",
			"from",
			"global",
			"if",
			"import",
			"in",
			"is",
			"lambda",
			"lazy",
			"match",
			"nonlocal|10",
			"not",
			"or",
			"pass",
			"raise",
			"return",
			"try",
			"while",
			"with",
			"yield"
		];
		const KEYWORDS = {
			$pattern: /[A-Za-z]\w+|__\w+__/,
			keyword: RESERVED_WORDS,
			built_in: [
				"__import__",
				"abs",
				"aiter",
				"all",
				"anext",
				"any",
				"ascii",
				"bin",
				"bool",
				"breakpoint",
				"bytearray",
				"bytes",
				"callable",
				"chr",
				"classmethod",
				"compile",
				"complex",
				"delattr",
				"dict",
				"dir",
				"divmod",
				"enumerate",
				"eval",
				"exec",
				"filter",
				"float",
				"format",
				"frozendict",
				"frozenset",
				"getattr",
				"globals",
				"hasattr",
				"hash",
				"help",
				"hex",
				"id",
				"input",
				"int",
				"isinstance",
				"issubclass",
				"iter",
				"len",
				"list",
				"locals",
				"map",
				"max",
				"memoryview",
				"min",
				"next",
				"object",
				"oct",
				"open",
				"ord",
				"pow",
				"print",
				"property",
				"range",
				"repr",
				"reversed",
				"round",
				"sentinel",
				"set",
				"setattr",
				"slice",
				"sorted",
				"staticmethod",
				"str",
				"sum",
				"super",
				"tuple",
				"type",
				"vars",
				"zip"
			],
			literal: [
				"__debug__",
				"Ellipsis",
				"False",
				"None",
				"NotImplemented",
				"True"
			],
			type: [
				"Any",
				"Callable",
				"Coroutine",
				"Dict",
				"List",
				"Literal",
				"Generic",
				"Optional",
				"Sequence",
				"Set",
				"Tuple",
				"Type",
				"Union"
			]
		};
		const PROMPT = {
			className: "meta",
			begin: /^(>>>|\.\.\.) /
		};
		const SUBST = {
			className: "subst",
			begin: /\{/,
			end: /\}/,
			keywords: KEYWORDS,
			illegal: /#/
		};
		const LITERAL_BRACKET = {
			begin: /\{\{/,
			relevance: 0
		};
		const STRING = {
			className: "string",
			contains: [hljs.BACKSLASH_ESCAPE],
			variants: [
				{
					begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,
					end: /'''/,
					contains: [hljs.BACKSLASH_ESCAPE, PROMPT],
					relevance: 10
				},
				{
					begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,
					end: /"""/,
					contains: [hljs.BACKSLASH_ESCAPE, PROMPT],
					relevance: 10
				},
				{
					begin: /([fFtT][rR]|[rR][fFtT]|[fFtT])'''/,
					end: /'''/,
					contains: [
						hljs.BACKSLASH_ESCAPE,
						PROMPT,
						LITERAL_BRACKET,
						SUBST
					]
				},
				{
					begin: /([fFtT][rR]|[rR][fFtT]|[fFtT])"""/,
					end: /"""/,
					contains: [
						hljs.BACKSLASH_ESCAPE,
						PROMPT,
						LITERAL_BRACKET,
						SUBST
					]
				},
				{
					begin: /([uU]|[rR])'/,
					end: /'/,
					relevance: 10
				},
				{
					begin: /([uU]|[rR])"/,
					end: /"/,
					relevance: 10
				},
				{
					begin: /([bB]|[bB][rR]|[rR][bB])'/,
					end: /'/
				},
				{
					begin: /([bB]|[bB][rR]|[rR][bB])"/,
					end: /"/
				},
				{
					begin: /([fFtT][rR]|[rR][fFtT]|[fFtT])'/,
					end: /'/,
					contains: [
						hljs.BACKSLASH_ESCAPE,
						LITERAL_BRACKET,
						SUBST
					]
				},
				{
					begin: /([fFtT][rR]|[rR][fFtT]|[fFtT])"/,
					end: /"/,
					contains: [
						hljs.BACKSLASH_ESCAPE,
						LITERAL_BRACKET,
						SUBST
					]
				},
				hljs.APOS_STRING_MODE,
				hljs.QUOTE_STRING_MODE
			]
		};
		const digitpart = "[0-9](_?[0-9])*";
		const pointfloat = `(\\b(${digitpart}))?\\.(${digitpart})|\\b(${digitpart})\\.`;
		const lookahead = `\\b|${RESERVED_WORDS.join("|")}`;
		const NUMBER = {
			className: "number",
			relevance: 0,
			variants: [
				{ begin: `(\\b(${digitpart})|(${pointfloat}))[eE][+-]?(${digitpart})[jJ]?(?=${lookahead})` },
				{ begin: `(${pointfloat})[jJ]?` },
				{ begin: `\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${lookahead})` },
				{ begin: `\\b0[bB](_?[01])+[lL]?(?=${lookahead})` },
				{ begin: `\\b0[oO](_?[0-7])+[lL]?(?=${lookahead})` },
				{ begin: `\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${lookahead})` },
				{ begin: `\\b(${digitpart})[jJ](?=${lookahead})` }
			]
		};
		const COMMENT_TYPE = {
			className: "comment",
			begin: regex.lookahead(/# type:/),
			end: /$/,
			keywords: KEYWORDS,
			contains: [{ begin: /# type:/ }, {
				begin: /#/,
				end: /\b\B/,
				endsWithParent: true
			}]
		};
		const PARAMS = {
			className: "params",
			variants: [{
				className: "",
				begin: /\(\s*\)/,
				skip: true
			}, {
				begin: /\(/,
				end: /\)/,
				excludeBegin: true,
				excludeEnd: true,
				keywords: KEYWORDS,
				contains: [
					"self",
					PROMPT,
					NUMBER,
					STRING,
					hljs.HASH_COMMENT_MODE
				]
			}]
		};
		SUBST.contains = [
			STRING,
			NUMBER,
			PROMPT
		];
		return {
			name: "Python",
			aliases: [
				"py",
				"gyp",
				"ipython"
			],
			unicodeRegex: true,
			keywords: KEYWORDS,
			illegal: /(<\/|\?)|=>/,
			contains: [
				PROMPT,
				NUMBER,
				{
					scope: "variable.language",
					match: /\bself\b/
				},
				{
					beginKeywords: "if",
					relevance: 0
				},
				{
					match: /\bor\b/,
					scope: "keyword"
				},
				STRING,
				COMMENT_TYPE,
				hljs.HASH_COMMENT_MODE,
				{
					match: [
						/\bdef/,
						/\s+/,
						IDENT_RE
					],
					scope: {
						1: "keyword",
						3: "title.function"
					},
					contains: [PARAMS]
				},
				{
					variants: [{ match: [
						/\bclass/,
						/\s+/,
						IDENT_RE,
						/\s*/,
						/\(\s*/,
						IDENT_RE,
						/\s*\)/
					] }, { match: [
						/\bclass/,
						/\s+/,
						IDENT_RE
					] }],
					scope: {
						1: "keyword",
						3: "title.class",
						6: "title.class.inherited"
					}
				},
				{
					className: "meta",
					begin: /^[\t ]*@/,
					end: /(?=#)|$/,
					contains: [
						NUMBER,
						PARAMS,
						STRING
					]
				}
			]
		};
	}
	module.exports = python;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/python-repl.js
var require_python_repl = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function pythonRepl(hljs) {
		return {
			aliases: ["pycon"],
			contains: [{
				className: "meta.prompt",
				starts: {
					end: / |$/,
					starts: {
						end: "$",
						subLanguage: "python"
					}
				},
				variants: [{ begin: /^>>>(?=[ ]|$)/ }, { begin: /^\.\.\.(?=[ ]|$)/ }]
			}]
		};
	}
	module.exports = pythonRepl;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/r.js
var require_r = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function r(hljs) {
		const regex = hljs.regex;
		const IDENT_RE = /(?:(?:[a-zA-Z]|\.[._a-zA-Z])[._a-zA-Z0-9]*)|\.(?!\d)/;
		const NUMBER_TYPES_RE = regex.either(/0[xX][0-9a-fA-F]+\.[0-9a-fA-F]*[pP][+-]?\d+i?/, /0[xX][0-9a-fA-F]+(?:[pP][+-]?\d+)?[Li]?/, /(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?[Li]?/);
		const OPERATORS_RE = /[=!<>:]=|\|\||&&|:::?|<-|<<-|->>|->|\|>|[-+*\/?!$&|:<=>@^~]|\*\*/;
		const PUNCTUATION_RE = regex.either(/[()]/, /[{}]/, /\[\[/, /[[\]]/, /\\/, /,/);
		return {
			name: "R",
			keywords: {
				$pattern: IDENT_RE,
				keyword: "function if in break next repeat else for while",
				literal: "NULL NA TRUE FALSE Inf NaN NA_integer_|10 NA_real_|10 NA_character_|10 NA_complex_|10",
				built_in: "LETTERS letters month.abb month.name pi T F abs acos acosh all any anyNA Arg as.call as.character as.complex as.double as.environment as.integer as.logical as.null.default as.numeric as.raw asin asinh atan atanh attr attributes baseenv browser c call ceiling class Conj cos cosh cospi cummax cummin cumprod cumsum digamma dim dimnames emptyenv exp expression floor forceAndCall gamma gc.time globalenv Im interactive invisible is.array is.atomic is.call is.character is.complex is.double is.environment is.expression is.finite is.function is.infinite is.integer is.language is.list is.logical is.matrix is.na is.name is.nan is.null is.numeric is.object is.pairlist is.raw is.recursive is.single is.symbol lazyLoadDBfetch length lgamma list log max min missing Mod names nargs nzchar oldClass on.exit pos.to.env proc.time prod quote range Re rep retracemem return round seq_along seq_len seq.int sign signif sin sinh sinpi sqrt standardGeneric substitute sum switch tan tanh tanpi tracemem trigamma trunc unclass untracemem UseMethod xtfrm"
			},
			contains: [
				hljs.COMMENT(/#'/, /$/, { contains: [
					{
						scope: "doctag",
						match: /@examples/,
						starts: {
							end: regex.lookahead(regex.either(/\n^#'\s*(?=@[a-zA-Z]+)/, /\n^(?!#')/)),
							endsParent: true
						}
					},
					{
						scope: "doctag",
						begin: "@param",
						end: /$/,
						contains: [{
							scope: "variable",
							variants: [{ match: IDENT_RE }, { match: /`(?:\\.|[^`\\])+`/ }],
							endsParent: true
						}]
					},
					{
						scope: "doctag",
						match: /@[a-zA-Z]+/
					},
					{
						scope: "keyword",
						match: /\\[a-zA-Z]+/
					}
				] }),
				hljs.HASH_COMMENT_MODE,
				{
					scope: "string",
					contains: [hljs.BACKSLASH_ESCAPE],
					variants: [
						hljs.END_SAME_AS_BEGIN({
							begin: /[rR]"(-*)\(/,
							end: /\)(-*)"/
						}),
						hljs.END_SAME_AS_BEGIN({
							begin: /[rR]"(-*)\{/,
							end: /\}(-*)"/
						}),
						hljs.END_SAME_AS_BEGIN({
							begin: /[rR]"(-*)\[/,
							end: /\](-*)"/
						}),
						hljs.END_SAME_AS_BEGIN({
							begin: /[rR]'(-*)\(/,
							end: /\)(-*)'/
						}),
						hljs.END_SAME_AS_BEGIN({
							begin: /[rR]'(-*)\{/,
							end: /\}(-*)'/
						}),
						hljs.END_SAME_AS_BEGIN({
							begin: /[rR]'(-*)\[/,
							end: /\](-*)'/
						}),
						{
							begin: "\"",
							end: "\"",
							relevance: 0
						},
						{
							begin: "'",
							end: "'",
							relevance: 0
						}
					]
				},
				{
					relevance: 0,
					variants: [
						{
							scope: {
								1: "operator",
								2: "number"
							},
							match: [OPERATORS_RE, NUMBER_TYPES_RE]
						},
						{
							scope: {
								1: "operator",
								2: "number"
							},
							match: [/%[^%]*%/, NUMBER_TYPES_RE]
						},
						{
							scope: {
								1: "punctuation",
								2: "number"
							},
							match: [PUNCTUATION_RE, NUMBER_TYPES_RE]
						},
						{
							scope: { 2: "number" },
							match: [/[^a-zA-Z0-9._]|^/, NUMBER_TYPES_RE]
						}
					]
				},
				{
					scope: { 3: "operator" },
					match: [
						IDENT_RE,
						/\s+/,
						/<-/,
						/\s+/
					]
				},
				{
					scope: "operator",
					relevance: 0,
					variants: [{ match: OPERATORS_RE }, { match: /%[^%]*%/ }]
				},
				{
					scope: "punctuation",
					relevance: 0,
					match: PUNCTUATION_RE
				},
				{
					begin: "`",
					end: "`",
					contains: [{ begin: /\\./ }]
				}
			]
		};
	}
	module.exports = r;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/rust.js
var require_rust = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function rust(hljs) {
		const regex = hljs.regex;
		const RAW_IDENTIFIER = /(r#)?/;
		const UNDERSCORE_IDENT_RE = regex.concat(RAW_IDENTIFIER, hljs.UNDERSCORE_IDENT_RE);
		const IDENT_RE = regex.concat(RAW_IDENTIFIER, hljs.IDENT_RE);
		const FUNCTION_INVOKE = {
			scope: "title.function.invoke",
			relevance: 0,
			begin: regex.concat(/\b/, /(?!(?:let|for|while|if|else|match)\b)/, IDENT_RE, regex.lookahead(/\s*\(/))
		};
		const NUMBER_SUFFIX = "([ui](8|16|32|64|128|size)|f(16|32|64|128))?";
		const KEYWORDS = [
			"abstract",
			"as",
			"async",
			"await",
			"become",
			"box",
			"break",
			"const",
			"continue",
			"crate",
			"do",
			"dyn",
			"else",
			"enum",
			"extern",
			"false",
			"final",
			"fn",
			"for",
			"if",
			"impl",
			"in",
			"let",
			"loop",
			"macro",
			"match",
			"mod",
			"move",
			"mut",
			"override",
			"priv",
			"pub",
			"raw",
			"ref",
			"return",
			"self",
			"Self",
			"static",
			"struct",
			"super",
			"trait",
			"true",
			"try",
			"type",
			"typeof",
			"union",
			"unsafe",
			"unsized",
			"use",
			"virtual",
			"where",
			"while",
			"yield"
		];
		const LITERALS = [
			"true",
			"false",
			"Some",
			"None",
			"Ok",
			"Err"
		];
		const BUILTINS = [
			"drop ",
			"Copy",
			"Send",
			"Sized",
			"Sync",
			"Drop",
			"Fn",
			"FnMut",
			"FnOnce",
			"ToOwned",
			"Clone",
			"Debug",
			"PartialEq",
			"PartialOrd",
			"Eq",
			"Ord",
			"AsRef",
			"AsMut",
			"Into",
			"From",
			"Default",
			"Iterator",
			"Extend",
			"IntoIterator",
			"DoubleEndedIterator",
			"ExactSizeIterator",
			"SliceConcatExt",
			"ToString",
			"assert!",
			"assert_eq!",
			"bitflags!",
			"bytes!",
			"cfg!",
			"col!",
			"concat!",
			"concat_idents!",
			"debug_assert!",
			"debug_assert_eq!",
			"env!",
			"eprintln!",
			"panic!",
			"file!",
			"format!",
			"format_args!",
			"include_bytes!",
			"include_str!",
			"line!",
			"local_data_key!",
			"module_path!",
			"option_env!",
			"print!",
			"println!",
			"select!",
			"stringify!",
			"try!",
			"unimplemented!",
			"unreachable!",
			"vec!",
			"write!",
			"writeln!",
			"macro_rules!",
			"assert_ne!",
			"debug_assert_ne!"
		];
		const TYPES = [
			"i8",
			"i16",
			"i32",
			"i64",
			"i128",
			"isize",
			"u8",
			"u16",
			"u32",
			"u64",
			"u128",
			"usize",
			"f16",
			"f32",
			"f64",
			"f128",
			"str",
			"char",
			"bool",
			"Box",
			"Option",
			"Result",
			"String",
			"Vec"
		];
		return {
			name: "Rust",
			aliases: ["rs"],
			keywords: {
				$pattern: hljs.IDENT_RE + "!?",
				type: TYPES,
				keyword: KEYWORDS,
				literal: LITERALS,
				built_in: BUILTINS
			},
			illegal: "</",
			contains: [
				hljs.C_LINE_COMMENT_MODE,
				hljs.COMMENT("/\\*", "\\*/", { contains: ["self"] }),
				hljs.inherit(hljs.QUOTE_STRING_MODE, {
					begin: /b?"/,
					illegal: null
				}),
				{
					scope: "symbol",
					begin: /'[a-zA-Z_][a-zA-Z0-9_]*(?!')/
				},
				{
					scope: "string",
					variants: [{ begin: /b?r(#*)"(.|\n)*?"\1(?!#)/ }, {
						begin: /b?'/,
						end: /'/,
						contains: [{
							scope: "char.escape",
							match: /\\('|"|\\|\w|x\w{2}|u\w{4}|U\w{8})/
						}]
					}]
				},
				{
					scope: "number",
					variants: [
						{ begin: "\\b0b([01_]+)" + NUMBER_SUFFIX },
						{ begin: "\\b0o([0-7_]+)" + NUMBER_SUFFIX },
						{ begin: "\\b0x([A-Fa-f0-9_]+)" + NUMBER_SUFFIX },
						{ begin: "\\b(\\d[\\d_]*(\\.[0-9_]+)?([eE][+-]?[0-9_]+)?)" + NUMBER_SUFFIX }
					],
					relevance: 0
				},
				{
					begin: [
						/\bsafe/,
						/\s+/,
						/extern/
					],
					scope: {
						1: "keyword",
						3: "keyword"
					}
				},
				{
					begin: [
						/fn/,
						/\s+/,
						UNDERSCORE_IDENT_RE
					],
					scope: {
						1: "keyword",
						3: "title.function"
					}
				},
				{
					scope: "meta",
					begin: "#!?\\[",
					end: "\\]",
					contains: [{
						scope: "string",
						begin: /"/,
						end: /"/,
						contains: [hljs.BACKSLASH_ESCAPE]
					}]
				},
				{
					begin: [
						/let/,
						/\s+/,
						/(?:mut\s+)?/,
						UNDERSCORE_IDENT_RE
					],
					scope: {
						1: "keyword",
						3: "keyword",
						4: "variable"
					}
				},
				{
					begin: [
						/for/,
						/\s+/,
						UNDERSCORE_IDENT_RE,
						/\s+/,
						/in/
					],
					scope: {
						1: "keyword",
						3: "variable",
						5: "keyword"
					}
				},
				{
					begin: [
						/type/,
						/\s+/,
						UNDERSCORE_IDENT_RE
					],
					scope: {
						1: "keyword",
						3: "title.class"
					}
				},
				{
					begin: [
						/(?:trait|enum|struct|union|impl|for)/,
						/\s+/,
						UNDERSCORE_IDENT_RE
					],
					scope: {
						1: "keyword",
						3: "title.class"
					}
				},
				{
					begin: hljs.IDENT_RE + "::",
					keywords: {
						keyword: "Self",
						built_in: BUILTINS,
						type: TYPES
					}
				},
				{
					scope: "punctuation",
					begin: "->"
				},
				FUNCTION_INVOKE
			]
		};
	}
	module.exports = rust;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/scss.js
var require_scss = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const MODES = (hljs) => {
		return {
			IMPORTANT: {
				scope: "meta",
				begin: "!important"
			},
			BLOCK_COMMENT: hljs.C_BLOCK_COMMENT_MODE,
			HEXCOLOR: {
				scope: "number",
				begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/
			},
			UNICODE_RANGE: {
				scope: "number",
				begin: /\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,5}(-[0-9A-Fa-f][0-9A-Fa-f]{0,5})?/
			},
			FUNCTION_DISPATCH: {
				className: "built_in",
				begin: /[\w-]+(?=\()/
			},
			ATTRIBUTE_SELECTOR_MODE: {
				scope: "selector-attr",
				begin: /\[/,
				end: /\]/,
				illegal: "$",
				contains: [hljs.APOS_STRING_MODE, hljs.QUOTE_STRING_MODE]
			},
			CSS_NUMBER_MODE: {
				scope: "number",
				begin: hljs.NUMBER_RE + "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
				relevance: 0
			},
			CSS_VARIABLE: {
				className: "attr",
				begin: /--[A-Za-z_][A-Za-z0-9_-]*/
			}
		};
	};
	const HTML_TAGS = [
		"a",
		"abbr",
		"address",
		"article",
		"aside",
		"audio",
		"b",
		"blockquote",
		"body",
		"button",
		"canvas",
		"caption",
		"cite",
		"code",
		"dd",
		"del",
		"details",
		"dfn",
		"div",
		"dl",
		"dt",
		"em",
		"fieldset",
		"figcaption",
		"figure",
		"footer",
		"form",
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6",
		"header",
		"hgroup",
		"html",
		"i",
		"iframe",
		"img",
		"input",
		"ins",
		"kbd",
		"label",
		"legend",
		"li",
		"main",
		"mark",
		"menu",
		"nav",
		"object",
		"ol",
		"optgroup",
		"option",
		"p",
		"picture",
		"q",
		"quote",
		"samp",
		"section",
		"select",
		"source",
		"span",
		"strong",
		"summary",
		"sup",
		"table",
		"tbody",
		"td",
		"textarea",
		"tfoot",
		"th",
		"thead",
		"time",
		"tr",
		"ul",
		"var",
		"video"
	];
	const SVG_TAGS = [
		"defs",
		"g",
		"marker",
		"mask",
		"pattern",
		"svg",
		"switch",
		"symbol",
		"feBlend",
		"feColorMatrix",
		"feComponentTransfer",
		"feComposite",
		"feConvolveMatrix",
		"feDiffuseLighting",
		"feDisplacementMap",
		"feFlood",
		"feGaussianBlur",
		"feImage",
		"feMerge",
		"feMorphology",
		"feOffset",
		"feSpecularLighting",
		"feTile",
		"feTurbulence",
		"linearGradient",
		"radialGradient",
		"stop",
		"circle",
		"ellipse",
		"image",
		"line",
		"path",
		"polygon",
		"polyline",
		"rect",
		"text",
		"use",
		"textPath",
		"tspan",
		"foreignObject",
		"clipPath"
	];
	const TAGS = [...HTML_TAGS, ...SVG_TAGS];
	const MEDIA_FEATURES = [
		"any-hover",
		"any-pointer",
		"aspect-ratio",
		"color",
		"color-gamut",
		"color-index",
		"device-aspect-ratio",
		"device-height",
		"device-width",
		"display-mode",
		"forced-colors",
		"grid",
		"height",
		"hover",
		"inverted-colors",
		"monochrome",
		"orientation",
		"overflow-block",
		"overflow-inline",
		"pointer",
		"prefers-color-scheme",
		"prefers-contrast",
		"prefers-reduced-motion",
		"prefers-reduced-transparency",
		"resolution",
		"scan",
		"scripting",
		"update",
		"width",
		"min-width",
		"max-width",
		"min-height",
		"max-height"
	].sort().reverse();
	const PSEUDO_CLASSES = [
		"active",
		"any-link",
		"blank",
		"checked",
		"current",
		"default",
		"defined",
		"dir",
		"disabled",
		"drop",
		"empty",
		"enabled",
		"first",
		"first-child",
		"first-of-type",
		"fullscreen",
		"future",
		"focus",
		"focus-visible",
		"focus-within",
		"has",
		"host",
		"host-context",
		"hover",
		"indeterminate",
		"in-range",
		"invalid",
		"is",
		"lang",
		"last-child",
		"last-of-type",
		"left",
		"link",
		"local-link",
		"not",
		"nth-child",
		"nth-col",
		"nth-last-child",
		"nth-last-col",
		"nth-last-of-type",
		"nth-of-type",
		"only-child",
		"only-of-type",
		"optional",
		"out-of-range",
		"past",
		"placeholder-shown",
		"read-only",
		"read-write",
		"required",
		"right",
		"root",
		"scope",
		"target",
		"target-within",
		"user-invalid",
		"valid",
		"visited",
		"where"
	].sort().reverse();
	const PSEUDO_ELEMENTS = [
		"after",
		"backdrop",
		"before",
		"cue",
		"cue-region",
		"first-letter",
		"first-line",
		"grammar-error",
		"marker",
		"part",
		"placeholder",
		"selection",
		"slotted",
		"spelling-error"
	].sort().reverse();
	const ATTRIBUTES = [
		"accent-color",
		"align-content",
		"align-items",
		"align-self",
		"alignment-baseline",
		"all",
		"anchor-name",
		"animation",
		"animation-composition",
		"animation-delay",
		"animation-direction",
		"animation-duration",
		"animation-fill-mode",
		"animation-iteration-count",
		"animation-name",
		"animation-play-state",
		"animation-range",
		"animation-range-end",
		"animation-range-start",
		"animation-timeline",
		"animation-timing-function",
		"appearance",
		"aspect-ratio",
		"backdrop-filter",
		"backface-visibility",
		"background",
		"background-attachment",
		"background-blend-mode",
		"background-clip",
		"background-color",
		"background-image",
		"background-origin",
		"background-position",
		"background-position-x",
		"background-position-y",
		"background-repeat",
		"background-size",
		"baseline-shift",
		"block-size",
		"border",
		"border-block",
		"border-block-color",
		"border-block-end",
		"border-block-end-color",
		"border-block-end-style",
		"border-block-end-width",
		"border-block-start",
		"border-block-start-color",
		"border-block-start-style",
		"border-block-start-width",
		"border-block-style",
		"border-block-width",
		"border-bottom",
		"border-bottom-color",
		"border-bottom-left-radius",
		"border-bottom-right-radius",
		"border-bottom-style",
		"border-bottom-width",
		"border-collapse",
		"border-color",
		"border-end-end-radius",
		"border-end-start-radius",
		"border-image",
		"border-image-outset",
		"border-image-repeat",
		"border-image-slice",
		"border-image-source",
		"border-image-width",
		"border-inline",
		"border-inline-color",
		"border-inline-end",
		"border-inline-end-color",
		"border-inline-end-style",
		"border-inline-end-width",
		"border-inline-start",
		"border-inline-start-color",
		"border-inline-start-style",
		"border-inline-start-width",
		"border-inline-style",
		"border-inline-width",
		"border-left",
		"border-left-color",
		"border-left-style",
		"border-left-width",
		"border-radius",
		"border-right",
		"border-right-color",
		"border-right-style",
		"border-right-width",
		"border-spacing",
		"border-start-end-radius",
		"border-start-start-radius",
		"border-style",
		"border-top",
		"border-top-color",
		"border-top-left-radius",
		"border-top-right-radius",
		"border-top-style",
		"border-top-width",
		"border-width",
		"bottom",
		"box-align",
		"box-decoration-break",
		"box-direction",
		"box-flex",
		"box-flex-group",
		"box-lines",
		"box-ordinal-group",
		"box-orient",
		"box-pack",
		"box-shadow",
		"box-sizing",
		"break-after",
		"break-before",
		"break-inside",
		"caption-side",
		"caret-color",
		"clear",
		"clip",
		"clip-path",
		"clip-rule",
		"color",
		"color-interpolation",
		"color-interpolation-filters",
		"color-profile",
		"color-rendering",
		"color-scheme",
		"column-count",
		"column-fill",
		"column-gap",
		"column-rule",
		"column-rule-color",
		"column-rule-style",
		"column-rule-width",
		"column-span",
		"column-width",
		"columns",
		"contain",
		"contain-intrinsic-block-size",
		"contain-intrinsic-height",
		"contain-intrinsic-inline-size",
		"contain-intrinsic-size",
		"contain-intrinsic-width",
		"container",
		"container-name",
		"container-type",
		"content",
		"content-visibility",
		"corner-bottom-left-shape",
		"corner-bottom-right-shape",
		"corner-shape",
		"corner-top-left-shape",
		"corner-top-right-shape",
		"counter-increment",
		"counter-reset",
		"counter-set",
		"cue",
		"cue-after",
		"cue-before",
		"cursor",
		"cx",
		"cy",
		"direction",
		"display",
		"dominant-baseline",
		"empty-cells",
		"enable-background",
		"field-sizing",
		"fill",
		"fill-opacity",
		"fill-rule",
		"filter",
		"flex",
		"flex-basis",
		"flex-direction",
		"flex-flow",
		"flex-grow",
		"flex-shrink",
		"flex-wrap",
		"float",
		"flood-color",
		"flood-opacity",
		"flow",
		"font",
		"font-display",
		"font-family",
		"font-feature-settings",
		"font-kerning",
		"font-language-override",
		"font-optical-sizing",
		"font-palette",
		"font-size",
		"font-size-adjust",
		"font-smooth",
		"font-smoothing",
		"font-stretch",
		"font-style",
		"font-synthesis",
		"font-synthesis-position",
		"font-synthesis-small-caps",
		"font-synthesis-style",
		"font-synthesis-weight",
		"font-variant",
		"font-variant-alternates",
		"font-variant-caps",
		"font-variant-east-asian",
		"font-variant-emoji",
		"font-variant-ligatures",
		"font-variant-numeric",
		"font-variant-position",
		"font-variation-settings",
		"font-weight",
		"forced-color-adjust",
		"gap",
		"glyph-orientation-horizontal",
		"glyph-orientation-vertical",
		"grid",
		"grid-area",
		"grid-auto-columns",
		"grid-auto-flow",
		"grid-auto-rows",
		"grid-column",
		"grid-column-end",
		"grid-column-start",
		"grid-gap",
		"grid-row",
		"grid-row-end",
		"grid-row-start",
		"grid-template",
		"grid-template-areas",
		"grid-template-columns",
		"grid-template-rows",
		"hanging-punctuation",
		"height",
		"hyphenate-character",
		"hyphenate-limit-chars",
		"hyphens",
		"icon",
		"image-orientation",
		"image-rendering",
		"image-resolution",
		"ime-mode",
		"initial-letter",
		"initial-letter-align",
		"inline-size",
		"inset",
		"inset-area",
		"inset-block",
		"inset-block-end",
		"inset-block-start",
		"inset-inline",
		"inset-inline-end",
		"inset-inline-start",
		"isolation",
		"justify-content",
		"justify-items",
		"justify-self",
		"kerning",
		"left",
		"letter-spacing",
		"lighting-color",
		"line-break",
		"line-height",
		"line-height-step",
		"list-style",
		"list-style-image",
		"list-style-position",
		"list-style-type",
		"margin",
		"margin-block",
		"margin-block-end",
		"margin-block-start",
		"margin-bottom",
		"margin-inline",
		"margin-inline-end",
		"margin-inline-start",
		"margin-left",
		"margin-right",
		"margin-top",
		"margin-trim",
		"marker",
		"marker-end",
		"marker-mid",
		"marker-start",
		"marks",
		"mask",
		"mask-border",
		"mask-border-mode",
		"mask-border-outset",
		"mask-border-repeat",
		"mask-border-slice",
		"mask-border-source",
		"mask-border-width",
		"mask-clip",
		"mask-composite",
		"mask-image",
		"mask-mode",
		"mask-origin",
		"mask-position",
		"mask-repeat",
		"mask-size",
		"mask-type",
		"masonry-auto-flow",
		"math-depth",
		"math-shift",
		"math-style",
		"max-block-size",
		"max-height",
		"max-inline-size",
		"max-width",
		"min-block-size",
		"min-height",
		"min-inline-size",
		"min-width",
		"mix-blend-mode",
		"nav-down",
		"nav-index",
		"nav-left",
		"nav-right",
		"nav-up",
		"none",
		"normal",
		"object-fit",
		"object-position",
		"offset",
		"offset-anchor",
		"offset-distance",
		"offset-path",
		"offset-position",
		"offset-rotate",
		"opacity",
		"order",
		"orphans",
		"outline",
		"outline-color",
		"outline-offset",
		"outline-style",
		"outline-width",
		"overflow",
		"overflow-anchor",
		"overflow-block",
		"overflow-clip-margin",
		"overflow-inline",
		"overflow-wrap",
		"overflow-x",
		"overflow-y",
		"overlay",
		"overscroll-behavior",
		"overscroll-behavior-block",
		"overscroll-behavior-inline",
		"overscroll-behavior-x",
		"overscroll-behavior-y",
		"padding",
		"padding-block",
		"padding-block-end",
		"padding-block-start",
		"padding-bottom",
		"padding-inline",
		"padding-inline-end",
		"padding-inline-start",
		"padding-left",
		"padding-right",
		"padding-top",
		"page",
		"page-break-after",
		"page-break-before",
		"page-break-inside",
		"paint-order",
		"pause",
		"pause-after",
		"pause-before",
		"perspective",
		"perspective-origin",
		"place-content",
		"place-items",
		"place-self",
		"pointer-events",
		"position",
		"position-anchor",
		"position-visibility",
		"print-color-adjust",
		"quotes",
		"r",
		"resize",
		"rest",
		"rest-after",
		"rest-before",
		"right",
		"rotate",
		"row-gap",
		"ruby-align",
		"ruby-position",
		"scale",
		"scroll-behavior",
		"scroll-margin",
		"scroll-margin-block",
		"scroll-margin-block-end",
		"scroll-margin-block-start",
		"scroll-margin-bottom",
		"scroll-margin-inline",
		"scroll-margin-inline-end",
		"scroll-margin-inline-start",
		"scroll-margin-left",
		"scroll-margin-right",
		"scroll-margin-top",
		"scroll-padding",
		"scroll-padding-block",
		"scroll-padding-block-end",
		"scroll-padding-block-start",
		"scroll-padding-bottom",
		"scroll-padding-inline",
		"scroll-padding-inline-end",
		"scroll-padding-inline-start",
		"scroll-padding-left",
		"scroll-padding-right",
		"scroll-padding-top",
		"scroll-snap-align",
		"scroll-snap-stop",
		"scroll-snap-type",
		"scroll-timeline",
		"scroll-timeline-axis",
		"scroll-timeline-name",
		"scrollbar-color",
		"scrollbar-gutter",
		"scrollbar-width",
		"shape-image-threshold",
		"shape-margin",
		"shape-outside",
		"shape-rendering",
		"speak",
		"speak-as",
		"src",
		"stop-color",
		"stop-opacity",
		"stroke",
		"stroke-dasharray",
		"stroke-dashoffset",
		"stroke-linecap",
		"stroke-linejoin",
		"stroke-miterlimit",
		"stroke-opacity",
		"stroke-width",
		"tab-size",
		"table-layout",
		"text-align",
		"text-align-all",
		"text-align-last",
		"text-anchor",
		"text-combine-upright",
		"text-decoration",
		"text-decoration-color",
		"text-decoration-line",
		"text-decoration-skip",
		"text-decoration-skip-ink",
		"text-decoration-style",
		"text-decoration-thickness",
		"text-emphasis",
		"text-emphasis-color",
		"text-emphasis-position",
		"text-emphasis-style",
		"text-indent",
		"text-justify",
		"text-orientation",
		"text-overflow",
		"text-rendering",
		"text-shadow",
		"text-size-adjust",
		"text-transform",
		"text-underline-offset",
		"text-underline-position",
		"text-wrap",
		"text-wrap-mode",
		"text-wrap-style",
		"timeline-scope",
		"top",
		"touch-action",
		"transform",
		"transform-box",
		"transform-origin",
		"transform-style",
		"transition",
		"transition-behavior",
		"transition-delay",
		"transition-duration",
		"transition-property",
		"transition-timing-function",
		"translate",
		"unicode-bidi",
		"unicode-range",
		"user-modify",
		"user-select",
		"vector-effect",
		"vertical-align",
		"view-timeline",
		"view-timeline-axis",
		"view-timeline-inset",
		"view-timeline-name",
		"view-transition-name",
		"visibility",
		"voice-balance",
		"voice-duration",
		"voice-family",
		"voice-pitch",
		"voice-range",
		"voice-rate",
		"voice-stress",
		"voice-volume",
		"white-space",
		"white-space-collapse",
		"widows",
		"width",
		"will-change",
		"word-break",
		"word-spacing",
		"word-wrap",
		"writing-mode",
		"x",
		"y",
		"z-index",
		"zoom"
	].sort().reverse();
	/** @type LanguageFn */
	function scss(hljs) {
		const modes = MODES(hljs);
		const PSEUDO_ELEMENTS$1 = PSEUDO_ELEMENTS;
		const PSEUDO_CLASSES$1 = PSEUDO_CLASSES;
		const AT_IDENTIFIER = "@[a-z-]+";
		const AT_MODIFIERS = "and or not only";
		const VARIABLE = {
			className: "variable",
			begin: "(\\$[a-zA-Z-][a-zA-Z0-9_-]*)\\b",
			relevance: 0
		};
		return {
			name: "SCSS",
			case_insensitive: true,
			illegal: "[=/|']",
			contains: [
				hljs.C_LINE_COMMENT_MODE,
				hljs.C_BLOCK_COMMENT_MODE,
				modes.CSS_NUMBER_MODE,
				{
					className: "selector-id",
					begin: "#[A-Za-z0-9_-]+",
					relevance: 0
				},
				{
					className: "selector-class",
					begin: "\\.[A-Za-z0-9_-]+",
					relevance: 0
				},
				modes.ATTRIBUTE_SELECTOR_MODE,
				{
					className: "selector-tag",
					begin: "\\b(" + TAGS.join("|") + ")\\b",
					relevance: 0
				},
				{
					className: "selector-pseudo",
					begin: ":(" + PSEUDO_CLASSES$1.join("|") + ")"
				},
				{
					className: "selector-pseudo",
					begin: ":(:)?(" + PSEUDO_ELEMENTS$1.join("|") + ")"
				},
				VARIABLE,
				{
					begin: /\(/,
					end: /\)/,
					contains: [modes.CSS_NUMBER_MODE]
				},
				modes.CSS_VARIABLE,
				{
					className: "attribute",
					begin: "\\b(" + ATTRIBUTES.join("|") + ")\\b"
				},
				{ begin: "\\b(whitespace|wait|w-resize|visible|vertical-text|vertical-ideographic|uppercase|upper-roman|upper-alpha|underline|transparent|top|thin|thick|text|text-top|text-bottom|tb-rl|table-header-group|table-footer-group|sw-resize|super|strict|static|square|solid|small-caps|separate|se-resize|scroll|s-resize|rtl|row-resize|ridge|right|repeat|repeat-y|repeat-x|relative|progress|pointer|overline|outside|outset|oblique|nowrap|not-allowed|normal|none|nw-resize|no-repeat|no-drop|newspaper|ne-resize|n-resize|move|middle|medium|ltr|lr-tb|lowercase|lower-roman|lower-alpha|loose|list-item|line|line-through|line-edge|lighter|left|keep-all|justify|italic|inter-word|inter-ideograph|inside|inset|inline|inline-block|inherit|inactive|ideograph-space|ideograph-parenthesis|ideograph-numeric|ideograph-alpha|horizontal|hidden|help|hand|groove|fixed|ellipsis|e-resize|double|dotted|distribute|distribute-space|distribute-letter|distribute-all-lines|disc|disabled|default|decimal|dashed|crosshair|collapse|col-resize|circle|char|center|capitalize|break-word|break-all|bottom|both|bolder|bold|block|bidi-override|below|baseline|auto|always|all-scroll|absolute|table|table-cell)\\b" },
				{
					begin: /:/,
					end: /[;}{]/,
					relevance: 0,
					contains: [
						modes.BLOCK_COMMENT,
						VARIABLE,
						modes.HEXCOLOR,
						modes.CSS_NUMBER_MODE,
						modes.UNICODE_RANGE,
						hljs.QUOTE_STRING_MODE,
						hljs.APOS_STRING_MODE,
						modes.IMPORTANT,
						modes.FUNCTION_DISPATCH
					]
				},
				{
					begin: "@(page|font-face)",
					keywords: {
						$pattern: AT_IDENTIFIER,
						keyword: "@page @font-face"
					}
				},
				{
					begin: "@",
					end: "[{;]",
					returnBegin: true,
					keywords: {
						$pattern: /[a-z-]+/,
						keyword: AT_MODIFIERS,
						attribute: MEDIA_FEATURES.join(" ")
					},
					contains: [
						{
							begin: AT_IDENTIFIER,
							className: "keyword"
						},
						{
							begin: /[a-z-]+(?=:)/,
							className: "attribute"
						},
						VARIABLE,
						hljs.QUOTE_STRING_MODE,
						hljs.APOS_STRING_MODE,
						modes.HEXCOLOR,
						modes.CSS_NUMBER_MODE
					]
				},
				modes.FUNCTION_DISPATCH
			]
		};
	}
	module.exports = scss;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/shell.js
var require_shell = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function shell(hljs) {
		return {
			name: "Shell Session",
			aliases: ["console", "shellsession"],
			contains: [{
				className: "meta.prompt",
				begin: /^\s{0,3}[./~\w\d[\]()@-]*[>%$#][ ]?/,
				starts: {
					end: /[^\\](?=\s*$)/,
					subLanguage: "bash"
				}
			}]
		};
	}
	module.exports = shell;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/sql.js
var require_sql = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function sql(hljs) {
		const regex = hljs.regex;
		const COMMENT_MODE = hljs.COMMENT("--", "$");
		const STRING = {
			scope: "string",
			variants: [{
				begin: /'/,
				end: /'/,
				contains: [{ match: /''/ }]
			}]
		};
		const QUOTED_IDENTIFIER = {
			begin: /"/,
			end: /"/,
			contains: [{ match: /""/ }]
		};
		const LITERALS = [
			"true",
			"false",
			"unknown"
		];
		const MULTI_WORD_TYPES = [
			"double precision",
			"large object",
			"with timezone",
			"without timezone"
		];
		const TYPES = [
			"bigint",
			"binary",
			"blob",
			"boolean",
			"char",
			"character",
			"clob",
			"date",
			"dec",
			"decfloat",
			"decimal",
			"float",
			"int",
			"integer",
			"interval",
			"nchar",
			"nclob",
			"national",
			"numeric",
			"real",
			"row",
			"smallint",
			"time",
			"timestamp",
			"varchar",
			"varying",
			"varbinary"
		];
		const NON_RESERVED_WORDS = [
			"add",
			"asc",
			"collation",
			"desc",
			"final",
			"first",
			"last",
			"view"
		];
		const RESERVED_WORDS = [
			"abs",
			"acos",
			"all",
			"allocate",
			"alter",
			"and",
			"any",
			"are",
			"array",
			"array_agg",
			"array_max_cardinality",
			"as",
			"asensitive",
			"asin",
			"asymmetric",
			"at",
			"atan",
			"atomic",
			"authorization",
			"avg",
			"begin",
			"begin_frame",
			"begin_partition",
			"between",
			"bigint",
			"binary",
			"blob",
			"boolean",
			"both",
			"by",
			"call",
			"called",
			"cardinality",
			"cascaded",
			"case",
			"cast",
			"ceil",
			"ceiling",
			"char",
			"char_length",
			"character",
			"character_length",
			"check",
			"classifier",
			"clob",
			"close",
			"coalesce",
			"collate",
			"collect",
			"column",
			"commit",
			"condition",
			"connect",
			"constraint",
			"contains",
			"convert",
			"copy",
			"corr",
			"corresponding",
			"cos",
			"cosh",
			"count",
			"covar_pop",
			"covar_samp",
			"create",
			"cross",
			"cube",
			"cume_dist",
			"current",
			"current_catalog",
			"current_date",
			"current_default_transform_group",
			"current_path",
			"current_role",
			"current_row",
			"current_schema",
			"current_time",
			"current_timestamp",
			"current_path",
			"current_role",
			"current_transform_group_for_type",
			"current_user",
			"cursor",
			"cycle",
			"date",
			"day",
			"deallocate",
			"dec",
			"decimal",
			"decfloat",
			"declare",
			"default",
			"define",
			"delete",
			"dense_rank",
			"deref",
			"describe",
			"deterministic",
			"disconnect",
			"distinct",
			"double",
			"drop",
			"dynamic",
			"each",
			"element",
			"else",
			"empty",
			"end",
			"end_frame",
			"end_partition",
			"end-exec",
			"equals",
			"escape",
			"every",
			"except",
			"exec",
			"execute",
			"exists",
			"exp",
			"external",
			"extract",
			"false",
			"fetch",
			"filter",
			"first_value",
			"float",
			"floor",
			"for",
			"foreign",
			"frame_row",
			"free",
			"from",
			"full",
			"function",
			"fusion",
			"get",
			"global",
			"grant",
			"group",
			"grouping",
			"groups",
			"having",
			"hold",
			"hour",
			"identity",
			"in",
			"indicator",
			"initial",
			"inner",
			"inout",
			"insensitive",
			"insert",
			"int",
			"integer",
			"intersect",
			"intersection",
			"interval",
			"into",
			"is",
			"join",
			"json_array",
			"json_arrayagg",
			"json_exists",
			"json_object",
			"json_objectagg",
			"json_query",
			"json_table",
			"json_table_primitive",
			"json_value",
			"lag",
			"language",
			"large",
			"last_value",
			"lateral",
			"lead",
			"leading",
			"left",
			"like",
			"like_regex",
			"listagg",
			"ln",
			"local",
			"localtime",
			"localtimestamp",
			"log",
			"log10",
			"lower",
			"match",
			"match_number",
			"match_recognize",
			"matches",
			"max",
			"member",
			"merge",
			"method",
			"min",
			"minute",
			"mod",
			"modifies",
			"module",
			"month",
			"multiset",
			"national",
			"natural",
			"nchar",
			"nclob",
			"new",
			"no",
			"none",
			"normalize",
			"not",
			"nth_value",
			"ntile",
			"null",
			"nullif",
			"numeric",
			"octet_length",
			"occurrences_regex",
			"of",
			"offset",
			"old",
			"omit",
			"on",
			"one",
			"only",
			"open",
			"or",
			"order",
			"out",
			"outer",
			"over",
			"overlaps",
			"overlay",
			"parameter",
			"partition",
			"pattern",
			"per",
			"percent",
			"percent_rank",
			"percentile_cont",
			"percentile_disc",
			"period",
			"portion",
			"position",
			"position_regex",
			"power",
			"precedes",
			"precision",
			"prepare",
			"primary",
			"procedure",
			"ptf",
			"range",
			"rank",
			"reads",
			"real",
			"recursive",
			"ref",
			"references",
			"referencing",
			"regr_avgx",
			"regr_avgy",
			"regr_count",
			"regr_intercept",
			"regr_r2",
			"regr_slope",
			"regr_sxx",
			"regr_sxy",
			"regr_syy",
			"release",
			"result",
			"return",
			"returns",
			"revoke",
			"right",
			"rollback",
			"rollup",
			"row",
			"row_number",
			"rows",
			"running",
			"savepoint",
			"scope",
			"scroll",
			"search",
			"second",
			"seek",
			"select",
			"sensitive",
			"session_user",
			"set",
			"show",
			"similar",
			"sin",
			"sinh",
			"skip",
			"smallint",
			"some",
			"specific",
			"specifictype",
			"sql",
			"sqlexception",
			"sqlstate",
			"sqlwarning",
			"sqrt",
			"start",
			"static",
			"stddev_pop",
			"stddev_samp",
			"submultiset",
			"subset",
			"substring",
			"substring_regex",
			"succeeds",
			"sum",
			"symmetric",
			"system",
			"system_time",
			"system_user",
			"table",
			"tablesample",
			"tan",
			"tanh",
			"then",
			"time",
			"timestamp",
			"timezone_hour",
			"timezone_minute",
			"to",
			"trailing",
			"translate",
			"translate_regex",
			"translation",
			"treat",
			"trigger",
			"trim",
			"trim_array",
			"true",
			"truncate",
			"uescape",
			"union",
			"unique",
			"unknown",
			"unnest",
			"update",
			"upper",
			"user",
			"using",
			"value",
			"values",
			"value_of",
			"var_pop",
			"var_samp",
			"varbinary",
			"varchar",
			"varying",
			"versioning",
			"when",
			"whenever",
			"where",
			"width_bucket",
			"window",
			"with",
			"within",
			"without",
			"year"
		];
		const RESERVED_FUNCTIONS = [
			"abs",
			"acos",
			"array_agg",
			"asin",
			"atan",
			"avg",
			"cast",
			"ceil",
			"ceiling",
			"coalesce",
			"corr",
			"cos",
			"cosh",
			"count",
			"covar_pop",
			"covar_samp",
			"cume_dist",
			"dense_rank",
			"deref",
			"element",
			"exp",
			"extract",
			"first_value",
			"floor",
			"json_array",
			"json_arrayagg",
			"json_exists",
			"json_object",
			"json_objectagg",
			"json_query",
			"json_table",
			"json_table_primitive",
			"json_value",
			"lag",
			"last_value",
			"lead",
			"listagg",
			"ln",
			"log",
			"log10",
			"lower",
			"max",
			"min",
			"mod",
			"nth_value",
			"ntile",
			"nullif",
			"percent_rank",
			"percentile_cont",
			"percentile_disc",
			"position",
			"position_regex",
			"power",
			"rank",
			"regr_avgx",
			"regr_avgy",
			"regr_count",
			"regr_intercept",
			"regr_r2",
			"regr_slope",
			"regr_sxx",
			"regr_sxy",
			"regr_syy",
			"row_number",
			"sin",
			"sinh",
			"sqrt",
			"stddev_pop",
			"stddev_samp",
			"substring",
			"substring_regex",
			"sum",
			"tan",
			"tanh",
			"translate",
			"translate_regex",
			"treat",
			"trim",
			"trim_array",
			"unnest",
			"upper",
			"value_of",
			"var_pop",
			"var_samp",
			"width_bucket"
		];
		const POSSIBLE_WITHOUT_PARENS = [
			"current_catalog",
			"current_date",
			"current_default_transform_group",
			"current_path",
			"current_role",
			"current_schema",
			"current_transform_group_for_type",
			"current_user",
			"session_user",
			"system_time",
			"system_user",
			"current_time",
			"localtime",
			"current_timestamp",
			"localtimestamp"
		];
		const COMBOS = [
			"create table",
			"insert into",
			"primary key",
			"foreign key",
			"not null",
			"alter table",
			"add constraint",
			"grouping sets",
			"on overflow",
			"character set",
			"respect nulls",
			"ignore nulls",
			"nulls first",
			"nulls last",
			"depth first",
			"breadth first"
		];
		const FUNCTIONS = RESERVED_FUNCTIONS;
		const KEYWORDS = [...RESERVED_WORDS, ...NON_RESERVED_WORDS].filter((keyword) => {
			return !RESERVED_FUNCTIONS.includes(keyword);
		});
		const VARIABLE = {
			scope: "variable",
			match: /@[a-z0-9][a-z0-9_]*/
		};
		const OPERATOR = {
			scope: "operator",
			match: /[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?/,
			relevance: 0
		};
		const FUNCTION_CALL = {
			match: regex.concat(/\b/, regex.either(...FUNCTIONS), /\s*\(/),
			relevance: 0,
			keywords: { built_in: FUNCTIONS }
		};
		function kws_to_regex(list) {
			return regex.concat(/\b/, regex.either(...list.map((kw) => {
				return kw.replace(/\s+/, "\\s+");
			})), /\b/);
		}
		const MULTI_WORD_KEYWORDS = {
			scope: "keyword",
			match: kws_to_regex(COMBOS),
			relevance: 0
		};
		function reduceRelevancy(list, { exceptions, when } = {}) {
			const qualifyFn = when;
			exceptions = exceptions || [];
			return list.map((item) => {
				if (item.match(/\|\d+$/) || exceptions.includes(item)) return item;
				else if (qualifyFn(item)) return `${item}|0`;
				else return item;
			});
		}
		return {
			name: "SQL",
			case_insensitive: true,
			illegal: /[{}]|<\//,
			keywords: {
				$pattern: /\b[\w\.]+/,
				keyword: reduceRelevancy(KEYWORDS, { when: (x) => x.length < 3 }),
				literal: LITERALS,
				type: TYPES,
				built_in: POSSIBLE_WITHOUT_PARENS
			},
			contains: [
				{
					scope: "type",
					match: kws_to_regex(MULTI_WORD_TYPES)
				},
				MULTI_WORD_KEYWORDS,
				FUNCTION_CALL,
				VARIABLE,
				STRING,
				QUOTED_IDENTIFIER,
				hljs.C_NUMBER_MODE,
				hljs.C_BLOCK_COMMENT_MODE,
				COMMENT_MODE,
				OPERATOR
			]
		};
	}
	module.exports = sql;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/swift.js
var require_swift = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* @param {string} value
	* @returns {RegExp}
	* */
	/**
	* @param {RegExp | string } re
	* @returns {string}
	*/
	function source(re) {
		if (!re) return null;
		if (typeof re === "string") return re;
		return re.source;
	}
	/**
	* @param {RegExp | string } re
	* @returns {string}
	*/
	function lookahead(re) {
		return concat("(?=", re, ")");
	}
	/**
	* @param {...(RegExp | string) } args
	* @returns {string}
	*/
	function concat(...args) {
		return args.map((x) => source(x)).join("");
	}
	/**
	* @param { Array<string | RegExp | Object> } args
	* @returns {object}
	*/
	function stripOptionsFromArgs(args) {
		const opts = args[args.length - 1];
		if (typeof opts === "object" && opts.constructor === Object) {
			args.splice(args.length - 1, 1);
			return opts;
		} else return {};
	}
	/** @typedef { {capture?: boolean} } RegexEitherOptions */
	/**
	* Any of the passed expresssions may match
	*
	* Creates a huge this | this | that | that match
	* @param {(RegExp | string)[] | [...(RegExp | string)[], RegexEitherOptions]} args
	* @returns {string}
	*/
	function either(...args) {
		return "(" + (stripOptionsFromArgs(args).capture ? "" : "?:") + args.map((x) => source(x)).join("|") + ")";
	}
	new RegExp(either(/\[(?:[^\\\]]|\\.)*\]/, /\(\?<(?![=!])[^>]+>/, /\(\?'[^']+'/, /\(\??/, /\\([1-9][0-9]*)/, /\\./));
	const keywordWrapper = (keyword) => concat(/\b/, keyword, /\w$/.test(keyword) ? /\b/ : /\B/);
	const dotKeywords = ["Protocol", "Type"].map(keywordWrapper);
	const optionalDotKeywords = ["init", "self"].map(keywordWrapper);
	const keywordTypes = ["Any", "Self"];
	const keywords = [
		"actor",
		"any",
		"associatedtype",
		"async",
		"await",
		/as\?/,
		/as!/,
		"as",
		"borrowing",
		"break",
		"case",
		"catch",
		"class",
		"consume",
		"consuming",
		"continue",
		"convenience",
		"copy",
		"default",
		"defer",
		"deinit",
		"didSet",
		"distributed",
		"do",
		"dynamic",
		"each",
		"else",
		"enum",
		"extension",
		"fallthrough",
		/fileprivate\(set\)/,
		"fileprivate",
		"final",
		"for",
		"func",
		"get",
		"guard",
		"if",
		"import",
		"indirect",
		"infix",
		/init\?/,
		/init!/,
		"inout",
		/internal\(set\)/,
		"internal",
		"in",
		"is",
		"isolated",
		"nonisolated",
		"lazy",
		"let",
		"macro",
		"mutating",
		"nonmutating",
		/open\(set\)/,
		"open",
		"operator",
		"optional",
		"override",
		"package",
		"postfix",
		"precedencegroup",
		"prefix",
		/private\(set\)/,
		"private",
		"protocol",
		/public\(set\)/,
		"public",
		"repeat",
		"required",
		"rethrows",
		"return",
		"set",
		"some",
		"static",
		"struct",
		"subscript",
		"super",
		"switch",
		"throws",
		"throw",
		/try\?/,
		/try!/,
		"try",
		"typealias",
		/unowned\(safe\)/,
		/unowned\(unsafe\)/,
		"unowned",
		"var",
		"weak",
		"where",
		"while",
		"willSet"
	];
	const literals = [
		"false",
		"nil",
		"true"
	];
	const precedencegroupKeywords = [
		"assignment",
		"associativity",
		"higherThan",
		"left",
		"lowerThan",
		"none",
		"right"
	];
	const numberSignKeywords = [
		"#colorLiteral",
		"#column",
		"#dsohandle",
		"#else",
		"#elseif",
		"#endif",
		"#error",
		"#file",
		"#fileID",
		"#fileLiteral",
		"#filePath",
		"#function",
		"#if",
		"#imageLiteral",
		"#keyPath",
		"#line",
		"#selector",
		"#sourceLocation",
		"#warning"
	];
	const builtIns = [
		"abs",
		"all",
		"any",
		"assert",
		"assertionFailure",
		"debugPrint",
		"dump",
		"fatalError",
		"getVaList",
		"isKnownUniquelyReferenced",
		"max",
		"min",
		"numericCast",
		"pointwiseMax",
		"pointwiseMin",
		"precondition",
		"preconditionFailure",
		"print",
		"readLine",
		"repeatElement",
		"sequence",
		"stride",
		"swap",
		"swift_unboxFromSwiftValueWithType",
		"transcode",
		"type",
		"unsafeBitCast",
		"unsafeDowncast",
		"withExtendedLifetime",
		"withUnsafeMutablePointer",
		"withUnsafePointer",
		"withVaList",
		"withoutActuallyEscaping",
		"zip"
	];
	const operatorHead = either(/[/=\-+!*%<>&|^~?]/, /[\u00A1-\u00A7]/, /[\u00A9\u00AB]/, /[\u00AC\u00AE]/, /[\u00B0\u00B1]/, /[\u00B6\u00BB\u00BF\u00D7\u00F7]/, /[\u2016-\u2017]/, /[\u2020-\u2027]/, /[\u2030-\u203E]/, /[\u2041-\u2053]/, /[\u2055-\u205E]/, /[\u2190-\u23FF]/, /[\u2500-\u2775]/, /[\u2794-\u2BFF]/, /[\u2E00-\u2E7F]/, /[\u3001-\u3003]/, /[\u3008-\u3020]/, /[\u3030]/);
	const operatorCharacter = either(operatorHead, /[\u0300-\u036F]/, /[\u1DC0-\u1DFF]/, /[\u20D0-\u20FF]/, /[\uFE00-\uFE0F]/, /[\uFE20-\uFE2F]/);
	const operator = concat(operatorHead, operatorCharacter, "*");
	const identifierHead = either(/[a-zA-Z_]/, /[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/, /[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/, /[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/, /[\u1E00-\u1FFF]/, /[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/, /[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/, /[\u2C00-\u2DFF\u2E80-\u2FFF]/, /[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/, /[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/, /[\uFE47-\uFEFE\uFF00-\uFFFD]/);
	const identifierCharacter = either(identifierHead, /\d/, /[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/);
	const identifier = concat(identifierHead, identifierCharacter, "*");
	const typeIdentifier = concat(/[A-Z]/, identifierCharacter, "*");
	const keywordAttributes = [
		"attached",
		"autoclosure",
		concat(/convention\(/, either("swift", "block", "c"), /\)/),
		"discardableResult",
		"dynamicCallable",
		"dynamicMemberLookup",
		"escaping",
		"freestanding",
		"frozen",
		"GKInspectable",
		"IBAction",
		"IBDesignable",
		"IBInspectable",
		"IBOutlet",
		"IBSegueAction",
		"inlinable",
		"main",
		"nonobjc",
		"NSApplicationMain",
		"NSCopying",
		"NSManaged",
		concat(/objc\(/, identifier, /\)/),
		"objc",
		"objcMembers",
		"propertyWrapper",
		"requires_stored_property_inits",
		"resultBuilder",
		"Sendable",
		"testable",
		"UIApplicationMain",
		"unchecked",
		"unknown",
		"usableFromInline",
		"warn_unqualified_access"
	];
	const availabilityKeywords = [
		"iOS",
		"iOSApplicationExtension",
		"macOS",
		"macOSApplicationExtension",
		"macCatalyst",
		"macCatalystApplicationExtension",
		"watchOS",
		"watchOSApplicationExtension",
		"tvOS",
		"tvOSApplicationExtension",
		"swift"
	];
	/** @type LanguageFn */
	function swift(hljs) {
		const WHITESPACE = {
			match: /\s+/,
			relevance: 0
		};
		const BLOCK_COMMENT = hljs.COMMENT("/\\*", "\\*/", { contains: ["self"] });
		const COMMENTS = [hljs.C_LINE_COMMENT_MODE, BLOCK_COMMENT];
		const DOT_KEYWORD = {
			match: [/\./, either(...dotKeywords, ...optionalDotKeywords)],
			className: { 2: "keyword" }
		};
		const KEYWORD_GUARD = {
			match: concat(/\./, either(...keywords)),
			relevance: 0
		};
		const PLAIN_KEYWORDS = keywords.filter((kw) => typeof kw === "string").concat(["_|0"]);
		const KEYWORD = { variants: [{
			className: "keyword",
			match: either(...keywords.filter((kw) => typeof kw !== "string").concat(keywordTypes).map(keywordWrapper), ...optionalDotKeywords)
		}] };
		const KEYWORDS = {
			$pattern: either(/\b\w+/, /#\w+/),
			keyword: PLAIN_KEYWORDS.concat(numberSignKeywords),
			literal: literals
		};
		const KEYWORD_MODES = [
			DOT_KEYWORD,
			KEYWORD_GUARD,
			KEYWORD
		];
		const BUILT_INS = [{
			match: concat(/\./, either(...builtIns)),
			relevance: 0
		}, {
			className: "built_in",
			match: concat(/\b/, either(...builtIns), /(?=\()/)
		}];
		const OPERATOR_GUARD = {
			match: /->/,
			relevance: 0
		};
		const OPERATORS = [OPERATOR_GUARD, {
			className: "operator",
			relevance: 0,
			variants: [{ match: operator }, { match: `\\.(\\.|${operatorCharacter})+` }]
		}];
		const decimalDigits = "([0-9]_*)+";
		const hexDigits = "([0-9a-fA-F]_*)+";
		const NUMBER = {
			className: "number",
			relevance: 0,
			variants: [
				{ match: `\\b(${decimalDigits})(\\.(${decimalDigits}))?([eE][+-]?(${decimalDigits}))?\\b` },
				{ match: `\\b0x(${hexDigits})(\\.(${hexDigits}))?([pP][+-]?(${decimalDigits}))?\\b` },
				{ match: /\b0o([0-7]_*)+\b/ },
				{ match: /\b0b([01]_*)+\b/ }
			]
		};
		const ESCAPED_CHARACTER = (rawDelimiter = "") => ({
			className: "subst",
			variants: [{ match: concat(/\\/, rawDelimiter, /[0\\tnr"']/) }, { match: concat(/\\/, rawDelimiter, /u\{[0-9a-fA-F]{1,8}\}/) }]
		});
		const ESCAPED_NEWLINE = (rawDelimiter = "") => ({
			className: "subst",
			match: concat(/\\/, rawDelimiter, /[\t ]*(?:[\r\n]|\r\n)/)
		});
		const INTERPOLATION = (rawDelimiter = "") => ({
			className: "subst",
			label: "interpol",
			begin: concat(/\\/, rawDelimiter, /\(/),
			end: /\)/
		});
		const MULTILINE_STRING = (rawDelimiter = "") => ({
			begin: concat(rawDelimiter, /"""/),
			end: concat(/"""/, rawDelimiter),
			contains: [
				ESCAPED_CHARACTER(rawDelimiter),
				ESCAPED_NEWLINE(rawDelimiter),
				INTERPOLATION(rawDelimiter)
			]
		});
		const SINGLE_LINE_STRING = (rawDelimiter = "") => ({
			begin: concat(rawDelimiter, /"/),
			end: concat(/"/, rawDelimiter),
			contains: [ESCAPED_CHARACTER(rawDelimiter), INTERPOLATION(rawDelimiter)]
		});
		const STRING = {
			className: "string",
			variants: [
				MULTILINE_STRING(),
				MULTILINE_STRING("#"),
				MULTILINE_STRING("##"),
				MULTILINE_STRING("###"),
				SINGLE_LINE_STRING(),
				SINGLE_LINE_STRING("#"),
				SINGLE_LINE_STRING("##"),
				SINGLE_LINE_STRING("###")
			]
		};
		const REGEXP_CONTENTS = [hljs.BACKSLASH_ESCAPE, {
			begin: /\[/,
			end: /\]/,
			relevance: 0,
			contains: [hljs.BACKSLASH_ESCAPE]
		}];
		const BARE_REGEXP_LITERAL = {
			begin: /\/[^\s](?=[^/\n]*\/)/,
			end: /\//,
			contains: REGEXP_CONTENTS
		};
		const EXTENDED_REGEXP_LITERAL = (rawDelimiter) => {
			const begin = concat(rawDelimiter, /\//);
			const end = concat(/\//, rawDelimiter);
			return {
				begin,
				end,
				contains: [...REGEXP_CONTENTS, {
					scope: "comment",
					begin: `#(?!.*${end})`,
					end: /$/
				}]
			};
		};
		const REGEXP = {
			scope: "regexp",
			variants: [
				EXTENDED_REGEXP_LITERAL("###"),
				EXTENDED_REGEXP_LITERAL("##"),
				EXTENDED_REGEXP_LITERAL("#"),
				BARE_REGEXP_LITERAL
			]
		};
		const QUOTED_IDENTIFIER = { match: concat(/`/, identifier, /`/) };
		const IDENTIFIERS = [
			QUOTED_IDENTIFIER,
			{
				className: "variable",
				match: /\$\d+/
			},
			{
				className: "variable",
				match: `\\$${identifierCharacter}+`
			}
		];
		const ATTRIBUTES = [
			{
				match: /(@|#(un)?)available/,
				scope: "keyword",
				starts: { contains: [{
					begin: /\(/,
					end: /\)/,
					keywords: availabilityKeywords,
					contains: [
						...OPERATORS,
						NUMBER,
						STRING
					]
				}] }
			},
			{
				scope: "keyword",
				match: concat(/@/, either(...keywordAttributes), lookahead(either(/\(/, /\s+/)))
			},
			{
				scope: "meta",
				match: concat(/@/, identifier)
			}
		];
		const TYPE = {
			match: lookahead(/\b[A-Z]/),
			relevance: 0,
			contains: [
				{
					className: "type",
					match: concat(/(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/, identifierCharacter, "+")
				},
				{
					className: "type",
					match: typeIdentifier,
					relevance: 0
				},
				{
					match: /[?!]+/,
					relevance: 0
				},
				{
					match: /\.\.\./,
					relevance: 0
				},
				{
					match: concat(/\s+&\s+/, lookahead(typeIdentifier)),
					relevance: 0
				}
			]
		};
		const GENERIC_ARGUMENTS = {
			begin: /</,
			end: />/,
			keywords: KEYWORDS,
			contains: [
				...COMMENTS,
				...KEYWORD_MODES,
				...ATTRIBUTES,
				OPERATOR_GUARD,
				TYPE
			]
		};
		TYPE.contains.push(GENERIC_ARGUMENTS);
		const TUPLE = {
			begin: /\(/,
			end: /\)/,
			relevance: 0,
			keywords: KEYWORDS,
			contains: [
				"self",
				{
					match: concat(identifier, /\s*:/),
					keywords: "_|0",
					relevance: 0
				},
				...COMMENTS,
				REGEXP,
				...KEYWORD_MODES,
				...BUILT_INS,
				...OPERATORS,
				NUMBER,
				STRING,
				...IDENTIFIERS,
				...ATTRIBUTES,
				TYPE
			]
		};
		const GENERIC_PARAMETERS = {
			begin: /</,
			end: />/,
			keywords: "repeat each",
			contains: [...COMMENTS, TYPE]
		};
		const FUNCTION_PARAMETERS = {
			begin: /\(/,
			end: /\)/,
			keywords: KEYWORDS,
			contains: [
				{
					begin: either(lookahead(concat(identifier, /\s*:/)), lookahead(concat(identifier, /\s+/, identifier, /\s*:/))),
					end: /:/,
					relevance: 0,
					contains: [{
						className: "keyword",
						match: /\b_\b/
					}, {
						className: "params",
						match: identifier
					}]
				},
				...COMMENTS,
				...KEYWORD_MODES,
				...OPERATORS,
				NUMBER,
				STRING,
				...ATTRIBUTES,
				TYPE,
				TUPLE
			],
			endsParent: true,
			illegal: /["']/
		};
		const FUNCTION_OR_MACRO = {
			match: [
				/(func|macro)/,
				/\s+/,
				either(QUOTED_IDENTIFIER.match, identifier, operator)
			],
			className: {
				1: "keyword",
				3: "title.function"
			},
			contains: [
				GENERIC_PARAMETERS,
				FUNCTION_PARAMETERS,
				WHITESPACE
			],
			illegal: [/\[/, /%/]
		};
		const INIT_SUBSCRIPT = {
			match: [/\b(?:subscript|init[?!]?)/, /\s*(?=[<(])/],
			className: { 1: "keyword" },
			contains: [
				GENERIC_PARAMETERS,
				FUNCTION_PARAMETERS,
				WHITESPACE
			],
			illegal: /\[|%/
		};
		const OPERATOR_DECLARATION = {
			match: [
				/operator/,
				/\s+/,
				operator
			],
			className: {
				1: "keyword",
				3: "title"
			}
		};
		const PRECEDENCEGROUP = {
			begin: [
				/precedencegroup/,
				/\s+/,
				typeIdentifier
			],
			className: {
				1: "keyword",
				3: "title"
			},
			contains: [TYPE],
			keywords: [...precedencegroupKeywords, ...literals],
			end: /}/
		};
		const CLASS_FUNC_DECLARATION = {
			match: [
				/class\b/,
				/\s+/,
				/func\b/,
				/\s+/,
				/\b[A-Za-z_][A-Za-z0-9_]*\b/
			],
			scope: {
				1: "keyword",
				3: "keyword",
				5: "title.function"
			}
		};
		const CLASS_VAR_DECLARATION = {
			match: [
				/class\b/,
				/\s+/,
				/var\b/
			],
			scope: {
				1: "keyword",
				3: "keyword"
			}
		};
		const TYPE_DECLARATION = {
			begin: [
				/(struct|protocol|class|extension|enum|actor)/,
				/\s+/,
				identifier,
				/\s*/
			],
			beginScope: {
				1: "keyword",
				3: "title.class"
			},
			keywords: KEYWORDS,
			contains: [
				GENERIC_PARAMETERS,
				...KEYWORD_MODES,
				{
					begin: /:/,
					end: /\{/,
					keywords: KEYWORDS,
					contains: [{
						scope: "title.class.inherited",
						match: typeIdentifier
					}, ...KEYWORD_MODES],
					relevance: 0
				}
			]
		};
		for (const variant of STRING.variants) {
			const interpolation = variant.contains.find((mode) => mode.label === "interpol");
			interpolation.keywords = KEYWORDS;
			const submodes = [
				...KEYWORD_MODES,
				...BUILT_INS,
				...OPERATORS,
				NUMBER,
				STRING,
				...IDENTIFIERS
			];
			interpolation.contains = [...submodes, {
				begin: /\(/,
				end: /\)/,
				contains: ["self", ...submodes]
			}];
		}
		return {
			name: "Swift",
			keywords: KEYWORDS,
			contains: [
				...COMMENTS,
				FUNCTION_OR_MACRO,
				INIT_SUBSCRIPT,
				CLASS_FUNC_DECLARATION,
				CLASS_VAR_DECLARATION,
				TYPE_DECLARATION,
				OPERATOR_DECLARATION,
				PRECEDENCEGROUP,
				{
					beginKeywords: "import",
					end: /$/,
					contains: [...COMMENTS],
					relevance: 0
				},
				REGEXP,
				...KEYWORD_MODES,
				...BUILT_INS,
				...OPERATORS,
				NUMBER,
				STRING,
				...IDENTIFIERS,
				...ATTRIBUTES,
				TYPE,
				TUPLE
			]
		};
	}
	module.exports = swift;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/yaml.js
var require_yaml = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function yaml(hljs) {
		const LITERALS = "true false yes no null";
		const URI_CHARACTERS = "[\\w#;/?:@&=+$,.~*'()[\\]]+";
		const KEY = {
			className: "attr",
			variants: [
				{ begin: /[\w*@][\w*@ :()\./-]*:(?=[ \t]|$)/ },
				{ begin: /"[\w*@][\w*@ :()\./-]*":(?=[ \t]|$)/ },
				{ begin: /'[\w*@][\w*@ :()\./-]*':(?=[ \t]|$)/ }
			]
		};
		const TEMPLATE_VARIABLES = {
			className: "template-variable",
			variants: [{
				begin: /\{\{/,
				end: /\}\}/
			}, {
				begin: /%\{/,
				end: /\}/
			}]
		};
		const SINGLE_QUOTE_STRING = {
			className: "string",
			relevance: 0,
			begin: /'/,
			end: /'/,
			contains: [{
				match: /''/,
				scope: "char.escape",
				relevance: 0
			}]
		};
		const STRING = {
			className: "string",
			relevance: 0,
			variants: [{
				begin: /"/,
				end: /"/
			}, { begin: /\S+/ }],
			contains: [hljs.BACKSLASH_ESCAPE, TEMPLATE_VARIABLES]
		};
		const CONTAINER_STRING = hljs.inherit(STRING, { variants: [
			{
				begin: /'/,
				end: /'/,
				contains: [{
					begin: /''/,
					relevance: 0
				}]
			},
			{
				begin: /"/,
				end: /"/
			},
			{ begin: /[^\s,{}[\]]+/ }
		] });
		const TIMESTAMP = {
			className: "number",
			begin: "\\b[0-9]{4}(-[0-9][0-9]){0,2}([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?(\\.[0-9]*)?([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?\\b"
		};
		const VALUE_CONTAINER = {
			end: ",",
			endsWithParent: true,
			excludeEnd: true,
			keywords: LITERALS,
			relevance: 0
		};
		const OBJECT = {
			begin: /\{/,
			end: /\}/,
			contains: [VALUE_CONTAINER],
			illegal: "\\n",
			relevance: 0
		};
		const ARRAY = {
			begin: "\\[",
			end: "\\]",
			contains: [VALUE_CONTAINER],
			illegal: "\\n",
			relevance: 0
		};
		const MODES = [
			KEY,
			{
				className: "meta",
				begin: "^---\\s*$",
				relevance: 10
			},
			{
				className: "string",
				begin: "[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"
			},
			{
				begin: "<%[%=-]?",
				end: "[%-]?%>",
				subLanguage: "ruby",
				excludeBegin: true,
				excludeEnd: true,
				relevance: 0
			},
			{
				className: "type",
				begin: "!\\w+!" + URI_CHARACTERS
			},
			{
				className: "type",
				begin: "!<" + URI_CHARACTERS + ">"
			},
			{
				className: "type",
				begin: "!" + URI_CHARACTERS
			},
			{
				className: "type",
				begin: "!!" + URI_CHARACTERS
			},
			{
				className: "meta",
				begin: "&" + hljs.UNDERSCORE_IDENT_RE + "$"
			},
			{
				className: "meta",
				begin: "\\*" + hljs.UNDERSCORE_IDENT_RE + "$"
			},
			{
				className: "bullet",
				begin: "-(?=[ ]|$)",
				relevance: 0
			},
			hljs.HASH_COMMENT_MODE,
			{
				beginKeywords: LITERALS,
				keywords: { literal: LITERALS }
			},
			TIMESTAMP,
			{
				className: "number",
				begin: hljs.C_NUMBER_RE + "\\b",
				relevance: 0
			},
			OBJECT,
			ARRAY,
			SINGLE_QUOTE_STRING,
			STRING
		];
		const VALUE_MODES = [...MODES];
		VALUE_MODES.pop();
		VALUE_MODES.push(CONTAINER_STRING);
		VALUE_CONTAINER.contains = VALUE_MODES;
		return {
			name: "YAML",
			case_insensitive: true,
			aliases: ["yml"],
			contains: MODES
		};
	}
	module.exports = yaml;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/typescript.js
var require_typescript = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const IDENT_RE = "[A-Za-z$_][0-9A-Za-z$_]*";
	const KEYWORDS = [
		"as",
		"in",
		"of",
		"if",
		"for",
		"while",
		"finally",
		"var",
		"new",
		"function",
		"do",
		"return",
		"void",
		"else",
		"break",
		"catch",
		"instanceof",
		"with",
		"throw",
		"case",
		"default",
		"try",
		"switch",
		"continue",
		"typeof",
		"delete",
		"let",
		"yield",
		"const",
		"class",
		"debugger",
		"async",
		"await",
		"static",
		"import",
		"from",
		"export",
		"extends",
		"using"
	];
	const LITERALS = [
		"true",
		"false",
		"null",
		"undefined",
		"NaN",
		"Infinity"
	];
	const TYPES = [
		"Object",
		"Function",
		"Boolean",
		"Symbol",
		"Math",
		"Date",
		"Number",
		"BigInt",
		"String",
		"RegExp",
		"Array",
		"Float32Array",
		"Float64Array",
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Int32Array",
		"Uint16Array",
		"Uint32Array",
		"BigInt64Array",
		"BigUint64Array",
		"Set",
		"Map",
		"WeakSet",
		"WeakMap",
		"ArrayBuffer",
		"SharedArrayBuffer",
		"Atomics",
		"DataView",
		"JSON",
		"Promise",
		"Generator",
		"GeneratorFunction",
		"AsyncFunction",
		"Reflect",
		"Proxy",
		"Intl",
		"WebAssembly"
	];
	const ERROR_TYPES = [
		"Error",
		"EvalError",
		"InternalError",
		"RangeError",
		"ReferenceError",
		"SyntaxError",
		"TypeError",
		"URIError"
	];
	const BUILT_IN_GLOBALS = [
		"setInterval",
		"setTimeout",
		"clearInterval",
		"clearTimeout",
		"require",
		"exports",
		"eval",
		"isFinite",
		"isNaN",
		"parseFloat",
		"parseInt",
		"decodeURI",
		"decodeURIComponent",
		"encodeURI",
		"encodeURIComponent",
		"escape",
		"unescape"
	];
	const BUILT_IN_VARIABLES = [
		"arguments",
		"this",
		"super",
		"console",
		"window",
		"document",
		"localStorage",
		"sessionStorage",
		"module",
		"self",
		"global"
	];
	const BUILT_INS = [].concat(BUILT_IN_GLOBALS, TYPES, ERROR_TYPES);
	/** @type LanguageFn */
	function javascript(hljs) {
		const regex = hljs.regex;
		/**
		* Takes a string like "<Booger" and checks to see
		* if we can find a matching "</Booger" later in the
		* content.
		* @param {RegExpMatchArray} match
		* @param {{after:number}} param1
		*/
		const hasClosingTag = (match, { after }) => {
			const tag = "</" + match[0].slice(1);
			return match.input.indexOf(tag, after) !== -1;
		};
		const IDENT_RE$1 = IDENT_RE;
		const FRAGMENT = {
			begin: "<>",
			end: "</>"
		};
		const XML_SELF_CLOSING = /<[A-Za-z0-9\\._:-]+\s*\/>/;
		const XML_TAG = {
			begin: /<[A-Za-z0-9\\._:-]+/,
			end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
			/**
			* @param {RegExpMatchArray} match
			* @param {CallbackResponse} response
			*/
			isTrulyOpeningTag: (match, response) => {
				const afterMatchIndex = match[0].length + match.index;
				const nextChar = match.input[afterMatchIndex];
				if (nextChar === "<" || nextChar === ",") {
					response.ignoreMatch();
					return;
				}
				if (nextChar === ">") {
					if (!hasClosingTag(match, { after: afterMatchIndex })) response.ignoreMatch();
				}
				let m;
				const afterMatch = match.input.substring(afterMatchIndex);
				if (m = afterMatch.match(/^\s*=/)) {
					response.ignoreMatch();
					return;
				}
				if (m = afterMatch.match(/^\s+extends\s+/)) {
					if (m.index === 0) {
						response.ignoreMatch();
						return;
					}
				}
			}
		};
		const KEYWORDS$1 = {
			$pattern: IDENT_RE,
			keyword: KEYWORDS,
			literal: LITERALS,
			built_in: BUILT_INS,
			"variable.language": BUILT_IN_VARIABLES
		};
		const decimalDigits = "[0-9](_?[0-9])*";
		const frac = `\\.(${decimalDigits})`;
		const decimalInteger = `0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`;
		const NUMBER = {
			className: "number",
			variants: [
				{ begin: `(\\b(${decimalInteger})((${frac})|\\.)?|(${frac}))[eE][+-]?(${decimalDigits})\\b` },
				{ begin: `\\b(${decimalInteger})\\b((${frac})\\b|\\.)?|(${frac})\\b` },
				{ begin: `\\b(0|[1-9](_?[0-9])*)n\\b` },
				{ begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b" },
				{ begin: "\\b0[bB][0-1](_?[0-1])*n?\\b" },
				{ begin: "\\b0[oO][0-7](_?[0-7])*n?\\b" },
				{ begin: "\\b0[0-7]+n?\\b" }
			],
			relevance: 0
		};
		const SUBST = {
			className: "subst",
			begin: "\\$\\{",
			end: "\\}",
			keywords: KEYWORDS$1,
			contains: []
		};
		const HTML_TEMPLATE = {
			begin: ".?html`",
			end: "",
			starts: {
				end: "`",
				returnEnd: false,
				contains: [hljs.BACKSLASH_ESCAPE, SUBST],
				subLanguage: "xml"
			}
		};
		const CSS_TEMPLATE = {
			begin: ".?css`",
			end: "",
			starts: {
				end: "`",
				returnEnd: false,
				contains: [hljs.BACKSLASH_ESCAPE, SUBST],
				subLanguage: "css"
			}
		};
		const GRAPHQL_TEMPLATE = {
			begin: ".?gql`",
			end: "",
			starts: {
				end: "`",
				returnEnd: false,
				contains: [hljs.BACKSLASH_ESCAPE, SUBST],
				subLanguage: "graphql"
			}
		};
		const TEMPLATE_STRING = {
			className: "string",
			begin: "`",
			end: "`",
			contains: [hljs.BACKSLASH_ESCAPE, SUBST]
		};
		const COMMENT = {
			className: "comment",
			variants: [
				hljs.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
					relevance: 0,
					contains: [{
						begin: "(?=@[A-Za-z]+)",
						relevance: 0,
						contains: [
							{
								className: "doctag",
								begin: "@[A-Za-z]+"
							},
							{
								className: "type",
								begin: "\\{",
								end: "\\}",
								excludeEnd: true,
								excludeBegin: true,
								relevance: 0
							},
							{
								className: "variable",
								begin: IDENT_RE$1 + "(?=\\s*(-)|$)",
								endsParent: true,
								relevance: 0
							},
							{
								begin: /(?=[^\n])\s/,
								relevance: 0
							}
						]
					}]
				}),
				hljs.C_BLOCK_COMMENT_MODE,
				hljs.C_LINE_COMMENT_MODE
			]
		};
		const SUBST_INTERNALS = [
			hljs.APOS_STRING_MODE,
			hljs.QUOTE_STRING_MODE,
			HTML_TEMPLATE,
			CSS_TEMPLATE,
			GRAPHQL_TEMPLATE,
			TEMPLATE_STRING,
			{ match: /\$\d+/ },
			NUMBER
		];
		SUBST.contains = SUBST_INTERNALS.concat({
			begin: /\{/,
			end: /\}/,
			keywords: KEYWORDS$1,
			contains: ["self"].concat(SUBST_INTERNALS)
		});
		const SUBST_AND_COMMENTS = [].concat(COMMENT, SUBST.contains);
		const PARAMS_CONTAINS = SUBST_AND_COMMENTS.concat([{
			begin: /(\s*)\(/,
			end: /\)/,
			keywords: KEYWORDS$1,
			contains: ["self"].concat(SUBST_AND_COMMENTS)
		}]);
		const PARAMS = {
			className: "params",
			begin: /(\s*)\(/,
			end: /\)/,
			excludeBegin: true,
			excludeEnd: true,
			keywords: KEYWORDS$1,
			contains: PARAMS_CONTAINS
		};
		const CLASS_OR_EXTENDS = { variants: [{
			match: [
				/class/,
				/\s+/,
				IDENT_RE$1,
				/\s+/,
				/extends/,
				/\s+/,
				regex.concat(IDENT_RE$1, "(", regex.concat(/\./, IDENT_RE$1), ")*")
			],
			scope: {
				1: "keyword",
				3: "title.class",
				5: "keyword",
				7: "title.class.inherited"
			}
		}, {
			match: [
				/class/,
				/\s+/,
				IDENT_RE$1
			],
			scope: {
				1: "keyword",
				3: "title.class"
			}
		}] };
		const CLASS_REFERENCE = {
			relevance: 0,
			match: regex.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
			className: "title.class",
			keywords: { _: [...TYPES, ...ERROR_TYPES] }
		};
		const USE_STRICT = {
			label: "use_strict",
			className: "meta",
			relevance: 10,
			begin: /^\s*['"]use (strict|asm)['"]/
		};
		const FUNCTION_DEFINITION = {
			variants: [{ match: [
				/function/,
				/\s+/,
				IDENT_RE$1,
				/(?=\s*\()/
			] }, { match: [/function/, /\s*(?=\()/] }],
			className: {
				1: "keyword",
				3: "title.function"
			},
			label: "func.def",
			contains: [PARAMS],
			illegal: /%/
		};
		const UPPER_CASE_CONSTANT = {
			relevance: 0,
			match: /\b[A-Z][A-Z_0-9]+\b/,
			className: "variable.constant"
		};
		function noneOf(list) {
			return regex.concat("(?!", list.join("|"), ")");
		}
		const FUNCTION_CALL = {
			match: regex.concat(/\b/, noneOf([
				...BUILT_IN_GLOBALS,
				"super",
				"import",
				"await"
			].map((x) => `${x}\\s*\\(`)), IDENT_RE$1, regex.lookahead(/\s*\(/)),
			className: "title.function",
			relevance: 0
		};
		const PROPERTY_ACCESS = {
			begin: regex.concat(/\./, regex.lookahead(regex.concat(IDENT_RE$1, /(?![0-9A-Za-z$_(])/))),
			end: IDENT_RE$1,
			excludeBegin: true,
			keywords: "prototype",
			className: "property",
			relevance: 0
		};
		const GETTER_OR_SETTER = {
			match: [
				/get|set/,
				/\s+/,
				IDENT_RE$1,
				/(?=\()/
			],
			className: {
				1: "keyword",
				3: "title.function"
			},
			contains: [{ begin: /\(\)/ }, PARAMS]
		};
		const FUNC_LEAD_IN_RE = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + hljs.UNDERSCORE_IDENT_RE + ")\\s*=>";
		const FUNCTION_VARIABLE = {
			match: [
				/const|var|let/,
				/\s+/,
				IDENT_RE$1,
				/\s*/,
				/=\s*/,
				/(async\s*)?/,
				regex.lookahead(FUNC_LEAD_IN_RE)
			],
			keywords: "async",
			className: {
				1: "keyword",
				3: "title.function"
			},
			contains: [PARAMS]
		};
		return {
			name: "JavaScript",
			aliases: [
				"js",
				"jsx",
				"mjs",
				"cjs"
			],
			keywords: KEYWORDS$1,
			exports: {
				PARAMS_CONTAINS,
				CLASS_REFERENCE
			},
			illegal: /#(?![$_A-Za-z])/,
			contains: [
				hljs.SHEBANG({
					label: "shebang",
					binary: "node",
					relevance: 5
				}),
				USE_STRICT,
				hljs.APOS_STRING_MODE,
				hljs.QUOTE_STRING_MODE,
				HTML_TEMPLATE,
				CSS_TEMPLATE,
				GRAPHQL_TEMPLATE,
				TEMPLATE_STRING,
				COMMENT,
				{ match: /\$\d+/ },
				NUMBER,
				CLASS_REFERENCE,
				{
					scope: "attr",
					match: IDENT_RE$1 + regex.lookahead(":"),
					relevance: 0
				},
				FUNCTION_VARIABLE,
				{
					begin: "(" + hljs.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
					keywords: "return throw case",
					relevance: 0,
					contains: [
						COMMENT,
						hljs.REGEXP_MODE,
						{
							className: "function",
							begin: FUNC_LEAD_IN_RE,
							returnBegin: true,
							end: "\\s*=>",
							contains: [{
								className: "params",
								variants: [
									{
										begin: hljs.UNDERSCORE_IDENT_RE,
										relevance: 0
									},
									{
										className: null,
										begin: /\(\s*\)/,
										skip: true
									},
									{
										begin: /(\s*)\(/,
										end: /\)/,
										excludeBegin: true,
										excludeEnd: true,
										keywords: KEYWORDS$1,
										contains: PARAMS_CONTAINS
									}
								]
							}]
						},
						{
							begin: /,/,
							relevance: 0
						},
						{
							match: /\s+/,
							relevance: 0
						},
						{
							variants: [
								{
									begin: FRAGMENT.begin,
									end: FRAGMENT.end
								},
								{ match: XML_SELF_CLOSING },
								{
									begin: XML_TAG.begin,
									"on:begin": XML_TAG.isTrulyOpeningTag,
									end: XML_TAG.end
								}
							],
							subLanguage: "xml",
							contains: [{
								begin: XML_TAG.begin,
								end: XML_TAG.end,
								skip: true,
								contains: ["self"]
							}]
						}
					]
				},
				FUNCTION_DEFINITION,
				{ beginKeywords: "while if switch catch for" },
				{
					begin: "\\b(?!function)" + hljs.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
					returnBegin: true,
					label: "func.def",
					contains: [PARAMS, hljs.inherit(hljs.TITLE_MODE, {
						begin: IDENT_RE$1,
						className: "title.function"
					})]
				},
				{
					match: /\.\.\./,
					relevance: 0
				},
				PROPERTY_ACCESS,
				{
					match: "\\$" + IDENT_RE$1,
					relevance: 0
				},
				{
					match: [/\bconstructor(?=\s*\()/],
					className: { 1: "title.function" },
					contains: [PARAMS]
				},
				FUNCTION_CALL,
				UPPER_CASE_CONSTANT,
				CLASS_OR_EXTENDS,
				GETTER_OR_SETTER,
				{ match: /\$[(.]/ }
			]
		};
	}
	/** @type LanguageFn */
	function typescript(hljs) {
		const regex = hljs.regex;
		const tsLanguage = javascript(hljs);
		const IDENT_RE$1 = IDENT_RE;
		const TYPES = [
			"any",
			"void",
			"number",
			"boolean",
			"string",
			"object",
			"never",
			"symbol",
			"bigint",
			"unknown"
		];
		const NAMESPACE = {
			begin: [
				/namespace/,
				/\s+/,
				hljs.IDENT_RE
			],
			beginScope: {
				1: "keyword",
				3: "title.class"
			}
		};
		const INTERFACE = {
			beginKeywords: "interface",
			end: /\{/,
			excludeEnd: true,
			keywords: {
				keyword: "interface extends",
				built_in: TYPES
			},
			contains: [tsLanguage.exports.CLASS_REFERENCE]
		};
		const USE_STRICT = {
			className: "meta",
			relevance: 10,
			begin: /^\s*['"]use strict['"]/
		};
		const KEYWORDS$1 = {
			$pattern: IDENT_RE,
			keyword: KEYWORDS.concat([
				"type",
				"interface",
				"public",
				"private",
				"protected",
				"implements",
				"declare",
				"abstract",
				"readonly",
				"enum",
				"override",
				"satisfies"
			]),
			literal: LITERALS,
			built_in: BUILT_INS.concat(TYPES),
			"variable.language": BUILT_IN_VARIABLES
		};
		const DECORATOR = {
			className: "meta",
			begin: "@" + IDENT_RE$1
		};
		const swapMode = (mode, label, replacement) => {
			const indx = mode.contains.findIndex((m) => m.label === label);
			if (indx === -1) throw new Error("can not find mode to replace");
			mode.contains.splice(indx, 1, replacement);
		};
		Object.assign(tsLanguage.keywords, KEYWORDS$1);
		tsLanguage.exports.PARAMS_CONTAINS.push(DECORATOR);
		const ATTRIBUTE_HIGHLIGHT = tsLanguage.contains.find((c) => c.scope === "attr");
		const OPTIONAL_KEY_OR_ARGUMENT = Object.assign({}, ATTRIBUTE_HIGHLIGHT, { match: regex.concat(IDENT_RE$1, regex.lookahead(/\s*\?:/)) });
		tsLanguage.exports.PARAMS_CONTAINS.push([
			tsLanguage.exports.CLASS_REFERENCE,
			ATTRIBUTE_HIGHLIGHT,
			OPTIONAL_KEY_OR_ARGUMENT
		]);
		tsLanguage.contains = tsLanguage.contains.concat([
			DECORATOR,
			NAMESPACE,
			INTERFACE,
			OPTIONAL_KEY_OR_ARGUMENT
		]);
		swapMode(tsLanguage, "shebang", hljs.SHEBANG());
		swapMode(tsLanguage, "use_strict", USE_STRICT);
		const functionDeclaration = tsLanguage.contains.find((m) => m.label === "func.def");
		functionDeclaration.relevance = 0;
		Object.assign(tsLanguage, {
			name: "TypeScript",
			aliases: [
				"ts",
				"tsx",
				"mts",
				"cts"
			]
		});
		return tsLanguage;
	}
	module.exports = typescript;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/vbnet.js
var require_vbnet = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function vbnet(hljs) {
		const regex = hljs.regex;
		/**
		* Character Literal
		* Either a single character ("a"C) or an escaped double quote (""""C).
		*/
		const CHARACTER = {
			className: "string",
			begin: /"(""|[^/n])"C\b/
		};
		const STRING = {
			className: "string",
			begin: /"/,
			end: /"/,
			illegal: /\n/,
			contains: [{ begin: /""/ }]
		};
		/** Date Literals consist of a date, a time, or both separated by whitespace, surrounded by # */
		const MM_DD_YYYY = /\d{1,2}\/\d{1,2}\/\d{4}/;
		const YYYY_MM_DD = /\d{4}-\d{1,2}-\d{1,2}/;
		const TIME_12H = /(\d|1[012])(:\d+){0,2} *(AM|PM)/;
		const TIME_24H = /\d{1,2}(:\d{1,2}){1,2}/;
		const DATE = {
			className: "literal",
			variants: [
				{ begin: regex.concat(/# */, regex.either(YYYY_MM_DD, MM_DD_YYYY), / *#/) },
				{ begin: regex.concat(/# */, TIME_24H, / *#/) },
				{ begin: regex.concat(/# */, TIME_12H, / *#/) },
				{ begin: regex.concat(/# */, regex.either(YYYY_MM_DD, MM_DD_YYYY), / +/, regex.either(TIME_12H, TIME_24H), / *#/) }
			]
		};
		const NUMBER = {
			className: "number",
			relevance: 0,
			variants: [
				{ begin: /\b\d[\d_]*((\.[\d_]+(E[+-]?[\d_]+)?)|(E[+-]?[\d_]+))[RFD@!#]?/ },
				{ begin: /\b\d[\d_]*((U?[SIL])|[%&])?/ },
				{ begin: /&H[\dA-F_]+((U?[SIL])|[%&])?/ },
				{ begin: /&O[0-7_]+((U?[SIL])|[%&])?/ },
				{ begin: /&B[01_]+((U?[SIL])|[%&])?/ }
			]
		};
		const LABEL = {
			className: "label",
			begin: /^\w+:/
		};
		const DOC_COMMENT = hljs.COMMENT(/'''/, /$/, { contains: [{
			className: "doctag",
			begin: /<\/?/,
			end: />/
		}] });
		const COMMENT = hljs.COMMENT(null, /$/, { variants: [{ begin: /'/ }, { begin: /([\t ]|^)REM(?=\s)/ }] });
		return {
			name: "Visual Basic .NET",
			aliases: ["vb"],
			case_insensitive: true,
			classNameAliases: { label: "symbol" },
			keywords: {
				keyword: "addhandler alias aggregate ansi as async assembly auto binary by byref byval call case catch class compare const continue custom declare default delegate dim distinct do each equals else elseif end enum erase error event exit explicit finally for friend from function get global goto group handles if implements imports in inherits interface into iterator join key let lib loop me mid module mustinherit mustoverride mybase myclass namespace narrowing new next notinheritable notoverridable of off on operator option optional order overloads overridable overrides paramarray partial preserve private property protected public raiseevent readonly redim removehandler resume return select set shadows shared skip static step stop structure strict sub synclock take text then throw to try unicode until using when where while widening with withevents writeonly yield",
				built_in: "addressof and andalso await directcast gettype getxmlnamespace is isfalse isnot istrue like mod nameof new not or orelse trycast typeof xor cbool cbyte cchar cdate cdbl cdec cint clng cobj csbyte cshort csng cstr cuint culng cushort",
				type: "boolean byte char date decimal double integer long object sbyte short single string uinteger ulong ushort",
				literal: "true false nothing"
			},
			illegal: "//|\\{|\\}|endif|gosub|variant|wend|^\\$ ",
			contains: [
				CHARACTER,
				STRING,
				DATE,
				NUMBER,
				LABEL,
				DOC_COMMENT,
				COMMENT,
				{
					className: "meta",
					begin: /[\t ]*#(const|disable|else|elseif|enable|end|externalsource|if|region)\b/,
					end: /$/,
					keywords: { keyword: "const disable else elseif enable end externalsource if region then" },
					contains: [COMMENT]
				}
			]
		};
	}
	module.exports = vbnet;
}));
//#endregion
//#region node_modules/highlight.js/lib/languages/wasm.js
var require_wasm = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/** @type LanguageFn */
	function wasm(hljs) {
		hljs.regex;
		const BLOCK_COMMENT = hljs.COMMENT(/\(;/, /;\)/);
		BLOCK_COMMENT.contains.push("self");
		return {
			name: "WebAssembly",
			keywords: {
				$pattern: /[\w.]+/,
				keyword: [
					"anyfunc",
					"block",
					"br",
					"br_if",
					"br_table",
					"call",
					"call_indirect",
					"data",
					"drop",
					"elem",
					"else",
					"end",
					"export",
					"func",
					"global.get",
					"global.set",
					"local.get",
					"local.set",
					"local.tee",
					"get_global",
					"get_local",
					"global",
					"if",
					"import",
					"local",
					"loop",
					"memory",
					"memory.grow",
					"memory.size",
					"module",
					"mut",
					"nop",
					"offset",
					"param",
					"result",
					"return",
					"select",
					"set_global",
					"set_local",
					"start",
					"table",
					"tee_local",
					"then",
					"type",
					"unreachable"
				]
			},
			contains: [
				hljs.COMMENT(/;;/, /$/),
				BLOCK_COMMENT,
				{
					match: [
						/(?:offset|align)/,
						/\s*/,
						/=/
					],
					className: {
						1: "keyword",
						3: "operator"
					}
				},
				{
					className: "variable",
					begin: /\$[\w_]+/
				},
				{
					match: /(\((?!;)|\))+/,
					className: "punctuation",
					relevance: 0
				},
				{
					begin: [
						/(?:func|call|call_indirect)/,
						/\s+/,
						/\$[^\s)]+/
					],
					className: {
						1: "keyword",
						3: "title.function"
					}
				},
				hljs.QUOTE_STRING_MODE,
				{
					match: /(i32|i64|f32|f64)(?!\.)/,
					className: "type"
				},
				{
					className: "keyword",
					match: /\b(f32|f64|i32|i64)(?:\.(?:abs|add|and|ceil|clz|const|convert_[su]\/i(?:32|64)|copysign|ctz|demote\/f64|div(?:_[su])?|eqz?|extend_[su]\/i32|floor|ge(?:_[su])?|gt(?:_[su])?|le(?:_[su])?|load(?:(?:8|16|32)_[su])?|lt(?:_[su])?|max|min|mul|nearest|neg?|or|popcnt|promote\/f32|reinterpret\/[fi](?:32|64)|rem_[su]|rot[lr]|shl|shr_[su]|store(?:8|16|32)?|sqrt|sub|trunc(?:_[su]\/f(?:32|64))?|wrap\/i64|xor))\b/
				},
				{
					className: "number",
					relevance: 0,
					match: /[+-]?\b(?:\d(?:_?\d)*(?:\.\d(?:_?\d)*)?(?:[eE][+-]?\d(?:_?\d)*)?|0x[\da-fA-F](?:_?[\da-fA-F])*(?:\.[\da-fA-F](?:_?[\da-fA-D])*)?(?:[pP][+-]?\d(?:_?\d)*)?)\b|\binf\b|\bnan(?::0x[\da-fA-F](?:_?[\da-fA-D])*)?\b/
				}
			]
		};
	}
	module.exports = wasm;
}));
var common_default = (/* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	var hljs = require_core();
	hljs.registerLanguage("xml", require_xml());
	hljs.registerLanguage("bash", require_bash());
	hljs.registerLanguage("c", require_c());
	hljs.registerLanguage("cpp", require_cpp());
	hljs.registerLanguage("csharp", require_csharp());
	hljs.registerLanguage("css", require_css());
	hljs.registerLanguage("markdown", require_markdown());
	hljs.registerLanguage("diff", require_diff());
	hljs.registerLanguage("ruby", require_ruby());
	hljs.registerLanguage("go", require_go());
	hljs.registerLanguage("graphql", require_graphql());
	hljs.registerLanguage("ini", require_ini());
	hljs.registerLanguage("java", require_java());
	hljs.registerLanguage("javascript", require_javascript());
	hljs.registerLanguage("json", require_json());
	hljs.registerLanguage("kotlin", require_kotlin());
	hljs.registerLanguage("less", require_less());
	hljs.registerLanguage("lua", require_lua());
	hljs.registerLanguage("makefile", require_makefile());
	hljs.registerLanguage("perl", require_perl());
	hljs.registerLanguage("objectivec", require_objectivec());
	hljs.registerLanguage("php", require_php());
	hljs.registerLanguage("php-template", require_php_template());
	hljs.registerLanguage("plaintext", require_plaintext());
	hljs.registerLanguage("python", require_python());
	hljs.registerLanguage("python-repl", require_python_repl());
	hljs.registerLanguage("r", require_r());
	hljs.registerLanguage("rust", require_rust());
	hljs.registerLanguage("scss", require_scss());
	hljs.registerLanguage("shell", require_shell());
	hljs.registerLanguage("sql", require_sql());
	hljs.registerLanguage("swift", require_swift());
	hljs.registerLanguage("yaml", require_yaml());
	hljs.registerLanguage("typescript", require_typescript());
	hljs.registerLanguage("vbnet", require_vbnet());
	hljs.registerLanguage("wasm", require_wasm());
	hljs.HighlightJS = hljs;
	hljs.default = hljs;
	module.exports = hljs;
})))(), 1)).default;
//#endregion
//#region src/lib/code-highlight.js
const escape$1 = (source) => source.replace(/[&<>"']/g, (c) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[c]);
/** Use explicit language labels; guessing can misrepresent pseudocode or output. */
function highlightCode(value, language) {
	const source = String(value ?? "");
	const name = String(language ?? "").trim().split(/\s+/)[0].toLowerCase();
	if (!name || !common_default.getLanguage(name)) return escape$1(source);
	return common_default.highlight(source, {
		language: name,
		ignoreIllegals: true
	}).value;
}
new U({
	gfm: true,
	breaks: false,
	renderer: { code({ text, lang }) {
		const name = String(lang || "").trim().split(/\s+/)[0].toLowerCase();
		const cls = /^[\w+-]+$/.test(name) ? ` class="language-${name}"` : "";
		const code = text.replace(/\n$/, "");
		return `<pre><code${cls}>${code ? highlightCode(code, name) + "\n" : ""}</code></pre>\n`;
	} }
});
//#endregion
//#region node_modules/@babel/runtime/helpers/extends.js
var require_extends = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function _extends() {
		return module.exports = _extends = Object.assign ? Object.assign.bind() : function(n) {
			for (var e = 1; e < arguments.length; e++) {
				var t = arguments[e];
				for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
			}
			return n;
		}, module.exports.__esModule = true, module.exports["default"] = module.exports, _extends.apply(null, arguments);
	}
	module.exports = _extends, module.exports.__esModule = true, module.exports["default"] = module.exports;
}));
//#endregion
//#region node_modules/mathjs/lib/esm/core/config.js
var DEFAULT_CONFIG = {
	relTol: 1e-12,
	absTol: 1e-15,
	matrix: "Matrix",
	number: "number",
	numberFallback: "number",
	precision: 64,
	predictable: false,
	randomSeed: null,
	legacySubset: false
};
//#endregion
//#region node_modules/mathjs/lib/esm/utils/customs.js
/**
* Get a property of a plain object or array
* Throws an error in case the object is not a plain object or the
* property is not defined on the object itself
* @param {Object} object
* @param {string} prop
* @return {*} Returns the property value when safe
*/
function getSafeProperty(object, prop) {
	if (isSafeObjectProperty(object, prop) || isSafeArrayProperty(object, prop)) return object[prop];
	if (isSafeMethod(object, prop)) throw new Error("Cannot access method \"".concat(prop, "\" as a property"));
	if (object === null || object === void 0) throw new TypeError("Cannot access property \"".concat(prop, "\": object is ").concat(object));
	throw new Error("No access to property \"" + prop + "\"");
}
/**
* Set a property on a plain object or array.
* Throws an error in case the object is not a plain object or the
* property would override an inherited property like .constructor or .toString
* @param {Object} object
* @param {string} prop
* @param {*} value
* @return {*} Returns the value
*/
function setSafeProperty(object, prop, value) {
	if (isSafeObjectProperty(object, prop) || isSafeArrayProperty(object, prop)) {
		object[prop] = value;
		return value;
	}
	throw new Error("No access to property \"".concat(prop, "\""));
}
/**
* Test whether a property is safe for reading and writing on an object
* For example .constructor and .__proto__ are not safe
* @param {Object} object
* @param {string} prop
* @return {boolean} Returns true when safe
*/
function isSafeObjectProperty(object, prop) {
	if (!isPlainObject(object)) return false;
	return !(prop in Object.prototype);
}
/**
* Test whether a property is safe for reading and writing on an Array
* For example .__proto__ and .constructor are not safe
* @param {unknown} array
* @param {string | number} prop
* @return {boolean} Returns true when safe
*/
function isSafeArrayProperty(array, prop) {
	if (!Array.isArray(array)) return false;
	return typeof prop === "number" || typeof prop === "string" && isInteger$1(prop) || prop === "length";
}
function isInteger$1(prop) {
	return /^\d+$/.test(prop);
}
/**
* Validate whether a method is safe.
* Throws an error when that's not the case.
* @param {Object} object
* @param {string} method
* @return {function} Returns the method when valid
*/
function getSafeMethod(object, method) {
	if (!isSafeMethod(object, method)) throw new Error("No access to method \"" + method + "\"");
	return object[method];
}
/**
* Check whether a method is safe.
* Throws an error when that's not the case (for example for `constructor`).
* @param {Object} object
* @param {string} method
* @return {boolean} Returns true when safe, false otherwise
*/
function isSafeMethod(object, method) {
	if (object === null || object === void 0 || typeof object[method] !== "function") return false;
	if (hasOwnProperty(object, method) && Object.getPrototypeOf && method in Object.getPrototypeOf(object)) return false;
	if (safeNativeMethods.has(method)) return true;
	if (method in Object.prototype) return false;
	if (method in Function.prototype) return false;
	return true;
}
function isPlainObject(object) {
	return typeof object === "object" && object && object.constructor === Object;
}
var safeNativeMethods = /* @__PURE__ */ new Set([
	"toString",
	"valueOf",
	"toLocaleString"
]);
//#endregion
//#region node_modules/mathjs/lib/esm/utils/map.js
/**
* A map facade on a bare object.
*
* The small number of methods needed to implement a scope,
* forwarding on to the SafeProperty functions. Over time, the codebase
* will stop using this method, as all objects will be Maps, rather than
* more security prone objects.
*/
var ObjectWrappingMap = class {
	constructor(object) {
		this.wrappedObject = object;
		this[Symbol.iterator] = this.entries;
	}
	keys() {
		return Object.keys(this.wrappedObject).filter((key) => this.has(key)).values();
	}
	get(key) {
		return getSafeProperty(this.wrappedObject, key);
	}
	set(key, value) {
		setSafeProperty(this.wrappedObject, key, value);
		return this;
	}
	has(key) {
		return isSafeObjectProperty(this.wrappedObject, key) && key in this.wrappedObject;
	}
	entries() {
		return mapIterator(this.keys(), (key) => [key, this.get(key)]);
	}
	forEach(callback) {
		for (var key of this.keys()) callback(this.get(key), key, this);
	}
	delete(key) {
		if (isSafeObjectProperty(this.wrappedObject, key)) delete this.wrappedObject[key];
	}
	clear() {
		for (var key of this.keys()) this.delete(key);
	}
	get size() {
		return Object.keys(this.wrappedObject).length;
	}
};
/**
* Create a map with two partitions: a and b.
* The set with bKeys determines which keys/values are read/written to map b,
* all other values are read/written to map a
*
* For example:
*
*   const a = new Map()
*   const b = new Map()
*   const p = new PartitionedMap(a, b, new Set(['x', 'y']))
*
* In this case, values `x` and `y` are read/written to map `b`,
* all other values are read/written to map `a`.
*/
var PartitionedMap = class {
	/**
	* @param {Map} a
	* @param {Map} b
	* @param {Set} bKeys
	*/
	constructor(a, b, bKeys) {
		this.a = a;
		this.b = b;
		this.bKeys = bKeys;
		this[Symbol.iterator] = this.entries;
	}
	get(key) {
		return this.bKeys.has(key) ? this.b.get(key) : this.a.get(key);
	}
	set(key, value) {
		if (this.bKeys.has(key)) this.b.set(key, value);
		else this.a.set(key, value);
		return this;
	}
	has(key) {
		return this.b.has(key) || this.a.has(key);
	}
	keys() {
		return (/* @__PURE__ */ new Set([...this.a.keys(), ...this.b.keys()]))[Symbol.iterator]();
	}
	entries() {
		return mapIterator(this.keys(), (key) => [key, this.get(key)]);
	}
	forEach(callback) {
		for (var key of this.keys()) callback(this.get(key), key, this);
	}
	delete(key) {
		return this.bKeys.has(key) ? this.b.delete(key) : this.a.delete(key);
	}
	clear() {
		this.a.clear();
		this.b.clear();
	}
	get size() {
		return [...this.keys()].length;
	}
};
/**
* Create a new iterator that maps over the provided iterator, applying a mapping function to each item
*/
function mapIterator(it, callback) {
	return { next: () => {
		var n = it.next();
		return n.done ? n : {
			value: callback(n.value),
			done: false
		};
	} };
}
/**
* Creates an empty map, or whatever your platform's polyfill is.
*
* @returns an empty Map or Map like object.
*/
function createEmptyMap() {
	return /* @__PURE__ */ new Map();
}
/**
* Creates a Map from the given object.
*
* @param { Map | { [key: string]: unknown } | undefined } mapOrObject
* @returns
*/
function createMap(mapOrObject) {
	if (!mapOrObject) return createEmptyMap();
	if (isMap(mapOrObject)) return mapOrObject;
	if (isObject(mapOrObject)) return new ObjectWrappingMap(mapOrObject);
	throw new Error("createMap can create maps from objects or Maps");
}
//#endregion
//#region node_modules/mathjs/lib/esm/utils/is.js
function isNumber(x) {
	return typeof x === "number";
}
function isBigNumber(x) {
	if (!x || typeof x !== "object" || typeof x.constructor !== "function") return false;
	if (x.isBigNumber === true && typeof x.constructor.prototype === "object" && x.constructor.prototype.isBigNumber === true) return true;
	if (typeof x.constructor.isDecimal === "function" && x.constructor.isDecimal(x) === true) return true;
	return false;
}
function isBigInt(x) {
	return typeof x === "bigint";
}
function isComplex(x) {
	return x && typeof x === "object" && Object.getPrototypeOf(x).isComplex === true || false;
}
function isFraction(x) {
	return x && typeof x === "object" && Object.getPrototypeOf(x).isFraction === true || false;
}
function isUnit(x) {
	return x && x.constructor.prototype.isUnit === true || false;
}
function isString(x) {
	return typeof x === "string";
}
var isArray = Array.isArray;
function isMatrix(x) {
	return x && x.constructor.prototype.isMatrix === true || false;
}
/**
* Test whether a value is a collection: an Array or Matrix
* @param {*} x
* @returns {boolean} isCollection
*/
function isCollection(x) {
	return Array.isArray(x) || isMatrix(x);
}
function isDenseMatrix(x) {
	return x && x.isDenseMatrix && x.constructor.prototype.isMatrix === true || false;
}
function isSparseMatrix(x) {
	return x && x.isSparseMatrix && x.constructor.prototype.isMatrix === true || false;
}
function isRange(x) {
	return x && x.constructor.prototype.isRange === true || false;
}
function isIndex(x) {
	return x && x.constructor.prototype.isIndex === true || false;
}
function isBoolean(x) {
	return typeof x === "boolean";
}
function isResultSet(x) {
	return x && x.constructor.prototype.isResultSet === true || false;
}
function isHelp(x) {
	return x && x.constructor.prototype.isHelp === true || false;
}
function isFunction(x) {
	return typeof x === "function";
}
function isDate(x) {
	return x instanceof Date;
}
function isRegExp(x) {
	return x instanceof RegExp;
}
function isObject(x) {
	return !!(x && typeof x === "object" && x.constructor === Object && !isComplex(x) && !isFraction(x));
}
/**
* Returns `true` if the passed object appears to be a Map (i.e. duck typing).
*
* Methods looked for are `get`, `set`, `keys` and `has`.
*
* @param {Map | object} object
* @returns
*/
function isMap(object) {
	if (!object) return false;
	return object instanceof Map || object instanceof ObjectWrappingMap || typeof object.set === "function" && typeof object.get === "function" && typeof object.keys === "function" && typeof object.has === "function";
}
function isPartitionedMap(object) {
	return isMap(object) && isMap(object.a) && isMap(object.b);
}
function isObjectWrappingMap(object) {
	return isMap(object) && isObject(object.wrappedObject);
}
function isNull(x) {
	return x === null;
}
function isUndefined(x) {
	return x === void 0;
}
function isAccessorNode(x) {
	return x && x.isAccessorNode === true && x.constructor.prototype.isNode === true || false;
}
function isArrayNode(x) {
	return x && x.isArrayNode === true && x.constructor.prototype.isNode === true || false;
}
function isAssignmentNode(x) {
	return x && x.isAssignmentNode === true && x.constructor.prototype.isNode === true || false;
}
function isBlockNode(x) {
	return x && x.isBlockNode === true && x.constructor.prototype.isNode === true || false;
}
function isConditionalNode(x) {
	return x && x.isConditionalNode === true && x.constructor.prototype.isNode === true || false;
}
function isConstantNode(x) {
	return x && x.isConstantNode === true && x.constructor.prototype.isNode === true || false;
}
function rule2Node(node) {
	return isConstantNode(node) || isOperatorNode(node) && node.args.length === 1 && isConstantNode(node.args[0]) && "-+~".includes(node.op);
}
function isFunctionAssignmentNode(x) {
	return x && x.isFunctionAssignmentNode === true && x.constructor.prototype.isNode === true || false;
}
function isFunctionNode(x) {
	return x && x.isFunctionNode === true && x.constructor.prototype.isNode === true || false;
}
function isIndexNode(x) {
	return x && x.isIndexNode === true && x.constructor.prototype.isNode === true || false;
}
function isNode(x) {
	return x && x.isNode === true && x.constructor.prototype.isNode === true || false;
}
function isObjectNode(x) {
	return x && x.isObjectNode === true && x.constructor.prototype.isNode === true || false;
}
function isOperatorNode(x) {
	return x && x.isOperatorNode === true && x.constructor.prototype.isNode === true || false;
}
function isParenthesisNode(x) {
	return x && x.isParenthesisNode === true && x.constructor.prototype.isNode === true || false;
}
function isRangeNode(x) {
	return x && x.isRangeNode === true && x.constructor.prototype.isNode === true || false;
}
function isRelationalNode(x) {
	return x && x.isRelationalNode === true && x.constructor.prototype.isNode === true || false;
}
function isSymbolNode(x) {
	return x && x.isSymbolNode === true && x.constructor.prototype.isNode === true || false;
}
function isChain(x) {
	return x && x.constructor.prototype.isChain === true || false;
}
function typeOf(x) {
	var t = typeof x;
	if (t === "object") {
		if (x === null) return "null";
		if (isBigNumber(x)) return "BigNumber";
		if (x.constructor && x.constructor.name) return x.constructor.name;
		return "Object";
	}
	return t;
}
//#endregion
//#region node_modules/mathjs/lib/esm/utils/object.js
/**
* Clone an object
*
*     clone(x)
*
* Can clone any primitive type, array, and object.
* If x has a function clone, this function will be invoked to clone the object.
*
* @param {*} x
* @return {*} clone
*/
function clone(x) {
	var type = typeof x;
	if (type === "number" || type === "bigint" || type === "string" || type === "boolean" || x === null || x === void 0) return x;
	if (typeof x.clone === "function") return x.clone();
	if (Array.isArray(x)) return x.map(function(value) {
		return clone(value);
	});
	if (x instanceof Date) return new Date(x.valueOf());
	if (isBigNumber(x)) return x;
	if (isObject(x)) return mapObject(x, clone);
	if (type === "function") return x;
	throw new TypeError("Cannot clone: unknown type of value (value: ".concat(x, ")"));
}
/**
* Apply map to all properties of an object
* @param {Object} object
* @param {function} callback
* @return {Object} Returns a copy of the object with mapped properties
*/
function mapObject(object, callback) {
	var clone = {};
	for (var key in object) if (hasOwnProperty(object, key)) clone[key] = callback(object[key]);
	return clone;
}
/**
* Deep extend an object a with the properties of object b
* @param {Object} a
* @param {Object} b
* @returns {Object}
*/
function deepExtend(a, b) {
	if (Array.isArray(b)) throw new TypeError("Arrays are not supported by deepExtend");
	for (var prop in b) if (hasOwnProperty(b, prop) && !(prop in Object.prototype) && !(prop in Function.prototype)) {
		if (b[prop] && b[prop].constructor === Object) {
			if (a[prop] === void 0) a[prop] = {};
			if (a[prop] && a[prop].constructor === Object) deepExtend(a[prop], b[prop]);
			else a[prop] = b[prop];
		} else if (Array.isArray(b[prop])) throw new TypeError("Arrays are not supported by deepExtend");
		else a[prop] = b[prop];
	}
	return a;
}
/**
* Deep test equality of all fields in two pairs of arrays or objects.
* Compares values and functions strictly (ie. 2 is not the same as '2').
* @param {Array | Object} a
* @param {Array | Object} b
* @returns {boolean}
*/
function deepStrictEqual(a, b) {
	var prop, i, len;
	if (Array.isArray(a)) {
		if (!Array.isArray(b)) return false;
		if (a.length !== b.length) return false;
		for (i = 0, len = a.length; i < len; i++) if (!deepStrictEqual(a[i], b[i])) return false;
		return true;
	} else if (typeof a === "function") return a === b;
	else if (a instanceof Object) {
		if (Array.isArray(b) || !(b instanceof Object)) return false;
		for (prop in a) if (!(prop in b) || !deepStrictEqual(a[prop], b[prop])) return false;
		for (prop in b) if (!(prop in a)) return false;
		return true;
	} else return a === b;
}
/**
* Recursively flatten a nested object.
* @param {Object} nestedObject
* @return {Object} Returns the flattened object
*/
function deepFlatten(nestedObject) {
	var flattenedObject = {};
	_deepFlatten(nestedObject, flattenedObject);
	return flattenedObject;
}
function _deepFlatten(nestedObject, flattenedObject) {
	for (var prop in nestedObject) if (hasOwnProperty(nestedObject, prop)) {
		var value = nestedObject[prop];
		if (typeof value === "object" && value !== null) _deepFlatten(value, flattenedObject);
		else flattenedObject[prop] = value;
	}
}
/**
* Attach a lazy loading property to a constant.
* The given function `fn` is called once when the property is first requested.
*
* @param {Object} object         Object where to add the property
* @param {string} prop           Property name
* @param {Function} valueResolver Function returning the property value. Called
*                                without arguments.
*/
function lazy(object, prop, valueResolver) {
	var _uninitialized = true;
	var _value;
	Object.defineProperty(object, prop, {
		get: function get() {
			if (_uninitialized) {
				_value = valueResolver();
				_uninitialized = false;
			}
			return _value;
		},
		set: function set(value) {
			_value = value;
			_uninitialized = false;
		},
		configurable: true,
		enumerable: true
	});
}
/**
* A safe hasOwnProperty
* @param {Object} object
* @param {string} property
*/
function hasOwnProperty(object, property) {
	return object && Object.hasOwnProperty.call(object, property);
}
/**
* Test whether an object is a factory. a factory has fields:
*
* - factory: function (type: Object, config: Object, load: function, typed: function [, math: Object])   (required)
* - name: string (optional)
* - path: string    A dot separated path (optional)
* - math: boolean   If true (false by default), the math namespace is passed
*                   as fifth argument of the factory function
*
* @param {*} object
* @returns {boolean}
*/
function isLegacyFactory(object) {
	return object && typeof object.factory === "function";
}
/**
* Shallow version of pick, creating an object composed of the picked object properties
* but not for nested properties
* @param {Object} object
* @param {string[]} properties
* @return {Object}
*/
function pickShallow(object, properties) {
	var copy = {};
	for (var i = 0; i < properties.length; i++) {
		var key = properties[i];
		var value = object[key];
		if (value !== void 0) copy[key] = value;
	}
	return copy;
}
//#endregion
//#region node_modules/mathjs/lib/esm/core/function/config.js
var MATRIX_OPTIONS = ["Matrix", "Array"];
var NUMBER_OPTIONS = [
	"number",
	"BigNumber",
	"bigint",
	"Fraction"
];
function configFactory(config, emit) {
	/**
	* Set configuration options for math.js, and get current options.
	* Will emit a 'config' event, with arguments (curr, prev, changes).
	*
	* This function is only available on a mathjs instance created using `create`.
	*
	* Syntax:
	*
	*     math.config(config: Object): Object
	*
	* Examples:
	*
	*     import { create, all } from 'mathjs'
	*
	*     // create a mathjs instance
	*     const math = create(all)
	*
	*     math.config().number                // outputs 'number'
	*     math.evaluate('0.4')                // outputs number 0.4
	*     math.config({number: 'Fraction'})
	*     math.evaluate('0.4')                // outputs Fraction 2/5
	*
	* @param {Object} [options] Available options:
	*                            {number} relTol
	*                              Minimum relative difference between two
	*                              compared values, used by all comparison functions.
	*                            {number} absTol
	*                              Minimum absolute difference between two
	*                              compared values, used by all comparison functions.
	*                            {string} matrix
	*                              A string 'Matrix' (default) or 'Array'.
	*                            {string} number
	*                              A string 'number' (default), 'BigNumber', 'bigint', or 'Fraction'
	*                            {number} precision
	*                              The number of significant digits for BigNumbers.
	*                              Not applicable for Numbers.
	*                            {string} parenthesis
	*                              How to display parentheses in LaTeX and string
	*                              output.
	*                            {string} randomSeed
	*                              Random seed for seeded pseudo random number generator.
	*                              Set to null to randomly seed.
	* @return {Object} Returns the current configuration
	*/
	function _config(options) {
		if (options) {
			if (options.epsilon !== void 0) {
				console.warn("Warning: The configuration option \"epsilon\" is deprecated. Use \"relTol\" and \"absTol\" instead.");
				var optionsFix = clone(options);
				optionsFix.relTol = options.epsilon;
				optionsFix.absTol = options.epsilon * .001;
				delete optionsFix.epsilon;
				return _config(optionsFix);
			}
			if (options.legacySubset === true) console.warn("Warning: The configuration option \"legacySubset\" is for compatibility only and might be deprecated in the future.");
			var prev = clone(config);
			validateOption(options, "matrix", MATRIX_OPTIONS);
			validateOption(options, "number", NUMBER_OPTIONS);
			deepExtend(config, options);
			var curr = clone(config);
			emit("config", curr, prev, clone(options));
			return curr;
		} else return clone(config);
	}
	_config.MATRIX_OPTIONS = MATRIX_OPTIONS;
	_config.NUMBER_OPTIONS = NUMBER_OPTIONS;
	Object.keys(DEFAULT_CONFIG).forEach((key) => {
		Object.defineProperty(_config, key, {
			get: () => config[key],
			enumerable: true,
			configurable: true
		});
	});
	return _config;
}
/**
* Validate an option
* @param {Object} options         Object with options
* @param {string} name            Name of the option to validate
* @param {Array.<string>} values  Array with valid values for this option
*/
function validateOption(options, name, values) {
	if (options[name] !== void 0 && !values.includes(options[name])) console.warn("Warning: Unknown value \"" + options[name] + "\" for configuration option \"" + name + "\". Available options: " + values.map((value) => JSON.stringify(value)).join(", ") + ".");
}
//#endregion
//#region node_modules/mathjs/lib/esm/utils/number.js
/**
* @typedef {{sign: '+' | '-' | '', coefficients: number[], exponent: number}} SplitValue
*/
/**
* Check if a number is integer
* @param {number | boolean} value
* @return {boolean} isInteger
*/
function isInteger(value) {
	if (typeof value === "boolean") return true;
	return Number.isFinite(value) ? value === Math.round(value) : false;
}
/**
* Ensure the number type is compatible with the provided value.
* If not, return 'number' instead.
*
* For example:
*
*     safeNumberType('2.3', { number: 'bigint', numberFallback: 'number' })
*
* will return 'number' and not 'bigint' because trying to create a bigint with
* value 2.3 would throw an exception.
*
* @param {string} numberStr
* @param {{
*   number: 'number' | 'BigNumber' | 'bigint' | 'Fraction'
*   numberFallback: 'number' | 'BigNumber'
* }} config
* @returns {'number' | 'BigNumber' | 'bigint' | 'Fraction'}
*/
function safeNumberType(numberStr, config) {
	if (config.number === "bigint") try {
		BigInt(numberStr);
	} catch (_unused) {
		return config.numberFallback;
	}
	return config.number;
}
/**
* Calculate the sign of a number
* @param {number} x
* @returns {number}
*/
var sign = Math.sign || function(x) {
	if (x > 0) return 1;
	else if (x < 0) return -1;
	else return 0;
};
/**
* Calculate the base-2 logarithm of a number
* @param {number} x
* @returns {number}
*/
var log2 = Math.log2 || function log2(x) {
	return Math.log(x) / Math.LN2;
};
/**
* Calculate the base-10 logarithm of a number
* @param {number} x
* @returns {number}
*/
var log10 = Math.log10 || function log10(x) {
	return Math.log(x) / Math.LN10;
};
/**
* Calculate the natural logarithm of a number + 1
* @param {number} x
* @returns {number}
*/
var log1p = Math.log1p || function(x) {
	return Math.log(x + 1);
};
/**
* Calculate cubic root for a number
*
* Code from es6-shim.js:
*   https://github.com/paulmillr/es6-shim/blob/master/es6-shim.js#L1564-L1577
*
* @param {number} x
* @returns {number} Returns the cubic root of x
*/
var cbrt = Math.cbrt || function cbrt(x) {
	if (x === 0) return x;
	var negate = x < 0;
	var result;
	if (negate) x = -x;
	if (Number.isFinite(x)) {
		result = Math.exp(Math.log(x) / 3);
		result = (x / (result * result) + 2 * result) / 3;
	} else result = x;
	return negate ? -result : result;
};
/**
* Calculates exponentiation minus 1
* @param {number} x
* @return {number} res
*/
var expm1 = Math.expm1 || function expm1(x) {
	return x >= 2e-4 || x <= -2e-4 ? Math.exp(x) - 1 : x + x * x / 2 + x * x * x / 6;
};
/**
* Formats a number in a given base
* @param {number} n
* @param {number} base
* @param {number} size
* @returns {string}
*/
function formatNumberToBase(n, base, size) {
	var prefix = {
		2: "0b",
		8: "0o",
		16: "0x"
	}[base];
	var suffix = "";
	if (size) {
		if (size < 1) throw new Error("size must be in greater than 0");
		if (!isInteger(size)) throw new Error("size must be an integer");
		if (n > 2 ** (size - 1) - 1 || n < -(2 ** (size - 1))) throw new Error("Value must be in range [-2^".concat(size - 1, ", 2^").concat(size - 1, "-1]"));
		if (!isInteger(n)) throw new Error("Value must be an integer");
		if (n < 0) n = n + 2 ** size;
		suffix = "i".concat(size);
	}
	var sign = "";
	if (n < 0) {
		n = -n;
		sign = "-";
	}
	return "".concat(sign).concat(prefix).concat(n.toString(base)).concat(suffix);
}
/**
* Convert a number to a formatted string representation.
*
* Syntax:
*
*    format(value)
*    format(value, options)
*    format(value, precision)
*    format(value, fn)
*
* Where:
*
*    {number} value   The value to be formatted
*    {Object} options An object with formatting options. Available options:
*                     {string} notation
*                         Number notation. Choose from:
*                         'fixed'          Always use regular number notation.
*                                          For example '123.40' and '14000000'
*                         'exponential'    Always use exponential notation.
*                                          For example '1.234e+2' and '1.4e+7'
*                         'engineering'    Always use engineering notation.
*                                          For example '123.4e+0' and '14.0e+6'
*                         'auto' (default) Regular number notation for numbers
*                                          having an absolute value between
*                                          `lowerExp` and `upperExp` bounds, and
*                                          uses exponential notation elsewhere.
*                                          Lower bound is included, upper bound
*                                          is excluded.
*                                          For example '123.4' and '1.4e7'.
*                         'bin', 'oct, or
*                         'hex'            Format the number using binary, octal,
*                                          or hexadecimal notation.
*                                          For example '0b1101' and '0x10fe'.
*                     {number} wordSize    The word size in bits to use for formatting
*                                          in binary, octal, or hexadecimal notation.
*                                          To be used only with 'bin', 'oct', or 'hex'
*                                          values for 'notation' option. When this option
*                                          is defined the value is formatted as a signed
*                                          twos complement integer of the given word size
*                                          and the size suffix is appended to the output.
*                                          For example
*                                          format(-1, {notation: 'hex', wordSize: 8}) === '0xffi8'.
*                                          Default value is undefined.
*                     {number} precision   A number between 0 and 16 to round
*                                          the digits of the number.
*                                          In case of notations 'exponential',
*                                          'engineering', and 'auto',
*                                          `precision` defines the total
*                                          number of significant digits returned.
*                                          In case of notation 'fixed',
*                                          `precision` defines the number of
*                                          significant digits after the decimal
*                                          point.
*                                          `precision` is undefined by default,
*                                          not rounding any digits.
*                     {number} lowerExp    Exponent determining the lower boundary
*                                          for formatting a value with an exponent
*                                          when `notation='auto`.
*                                          Default value is `-3`.
*                     {number} upperExp    Exponent determining the upper boundary
*                                          for formatting a value with an exponent
*                                          when `notation='auto`.
*                                          Default value is `5`.
*    {Function} fn    A custom formatting function. Can be used to override the
*                     built-in notations. Function `fn` is called with `value` as
*                     parameter and must return a string. Is useful for example to
*                     format all values inside a matrix in a particular way.
*
* Examples:
*
*    format(6.4)                                        // '6.4'
*    format(1240000)                                    // '1.24e6'
*    format(1/3)                                        // '0.3333333333333333'
*    format(1/3, 3)                                     // '0.333'
*    format(21385, 2)                                   // '21000'
*    format(12.071, {notation: 'fixed'})                // '12'
*    format(2.3,    {notation: 'fixed', precision: 2})  // '2.30'
*    format(52.8,   {notation: 'exponential'})          // '5.28e+1'
*    format(12345678, {notation: 'engineering'})        // '12.345678e+6'
*
* @param {number} value
* @param {Object | Function | number} [options]
* @return {string} str The formatted value
*/
function format$2(value, options) {
	if (typeof options === "function") return options(value);
	if (value === Infinity) return "Infinity";
	else if (value === -Infinity) return "-Infinity";
	else if (isNaN(value)) return "NaN";
	var { notation, precision, wordSize } = normalizeFormatOptions(options);
	switch (notation) {
		case "fixed": return toFixed$1(value, precision);
		case "exponential": return toExponential$1(value, precision);
		case "engineering": return toEngineering$1(value, precision);
		case "bin": return formatNumberToBase(value, 2, wordSize);
		case "oct": return formatNumberToBase(value, 8, wordSize);
		case "hex": return formatNumberToBase(value, 16, wordSize);
		case "auto": return toPrecision(value, precision, options).replace(/((\.\d*?)(0+))($|e)/, function() {
			var digits = arguments[2];
			var e = arguments[4];
			return digits !== "." ? digits + e : e;
		});
		default: throw new Error("Unknown notation \"" + notation + "\". Choose \"auto\", \"exponential\", \"fixed\", \"bin\", \"oct\", or \"hex.");
	}
}
/**
* Normalize format options into an object:
*   {
*     notation: string,
*     precision: number | undefined,
*     wordSize: number | undefined
*   }
*/
function normalizeFormatOptions(options) {
	var notation = "auto";
	var precision;
	var wordSize;
	if (options !== void 0) {
		if (isNumber(options)) precision = options;
		else if (isBigNumber(options)) precision = options.toNumber();
		else if (isObject(options)) {
			if (options.precision !== void 0) precision = _toNumberOrThrow(options.precision, () => {
				throw new Error("Option \"precision\" must be a number or BigNumber");
			});
			if (options.wordSize !== void 0) wordSize = _toNumberOrThrow(options.wordSize, () => {
				throw new Error("Option \"wordSize\" must be a number or BigNumber");
			});
			if (options.notation) notation = options.notation;
		} else throw new Error("Unsupported type of options, number, BigNumber, or object expected");
	}
	return {
		notation,
		precision,
		wordSize
	};
}
/**
* Split a number into sign, coefficients, and exponent
* @param {number | string} value
* @return {SplitValue}
*              Returns an object containing sign, coefficients, and exponent
*/
function splitNumber(value) {
	var match = String(value).toLowerCase().match(/^(-?)(\d+\.?\d*)(e([+-]?\d+))?$/);
	if (!match) throw new SyntaxError("Invalid number " + value);
	var sign = match[1];
	var digits = match[2];
	var exponent = parseFloat(match[4] || "0");
	var dot = digits.indexOf(".");
	exponent += dot !== -1 ? dot - 1 : digits.length - 1;
	var coefficients = digits.replace(".", "").replace(/^0*/, function(zeros) {
		exponent -= zeros.length;
		return "";
	}).replace(/0*$/, "").split("").map(function(d) {
		return parseInt(d);
	});
	if (coefficients.length === 0) {
		coefficients.push(0);
		exponent++;
	}
	return {
		sign,
		coefficients,
		exponent
	};
}
/**
* Format a number in engineering notation. Like '1.23e+6', '2.3e+0', '3.500e-3'
* @param {number | string} value
* @param {number} [precision]        Optional number of significant figures to return.
*/
function toEngineering$1(value, precision) {
	if (isNaN(value) || !Number.isFinite(value)) return String(value);
	var rounded = roundDigits(splitNumber(value), precision);
	var e = rounded.exponent;
	var c = rounded.coefficients;
	var newExp = e % 3 === 0 ? e : e < 0 ? e - 3 - e % 3 : e - e % 3;
	if (isNumber(precision)) while (precision > c.length || e - newExp + 1 > c.length) c.push(0);
	else {
		var missingZeros = Math.abs(e - newExp) - (c.length - 1);
		for (var i = 0; i < missingZeros; i++) c.push(0);
	}
	var expDiff = Math.abs(e - newExp);
	var decimalIdx = 1;
	while (expDiff > 0) {
		decimalIdx++;
		expDiff--;
	}
	var decimals = c.slice(decimalIdx).join("");
	var decimalVal = isNumber(precision) && decimals.length || decimals.match(/[1-9]/) ? "." + decimals : "";
	var str = c.slice(0, decimalIdx).join("") + decimalVal + "e" + (e >= 0 ? "+" : "") + newExp.toString();
	return rounded.sign + str;
}
/**
* Format a number with fixed notation.
* @param {number | string} value
* @param {number} [precision=undefined]  Optional number of decimals after the
*                                        decimal point. null by default.
*/
function toFixed$1(value, precision) {
	if (isNaN(value) || !Number.isFinite(value)) return String(value);
	var splitValue = splitNumber(value);
	var rounded = typeof precision === "number" ? roundDigits(splitValue, splitValue.exponent + 1 + precision) : splitValue;
	var c = rounded.coefficients;
	var p = rounded.exponent + 1;
	var pp = p + (precision || 0);
	if (c.length < pp) c = c.concat(zeros(pp - c.length));
	if (p < 0) {
		c = zeros(-p + 1).concat(c);
		p = 1;
	}
	if (p < c.length) c.splice(p, 0, p === 0 ? "0." : ".");
	return rounded.sign + c.join("");
}
/**
* Format a number in exponential notation. Like '1.23e+5', '2.3e+0', '3.500e-3'
* @param {number | string} value
* @param {number} [precision]  Number of digits in formatted output.
*                              If not provided, the maximum available digits
*                              is used.
*/
function toExponential$1(value, precision) {
	if (isNaN(value) || !Number.isFinite(Number(value))) return String(value);
	var split = splitNumber(value);
	var rounded = precision ? roundDigits(split, precision) : split;
	var c = rounded.coefficients;
	var e = rounded.exponent;
	if (c.length < precision) c = c.concat(zeros(precision - c.length));
	var first = c.shift();
	return rounded.sign + first + (c.length > 0 ? "." + c.join("") : "") + "e" + (e >= 0 ? "+" : "") + e;
}
/**
* Format a number with a certain precision
* @param {number | string} value
* @param {number} [precision=undefined] Optional number of digits.
* @param {{lowerExp: number | undefined, upperExp: number | undefined}} [options]
*                                       By default:
*                                         lowerExp = -3 (incl)
*                                         upper = +5 (excl)
* @return {string}
*/
function toPrecision(value, precision, options) {
	if (isNaN(value) || !Number.isFinite(value)) return String(value);
	var lowerExp = _toNumberOrDefault$1(options === null || options === void 0 ? void 0 : options.lowerExp, -3);
	var upperExp = _toNumberOrDefault$1(options === null || options === void 0 ? void 0 : options.upperExp, 5);
	var split = splitNumber(value);
	var rounded = precision ? roundDigits(split, precision) : split;
	if (rounded.exponent < lowerExp || rounded.exponent >= upperExp) return toExponential$1(value, precision);
	else {
		var c = rounded.coefficients;
		var e = rounded.exponent;
		if (c.length < precision) c = c.concat(zeros(precision - c.length));
		c = c.concat(zeros(e - c.length + 1 + (c.length < precision ? precision - c.length : 0)));
		c = zeros(-e).concat(c);
		var dot = e > 0 ? e : 0;
		if (dot < c.length - 1) c.splice(dot + 1, 0, ".");
		return rounded.sign + c.join("");
	}
}
/**
* Round the number of digits of a number *
* @param {SplitValue} split       A value split with .splitNumber(value)
* @param {number} precision  A positive integer
* @return {SplitValue}
*              Returns an object containing sign, coefficients, and exponent
*              with rounded digits
*/
function roundDigits(split, precision) {
	var rounded = {
		sign: split.sign,
		coefficients: split.coefficients,
		exponent: split.exponent
	};
	var c = rounded.coefficients;
	while (precision <= 0) {
		c.unshift(0);
		rounded.exponent++;
		precision++;
	}
	if (c.length > precision) {
		if (c.splice(precision, c.length - precision)[0] >= 5) {
			var i = precision - 1;
			c[i]++;
			while (c[i] === 10) {
				c.pop();
				if (i === 0) {
					c.unshift(0);
					rounded.exponent++;
					i++;
				}
				i--;
				c[i]++;
			}
		}
	}
	return rounded;
}
/**
* Create an array filled with zeros.
* @param {number} length
* @return {Array}
*/
function zeros(length) {
	var arr = [];
	for (var i = 0; i < length; i++) arr.push(0);
	return arr;
}
/**
* Count the number of significant digits of a number.
*
* For example:
*   2.34 returns 3
*   0.0034 returns 2
*   120.5e+30 returns 4
*
* @param {number} value
* @return {number} digits   Number of significant digits
*/
function digits(value) {
	return value.toExponential().replace(/e.*$/, "").replace(/^0\.?0*|\./, "").length;
}
/**
* Compares two floating point numbers.
* @param {number} a - First value to compare
* @param {number} b - Second value to compare
* @param {number} [relTol=1e-09] - The relative tolerance, indicating the maximum allowed difference relative to the larger absolute value. Must be greater than 0.
* @param {number} [absTol=1e-12] - The minimum absolute tolerance, useful for comparisons near zero. Must be at least 0.
* @return {boolean} whether the two numbers are nearly equal
*
* @throws {Error} If `relTol` is less than or equal to 0.
* @throws {Error} If `absTol` is less than 0.
*
* @example
* nearlyEqual(1.000000001, 1.0, 1e-8);            // true
* nearlyEqual(1.000000002, 1.0, 0);            // false
* nearlyEqual(1.0, 1.009, undefined, 0.01);       // true
* nearlyEqual(0.000000001, 0.0, undefined, 1e-8); // true
*/
function nearlyEqual(a, b) {
	var relTol = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1e-8;
	var absTol = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
	if (relTol <= 0) throw new Error("Relative tolerance must be greater than 0");
	if (absTol < 0) throw new Error("Absolute tolerance must be at least 0");
	if (isNaN(a) || isNaN(b)) return false;
	if (!Number.isFinite(a) || !Number.isFinite(b)) return a === b;
	if (a === b) return true;
	return Math.abs(a - b) <= Math.max(relTol * Math.max(Math.abs(a), Math.abs(b)), absTol);
}
/**
* Calculate the hyperbolic arccos of a number
* @param {number} x
* @return {number}
*/
var acosh = Math.acosh || function(x) {
	return Math.log(Math.sqrt(x * x - 1) + x);
};
var asinh = Math.asinh || function(x) {
	return Math.log(Math.sqrt(x * x + 1) + x);
};
/**
* Calculate the hyperbolic arctangent of a number
* @param {number} x
* @return {number}
*/
var atanh = Math.atanh || function(x) {
	return Math.log((1 + x) / (1 - x)) / 2;
};
/**
* Calculate the hyperbolic cosine of a number
* @param {number} x
* @returns {number}
*/
var cosh = Math.cosh || function(x) {
	return (Math.exp(x) + Math.exp(-x)) / 2;
};
/**
* Calculate the hyperbolic sine of a number
* @param {number} x
* @returns {number}
*/
var sinh = Math.sinh || function(x) {
	return (Math.exp(x) - Math.exp(-x)) / 2;
};
/**
* Calculate the hyperbolic tangent of a number
* @param {number} x
* @returns {number}
*/
var tanh = Math.tanh || function(x) {
	var e = Math.exp(2 * x);
	return (e - 1) / (e + 1);
};
function _toNumberOrThrow(value, onError) {
	if (isNumber(value)) return value;
	else if (isBigNumber(value)) return value.toNumber();
	else onError();
}
function _toNumberOrDefault$1(value, defaultValue) {
	if (isNumber(value)) return value;
	else if (isBigNumber(value)) return value.toNumber();
	else return defaultValue;
}
//#endregion
//#region node_modules/mathjs/lib/esm/plain/number/arithmetic.js
var n1$2 = "number";
var n2$1 = "number, number";
function absNumber(a) {
	return Math.abs(a);
}
absNumber.signature = n1$2;
function addNumber(a, b) {
	return a + b;
}
addNumber.signature = n2$1;
function subtractNumber(a, b) {
	return a - b;
}
subtractNumber.signature = n2$1;
function multiplyNumber(a, b) {
	return a * b;
}
multiplyNumber.signature = n2$1;
function divideNumber(a, b) {
	return a / b;
}
divideNumber.signature = n2$1;
function unaryMinusNumber(x) {
	return -x;
}
unaryMinusNumber.signature = n1$2;
function unaryPlusNumber(x) {
	return x;
}
unaryPlusNumber.signature = n1$2;
function cbrtNumber(x) {
	return cbrt(x);
}
cbrtNumber.signature = n1$2;
function cubeNumber(x) {
	return x * x * x;
}
cubeNumber.signature = n1$2;
function expNumber(x) {
	return Math.exp(x);
}
expNumber.signature = n1$2;
function expm1Number(x) {
	return expm1(x);
}
expm1Number.signature = n1$2;
/**
* Calculate gcd for numbers
* @param {number} a
* @param {number} b
* @returns {number} Returns the greatest common denominator of a and b
*/
function gcdNumber(a, b) {
	if (!isInteger(a) || !isInteger(b)) throw new Error("Parameters in function gcd must be integer numbers");
	var r;
	while (b !== 0) {
		r = a % b;
		a = b;
		b = r;
	}
	return a < 0 ? -a : a;
}
gcdNumber.signature = n2$1;
/**
* Calculate lcm for two numbers
* @param {number} a
* @param {number} b
* @returns {number} Returns the least common multiple of a and b
*/
function lcmNumber(a, b) {
	if (!isInteger(a) || !isInteger(b)) throw new Error("Parameters in function lcm must be integer numbers");
	if (a === 0 || b === 0) return 0;
	var t;
	var prod = a * b;
	while (b !== 0) {
		t = b;
		b = a % t;
		a = t;
	}
	return Math.abs(prod / a);
}
lcmNumber.signature = n2$1;
/**
* Calculate the logarithm of a value, optionally to a given base.
* @param {number} x
* @param {number | null | undefined} base
* @return {number}
*/
function logNumber(x, y) {
	if (y) return Math.log(x) / Math.log(y);
	return Math.log(x);
}
/**
* Calculate the 10-base logarithm of a number
* @param {number} x
* @return {number}
*/
function log10Number(x) {
	return log10(x);
}
log10Number.signature = n1$2;
/**
* Calculate the 2-base logarithm of a number
* @param {number} x
* @return {number}
*/
function log2Number(x) {
	return log2(x);
}
log2Number.signature = n1$2;
/**
* Calculate the natural logarithm of a `number+1`
* @param {number} x
* @returns {number}
*/
function log1pNumber(x) {
	return log1p(x);
}
log1pNumber.signature = n1$2;
/**
* Calculate the modulus of two numbers
* @param {number} x
* @param {number} y
* @returns {number} res
* @private
*/
function modNumber(x, y) {
	return y === 0 ? x : x - y * Math.floor(x / y);
}
modNumber.signature = n2$1;
function signNumber(x) {
	return sign(x);
}
signNumber.signature = n1$2;
function sqrtNumber(x) {
	return Math.sqrt(x);
}
sqrtNumber.signature = n1$2;
function squareNumber(x) {
	return x * x;
}
squareNumber.signature = n1$2;
/**
* Calculate xgcd for two numbers
* @param {number} a
* @param {number} b
* @return {number} result
* @private
*/
function xgcdNumber(a, b) {
	var t;
	var q;
	var r;
	var x = 0;
	var lastx = 1;
	var y = 1;
	var lasty = 0;
	if (!isInteger(a) || !isInteger(b)) throw new Error("Parameters in function xgcd must be integer numbers");
	while (b) {
		q = Math.floor(a / b);
		r = a - q * b;
		t = x;
		x = lastx - q * x;
		lastx = t;
		t = y;
		y = lasty - q * y;
		lasty = t;
		a = b;
		b = r;
	}
	var res;
	if (a < 0) res = [
		-a,
		-lastx,
		-lasty
	];
	else res = [
		a,
		a ? lastx : 0,
		lasty
	];
	return res;
}
xgcdNumber.signature = n2$1;
/**
* Calculates the power of x to y, x^y, for two numbers.
* @param {number} x
* @param {number} y
* @return {number} res
*/
function powNumber(x, y) {
	if (x * x < 1 && y === Infinity || x * x > 1 && y === -Infinity) return 0;
	return Math.pow(x, y);
}
powNumber.signature = n2$1;
/**
* Calculate the norm of a number, the absolute value.
* @param {number} x
* @return {number}
*/
function normNumber(x) {
	return Math.abs(x);
}
normNumber.signature = n1$2;
//#endregion
//#region node_modules/mathjs/lib/esm/utils/product.js
/** @param {number} i
*  @param {number} n
*  @returns {number} product of i to n
*/
function product(i, n) {
	if (n < i) return 1;
	if (n === i) return n;
	var half = n + i >> 1;
	return product(i, half) * product(half + 1, n);
}
//#endregion
//#region node_modules/mathjs/lib/esm/plain/number/combinations.js
function combinationsNumber(n, k) {
	if (!isInteger(n) || n < 0) throw new TypeError("Positive integer value expected in function combinations");
	if (!isInteger(k) || k < 0) throw new TypeError("Positive integer value expected in function combinations");
	if (k > n) throw new TypeError("k must be less than or equal to n");
	var nMinusk = n - k;
	var answer = 1;
	var firstnumerator = k < nMinusk ? nMinusk + 1 : k + 1;
	var nextdivisor = 2;
	var lastdivisor = k < nMinusk ? k : nMinusk;
	for (var nextnumerator = firstnumerator; nextnumerator <= n; ++nextnumerator) {
		answer *= nextnumerator;
		while (nextdivisor <= lastdivisor && answer % nextdivisor === 0) {
			answer /= nextdivisor;
			++nextdivisor;
		}
	}
	if (nextdivisor <= lastdivisor) answer /= product(nextdivisor, lastdivisor);
	return answer;
}
combinationsNumber.signature = "number, number";
//#endregion
//#region node_modules/mathjs/lib/esm/plain/number/constants.js
var pi = Math.PI;
2 * Math.PI;
var e = Math.E;
//#endregion
//#region node_modules/mathjs/lib/esm/plain/number/probability.js
function gammaNumber(n) {
	var x;
	if (isInteger(n)) {
		if (n <= 0) return Number.isFinite(n) ? Infinity : NaN;
		if (n > 171) return Infinity;
		return product(1, n - 1);
	}
	if (n < .5) return Math.PI / (Math.sin(Math.PI * n) * gammaNumber(1 - n));
	if (n >= 171.35) return Infinity;
	if (n > 85) {
		var twoN = n * n;
		var threeN = twoN * n;
		var fourN = threeN * n;
		var fiveN = fourN * n;
		return Math.sqrt(2 * Math.PI / n) * Math.pow(n / Math.E, n) * (1 + 1 / (12 * n) + 1 / (288 * twoN) - 139 / (51840 * threeN) - 571 / (2488320 * fourN) + 163879 / (209018880 * fiveN) + 5246819 / (75246796800 * fiveN * n));
	}
	--n;
	x = gammaP[0];
	for (var i = 1; i < gammaP.length; ++i) x += gammaP[i] / (n + i);
	var t = n + gammaG + .5;
	return Math.sqrt(2 * Math.PI) * Math.pow(t, n + .5) * Math.exp(-t) * x;
}
gammaNumber.signature = "number";
var gammaG = 4.7421875;
var gammaP = [
	.9999999999999971,
	57.15623566586292,
	-59.59796035547549,
	14.136097974741746,
	-.4919138160976202,
	3399464998481189e-20,
	4652362892704858e-20,
	-9837447530487956e-20,
	.0001580887032249125,
	-.00021026444172410488,
	.00021743961811521265,
	-.0001643181065367639,
	8441822398385275e-20,
	-26190838401581408e-21,
	36899182659531625e-22
];
var lnSqrt2PI = .9189385332046728;
var lgammaSeries = [
	1.000000000190015,
	76.18009172947146,
	-86.50532032941678,
	24.01409824083091,
	-1.231739572450155,
	.001208650973866179,
	-5395239384953e-18
];
function lgammaNumber(n) {
	if (n < 0) return NaN;
	if (n === 0) return Infinity;
	if (!Number.isFinite(n)) return n;
	if (n < .5) return Math.log(Math.PI / Math.sin(Math.PI * n)) - lgammaNumber(1 - n);
	n = n - 1;
	var base = n + 5 + .5;
	var sum = lgammaSeries[0];
	for (var i = 6; i >= 1; i--) sum += lgammaSeries[i] / (n + i);
	return lnSqrt2PI + (n + .5) * Math.log(base) - base + Math.log(sum);
}
lgammaNumber.signature = "number";
//#endregion
//#region node_modules/mathjs/lib/esm/plain/number/trigonometry.js
var n1$1 = "number";
var n2 = "number, number";
function acosNumber(x) {
	return Math.acos(x);
}
acosNumber.signature = n1$1;
function acoshNumber(x) {
	return acosh(x);
}
acoshNumber.signature = n1$1;
function acotNumber(x) {
	return Math.atan(1 / x);
}
acotNumber.signature = n1$1;
function acothNumber(x) {
	return Number.isFinite(x) ? (Math.log((x + 1) / x) + Math.log(x / (x - 1))) / 2 : 0;
}
acothNumber.signature = n1$1;
function acscNumber(x) {
	return Math.asin(1 / x);
}
acscNumber.signature = n1$1;
function acschNumber(x) {
	var xInv = 1 / x;
	return Math.log(xInv + Math.sqrt(xInv * xInv + 1));
}
acschNumber.signature = n1$1;
function asecNumber(x) {
	return Math.acos(1 / x);
}
asecNumber.signature = n1$1;
function asechNumber(x) {
	var xInv = 1 / x;
	var ret = Math.sqrt(xInv * xInv - 1);
	return Math.log(ret + xInv);
}
asechNumber.signature = n1$1;
function asinNumber(x) {
	return Math.asin(x);
}
asinNumber.signature = n1$1;
function asinhNumber(x) {
	return asinh(x);
}
asinhNumber.signature = n1$1;
function atanNumber(x) {
	return Math.atan(x);
}
atanNumber.signature = n1$1;
function atan2Number(y, x) {
	return Math.atan2(y, x);
}
atan2Number.signature = n2;
function atanhNumber(x) {
	return atanh(x);
}
atanhNumber.signature = n1$1;
function cosNumber(x) {
	return Math.cos(x);
}
cosNumber.signature = n1$1;
function coshNumber(x) {
	return cosh(x);
}
coshNumber.signature = n1$1;
function cotNumber(x) {
	return 1 / Math.tan(x);
}
cotNumber.signature = n1$1;
function cothNumber(x) {
	var e = Math.exp(2 * x);
	return (e + 1) / (e - 1);
}
cothNumber.signature = n1$1;
function cscNumber(x) {
	return 1 / Math.sin(x);
}
cscNumber.signature = n1$1;
function cschNumber(x) {
	if (x === 0) return Number.POSITIVE_INFINITY;
	else return Math.abs(2 / (Math.exp(x) - Math.exp(-x))) * sign(x);
}
cschNumber.signature = n1$1;
function secNumber(x) {
	return 1 / Math.cos(x);
}
secNumber.signature = n1$1;
function sechNumber(x) {
	return 2 / (Math.exp(x) + Math.exp(-x));
}
sechNumber.signature = n1$1;
function sinNumber(x) {
	return Math.sin(x);
}
sinNumber.signature = n1$1;
function sinhNumber(x) {
	return sinh(x);
}
sinhNumber.signature = n1$1;
function tanNumber(x) {
	return Math.tan(x);
}
tanNumber.signature = n1$1;
function tanhNumber(x) {
	return tanh(x);
}
tanhNumber.signature = n1$1;
//#endregion
//#region node_modules/mathjs/lib/esm/plain/number/utils.js
var n1 = "number";
function isIntegerNumber(x) {
	return isInteger(x);
}
isIntegerNumber.signature = n1;
function isNegativeNumber(x) {
	return x < 0;
}
isNegativeNumber.signature = n1;
function isPositiveNumber(x) {
	return x > 0;
}
isPositiveNumber.signature = n1;
function isZeroNumber(x) {
	return x === 0;
}
isZeroNumber.signature = n1;
function isNaNNumber(x) {
	return Number.isNaN(x);
}
isNaNNumber.signature = n1;
//#endregion
//#region node_modules/mathjs/lib/esm/utils/factory.js
/**
* Create a factory function, which can be used to inject dependencies.
*
* The created functions are memoized, a consecutive call of the factory
* with the exact same inputs will return the same function instance.
* The memoized cache is exposed on `factory.cache` and can be cleared
* if needed.
*
* Example:
*
*     const name = 'log'
*     const dependencies = ['config', 'typed', 'divideScalar', 'Complex']
*
*     export const createLog = factory(name, dependencies, ({ typed, config, divideScalar, Complex }) => {
*       // ... create the function log here and return it
*     }
*
* @param {string} name           Name of the function to be created
* @param {string[]} dependencies The names of all required dependencies
* @param {function} create       Callback function called with an object with all dependencies
* @param {Object} [meta]
*     Optional object with meta information that will be attached
*     to the created factory function as property `meta`. For explanation
*     of what meta properties can be specified and what they mean, see
*     docs/core/extension.md.
* @returns {function}
*/
function factory(name, dependencies, create, meta) {
	function assertAndCreate(scope) {
		var deps = pickShallow(scope, dependencies.map(stripOptionalNotation));
		assertDependencies(name, dependencies, scope);
		return create(deps);
	}
	assertAndCreate.isFactory = true;
	assertAndCreate.fn = name;
	assertAndCreate.dependencies = dependencies.slice().sort();
	if (meta) assertAndCreate.meta = meta;
	return assertAndCreate;
}
/**
* Test whether an object is a factory. This is the case when it has
* properties name, dependencies, and a function create.
* @param {*} obj
* @returns {boolean}
*/
function isFactory(obj) {
	return typeof obj === "function" && typeof obj.fn === "string" && Array.isArray(obj.dependencies);
}
/**
* Assert that all dependencies of a list with dependencies are available in the provided scope.
*
* Will throw an exception when there are dependencies missing.
*
* @param {string} name   Name for the function to be created. Used to generate a useful error message
* @param {string[]} dependencies
* @param {Object} scope
*/
function assertDependencies(name, dependencies, scope) {
	if (!dependencies.filter((dependency) => !isOptionalDependency(dependency)).every((dependency) => scope[dependency] !== void 0)) {
		var missingDependencies = dependencies.filter((dependency) => scope[dependency] === void 0);
		throw new Error("Cannot create function \"".concat(name, "\", ") + "some dependencies are missing: ".concat(missingDependencies.map((d) => "\"".concat(d, "\"")).join(", "), "."));
	}
}
function isOptionalDependency(dependency) {
	return dependency && dependency[0] === "?";
}
function stripOptionalNotation(dependency) {
	return dependency && dependency[0] === "?" ? dependency.slice(1) : dependency;
}
//#endregion
//#region node_modules/mathjs/lib/esm/utils/noop.js
function noBignumber() {
	throw new Error("No \"bignumber\" implementation available");
}
function noFraction() {
	throw new Error("No \"fraction\" implementation available");
}
function noMatrix() {
	throw new Error("No \"matrix\" implementation available");
}
function noSubset() {
	throw new Error("No \"matrix\" implementation available");
}
//#endregion
//#region node_modules/mathjs/lib/esm/core/function/typed.js
var import_typed_function = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	(function(global, factory) {
		typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.typed = factory());
	})(exports, (function() {
		"use strict";
		function ok() {
			return true;
		}
		function notOk() {
			return false;
		}
		function undef() {}
		const NOT_TYPED_FUNCTION = "Argument is not a typed-function.";
		/**
		* @typedef {{
		*   params: Param[],
		*   fn: function,
		*   test: function,
		*   implementation: function
		* }} Signature
		*
		* @typedef {{
		*   types: Type[],
		*   hasAny: boolean,
		*   hasConversion: boolean,
		*   restParam: boolean
		* }} Param
		*
		* @typedef {{
		*   name: string,
		*   typeIndex: number,
		*   test: function,
		*   isAny: boolean,
		*   conversion?: ConversionDef,
		*   conversionIndex: number,
		* }} Type
		*
		* @typedef {{
		*   from: string,
		*   to: string,
		*   convert: function (*) : *
		* }} ConversionDef
		*
		* @typedef {{
		*   name: string,
		*   test: function(*) : boolean,
		*   isAny?: boolean
		* }} TypeDef
		*/
		/**
		* @returns {() => function}
		*/
		function create() {
			/**
			* Returns true if the argument is a non-null "plain" object
			*/
			function isPlainObject(x) {
				return typeof x === "object" && x !== null && x.constructor === Object;
			}
			const _types = [
				{
					name: "number",
					test: function(x) {
						return typeof x === "number";
					}
				},
				{
					name: "string",
					test: function(x) {
						return typeof x === "string";
					}
				},
				{
					name: "boolean",
					test: function(x) {
						return typeof x === "boolean";
					}
				},
				{
					name: "Function",
					test: function(x) {
						return typeof x === "function";
					}
				},
				{
					name: "Array",
					test: Array.isArray
				},
				{
					name: "Date",
					test: function(x) {
						return x instanceof Date;
					}
				},
				{
					name: "RegExp",
					test: function(x) {
						return x instanceof RegExp;
					}
				},
				{
					name: "Object",
					test: isPlainObject
				},
				{
					name: "null",
					test: function(x) {
						return x === null;
					}
				},
				{
					name: "undefined",
					test: function(x) {
						return x === void 0;
					}
				}
			];
			const anyType = {
				name: "any",
				test: ok,
				isAny: true
			};
			let typeMap;
			let typeList;
			let nConversions = 0;
			let typed = { createCount: 0 };
			/**
			* Takes a type name and returns the corresponding official type object
			* for that type.
			*
			* @param {string} typeName
			* @returns {TypeDef} type
			*/
			function findType(typeName) {
				const type = typeMap.get(typeName);
				if (type) return type;
				let message = "Unknown type \"" + typeName + "\"";
				const name = typeName.toLowerCase();
				let otherName;
				for (otherName of typeList) if (otherName.toLowerCase() === name) {
					message += ". Did you mean \"" + otherName + "\" ?";
					break;
				}
				throw new TypeError(message);
			}
			/**
			* Adds an array `types` of type definitions to this typed instance.
			* Each type definition should be an object with properties:
			* 'name' - a string giving the name of the type; 'test' - function
			* returning a boolean that tests membership in the type; and optionally
			* 'isAny' - true only for the 'any' type.
			*
			* The second optional argument, `before`, gives the name of a type that
			* these types should be added before. The new types are added in the
			* order specified.
			* @param {TypeDef[]} types
			* @param {string | boolean} [beforeSpec='any'] before
			*/
			function addTypes(types) {
				let beforeSpec = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "any";
				const beforeIndex = beforeSpec ? findType(beforeSpec).index : typeList.length;
				const newTypes = [];
				for (let i = 0; i < types.length; ++i) {
					if (!types[i] || typeof types[i].name !== "string" || typeof types[i].test !== "function") throw new TypeError("Object with properties {name: string, test: function} expected");
					const typeName = types[i].name;
					if (typeMap.has(typeName)) throw new TypeError("Duplicate type name \"" + typeName + "\"");
					newTypes.push(typeName);
					typeMap.set(typeName, {
						name: typeName,
						test: types[i].test,
						isAny: types[i].isAny,
						index: beforeIndex + i,
						conversionsTo: []
					});
				}
				const affectedTypes = typeList.slice(beforeIndex);
				typeList = typeList.slice(0, beforeIndex).concat(newTypes).concat(affectedTypes);
				for (let i = beforeIndex + newTypes.length; i < typeList.length; ++i) typeMap.get(typeList[i]).index = i;
			}
			/**
			* Removes all types and conversions from this typed instance.
			* May cause previously constructed typed-functions to throw
			* strange errors when they are called with types that do not
			* match any of their signatures.
			*/
			function clear() {
				typeMap = /* @__PURE__ */ new Map();
				typeList = [];
				nConversions = 0;
				addTypes([anyType], false);
			}
			clear();
			addTypes(_types);
			/**
			* Removes all conversions, leaving the types alone.
			*/
			function clearConversions() {
				let typeName;
				for (typeName of typeList) typeMap.get(typeName).conversionsTo = [];
				nConversions = 0;
			}
			/**
			* Find the type names that match a value.
			* @param {*} value
			* @return {string[]} Array of names of types for which
			*                  the type test matches the value.
			*/
			function findTypeNames(value) {
				const matches = typeList.filter((name) => {
					const type = typeMap.get(name);
					return !type.isAny && type.test(value);
				});
				if (matches.length) return matches;
				return ["any"];
			}
			/**
			* Check if an entity is a typed function created by any instance
			* @param {any} entity
			* @returns {boolean}
			*/
			function isTypedFunction(entity) {
				return entity && typeof entity === "function" && "_typedFunctionData" in entity;
			}
			/**
			* Find a specific signature from a (composed) typed function, for example:
			*
			*   typed.findSignature(fn, ['number', 'string'])
			*   typed.findSignature(fn, 'number, string')
			*   typed.findSignature(fn, 'number,string', {exact: true})
			*
			* This function findSignature will by default return the best match to
			* the given signature, possibly employing type conversions.
			*
			* The (optional) third argument is a plain object giving options
			* controlling the signature search. Currently the only implemented
			* option is `exact`: if specified as true (default is false), only
			* exact matches will be returned (i.e. signatures for which `fn` was
			* directly defined). Note that a (possibly different) type matching
			* `any`, or one or more instances of TYPE matching `...TYPE` are
			* considered exact matches in this regard, as no conversions are used.
			*
			* This function returns a "signature" object, as does `typed.resolve()`,
			* which is a plain object with four keys: `params` (the array of parameters
			* for this signature), `fn` (the originally supplied function for this
			* signature), `test` (a generated function that determines if an argument
			* list matches this signature, and `implementation` (the function to call
			* on a matching argument list, that performs conversions if necessary and
			* then calls the originally supplied function).
			*
			* @param {Function} fn                   A typed-function
			* @param {string | string[]} signature
			*     Signature to be found, can be an array or a comma separated string.
			* @param {object} options  Controls the signature search as documented
			* @return {{ params: Param[], fn: function, test: function, implementation: function }}
			*     Returns the matching signature, or throws an error when no signature
			*     is found.
			*/
			function findSignature(fn, signature, options) {
				if (!isTypedFunction(fn)) throw new TypeError(NOT_TYPED_FUNCTION);
				const exact = options && options.exact;
				const params = parseSignature(Array.isArray(signature) ? signature.join(",") : signature);
				const canonicalSignature = stringifyParams(params);
				if (!exact || canonicalSignature in fn.signatures) {
					const match = fn._typedFunctionData.signatureMap.get(canonicalSignature);
					if (match) return match;
				}
				const nParams = params.length;
				let remainingSignatures;
				if (exact) {
					remainingSignatures = [];
					let name;
					for (name in fn.signatures) remainingSignatures.push(fn._typedFunctionData.signatureMap.get(name));
				} else remainingSignatures = fn._typedFunctionData.signatures;
				for (let i = 0; i < nParams; ++i) {
					const want = params[i];
					const filteredSignatures = [];
					let possibility;
					for (possibility of remainingSignatures) {
						const have = getParamAtIndex(possibility.params, i);
						if (!have || want.restParam && !have.restParam) continue;
						if (!have.hasAny) {
							const haveTypes = paramTypeSet(have);
							if (want.types.some((wtype) => !haveTypes.has(wtype.name))) continue;
						}
						filteredSignatures.push(possibility);
					}
					remainingSignatures = filteredSignatures;
					if (remainingSignatures.length === 0) break;
				}
				let candidate;
				for (candidate of remainingSignatures) if (candidate.params.length <= nParams) return candidate;
				throw new TypeError("Signature not found (signature: " + (fn.name || "unnamed") + "(" + stringifyParams(params, ", ") + "))");
			}
			/**
			* Find the proper function to call for a specific signature from
			* a (composed) typed function, for example:
			*
			*   typed.find(fn, ['number', 'string'])
			*   typed.find(fn, 'number, string')
			*   typed.find(fn, 'number,string', {exact: true})
			*
			* This function find will by default return the best match to
			* the given signature, possibly employing type conversions (and returning
			* a function that will perform those conversions as needed). The
			* (optional) third argument is a plain object giving options contolling
			* the signature search. Currently only the option `exact` is implemented,
			* which defaults to "false". If `exact` is specified as true, then only
			* exact matches will be returned (i.e. signatures for which `fn` was
			* directly defined). Uses of `any` and `...TYPE` are considered exact if
			* no conversions are necessary to apply the corresponding function.
			*
			* @param {Function} fn                   A typed-function
			* @param {string | string[]} signature
			*     Signature to be found, can be an array or a comma separated string.
			* @param {object} options  Controls the signature match as documented
			* @return {function}
			*     Returns the function to call for the given signature, or throws an
			*     error if no match is found.
			*/
			function find(fn, signature, options) {
				return findSignature(fn, signature, options).implementation;
			}
			/**
			* Convert a given value to another data type, specified by type name.
			*
			* @param {*} value
			* @param {string} typeName
			*/
			function convert(value, typeName) {
				const type = findType(typeName);
				if (type.test(value)) return value;
				const conversions = type.conversionsTo;
				if (conversions.length === 0) throw new Error("There are no conversions to " + typeName + " defined.");
				for (let i = 0; i < conversions.length; i++) if (findType(conversions[i].from).test(value)) return conversions[i].convert(value);
				throw new Error("Cannot convert " + value + " to " + typeName);
			}
			/**
			* Stringify parameters in a normalized way
			* @param {Param[]} params
			* @param {string} [','] separator
			* @return {string}
			*/
			function stringifyParams(params) {
				let separator = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ",";
				return params.map((p) => p.name).join(separator);
			}
			/**
			* Parse a parameter, like "...number | boolean"
			* @param {string} param
			* @return {Param} param
			*/
			function parseParam(param) {
				const restParam = param.indexOf("...") === 0;
				const typeDefs = (!restParam ? param : param.length > 3 ? param.slice(3) : "any").split("|").map((s) => findType(s.trim()));
				let hasAny = false;
				let paramName = restParam ? "..." : "";
				return {
					types: typeDefs.map(function(type) {
						hasAny = type.isAny || hasAny;
						paramName += type.name + "|";
						return {
							name: type.name,
							typeIndex: type.index,
							test: type.test,
							isAny: type.isAny,
							conversion: null,
							conversionIndex: -1
						};
					}),
					name: paramName.slice(0, -1),
					hasAny,
					hasConversion: false,
					restParam
				};
			}
			/**
			* Expands a parsed parameter with the types available from currently
			* defined conversions.
			* @param {Param} param
			* @return {Param} param
			*/
			function expandParam(param) {
				const matchingConversions = availableConversions(param.types.map((t) => t.name));
				let hasAny = param.hasAny;
				let newName = param.name;
				const convertibleTypes = matchingConversions.map(function(conversion) {
					const type = findType(conversion.from);
					hasAny = type.isAny || hasAny;
					newName += "|" + conversion.from;
					return {
						name: conversion.from,
						typeIndex: type.index,
						test: type.test,
						isAny: type.isAny,
						conversion,
						conversionIndex: conversion.index
					};
				});
				return {
					types: param.types.concat(convertibleTypes),
					name: newName,
					hasAny,
					hasConversion: convertibleTypes.length > 0,
					restParam: param.restParam
				};
			}
			/**
			* Return the set of type names in a parameter.
			* Caches the result for efficiency
			*
			* @param {Param} param
			* @return {Set<string>} typenames
			*/
			function paramTypeSet(param) {
				if (!param.typeSet) {
					param.typeSet = /* @__PURE__ */ new Set();
					param.types.forEach((type) => param.typeSet.add(type.name));
				}
				return param.typeSet;
			}
			/**
			* Parse a signature with comma separated parameters,
			* like "number | boolean, ...string"
			*
			* @param {string} signature
			* @return {Param[]} params
			*/
			function parseSignature(rawSignature) {
				const params = [];
				if (typeof rawSignature !== "string") throw new TypeError("Signatures must be strings");
				const signature = rawSignature.trim();
				if (signature === "") return params;
				const rawParams = signature.split(",");
				for (let i = 0; i < rawParams.length; ++i) {
					const parsedParam = parseParam(rawParams[i].trim());
					if (parsedParam.restParam && i !== rawParams.length - 1) throw new SyntaxError("Unexpected rest parameter \"" + rawParams[i] + "\": only allowed for the last parameter");
					if (parsedParam.types.length === 0) return null;
					params.push(parsedParam);
				}
				return params;
			}
			/**
			* Test whether a set of params contains a restParam
			* @param {Param[]} params
			* @return {boolean} Returns true when the last parameter is a restParam
			*/
			function hasRestParam(params) {
				const param = last(params);
				return param ? param.restParam : false;
			}
			/**
			* Create a type test for a single parameter, which can have one or multiple
			* types.
			* @param {Param} param
			* @return {function(x: *) : boolean} Returns a test function
			*/
			function compileTest(param) {
				if (!param || param.types.length === 0) return ok;
				else if (param.types.length === 1) return findType(param.types[0].name).test;
				else if (param.types.length === 2) {
					const test0 = findType(param.types[0].name).test;
					const test1 = findType(param.types[1].name).test;
					return function or(x) {
						return test0(x) || test1(x);
					};
				} else {
					const tests = param.types.map(function(type) {
						return findType(type.name).test;
					});
					return function or(x) {
						for (let i = 0; i < tests.length; i++) if (tests[i](x)) return true;
						return false;
					};
				}
			}
			/**
			* Create a test for all parameters of a signature
			* @param {Param[]} params
			* @return {function(args: Array<*>) : boolean}
			*/
			function compileTests(params) {
				let tests, test0, test1;
				if (hasRestParam(params)) {
					tests = initial(params).map(compileTest);
					const varIndex = tests.length;
					const lastTest = compileTest(last(params));
					const testRestParam = function(args) {
						for (let i = varIndex; i < args.length; i++) if (!lastTest(args[i])) return false;
						return true;
					};
					return function testArgs(args) {
						for (let i = 0; i < tests.length; i++) if (!tests[i](args[i])) return false;
						return testRestParam(args) && args.length >= varIndex + 1;
					};
				} else if (params.length === 0) return function testArgs(args) {
					return args.length === 0;
				};
				else if (params.length === 1) {
					test0 = compileTest(params[0]);
					return function testArgs(args) {
						return test0(args[0]) && args.length === 1;
					};
				} else if (params.length === 2) {
					test0 = compileTest(params[0]);
					test1 = compileTest(params[1]);
					return function testArgs(args) {
						return test0(args[0]) && test1(args[1]) && args.length === 2;
					};
				} else {
					tests = params.map(compileTest);
					return function testArgs(args) {
						for (let i = 0; i < tests.length; i++) if (!tests[i](args[i])) return false;
						return args.length === tests.length;
					};
				}
			}
			/**
			* Find the parameter at a specific index of a Params list.
			* Handles rest parameters.
			* @param {Param[]} params
			* @param {number} index
			* @return {Param | null} Returns the matching parameter when found,
			*                        null otherwise.
			*/
			function getParamAtIndex(params, index) {
				return index < params.length ? params[index] : hasRestParam(params) ? last(params) : null;
			}
			/**
			* Get all type names of a parameter
			* @param {Params[]} params
			* @param {number} index
			* @return {string[]} Returns an array with type names
			*/
			function getTypeSetAtIndex(params, index) {
				const param = getParamAtIndex(params, index);
				if (!param) return /* @__PURE__ */ new Set();
				return paramTypeSet(param);
			}
			/**
			* Test whether a type is an exact type or conversion
			* @param {Type} type
			* @return {boolean} Returns true when
			*/
			function isExactType(type) {
				return type.conversion === null || type.conversion === void 0;
			}
			/**
			* Helper function for creating error messages: create an array with
			* all available types on a specific argument index.
			* @param {Signature[]} signatures
			* @param {number} index
			* @return {string[]} Returns an array with available types
			*/
			function mergeExpectedParams(signatures, index) {
				const typeSet = /* @__PURE__ */ new Set();
				signatures.forEach((signature) => {
					const paramSet = getTypeSetAtIndex(signature.params, index);
					let name;
					for (name of paramSet) typeSet.add(name);
				});
				return typeSet.has("any") ? ["any"] : Array.from(typeSet);
			}
			/**
			* Create
			* @param {string} name             The name of the function
			* @param {array.<*>} args          The actual arguments passed to the function
			* @param {Signature[]} signatures  A list with available signatures
			* @return {TypeError} Returns a type error with additional data
			*                     attached to it in the property `data`
			*/
			function createError(name, args, signatures) {
				let err, expected;
				const _name = name || "unnamed";
				let matchingSignatures = signatures;
				let index;
				for (index = 0; index < args.length; index++) {
					const nextMatchingDefs = [];
					matchingSignatures.forEach((signature) => {
						const test = compileTest(getParamAtIndex(signature.params, index));
						if ((index < signature.params.length || hasRestParam(signature.params)) && test(args[index])) nextMatchingDefs.push(signature);
					});
					if (nextMatchingDefs.length === 0) {
						expected = mergeExpectedParams(matchingSignatures, index);
						if (expected.length > 0) {
							const actualTypes = findTypeNames(args[index]);
							err = /* @__PURE__ */ new TypeError("Unexpected type of argument in function " + _name + " (expected: " + expected.join(" or ") + ", actual: " + actualTypes.join(" | ") + ", index: " + index + ")");
							err.data = {
								category: "wrongType",
								fn: _name,
								index,
								actual: actualTypes,
								expected
							};
							return err;
						}
					} else matchingSignatures = nextMatchingDefs;
				}
				const lengths = matchingSignatures.map(function(signature) {
					return hasRestParam(signature.params) ? Infinity : signature.params.length;
				});
				if (args.length < Math.min.apply(null, lengths)) {
					expected = mergeExpectedParams(matchingSignatures, index);
					err = /* @__PURE__ */ new TypeError("Too few arguments in function " + _name + " (expected: " + expected.join(" or ") + ", index: " + args.length + ")");
					err.data = {
						category: "tooFewArgs",
						fn: _name,
						index: args.length,
						expected
					};
					return err;
				}
				const maxLength = Math.max.apply(null, lengths);
				if (args.length > maxLength) {
					err = /* @__PURE__ */ new TypeError("Too many arguments in function " + _name + " (expected: " + maxLength + ", actual: " + args.length + ")");
					err.data = {
						category: "tooManyArgs",
						fn: _name,
						index: args.length,
						expectedLength: maxLength
					};
					return err;
				}
				const argTypes = [];
				for (let i = 0; i < args.length; ++i) argTypes.push(findTypeNames(args[i]).join("|"));
				err = /* @__PURE__ */ new TypeError("Arguments of type \"" + argTypes.join(", ") + "\" do not match any of the defined signatures of function " + _name + ".");
				err.data = {
					category: "mismatch",
					actual: argTypes
				};
				return err;
			}
			/**
			* Find the lowest index of all types of a parameter
			* @param {Param} param
			* @return {number} Returns the index of the lowest type in typed.types
			*/
			function getLowestTypeIndex(param) {
				let min = typeList.length + 1;
				for (let i = 0; i < param.types.length; i++) min = Math.min(min, param.types[i].typeIndex);
				return min;
			}
			/**
			* Find the lowest index of the conversion of all types of the parameter
			* having a conversion
			* @param {Param} param
			* @return {number} Returns the lowest index of the conversions of this type
			*/
			function getLowestConversionIndex(param) {
				let min = nConversions + 1;
				for (let i = 0; i < param.types.length; i++) if (!isExactType(param.types[i])) min = Math.min(min, param.types[i].conversionIndex);
				return min;
			}
			/**
			* Compare two params. The return value is a number that is
			* negative when param1 should be considered first, positive
			* when param2 should be considered first, and zero when the
			* params are indistinguishable. Primarily as a debugging aid,
			* the value is always less than one in absolute value, and
			* a smaller absolute value indicates a less important distinction
			* between the parameters.
			* @param {Param} param1
			* @param {Param} param2
			* @return {number} negative, positive, or zero depending on whether
			*                  param1 should be ordered before, after, or equivalently
			*                  to param2
			*/
			function compareParams(param1, param2) {
				if (param1.hasAny) {
					if (!param2.hasAny) return .1;
				} else if (param2.hasAny) return -.1;
				if (param1.restParam) {
					if (!param2.restParam) return .01;
				} else if (param2.restParam) return -.01;
				const typeDiff = getLowestTypeIndex(param1) - getLowestTypeIndex(param2);
				if (typeDiff < 0) return -.001;
				if (typeDiff > 0) return .001;
				const conv1 = getLowestConversionIndex(param1);
				const conv2 = getLowestConversionIndex(param2);
				if (param1.hasConversion) {
					if (!param2.hasConversion) return (1 + conv1) * 1e-6;
				} else if (param2.hasConversion) return -(1 + conv2) * 1e-6;
				const convDiff = conv1 - conv2;
				if (convDiff < 0) return -1e-7;
				if (convDiff > 0) return 1e-7;
				return 0;
			}
			/**
			* Compare two signatures. The result is a number that is negative
			* when the first signature should be preferred to the second, positive
			* when the second signature should be preferred, and zero in case the
			* two signatures are essentially equivalent. Primarily as a debugging
			* aid, a larger absolute value indicates a more "important" difference.
			*
			* @param {Signature} signature1
			* @param {Signature} signature2
			* @return {number} returns a negative number when signature1 must get a
			*                  lower index than signature2, a positive number when the
			*                  opposite holds, or zero when both are equivalent.
			*/
			function compareSignatures(signature1, signature2) {
				const pars1 = signature1.params;
				const pars2 = signature2.params;
				const last1 = last(pars1);
				const last2 = last(pars2);
				const hasRest1 = hasRestParam(pars1);
				const hasRest2 = hasRestParam(pars2);
				if (hasRest1 && last1.hasAny) {
					if (!hasRest2 || !last2.hasAny) return 1e7;
				} else if (hasRest2 && last2.hasAny) return -1e7;
				let any1 = 0;
				let conv1 = 0;
				let par;
				for (par of pars1) {
					if (par.hasAny) ++any1;
					if (par.hasConversion) ++conv1;
				}
				let any2 = 0;
				let conv2 = 0;
				for (par of pars2) {
					if (par.hasAny) ++any2;
					if (par.hasConversion) ++conv2;
				}
				if (any1 !== any2) return (any1 - any2) * 1e6;
				if (hasRest1 && last1.hasConversion) {
					if (!hasRest2 || !last2.hasConversion) return 1e5;
				} else if (hasRest2 && last2.hasConversion) return -1e5;
				if (conv1 !== conv2) return (conv1 - conv2) * 1e4;
				if (hasRest1) {
					if (!hasRest2) return 1e3;
				} else if (hasRest2) return -1e3;
				const lengthCriterion = (pars1.length - pars2.length) * (hasRest1 ? -100 : 100);
				if (lengthCriterion !== 0) return lengthCriterion;
				const comparisons = [];
				let tc = 0;
				for (let i = 0; i < pars1.length; ++i) {
					const thisComparison = compareParams(pars1[i], pars2[i]);
					comparisons.push(thisComparison);
					tc += thisComparison;
				}
				if (tc !== 0) return (tc < 0 ? -10 : 10) + tc;
				let c;
				let bonus = 9;
				const decrement = bonus / (comparisons.length + 1);
				for (c of comparisons) {
					if (c !== 0) return (c < 0 ? -bonus : bonus) + c;
					bonus -= decrement;
				}
				return 0;
			}
			/**
			* Produce a list of all conversions from distinct types to one of
			* the given types.
			*
			* @param {string[]} typeNames
			* @return {ConversionDef[]} Returns the conversions that are available
			*                        resulting in any given type (if any)
			*/
			function availableConversions(typeNames) {
				if (typeNames.length === 0) return [];
				const types = typeNames.map(findType);
				if (typeNames.length === 1) return types[0].conversionsTo;
				const knownTypes = new Set(typeNames);
				const convertibleTypes = /* @__PURE__ */ new Set();
				for (let i = 0; i < types.length; ++i) for (const match of types[i].conversionsTo) if (!knownTypes.has(match.from)) convertibleTypes.add(match.from);
				const matches = [];
				for (const typeName of convertibleTypes) {
					let bestIndex = nConversions + 1;
					let bestConversion = null;
					for (let i = 0; i < types.length; ++i) for (const match of types[i].conversionsTo) if (match.from === typeName && match.index < bestIndex) {
						bestIndex = match.index;
						bestConversion = match;
					}
					matches.push(bestConversion);
				}
				return matches;
			}
			/**
			* Preprocess arguments before calling the original function:
			* - if needed convert the parameters
			* - in case of rest parameters, move the rest parameters into an Array
			* @param {Param[]} params
			* @param {function} fn
			* @return {function} Returns fn or a wrapped function if needed. If it
			*                    has conversions, the function will be named to indicate
			*                    what conversions are occurring.
			*/
			function compileArgsPreprocessing(params, fn) {
				let fnConvert = fn;
				let name = "";
				if (params.some((p) => p.hasConversion)) {
					const restParam = hasRestParam(params);
					const compiledConversions = params.map(compileArgConversion);
					name = compiledConversions.map((conv) => conv.name).join(";");
					fnConvert = function convertArgs() {
						const args = [];
						const last = restParam ? arguments.length - 1 : arguments.length;
						for (let i = 0; i < last; i++) args[i] = compiledConversions[i](arguments[i]);
						if (restParam) args[last] = arguments[last].map(compiledConversions[last]);
						return fn.apply(this, args);
					};
				}
				let fnPreprocess = fnConvert;
				if (hasRestParam(params)) {
					const offset = params.length - 1;
					fnPreprocess = function preprocessRestParams() {
						return fnConvert.apply(this, slice(arguments, 0, offset).concat([slice(arguments, offset)]));
					};
				}
				if (name) Object.defineProperty(fnPreprocess, "name", { value: name });
				return fnPreprocess;
			}
			/**
			* Compile conversion for a parameter to the right type
			* @param {Param} param
			* @return {function} Returns the wrapped function that will convert arguments
			*
			*/
			function compileArgConversion(param) {
				let test0, test1, conversion0, conversion1;
				const tests = [];
				const conversions = [];
				let name = "";
				param.types.forEach(function(type) {
					if (type.conversion) {
						name += type.conversion.from + "~>" + type.conversion.to + ",";
						tests.push(findType(type.conversion.from).test);
						conversions.push(type.conversion.convert);
					}
				});
				if (name) name = name.slice(0, -1);
				else name = "pass";
				let convertor = (arg) => arg;
				switch (conversions.length) {
					case 0: break;
					case 1:
						test0 = tests[0];
						conversion0 = conversions[0];
						convertor = function convertArg(arg) {
							if (test0(arg)) return conversion0(arg);
							return arg;
						};
						break;
					case 2:
						test0 = tests[0];
						test1 = tests[1];
						conversion0 = conversions[0];
						conversion1 = conversions[1];
						convertor = function convertArg(arg) {
							if (test0(arg)) return conversion0(arg);
							if (test1(arg)) return conversion1(arg);
							return arg;
						};
						break;
					default: convertor = function convertArg(arg) {
						for (let i = 0; i < conversions.length; i++) if (tests[i](arg)) return conversions[i](arg);
						return arg;
					};
				}
				Object.defineProperty(convertor, "name", { value: name });
				return convertor;
			}
			/**
			* Split params with union types in to separate params.
			*
			* For example:
			*
			*     splitParams([['Array', 'Object'], ['string', 'RegExp'])
			*     // returns:
			*     // [
			*     //   ['Array', 'string'],
			*     //   ['Array', 'RegExp'],
			*     //   ['Object', 'string'],
			*     //   ['Object', 'RegExp']
			*     // ]
			*
			* @param {Param[]} params
			* @return {Param[]}
			*/
			function splitParams(params) {
				function _splitParams(params, index, paramsSoFar) {
					if (index < params.length) {
						const param = params[index];
						let resultingParams = [];
						if (param.restParam) {
							const exactTypes = param.types.filter(isExactType);
							if (exactTypes.length < param.types.length) resultingParams.push({
								types: exactTypes,
								name: "..." + exactTypes.map((t) => t.name).join("|"),
								hasAny: exactTypes.some((t) => t.isAny),
								hasConversion: false,
								restParam: true
							});
							resultingParams.push(param);
						} else resultingParams = param.types.map(function(type) {
							return {
								types: [type],
								name: type.name,
								hasAny: type.isAny,
								hasConversion: type.conversion,
								restParam: false
							};
						});
						return flatMap(resultingParams, function(nextParam) {
							return _splitParams(params, index + 1, paramsSoFar.concat([nextParam]));
						});
					} else return [paramsSoFar];
				}
				return _splitParams(params, 0, []);
			}
			/**
			* Test whether two param lists represent conflicting signatures
			* @param {Param[]} params1
			* @param {Param[]} params2
			* @return {boolean} Returns true when the signatures conflict, false otherwise.
			*/
			function conflicting(params1, params2) {
				const ii = Math.max(params1.length, params2.length);
				for (let i = 0; i < ii; i++) {
					const typeSet1 = getTypeSetAtIndex(params1, i);
					const typeSet2 = getTypeSetAtIndex(params2, i);
					let overlap = false;
					let name;
					for (name of typeSet2) if (typeSet1.has(name)) {
						overlap = true;
						break;
					}
					if (!overlap) return false;
				}
				const len1 = params1.length;
				const len2 = params2.length;
				const restParam1 = hasRestParam(params1);
				const restParam2 = hasRestParam(params2);
				return restParam1 ? restParam2 ? len1 === len2 : len2 >= len1 : restParam2 ? len1 >= len2 : len1 === len2;
			}
			/**
			* Helper function for `resolveReferences` that returns a copy of
			* functionList wihe any prior resolutions cleared out, in case we are
			* recycling signatures from a prior typed function construction.
			*
			* @param {Array.<function|typed-reference>} functionList
			* @return {Array.<function|typed-reference>}
			*/
			function clearResolutions(functionList) {
				return functionList.map((fn) => {
					if (isReferToSelf(fn)) return referToSelf(fn.referToSelf.callback);
					if (isReferTo(fn)) return makeReferTo(fn.referTo.references, fn.referTo.callback);
					return fn;
				});
			}
			/**
			* Take a list of references, a list of functions functionList, and a
			* signatureMap indexing signatures into functionList, and return
			* the list of resolutions, or a false-y value if they don't all
			* resolve in a valid way (yet).
			*
			* @param {string[]} references
			* @param {Array<function|typed-reference} functionList
			* @param {Object.<string, integer>} signatureMap
			* @return {function[] | false} resolutions
			*/
			function collectResolutions(references, functionList, signatureMap) {
				const resolvedReferences = [];
				let reference;
				for (reference of references) {
					let resolution = signatureMap[reference];
					if (typeof resolution !== "number") throw new TypeError("No definition for referenced signature \"" + reference + "\"");
					resolution = functionList[resolution];
					if (typeof resolution !== "function") return false;
					resolvedReferences.push(resolution);
				}
				return resolvedReferences;
			}
			/**
			* Resolve any references in the functionList for the typed function
			* itself. The signatureMap tells which index in the functionList a
			* given signature should be mapped to (for use in resolving typed.referTo)
			* and self provides the destions of a typed.referToSelf.
			*
			* @param {Array<function | typed-reference-object>} functionList
			* @param {Object.<string, function>} signatureMap
			* @param {function} self  The typed-function itself
			* @return {Array<function>} The list of resolved functions
			*/
			function resolveReferences(functionList, signatureMap, self) {
				const resolvedFunctions = clearResolutions(functionList);
				const isResolved = new Array(resolvedFunctions.length).fill(false);
				let leftUnresolved = true;
				while (leftUnresolved) {
					leftUnresolved = false;
					let nothingResolved = true;
					for (let i = 0; i < resolvedFunctions.length; ++i) {
						if (isResolved[i]) continue;
						const fn = resolvedFunctions[i];
						if (isReferToSelf(fn)) {
							resolvedFunctions[i] = fn.referToSelf.callback(self);
							resolvedFunctions[i].referToSelf = fn.referToSelf;
							isResolved[i] = true;
							nothingResolved = false;
						} else if (isReferTo(fn)) {
							const resolvedReferences = collectResolutions(fn.referTo.references, resolvedFunctions, signatureMap);
							if (resolvedReferences) {
								resolvedFunctions[i] = fn.referTo.callback.apply(this, resolvedReferences);
								resolvedFunctions[i].referTo = fn.referTo;
								isResolved[i] = true;
								nothingResolved = false;
							} else leftUnresolved = true;
						}
					}
					if (nothingResolved && leftUnresolved) throw new SyntaxError("Circular reference detected in resolving typed.referTo");
				}
				return resolvedFunctions;
			}
			/**
			* Validate whether any of the function bodies contains a self-reference
			* usage like `this(...)` or `this.signatures`. This self-referencing is
			* deprecated since typed-function v3. It has been replaced with
			* the functions typed.referTo and typed.referToSelf.
			* @param {Object.<string, function>} signaturesMap
			*/
			function validateDeprecatedThis(signaturesMap) {
				const deprecatedThisRegex = /\bthis(\(|\.signatures\b)/;
				Object.keys(signaturesMap).forEach((signature) => {
					const fn = signaturesMap[signature];
					if (deprecatedThisRegex.test(fn.toString())) throw new SyntaxError("Using `this` to self-reference a function is deprecated since typed-function@3. Use typed.referTo and typed.referToSelf instead.");
				});
			}
			/**
			* Create a typed function
			* @param {String} name               The name for the typed function
			* @param {Object.<string, function>} rawSignaturesMap
			*                                    An object with one or
			*                                    multiple signatures as key, and the
			*                                    function corresponding to the
			*                                    signature as value.
			* @return {function}  Returns the created typed function.
			*/
			function createTypedFunction(name, rawSignaturesMap) {
				typed.createCount++;
				if (Object.keys(rawSignaturesMap).length === 0) throw new SyntaxError("No signatures provided");
				if (typed.warnAgainstDeprecatedThis) validateDeprecatedThis(rawSignaturesMap);
				const parsedParams = [];
				const originalFunctions = [];
				const signaturesMap = {};
				const preliminarySignatures = [];
				let signature;
				for (signature in rawSignaturesMap) {
					if (!Object.prototype.hasOwnProperty.call(rawSignaturesMap, signature)) continue;
					const params = parseSignature(signature);
					if (!params) continue;
					parsedParams.forEach(function(pp) {
						if (conflicting(pp, params)) throw new TypeError("Conflicting signatures \"" + stringifyParams(pp) + "\" and \"" + stringifyParams(params) + "\".");
					});
					parsedParams.push(params);
					const functionIndex = originalFunctions.length;
					originalFunctions.push(rawSignaturesMap[signature]);
					const conversionParams = params.map(expandParam);
					let sp;
					for (sp of splitParams(conversionParams)) {
						const spName = stringifyParams(sp);
						preliminarySignatures.push({
							params: sp,
							name: spName,
							fn: functionIndex
						});
						if (sp.every((p) => !p.hasConversion)) signaturesMap[spName] = functionIndex;
					}
				}
				preliminarySignatures.sort(compareSignatures);
				const resolvedFunctions = resolveReferences(originalFunctions, signaturesMap, theTypedFn);
				let s;
				for (s in signaturesMap) if (Object.prototype.hasOwnProperty.call(signaturesMap, s)) signaturesMap[s] = resolvedFunctions[signaturesMap[s]];
				const signatures = [];
				const internalSignatureMap = /* @__PURE__ */ new Map();
				for (s of preliminarySignatures) if (!internalSignatureMap.has(s.name)) {
					s.fn = resolvedFunctions[s.fn];
					signatures.push(s);
					internalSignatureMap.set(s.name, s);
				}
				const ok0 = signatures[0] && signatures[0].params.length <= 2 && !hasRestParam(signatures[0].params);
				const ok1 = signatures[1] && signatures[1].params.length <= 2 && !hasRestParam(signatures[1].params);
				const ok2 = signatures[2] && signatures[2].params.length <= 2 && !hasRestParam(signatures[2].params);
				const ok3 = signatures[3] && signatures[3].params.length <= 2 && !hasRestParam(signatures[3].params);
				const ok4 = signatures[4] && signatures[4].params.length <= 2 && !hasRestParam(signatures[4].params);
				const ok5 = signatures[5] && signatures[5].params.length <= 2 && !hasRestParam(signatures[5].params);
				const allOk = ok0 && ok1 && ok2 && ok3 && ok4 && ok5;
				for (let i = 0; i < signatures.length; ++i) signatures[i].test = compileTests(signatures[i].params);
				const test00 = ok0 ? compileTest(signatures[0].params[0]) : notOk;
				const test10 = ok1 ? compileTest(signatures[1].params[0]) : notOk;
				const test20 = ok2 ? compileTest(signatures[2].params[0]) : notOk;
				const test30 = ok3 ? compileTest(signatures[3].params[0]) : notOk;
				const test40 = ok4 ? compileTest(signatures[4].params[0]) : notOk;
				const test50 = ok5 ? compileTest(signatures[5].params[0]) : notOk;
				const test01 = ok0 ? compileTest(signatures[0].params[1]) : notOk;
				const test11 = ok1 ? compileTest(signatures[1].params[1]) : notOk;
				const test21 = ok2 ? compileTest(signatures[2].params[1]) : notOk;
				const test31 = ok3 ? compileTest(signatures[3].params[1]) : notOk;
				const test41 = ok4 ? compileTest(signatures[4].params[1]) : notOk;
				const test51 = ok5 ? compileTest(signatures[5].params[1]) : notOk;
				for (let i = 0; i < signatures.length; ++i) signatures[i].implementation = compileArgsPreprocessing(signatures[i].params, signatures[i].fn);
				const fn0 = ok0 ? signatures[0].implementation : undef;
				const fn1 = ok1 ? signatures[1].implementation : undef;
				const fn2 = ok2 ? signatures[2].implementation : undef;
				const fn3 = ok3 ? signatures[3].implementation : undef;
				const fn4 = ok4 ? signatures[4].implementation : undef;
				const fn5 = ok5 ? signatures[5].implementation : undef;
				const len0 = ok0 ? signatures[0].params.length : -1;
				const len1 = ok1 ? signatures[1].params.length : -1;
				const len2 = ok2 ? signatures[2].params.length : -1;
				const len3 = ok3 ? signatures[3].params.length : -1;
				const len4 = ok4 ? signatures[4].params.length : -1;
				const len5 = ok5 ? signatures[5].params.length : -1;
				const iStart = allOk ? 6 : 0;
				const iEnd = signatures.length;
				const tests = signatures.map((s) => s.test);
				const fns = signatures.map((s) => s.implementation);
				const generic = function generic() {
					for (let i = iStart; i < iEnd; i++) if (tests[i](arguments)) return fns[i].apply(this, arguments);
					return typed.onMismatch(name, arguments, signatures);
				};
				function theTypedFn(arg0, arg1) {
					if (arguments.length === len0 && test00(arg0) && test01(arg1)) return fn0.apply(this, arguments);
					if (arguments.length === len1 && test10(arg0) && test11(arg1)) return fn1.apply(this, arguments);
					if (arguments.length === len2 && test20(arg0) && test21(arg1)) return fn2.apply(this, arguments);
					if (arguments.length === len3 && test30(arg0) && test31(arg1)) return fn3.apply(this, arguments);
					if (arguments.length === len4 && test40(arg0) && test41(arg1)) return fn4.apply(this, arguments);
					if (arguments.length === len5 && test50(arg0) && test51(arg1)) return fn5.apply(this, arguments);
					return generic.apply(this, arguments);
				}
				try {
					Object.defineProperty(theTypedFn, "name", { value: name });
				} catch (err) {}
				theTypedFn.signatures = signaturesMap;
				theTypedFn._typedFunctionData = {
					signatures,
					signatureMap: internalSignatureMap
				};
				return theTypedFn;
			}
			/**
			* Action to take on mismatch
			* @param {string} name      Name of function that was attempted to be called
			* @param {Array} args       Actual arguments to the call
			* @param {Array} signatures Known signatures of the named typed-function
			*/
			function _onMismatch(name, args, signatures) {
				throw createError(name, args, signatures);
			}
			/**
			* Return all but the last items of an array or function Arguments
			* @param {Array | Arguments} arr
			* @return {Array}
			*/
			function initial(arr) {
				return slice(arr, 0, arr.length - 1);
			}
			/**
			* return the last item of an array or function Arguments
			* @param {Array | Arguments} arr
			* @return {*}
			*/
			function last(arr) {
				return arr[arr.length - 1];
			}
			/**
			* Slice an array or function Arguments
			* @param {Array | Arguments | IArguments} arr
			* @param {number} start
			* @param {number} [end]
			* @return {Array}
			*/
			function slice(arr, start, end) {
				return Array.prototype.slice.call(arr, start, end);
			}
			/**
			* Return the first item from an array for which test(arr[i]) returns true
			* @param {Array} arr
			* @param {function} test
			* @return {* | undefined} Returns the first matching item
			*                         or undefined when there is no match
			*/
			function findInArray(arr, test) {
				for (let i = 0; i < arr.length; i++) if (test(arr[i])) return arr[i];
			}
			/**
			* Flat map the result invoking a callback for every item in an array.
			* https://gist.github.com/samgiles/762ee337dff48623e729
			* @param {Array} arr
			* @param {function} callback
			* @return {Array}
			*/
			function flatMap(arr, callback) {
				return Array.prototype.concat.apply([], arr.map(callback));
			}
			/**
			* Create a reference callback to one or multiple signatures
			*
			* Syntax:
			*
			*     typed.referTo(signature1, signature2, ..., function callback(fn1, fn2, ...) {
			*       // ...
			*     })
			*
			* @returns {{referTo: {references: string[], callback}}}
			*/
			function referTo() {
				const references = initial(arguments).map((s) => stringifyParams(parseSignature(s)));
				const callback = last(arguments);
				if (typeof callback !== "function") throw new TypeError("Callback function expected as last argument");
				return makeReferTo(references, callback);
			}
			function makeReferTo(references, callback) {
				return { referTo: {
					references,
					callback
				} };
			}
			/**
			* Create a reference callback to the typed-function itself
			*
			* @param {(self: function) => function} callback
			* @returns {{referToSelf: { callback: function }}}
			*/
			function referToSelf(callback) {
				if (typeof callback !== "function") throw new TypeError("Callback function expected as first argument");
				return { referToSelf: { callback } };
			}
			/**
			* Test whether something is a referTo object, holding a list with reference
			* signatures and a callback.
			*
			* @param {Object | function} objectOrFn
			* @returns {boolean}
			*/
			function isReferTo(objectOrFn) {
				return objectOrFn && typeof objectOrFn.referTo === "object" && Array.isArray(objectOrFn.referTo.references) && typeof objectOrFn.referTo.callback === "function";
			}
			/**
			* Test whether something is a referToSelf object, holding a callback where
			* to pass `self`.
			*
			* @param {Object | function} objectOrFn
			* @returns {boolean}
			*/
			function isReferToSelf(objectOrFn) {
				return objectOrFn && typeof objectOrFn.referToSelf === "object" && typeof objectOrFn.referToSelf.callback === "function";
			}
			/**
			* Check if name is (A) new, (B) a match, or (C) a mismatch; and throw
			* an error in case (C).
			*
			* @param { string | undefined } nameSoFar
			* @param { string | undefined } newName
			* @returns { string } updated name
			*/
			function checkName(nameSoFar, newName) {
				if (!nameSoFar) return newName;
				if (newName && newName !== nameSoFar) {
					const err = /* @__PURE__ */ new Error("Function names do not match (expected: " + nameSoFar + ", actual: " + newName + ")");
					err.data = {
						actual: newName,
						expected: nameSoFar
					};
					throw err;
				}
				return nameSoFar;
			}
			/**
			* Retrieve the implied name from an object with signature keys
			* and function values, checking whether all value names match
			*
			* @param { {string: function} } obj
			*/
			function getObjectName(obj) {
				let name;
				for (const key in obj) if (Object.prototype.hasOwnProperty.call(obj, key) && (isTypedFunction(obj[key]) || typeof obj[key].signature === "string")) name = checkName(name, obj[key].name);
				return name;
			}
			/**
			* Copy all of the signatures from the second argument into the first,
			* which is modified by side effect, checking for conflicts
			*
			* @param {Object.<string, function|typed-reference>} dest
			* @param {Object.<string, function|typed-reference>} source
			*/
			function mergeSignatures(dest, source) {
				let key;
				for (key in source) if (Object.prototype.hasOwnProperty.call(source, key)) {
					if (key in dest) {
						if (source[key] !== dest[key]) {
							const err = /* @__PURE__ */ new Error("Signature \"" + key + "\" is defined twice");
							err.data = {
								signature: key,
								sourceFunction: source[key],
								destFunction: dest[key]
							};
							throw err;
						}
					}
					dest[key] = source[key];
				}
			}
			const saveTyped = typed;
			/**
			* Originally the main function was a typed function itself, but then
			* it might not be able to generate error messages if the client
			* replaced the type system with different names.
			*
			* Main entry: typed([name], functions/objects with signatures...)
			*
			* Assembles and returns a new typed-function from the given items
			* that provide signatures and implementations, each of which may be
			* * a plain object mapping (string) signatures to implementing functions,
			* * a previously constructed typed function, or
			* * any other single function with a string-valued property `signature`.
			* The name of the resulting typed-function will be given by the
			* string-valued name argument if present, or if not, by the name
			* of any of the arguments that have one, as long as any that do are
			* consistent with each other. If no name is specified, the name will be
			* an empty string.
			*
			* @param {string} maybeName [optional]
			* @param {(function|object)[]} signature providers
			* @returns {typed-function}
			*/
			typed = function(maybeName) {
				const named = typeof maybeName === "string";
				const start = named ? 1 : 0;
				let name = named ? maybeName : "";
				const allSignatures = {};
				for (let i = start; i < arguments.length; ++i) {
					const item = arguments[i];
					let theseSignatures = {};
					let thisName;
					if (typeof item === "function") {
						thisName = item.name;
						if (typeof item.signature === "string") theseSignatures[item.signature] = item;
						else if (isTypedFunction(item)) theseSignatures = item.signatures;
					} else if (isPlainObject(item)) {
						theseSignatures = item;
						if (!named) thisName = getObjectName(item);
					}
					if (Object.keys(theseSignatures).length === 0) {
						const err = /* @__PURE__ */ new TypeError("Argument to 'typed' at index " + i + " is not a (typed) function, nor an object with signatures as keys and functions as values.");
						err.data = {
							index: i,
							argument: item
						};
						throw err;
					}
					if (!named) name = checkName(name, thisName);
					mergeSignatures(allSignatures, theseSignatures);
				}
				return createTypedFunction(name || "", allSignatures);
			};
			typed.create = create;
			typed.createCount = saveTyped.createCount;
			typed.onMismatch = _onMismatch;
			typed.throwMismatchError = _onMismatch;
			typed.createError = createError;
			typed.clear = clear;
			typed.clearConversions = clearConversions;
			typed.addTypes = addTypes;
			typed._findType = findType;
			typed.referTo = referTo;
			typed.referToSelf = referToSelf;
			typed.convert = convert;
			typed.findSignature = findSignature;
			typed.find = find;
			typed.isTypedFunction = isTypedFunction;
			typed.warnAgainstDeprecatedThis = true;
			/**
			* add a type (convenience wrapper for typed.addTypes)
			* @param {{name: string, test: function}} type
			* @param {boolean} [beforeObjectTest=true]
			*                          If true, the new test will be inserted before
			*                          the test with name 'Object' (if any), since
			*                          tests for Object match Array and classes too.
			*/
			typed.addType = function(type, beforeObjectTest) {
				let before = "any";
				if (beforeObjectTest !== false && typeMap.has("Object")) before = "Object";
				typed.addTypes([type], before);
			};
			/**
			* Verify that the ConversionDef conversion has a valid format.
			*
			* @param {conversionDef} conversion
			* @return {void}
			* @throws {TypeError|SyntaxError}
			*/
			function _validateConversion(conversion) {
				if (!conversion || typeof conversion.from !== "string" || typeof conversion.to !== "string" || typeof conversion.convert !== "function") throw new TypeError("Object with properties {from: string, to: string, convert: function} expected");
				if (conversion.to === conversion.from) throw new SyntaxError("Illegal to define conversion from \"" + conversion.from + "\" to itself.");
			}
			/**
			* Add a conversion
			*
			* @param {ConversionDef} conversion
			* @param {{override: boolean}} [options]
			* @returns {void}
			* @throws {TypeError}
			*/
			typed.addConversion = function(conversion) {
				let options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : { override: false };
				_validateConversion(conversion);
				const to = findType(conversion.to);
				const existing = to.conversionsTo.find((other) => other.from === conversion.from);
				if (existing) {
					if (options && options.override) typed.removeConversion({
						from: existing.from,
						to: conversion.to,
						convert: existing.convert
					});
					else throw new Error("There is already a conversion from \"" + conversion.from + "\" to \"" + to.name + "\"");
				}
				to.conversionsTo.push({
					from: conversion.from,
					to: to.name,
					convert: conversion.convert,
					index: nConversions++
				});
			};
			/**
			* Convenience wrapper to call addConversion on each conversion in a list.
			*
			* @param {ConversionDef[]} conversions
			* @param {{override: boolean}} [options]
			* @returns {void}
			* @throws {TypeError}
			*/
			typed.addConversions = function(conversions, options) {
				conversions.forEach((conversion) => typed.addConversion(conversion, options));
			};
			/**
			* Remove the specified conversion. The format is the same as for
			* addConversion, and the convert function must match or an error
			* is thrown.
			*
			* @param {{from: string, to: string, convert: function}} conversion
			* @returns {void}
			* @throws {TypeError|SyntaxError|Error}
			*/
			typed.removeConversion = function(conversion) {
				_validateConversion(conversion);
				const to = findType(conversion.to);
				const existingConversion = findInArray(to.conversionsTo, (c) => c.from === conversion.from);
				if (!existingConversion) throw new Error("Attempt to remove nonexistent conversion from " + conversion.from + " to " + conversion.to);
				if (existingConversion.convert !== conversion.convert) throw new Error("Conversion to remove does not match existing conversion");
				const index = to.conversionsTo.indexOf(existingConversion);
				to.conversionsTo.splice(index, 1);
			};
			/**
			* Produce the specific signature that a typed function
			* will execute on the given arguments. Here, a "signature" is an
			* object with properties 'params', 'test', 'fn', and 'implementation'.
			* This last property is a function that converts params as necessary
			* and then calls 'fn'. Returns null if there is no matching signature.
			* @param {typed-function} tf
			* @param {any[]} argList
			* @returns {{params: string, test: function, fn: function, implementation: function}}
			*/
			typed.resolve = function(tf, argList) {
				if (!isTypedFunction(tf)) throw new TypeError(NOT_TYPED_FUNCTION);
				const sigs = tf._typedFunctionData.signatures;
				for (let i = 0; i < sigs.length; ++i) if (sigs[i].test(argList)) return sigs[i];
				return null;
			};
			return typed;
		}
		return create();
	}));
})))(), 1);
var _createTyped2 = function _createTyped() {
	_createTyped2 = import_typed_function.default.create;
	return import_typed_function.default;
};
/**
* Factory function for creating a new typed instance
* @param {Object} dependencies   Object with data types like Complex and BigNumber
* @returns {Function}
*/
var createTyped = /* #__PURE__ */ factory("typed", [
	"?BigNumber",
	"?Complex",
	"?DenseMatrix",
	"?Fraction"
], function createTyped(_ref) {
	var { BigNumber, Complex, DenseMatrix, Fraction } = _ref;
	var typed = _createTyped2();
	typed.clear();
	typed.addTypes([
		{
			name: "number",
			test: isNumber
		},
		{
			name: "Complex",
			test: isComplex
		},
		{
			name: "BigNumber",
			test: isBigNumber
		},
		{
			name: "bigint",
			test: isBigInt
		},
		{
			name: "Fraction",
			test: isFraction
		},
		{
			name: "Unit",
			test: isUnit
		},
		{
			name: "identifier",
			test: (s) => isString && /^(?:[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2\uDFF3]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79])(?:[0-9A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2\uDFF3]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79])*$/.test(s)
		},
		{
			name: "string",
			test: isString
		},
		{
			name: "Chain",
			test: isChain
		},
		{
			name: "Array",
			test: isArray
		},
		{
			name: "Matrix",
			test: isMatrix
		},
		{
			name: "DenseMatrix",
			test: isDenseMatrix
		},
		{
			name: "SparseMatrix",
			test: isSparseMatrix
		},
		{
			name: "Range",
			test: isRange
		},
		{
			name: "Index",
			test: isIndex
		},
		{
			name: "boolean",
			test: isBoolean
		},
		{
			name: "ResultSet",
			test: isResultSet
		},
		{
			name: "Help",
			test: isHelp
		},
		{
			name: "function",
			test: isFunction
		},
		{
			name: "Date",
			test: isDate
		},
		{
			name: "RegExp",
			test: isRegExp
		},
		{
			name: "null",
			test: isNull
		},
		{
			name: "undefined",
			test: isUndefined
		},
		{
			name: "AccessorNode",
			test: isAccessorNode
		},
		{
			name: "ArrayNode",
			test: isArrayNode
		},
		{
			name: "AssignmentNode",
			test: isAssignmentNode
		},
		{
			name: "BlockNode",
			test: isBlockNode
		},
		{
			name: "ConditionalNode",
			test: isConditionalNode
		},
		{
			name: "ConstantNode",
			test: isConstantNode
		},
		{
			name: "FunctionNode",
			test: isFunctionNode
		},
		{
			name: "FunctionAssignmentNode",
			test: isFunctionAssignmentNode
		},
		{
			name: "IndexNode",
			test: isIndexNode
		},
		{
			name: "Node",
			test: isNode
		},
		{
			name: "ObjectNode",
			test: isObjectNode
		},
		{
			name: "OperatorNode",
			test: isOperatorNode
		},
		{
			name: "ParenthesisNode",
			test: isParenthesisNode
		},
		{
			name: "RangeNode",
			test: isRangeNode
		},
		{
			name: "RelationalNode",
			test: isRelationalNode
		},
		{
			name: "SymbolNode",
			test: isSymbolNode
		},
		{
			name: "Map",
			test: isMap
		},
		{
			name: "Object",
			test: isObject
		}
	]);
	typed.addConversions([
		{
			from: "number",
			to: "BigNumber",
			convert: function convert(x) {
				if (!BigNumber) throwNoBignumber(x);
				if (digits(x) > 15) throw new TypeError("Cannot implicitly convert a number with >15 significant digits to BigNumber (value: " + x + "). Use function bignumber(x) to convert to BigNumber.");
				return new BigNumber(x);
			}
		},
		{
			from: "number",
			to: "Complex",
			convert: function convert(x) {
				if (!Complex) throwNoComplex(x);
				return new Complex(x, 0);
			}
		},
		{
			from: "BigNumber",
			to: "Complex",
			convert: function convert(x) {
				if (!Complex) throwNoComplex(x);
				return new Complex(x.toNumber(), 0);
			}
		},
		{
			from: "bigint",
			to: "number",
			convert: function convert(x) {
				if (x > Number.MAX_SAFE_INTEGER) throw new TypeError("Cannot implicitly convert bigint to number: value exceeds the max safe integer value (value: " + x + ")");
				return Number(x);
			}
		},
		{
			from: "bigint",
			to: "BigNumber",
			convert: function convert(x) {
				if (!BigNumber) throwNoBignumber(x);
				return new BigNumber(x.toString());
			}
		},
		{
			from: "bigint",
			to: "Fraction",
			convert: function convert(x) {
				if (!Fraction) throwNoFraction(x);
				return new Fraction(x);
			}
		},
		{
			from: "Fraction",
			to: "BigNumber",
			convert: function convert(x) {
				throw new TypeError("Cannot implicitly convert a Fraction to BigNumber or vice versa. Use function bignumber(x) to convert to BigNumber or fraction(x) to convert to Fraction.");
			}
		},
		{
			from: "Fraction",
			to: "Complex",
			convert: function convert(x) {
				if (!Complex) throwNoComplex(x);
				return new Complex(x.valueOf(), 0);
			}
		},
		{
			from: "number",
			to: "Fraction",
			convert: function convert(x) {
				if (!Fraction) throwNoFraction(x);
				var f = new Fraction(x);
				if (f.valueOf() !== x) throw new TypeError("Cannot implicitly convert a number to a Fraction when there will be a loss of precision (value: " + x + "). Use function fraction(x) to convert to Fraction.");
				return f;
			}
		},
		{
			from: "string",
			to: "number",
			convert: function convert(x) {
				var n = Number(x);
				if (isNaN(n)) throw new Error("Cannot convert \"" + x + "\" to a number");
				return n;
			}
		},
		{
			from: "string",
			to: "BigNumber",
			convert: function convert(x) {
				if (!BigNumber) throwNoBignumber(x);
				try {
					return new BigNumber(x);
				} catch (err) {
					throw new Error("Cannot convert \"" + x + "\" to BigNumber");
				}
			}
		},
		{
			from: "string",
			to: "bigint",
			convert: function convert(x) {
				try {
					return BigInt(x);
				} catch (err) {
					throw new Error("Cannot convert \"" + x + "\" to BigInt");
				}
			}
		},
		{
			from: "string",
			to: "Fraction",
			convert: function convert(x) {
				if (!Fraction) throwNoFraction(x);
				try {
					return new Fraction(x);
				} catch (err) {
					throw new Error("Cannot convert \"" + x + "\" to Fraction");
				}
			}
		},
		{
			from: "string",
			to: "Complex",
			convert: function convert(x) {
				if (!Complex) throwNoComplex(x);
				try {
					return new Complex(x);
				} catch (err) {
					throw new Error("Cannot convert \"" + x + "\" to Complex");
				}
			}
		},
		{
			from: "boolean",
			to: "number",
			convert: function convert(x) {
				return +x;
			}
		},
		{
			from: "boolean",
			to: "BigNumber",
			convert: function convert(x) {
				if (!BigNumber) throwNoBignumber(x);
				return new BigNumber(+x);
			}
		},
		{
			from: "boolean",
			to: "bigint",
			convert: function convert(x) {
				return BigInt(+x);
			}
		},
		{
			from: "boolean",
			to: "Fraction",
			convert: function convert(x) {
				if (!Fraction) throwNoFraction(x);
				return new Fraction(+x);
			}
		},
		{
			from: "boolean",
			to: "string",
			convert: function convert(x) {
				return String(x);
			}
		},
		{
			from: "Array",
			to: "Matrix",
			convert: function convert(array) {
				if (!DenseMatrix) throwNoMatrix();
				return new DenseMatrix(array);
			}
		},
		{
			from: "Matrix",
			to: "Array",
			convert: function convert(matrix) {
				return matrix.valueOf();
			}
		}
	]);
	typed.onMismatch = (name, args, signatures) => {
		var usualError = typed.createError(name, args, signatures);
		if (["wrongType", "mismatch"].includes(usualError.data.category) && args.length === 1 && isCollection(args[0]) && signatures.some((sig) => !sig.params.includes(","))) {
			var err = new TypeError("Function '".concat(name, "' doesn't apply to matrices. To call it ") + "elementwise on a matrix 'M', try 'map(M, ".concat(name, ")'."));
			err.data = usualError.data;
			throw err;
		}
		throw usualError;
	};
	typed.onMismatch = (name, args, signatures) => {
		var usualError = typed.createError(name, args, signatures);
		if (["wrongType", "mismatch"].includes(usualError.data.category) && args.length === 1 && isCollection(args[0]) && signatures.some((sig) => !sig.params.includes(","))) {
			var err = new TypeError("Function '".concat(name, "' doesn't apply to matrices. To call it ") + "elementwise on a matrix 'M', try 'map(M, ".concat(name, ")'."));
			err.data = usualError.data;
			throw err;
		}
		throw usualError;
	};
	return typed;
});
function throwNoBignumber(x) {
	throw new Error("Cannot convert value ".concat(x, " into a BigNumber: no class 'BigNumber' provided"));
}
function throwNoComplex(x) {
	throw new Error("Cannot convert value ".concat(x, " into a Complex number: no class 'Complex' provided"));
}
function throwNoMatrix() {
	throw new Error("Cannot convert array into a Matrix: no class 'DenseMatrix' provided");
}
function throwNoFraction(x) {
	throw new Error("Cannot convert value ".concat(x, " into a Fraction, no class 'Fraction' provided."));
}
var createResultSet = /* #__PURE__ */ factory("ResultSet", [], () => {
	/**
	* A ResultSet contains a list or results
	* @class ResultSet
	* @param {Array} entries
	* @constructor ResultSet
	*/
	function ResultSet(entries) {
		if (!(this instanceof ResultSet)) throw new SyntaxError("Constructor must be called with the new operator");
		this.entries = entries || [];
	}
	/**
	* Attach type information
	*/
	ResultSet.prototype.type = "ResultSet";
	ResultSet.prototype.isResultSet = true;
	/**
	* Returns the array with results hold by this ResultSet
	* @memberof ResultSet
	* @returns {Array} entries
	*/
	ResultSet.prototype.valueOf = function() {
		return this.entries;
	};
	/**
	* Returns the stringified results of the ResultSet
	* @memberof ResultSet
	* @returns {string} string
	*/
	ResultSet.prototype.toString = function() {
		return "[" + this.entries.map(String).join(", ") + "]";
	};
	/**
	* Get a JSON representation of the ResultSet
	* @memberof ResultSet
	* @returns {Object} Returns a JSON object structured as:
	*                   `{"mathjs": "ResultSet", "entries": [...]}`
	*/
	ResultSet.prototype.toJSON = function() {
		return {
			mathjs: "ResultSet",
			entries: this.entries
		};
	};
	/**
	* Instantiate a ResultSet from a JSON object
	* @memberof ResultSet
	* @param {Object} json  A JSON object structured as:
	*                       `{"mathjs": "ResultSet", "entries": [...]}`
	* @return {ResultSet}
	*/
	ResultSet.fromJSON = function(json) {
		return new ResultSet(json.entries);
	};
	return ResultSet;
}, { isClass: true });
//#endregion
//#region node_modules/mathjs/lib/esm/utils/bignumber/formatter.js
/**
* Formats a BigNumber in a given base
* @param {BigNumber} n
* @param {number} base
* @param {number} size
* @returns {string}
*/
function formatBigNumberToBase(n, base, size) {
	var BigNumberCtor = n.constructor;
	var big2 = new BigNumberCtor(2);
	var suffix = "";
	if (size) {
		if (size < 1) throw new Error("size must be in greater than 0");
		if (!isInteger(size)) throw new Error("size must be an integer");
		if (n.greaterThan(big2.pow(size - 1).sub(1)) || n.lessThan(big2.pow(size - 1).mul(-1))) throw new Error("Value must be in range [-2^".concat(size - 1, ", 2^").concat(size - 1, "-1]"));
		if (!n.isInteger()) throw new Error("Value must be an integer");
		if (n.lessThan(0)) n = n.add(big2.pow(size));
		suffix = "i".concat(size);
	}
	switch (base) {
		case 2: return "".concat(n.toBinary()).concat(suffix);
		case 8: return "".concat(n.toOctal()).concat(suffix);
		case 16: return "".concat(n.toHexadecimal()).concat(suffix);
		default: throw new Error("Base ".concat(base, " not supported "));
	}
}
/**
* Convert a BigNumber to a formatted string representation.
*
* Syntax:
*
*    format(value)
*    format(value, options)
*    format(value, precision)
*    format(value, fn)
*
* Where:
*
*    {number} value   The value to be formatted
*    {Object} options An object with formatting options. Available options:
*                     {string} notation
*                         Number notation. Choose from:
*                         'fixed'          Always use regular number notation.
*                                          For example '123.40' and '14000000'
*                         'exponential'    Always use exponential notation.
*                                          For example '1.234e+2' and '1.4e+7'
*                         'auto' (default) Regular number notation for numbers
*                                          having an absolute value between
*                                          `lower` and `upper` bounds, and uses
*                                          exponential notation elsewhere.
*                                          Lower bound is included, upper bound
*                                          is excluded.
*                                          For example '123.4' and '1.4e7'.
*                         'bin', 'oct, or
*                         'hex'            Format the number using binary, octal,
*                                          or hexadecimal notation.
*                                          For example '0b1101' and '0x10fe'.
*                     {number} wordSize    The word size in bits to use for formatting
*                                          in binary, octal, or hexadecimal notation.
*                                          To be used only with 'bin', 'oct', or 'hex'
*                                          values for 'notation' option. When this option
*                                          is defined the value is formatted as a signed
*                                          twos complement integer of the given word size
*                                          and the size suffix is appended to the output.
*                                          For example
*                                          format(-1, {notation: 'hex', wordSize: 8}) === '0xffi8'.
*                                          Default value is undefined.
*                     {number} precision   A number between 0 and 16 to round
*                                          the digits of the number.
*                                          In case of notations 'exponential',
*                                          'engineering', and 'auto',
*                                          `precision` defines the total
*                                          number of significant digits returned.
*                                          In case of notation 'fixed',
*                                          `precision` defines the number of
*                                          significant digits after the decimal
*                                          point.
*                                          `precision` is undefined by default.
*                     {number} lowerExp    Exponent determining the lower boundary
*                                          for formatting a value with an exponent
*                                          when `notation='auto`.
*                                          Default value is `-3`.
*                     {number} upperExp    Exponent determining the upper boundary
*                                          for formatting a value with an exponent
*                                          when `notation='auto`.
*                                          Default value is `5`.
*    {Function} fn    A custom formatting function. Can be used to override the
*                     built-in notations. Function `fn` is called with `value` as
*                     parameter and must return a string. Is useful for example to
*                     format all values inside a matrix in a particular way.
*
* Examples:
*
*    format(6.4)                                        // '6.4'
*    format(1240000)                                    // '1.24e6'
*    format(1/3)                                        // '0.3333333333333333'
*    format(1/3, 3)                                     // '0.333'
*    format(21385, 2)                                   // '21000'
*    format(12e8, {notation: 'fixed'})                  // returns '1200000000'
*    format(2.3,    {notation: 'fixed', precision: 4})  // returns '2.3000'
*    format(52.8,   {notation: 'exponential'})          // returns '5.28e+1'
*    format(12400,  {notation: 'engineering'})          // returns '12.400e+3'
*
* @param {BigNumber} value
* @param {Object | Function | number | BigNumber} [options]
* @return {string} str The formatted value
*/
function format$1(value, options) {
	if (typeof options === "function") return options(value);
	if (!value.isFinite()) return value.isNaN() ? "NaN" : value.gt(0) ? "Infinity" : "-Infinity";
	var { notation, precision, wordSize } = normalizeFormatOptions(options);
	switch (notation) {
		case "fixed": return toFixed(value, precision);
		case "exponential": return toExponential(value, precision);
		case "engineering": return toEngineering(value, precision);
		case "bin": return formatBigNumberToBase(value, 2, wordSize);
		case "oct": return formatBigNumberToBase(value, 8, wordSize);
		case "hex": return formatBigNumberToBase(value, 16, wordSize);
		case "auto":
			var lowerExp = _toNumberOrDefault(options === null || options === void 0 ? void 0 : options.lowerExp, -3);
			var upperExp = _toNumberOrDefault(options === null || options === void 0 ? void 0 : options.upperExp, 5);
			if (value.isZero()) return "0";
			var str;
			var rounded = value.toSignificantDigits(precision);
			var exp = rounded.e;
			if (exp >= lowerExp && exp < upperExp) str = rounded.toFixed();
			else str = toExponential(value, precision);
			return str.replace(/((\.\d*?)(0+))($|e)/, function() {
				var digits = arguments[2];
				var e = arguments[4];
				return digits !== "." ? digits + e : e;
			});
		default: throw new Error("Unknown notation \"" + notation + "\". Choose \"auto\", \"exponential\", \"fixed\", \"bin\", \"oct\", or \"hex.");
	}
}
/**
* Format a BigNumber in engineering notation. Like '1.23e+6', '2.3e+0', '3.500e-3'
* @param {BigNumber} value
* @param {number} [precision]        Optional number of significant figures to return.
*/
function toEngineering(value, precision) {
	var e = value.e;
	var newExp = e % 3 === 0 ? e : e < 0 ? e - 3 - e % 3 : e - e % 3;
	var valueStr = value.mul(Math.pow(10, -newExp)).toPrecision(precision);
	if (valueStr.includes("e")) {
		var BigNumber = value.constructor;
		valueStr = new BigNumber(valueStr).toFixed();
	}
	return valueStr + "e" + (e >= 0 ? "+" : "") + newExp.toString();
}
/**
* Format a number in exponential notation. Like '1.23e+5', '2.3e+0', '3.500e-3'
* @param {BigNumber} value
* @param {number} [precision]  Number of digits in formatted output.
*                              If not provided, the maximum available digits
*                              is used.
* @returns {string} str
*/
function toExponential(value, precision) {
	if (precision !== void 0) return value.toExponential(precision - 1);
	else return value.toExponential();
}
/**
* Format a number with fixed notation.
* @param {BigNumber} value
* @param {number} [precision=undefined] Optional number of decimals after the
*                                       decimal point. Undefined by default.
*/
function toFixed(value, precision) {
	return value.toFixed(precision);
}
function _toNumberOrDefault(value, defaultValue) {
	if (isNumber(value)) return value;
	else if (isBigNumber(value)) return value.toNumber();
	else return defaultValue;
}
//#endregion
//#region node_modules/mathjs/lib/esm/utils/string.js
/**
* Format a value of any type into a string.
*
* Usage:
*     math.format(value)
*     math.format(value, precision)
*     math.format(value, options)
*
* When value is a function:
*
* - When the function has a property `syntax`, it returns this
*   syntax description.
* - In other cases, a string `'function'` is returned.
*
* When `value` is an Object:
*
* - When the object contains a property `format` being a function, this
*   function is invoked as `value.format(options)` and the result is returned.
* - When the object has its own `toString` method, this method is invoked
*   and the result is returned.
* - In other cases the function will loop over all object properties and
*   return JSON object notation like '{"a": 2, "b": 3}'.
*
* Example usage:
*     math.format(2/7)                // '0.2857142857142857'
*     math.format(math.pi, 3)         // '3.14'
*     math.format(new Complex(2, 3))  // '2 + 3i'
*     math.format('hello')            // '"hello"'
*
* @param {*} value             Value to be stringified
* @param {Object | number | Function} [options]
*     Formatting options. See src/utils/number.js:format for a
*     description of the available options controlling number output.
*     This generic "format" also supports the option property `truncate: NN`
*     giving the maximum number NN of characters to return (if there would
*     have been more, they are deleted and replaced by an ellipsis).
* @return {string} str
*/
function format(value, options) {
	var result = _format(value, options);
	if (options && typeof options === "object" && "truncate" in options && result.length > options.truncate) return result.substring(0, options.truncate - 3) + "...";
	return result;
}
function _format(value, options) {
	if (typeof value === "number") return format$2(value, options);
	if (isBigNumber(value)) return format$1(value, options);
	if (looksLikeFraction(value)) {
		if (!options || options.fraction !== "decimal") return "".concat(value.s * value.n, "/").concat(value.d);
		else return value.toString();
	}
	if (Array.isArray(value)) return formatArray(value, options);
	if (isString(value)) return stringify(value);
	if (typeof value === "function") return value.syntax ? String(value.syntax) : "function";
	if (value && typeof value === "object") {
		if (typeof value.format === "function") return value.format(options);
		else if (value && value.toString(options) !== {}.toString()) return value.toString(options);
		else return "{" + Object.keys(value).map((key) => {
			return stringify(key) + ": " + format(value[key], options);
		}).join(", ") + "}";
	}
	return String(value);
}
/**
* Stringify a value into a string enclosed in double quotes.
* Unescaped double quotes and backslashes inside the value are escaped.
* @param {*} value
* @return {string}
*/
function stringify(value) {
	var text = String(value);
	var escaped = "";
	var i = 0;
	while (i < text.length) {
		var c = text.charAt(i);
		escaped += c in controlCharacters ? controlCharacters[c] : c;
		i++;
	}
	return "\"" + escaped + "\"";
}
var controlCharacters = {
	"\"": "\\\"",
	"\\": "\\\\",
	"\b": "\\b",
	"\f": "\\f",
	"\n": "\\n",
	"\r": "\\r",
	"	": "\\t"
};
/**
* Escape special HTML characters
* @param {*} value
* @return {string}
*/
function escape(value) {
	var text = String(value);
	text = text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
	return text;
}
/**
* Recursively format an n-dimensional matrix
* Example output: "[[1, 2], [3, 4]]"
* @param {Array} array
* @param {Object | number | Function} [options]  Formatting options. See
*                                                lib/utils/number:format for a
*                                                description of the available
*                                                options.
* @returns {string} str
*/
function formatArray(array, options) {
	if (Array.isArray(array)) {
		var str = "[";
		var len = array.length;
		for (var i = 0; i < len; i++) {
			if (i !== 0) str += ", ";
			str += formatArray(array[i], options);
		}
		str += "]";
		return str;
	} else return format(array, options);
}
/**
* Check whether a value looks like a Fraction (unsafe duck-type check)
* @param {*} value
* @return {boolean}
*/
function looksLikeFraction(value) {
	return value && typeof value === "object" && typeof value.s === "bigint" && typeof value.n === "bigint" && typeof value.d === "bigint" || false;
}
var createResolve = /* #__PURE__ */ factory("resolve", [
	"typed",
	"parse",
	"ConstantNode",
	"FunctionNode",
	"OperatorNode",
	"ParenthesisNode"
], (_ref) => {
	var { typed, parse, ConstantNode, FunctionNode, OperatorNode, ParenthesisNode } = _ref;
	/**
	* resolve(expr, scope) replaces variable nodes with their scoped values
	*
	* Syntax:
	*
	*     math.resolve(expr, scope)
	*
	* Examples:
	*
	*     math.resolve('x + y', {x:1, y:2})           // Node '1 + 2'
	*     math.resolve(math.parse('x+y'), {x:1, y:2}) // Node '1 + 2'
	*     math.simplify('x+y', {x:2, y: math.parse('x+x')}).toString() // "6"
	*
	* See also:
	*
	*     simplify, evaluate
	*
	* @param {Node | Node[]} node
	*     The expression tree (or trees) to be simplified
	* @param {Object} scope
	*     Scope specifying variables to be resolved
	* @return {Node | Node[]} Returns `node` with variables recursively substituted.
	* @throws {ReferenceError}
	*     If there is a cyclic dependency among the variables in `scope`,
	*     resolution is impossible and a ReferenceError is thrown.
	*/
	function _resolve(node, scope) {
		var within = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : /* @__PURE__ */ new Set();
		if (!scope) return node;
		if (isSymbolNode(node)) {
			if (within.has(node.name)) {
				var variables = Array.from(within).join(", ");
				throw new ReferenceError("recursive loop of variable definitions among {".concat(variables, "}"));
			}
			var value = scope.get(node.name);
			if (isNode(value)) {
				var nextWithin = new Set(within);
				nextWithin.add(node.name);
				return _resolve(value, scope, nextWithin);
			} else if (typeof value === "number") return parse(String(value));
			else if (value !== void 0) return new ConstantNode(value);
			else return node;
		} else if (isOperatorNode(node)) {
			var args = node.args.map(function(arg) {
				return _resolve(arg, scope, within);
			});
			return new OperatorNode(node.op, node.fn, args, node.implicit);
		} else if (isParenthesisNode(node)) return new ParenthesisNode(_resolve(node.content, scope, within));
		else if (isFunctionNode(node)) {
			var _args = node.args.map(function(arg) {
				return _resolve(arg, scope, within);
			});
			return new FunctionNode(node.name, _args);
		}
		return node.map((child) => _resolve(child, scope, within));
	}
	return typed("resolve", {
		Node: _resolve,
		"Node, Map | null | undefined": _resolve,
		"Node, Object": (n, scope) => _resolve(n, createMap(scope)),
		"Array | Matrix": typed.referToSelf((self) => (A) => A.map((n) => self(n))),
		"Array | Matrix, null | undefined": typed.referToSelf((self) => (A) => A.map((n) => self(n))),
		"Array, Object": typed.referTo("Array,Map", (selfAM) => (A, scope) => selfAM(A, createMap(scope))),
		"Matrix, Object": typed.referTo("Matrix,Map", (selfMM) => (A, scope) => selfMM(A, createMap(scope))),
		"Array | Matrix, Map": typed.referToSelf((self) => (A, scope) => A.map((n) => self(n, scope)))
	});
});
//#endregion
//#region node_modules/mathjs/lib/esm/function/algebra/simplify/wildcards.js
function isNumericNode(x) {
	return isConstantNode(x) || isOperatorNode(x) && x.isUnary() && isConstantNode(x.args[0]);
}
function isConstantExpression(x) {
	if (isConstantNode(x)) return true;
	if ((isFunctionNode(x) || isOperatorNode(x)) && x.args.every(isConstantExpression)) return true;
	if (isParenthesisNode(x) && isConstantExpression(x.content)) return true;
	return false;
}
//#endregion
//#region node_modules/@babel/runtime/helpers/typeof.js
var require_typeof = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function _typeof(o) {
		"@babel/helpers - typeof";
		return module.exports = _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
			return typeof o;
		} : function(o) {
			return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
		}, module.exports.__esModule = true, module.exports["default"] = module.exports, _typeof(o);
	}
	module.exports = _typeof, module.exports.__esModule = true, module.exports["default"] = module.exports;
}));
//#endregion
//#region node_modules/@babel/runtime/helpers/toPrimitive.js
var require_toPrimitive = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _typeof = require_typeof()["default"];
	function toPrimitive(t, r) {
		if ("object" != _typeof(t) || !t) return t;
		var e = t[Symbol.toPrimitive];
		if (void 0 !== e) {
			var i = e.call(t, r || "default");
			if ("object" != _typeof(i)) return i;
			throw new TypeError("@@toPrimitive must return a primitive value.");
		}
		return ("string" === r ? String : Number)(t);
	}
	module.exports = toPrimitive, module.exports.__esModule = true, module.exports["default"] = module.exports;
}));
//#endregion
//#region node_modules/@babel/runtime/helpers/toPropertyKey.js
var require_toPropertyKey = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _typeof = require_typeof()["default"];
	var toPrimitive = require_toPrimitive();
	function toPropertyKey(t) {
		var i = toPrimitive(t, "string");
		return "symbol" == _typeof(i) ? i : i + "";
	}
	module.exports = toPropertyKey, module.exports.__esModule = true, module.exports["default"] = module.exports;
}));
//#endregion
//#region node_modules/mathjs/lib/esm/function/algebra/simplify/util.js
var import_defineProperty = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	var toPropertyKey = require_toPropertyKey();
	function _defineProperty(e, r, t) {
		return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
			value: t,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = t, e;
	}
	module.exports = _defineProperty, module.exports.__esModule = true, module.exports["default"] = module.exports;
})))(), 1);
function ownKeys(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
			(0, import_defineProperty.default)(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
var createUtil = /* #__PURE__ */ factory("simplifyUtil", [
	"FunctionNode",
	"OperatorNode",
	"SymbolNode"
], (_ref) => {
	var { FunctionNode, OperatorNode, SymbolNode } = _ref;
	var T = true;
	var F = false;
	var defaultName = "defaultF";
	var defaultContext = {
		add: {
			trivial: T,
			total: T,
			commutative: T,
			associative: T
		},
		unaryPlus: {
			trivial: T,
			total: T,
			commutative: T,
			associative: T
		},
		subtract: {
			trivial: F,
			total: T,
			commutative: F,
			associative: F
		},
		multiply: {
			trivial: T,
			total: T,
			commutative: T,
			associative: T
		},
		divide: {
			trivial: F,
			total: T,
			commutative: F,
			associative: F
		},
		paren: {
			trivial: T,
			total: T,
			commutative: T,
			associative: F
		},
		defaultF: {
			trivial: F,
			total: T,
			commutative: F,
			associative: F
		}
	};
	var realContext = {
		divide: { total: F },
		log: { total: F }
	};
	var positiveContext = {
		subtract: { total: F },
		abs: { trivial: T },
		log: { total: T }
	};
	function hasProperty(nodeOrName, property) {
		var context = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : defaultContext;
		var name = defaultName;
		if (typeof nodeOrName === "string") name = nodeOrName;
		else if (isOperatorNode(nodeOrName)) name = nodeOrName.fn.toString();
		else if (isFunctionNode(nodeOrName)) name = nodeOrName.name;
		else if (isParenthesisNode(nodeOrName)) name = "paren";
		if (hasOwnProperty(context, name)) {
			var properties = context[name];
			if (hasOwnProperty(properties, property)) return properties[property];
			if (hasOwnProperty(defaultContext, name)) return defaultContext[name][property];
		}
		if (hasOwnProperty(context, defaultName)) {
			var _properties = context[defaultName];
			if (hasOwnProperty(_properties, property)) return _properties[property];
			return defaultContext[defaultName][property];
		}
		if (hasOwnProperty(defaultContext, name)) {
			var _properties2 = defaultContext[name];
			if (hasOwnProperty(_properties2, property)) return _properties2[property];
		}
		return defaultContext[defaultName][property];
	}
	function isCommutative(node) {
		return hasProperty(node, "commutative", arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : defaultContext);
	}
	function isAssociative(node) {
		return hasProperty(node, "associative", arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : defaultContext);
	}
	/**
	* Merge the given contexts, with primary overriding secondary
	* wherever they might conflict
	*/
	function mergeContext(primary, secondary) {
		var merged = _objectSpread({}, primary);
		for (var prop in secondary) if (hasOwnProperty(primary, prop)) merged[prop] = _objectSpread(_objectSpread({}, secondary[prop]), primary[prop]);
		else merged[prop] = secondary[prop];
		return merged;
	}
	/**
	* Flatten all associative operators in an expression tree.
	* Assumes parentheses have already been removed.
	*/
	function flatten(node, context) {
		if (!node.args || node.args.length === 0) return node;
		node.args = allChildren(node, context);
		for (var i = 0; i < node.args.length; i++) flatten(node.args[i], context);
	}
	/**
	* Get the children of a node as if it has been flattened.
	* TODO implement for FunctionNodes
	*/
	function allChildren(node, context) {
		var op;
		var children = [];
		var _findChildren = function findChildren(node) {
			for (var i = 0; i < node.args.length; i++) {
				var child = node.args[i];
				if (isOperatorNode(child) && op === child.op) _findChildren(child);
				else children.push(child);
			}
		};
		if (isAssociative(node, context)) {
			op = node.op;
			_findChildren(node);
			return children;
		} else return node.args;
	}
	/**
	*  Unflatten all flattened operators to a right-heavy binary tree.
	*/
	function unflattenr(node, context) {
		if (!node.args || node.args.length === 0) return;
		var makeNode = createMakeNodeFunction(node);
		var l = node.args.length;
		for (var i = 0; i < l; i++) unflattenr(node.args[i], context);
		if (l > 2 && isAssociative(node, context)) {
			var curnode = node.args.pop();
			while (node.args.length > 0) curnode = makeNode([node.args.pop(), curnode]);
			node.args = curnode.args;
		}
	}
	/**
	*  Unflatten all flattened operators to a left-heavy binary tree.
	*/
	function unflattenl(node, context) {
		if (!node.args || node.args.length === 0) return;
		var makeNode = createMakeNodeFunction(node);
		var l = node.args.length;
		for (var i = 0; i < l; i++) unflattenl(node.args[i], context);
		if (l > 2 && isAssociative(node, context)) {
			var curnode = node.args.shift();
			while (node.args.length > 0) curnode = makeNode([curnode, node.args.shift()]);
			node.args = curnode.args;
		}
	}
	function createMakeNodeFunction(node) {
		if (isOperatorNode(node)) return function(args) {
			try {
				return new OperatorNode(node.op, node.fn, args, node.implicit);
			} catch (err) {
				console.error(err);
				return [];
			}
		};
		else return function(args) {
			return new FunctionNode(new SymbolNode(node.name), args);
		};
	}
	return {
		createMakeNodeFunction,
		hasProperty,
		isCommutative,
		isAssociative,
		mergeContext,
		flatten,
		allChildren,
		unflattenr,
		unflattenl,
		defaultContext,
		realContext,
		positiveContext
	};
});
var createSimplify = /* #__PURE__ */ factory("simplify", [
	"typed",
	"parse",
	"equal",
	"resolve",
	"simplifyConstant",
	"simplifyCore",
	"AccessorNode",
	"ArrayNode",
	"ConstantNode",
	"FunctionNode",
	"IndexNode",
	"ObjectNode",
	"OperatorNode",
	"ParenthesisNode",
	"SymbolNode",
	"replacer"
], (_ref) => {
	var { typed, parse, equal, resolve, simplifyConstant, simplifyCore, AccessorNode, ArrayNode, ConstantNode, FunctionNode, IndexNode, ObjectNode, OperatorNode, ParenthesisNode, SymbolNode, replacer } = _ref;
	var { hasProperty, isCommutative, isAssociative, mergeContext, flatten, unflattenr, unflattenl, createMakeNodeFunction, defaultContext, realContext, positiveContext } = createUtil({
		FunctionNode,
		OperatorNode,
		SymbolNode
	});
	/**
	* Simplify an expression tree.
	*
	* A list of rules are applied to an expression, repeating over the list until
	* no further changes are made.
	* It's possible to pass a custom set of rules to the function as second
	* argument. A rule can be specified as an object, string, or function:
	*
	*     const rules = [
	*       { l: 'n1*n3 + n2*n3', r: '(n1+n2)*n3' },
	*       'n1*n3 + n2*n3 -> (n1+n2)*n3',
	*       function (node) {
	*         // ... return a new node or return the node unchanged
	*         return node
	*       }
	*     ]
	*
	* String and object rules consist of a left and right pattern. The left is
	* used to match against the expression and the right determines what matches
	* are replaced with. The main difference between a pattern and a normal
	* expression is that variables starting with the following characters are
	* interpreted as wildcards:
	*
	* - 'n' - Matches any node [Node]
	* - 'c' - Matches a constant literal (5 or 3.2) [ConstantNode]
	* - 'cl' - Matches a constant literal; same as c [ConstantNode]
	* - 'cd' - Matches a decimal literal (5 or -3.2) [ConstantNode or unaryMinus wrapping a ConstantNode]
	* - 'ce' - Matches a constant expression (-5 or √3) [Expressions consisting of only ConstantNodes, functions, and operators]
	* - 'v' - Matches a variable; anything not matched by c (-5 or x) [Node that is not a ConstantNode]
	* - 'vl' - Matches a variable literal (x or y) [SymbolNode]
	* - 'vd' - Matches a non-decimal expression; anything not matched by cd (x or √3) [Node that is not a ConstantNode or unaryMinus that is wrapping a ConstantNode]
	* - 've' - Matches a variable expression; anything not matched by ce (x or 2x) [Expressions that contain a SymbolNode or other non-constant term]
	*
	* The default list of rules is exposed on the function as `simplify.rules`
	* and can be used as a basis to built a set of custom rules. Note that since
	* the `simplifyCore` function is in the default list of rules, by default
	* simplify will convert any function calls in the expression that have
	* operator equivalents to their operator forms.
	*
	* To specify a rule as a string, separate the left and right pattern by '->'
	* When specifying a rule as an object, the following keys are meaningful:
	* - l - the left pattern
	* - r - the right pattern
	* - s - in lieu of l and r, the string form that is broken at -> to give them
	* - repeat - whether to repeat this rule until the expression stabilizes
	* - assuming - gives a context object, as in the 'context' option to
	*     simplify. Every property in the context object must match the current
	*     context in order, or else the rule will not be applied.
	* - imposeContext - gives a context object, as in the 'context' option to
	*     simplify. Any settings specified will override the incoming context
	*     for all matches of this rule.
	*
	* For more details on the theory, see:
	*
	* - [Strategies for simplifying math expressions (Stackoverflow)](https://stackoverflow.com/questions/7540227/strategies-for-simplifying-math-expressions)
	* - [Symbolic computation - Simplification (Wikipedia)](https://en.wikipedia.org/wiki/Symbolic_computation#Simplification)
	*
	*  An optional `options` argument can be passed as last argument of `simplify`.
	*  Currently available options (defaults in parentheses):
	*  - `consoleDebug` (false): whether to write the expression being simplified
	*    and any changes to it, along with the rule responsible, to console
	*  - `context` (simplify.defaultContext): an object giving properties of
	*    each operator, which determine what simplifications are allowed. The
	*    currently meaningful properties are commutative, associative,
	*    total (whether the operation is defined for all arguments), and
	*    trivial (whether the operation applied to a single argument leaves
	*    that argument unchanged). The default context is very permissive and
	*    allows almost all simplifications. Only properties differing from
	*    the default need to be specified; the default context is used as a
	*    fallback. Additional contexts `simplify.realContext` and
	*    `simplify.positiveContext` are supplied to cause simplify to perform
	*    just simplifications guaranteed to preserve all values of the expression
	*    assuming all variables and subexpressions are real numbers or
	*    positive real numbers, respectively. (Note that these are in some cases
	*    more restrictive than the default context; for example, the default
	*    context will allow `x/x` to simplify to 1, whereas
	*    `simplify.realContext` will not, as `0/0` is not equal to 1.)
	*  - `exactFractions` (true): whether to try to convert all constants to
	*    exact rational numbers.
	*  - `fractionsLimit` (10000): when `exactFractions` is true, constants will
	*    be expressed as fractions only when both numerator and denominator
	*    are smaller than `fractionsLimit`.
	*
	* Syntax:
	*
	*     math.simplify(expr)
	*     math.simplify(expr, rules)
	*     math.simplify(expr, rules)
	*     math.simplify(expr, rules, scope)
	*     math.simplify(expr, rules, scope, options)
	*     math.simplify(expr, scope)
	*     math.simplify(expr, scope, options)
	*
	* Examples:
	*
	*     math.simplify('2 * 1 * x ^ (2 - 1)')      // Node "2 * x"
	*     math.simplify('2 * 3 * x', {x: 4})        // Node "24"
	*     const f = math.parse('2 * 1 * x ^ (2 - 1)')
	*     math.simplify(f)                          // Node "2 * x"
	*     math.simplify('0.4 * x', {}, {exactFractions: true})  // Node "x * 2 / 5"
	*     math.simplify('0.4 * x', {}, {exactFractions: false}) // Node "0.4 * x"
	*
	* See also:
	*
	*     simplifyCore, derivative, evaluate, parse, rationalize, resolve
	*
	* @param {Node | string} expr
	*            The expression to be simplified
	* @param {SimplifyRule[]} [rules]
	*            Optional list with custom rules
	* @param {Object} [scope] Optional scope with variables
	* @param {SimplifyOptions} [options] Optional configuration settings
	* @return {Node} Returns the simplified form of `expr`
	*/
	typed.addConversion({
		from: "Object",
		to: "Map",
		convert: createMap
	});
	var simplify = typed("simplify", {
		Node: _simplify,
		"Node, Map": (expr, scope) => _simplify(expr, false, scope),
		"Node, Map, Object": (expr, scope, options) => _simplify(expr, false, scope, options),
		"Node, Array": _simplify,
		"Node, Array, Map": _simplify,
		"Node, Array, Map, Object": _simplify
	});
	typed.removeConversion({
		from: "Object",
		to: "Map",
		convert: createMap
	});
	simplify.defaultContext = defaultContext;
	simplify.realContext = realContext;
	simplify.positiveContext = positiveContext;
	function removeParens(node) {
		return node.transform(function(node) {
			return isParenthesisNode(node) ? removeParens(node.content) : node;
		});
	}
	var SUPPORTED_CONSTANTS = {
		true: true,
		false: true,
		e: true,
		i: true,
		Infinity: true,
		LN2: true,
		LN10: true,
		LOG2E: true,
		LOG10E: true,
		NaN: true,
		phi: true,
		pi: true,
		SQRT1_2: true,
		SQRT2: true,
		tau: true
	};
	simplify.rules = [
		simplifyCore,
		{
			l: "log(e)",
			r: "1"
		},
		{
			s: "n-n1 -> n+-n1",
			assuming: { subtract: { total: true } }
		},
		{
			s: "n-n -> 0",
			assuming: { subtract: { total: false } }
		},
		{
			s: "-(cl*v) -> v * (-cl)",
			assuming: {
				multiply: { commutative: true },
				subtract: { total: true }
			}
		},
		{
			s: "-(cl*v) -> (-cl) * v",
			assuming: {
				multiply: { commutative: false },
				subtract: { total: true }
			}
		},
		{
			s: "-(v*cl) -> v * (-cl)",
			assuming: {
				multiply: { commutative: false },
				subtract: { total: true }
			}
		},
		{
			l: "-(n1/n2)",
			r: "-n1/n2"
		},
		{
			l: "-v",
			r: "v * (-1)"
		},
		{
			l: "(n1 + n2)*(-1)",
			r: "n1*(-1) + n2*(-1)",
			repeat: true
		},
		{
			l: "n/n1^n2",
			r: "n*n1^-n2"
		},
		{
			l: "n/n1",
			r: "n*n1^-1"
		},
		{
			s: "(n1*n2)^n3 -> n1^n3 * n2^n3",
			assuming: { multiply: { commutative: true } }
		},
		{
			s: "(n1*n2)^(-1) -> n2^(-1) * n1^(-1)",
			assuming: { multiply: { commutative: false } }
		},
		{
			s: "(n ^ n1) ^ n2 -> n ^ (n1 * n2)",
			assuming: { divide: { total: true } }
		},
		{
			l: " vd   * ( vd   * n1 + n2)",
			r: "vd^2       * n1 +  vd   * n2"
		},
		{
			s: " vd   * (vd^n4 * n1 + n2)   ->  vd^(1+n4)  * n1 +  vd   * n2",
			assuming: { divide: { total: true } }
		},
		{
			s: "vd^n3 * ( vd   * n1 + n2)   ->  vd^(n3+1)  * n1 + vd^n3 * n2",
			assuming: { divide: { total: true } }
		},
		{
			s: "vd^n3 * (vd^n4 * n1 + n2)   ->  vd^(n3+n4) * n1 + vd^n3 * n2",
			assuming: { divide: { total: true } }
		},
		{
			l: "n*n",
			r: "n^2"
		},
		{
			s: "n * n^n1 -> n^(n1+1)",
			assuming: { divide: { total: true } }
		},
		{
			s: "n^n1 * n^n2 -> n^(n1+n2)",
			assuming: { divide: { total: true } }
		},
		simplifyConstant,
		{
			s: "n+n -> 2*n",
			assuming: { add: { total: true } }
		},
		{
			l: "n+-n",
			r: "0"
		},
		{
			l: "vd*n + vd",
			r: "vd*(n+1)"
		},
		{
			l: "n3*n1 + n3*n2",
			r: "n3*(n1+n2)"
		},
		{
			l: "n3^(-n4)*n1 +   n3  * n2",
			r: "n3^(-n4)*(n1 + n3^(n4+1) *n2)"
		},
		{
			l: "n3^(-n4)*n1 + n3^n5 * n2",
			r: "n3^(-n4)*(n1 + n3^(n4+n5)*n2)"
		},
		{
			s: "n*vd + vd -> (n+1)*vd",
			assuming: { multiply: { commutative: false } }
		},
		{
			s: "vd + n*vd -> (1+n)*vd",
			assuming: { multiply: { commutative: false } }
		},
		{
			s: "n1*n3 + n2*n3 -> (n1+n2)*n3",
			assuming: { multiply: { commutative: false } }
		},
		{
			s: "n^n1 * n -> n^(n1+1)",
			assuming: {
				divide: { total: true },
				multiply: { commutative: false }
			}
		},
		{
			s: "n1*n3^(-n4) + n2 * n3    -> (n1 + n2*n3^(n4 +  1))*n3^(-n4)",
			assuming: { multiply: { commutative: false } }
		},
		{
			s: "n1*n3^(-n4) + n2 * n3^n5 -> (n1 + n2*n3^(n4 + n5))*n3^(-n4)",
			assuming: { multiply: { commutative: false } }
		},
		{
			l: "n*cd + cd",
			r: "(n+1)*cd"
		},
		{
			s: "cd*n + cd -> cd*(n+1)",
			assuming: { multiply: { commutative: false } }
		},
		{
			s: "cd + cd*n -> cd*(1+n)",
			assuming: { multiply: { commutative: false } }
		},
		simplifyConstant,
		{
			s: "(-n)*n1 -> -(n*n1)",
			assuming: { subtract: { total: true } }
		},
		{
			s: "n1*(-n) -> -(n1*n)",
			assuming: {
				subtract: { total: true },
				multiply: { commutative: false }
			}
		},
		{
			s: "ce+ve -> ve+ce",
			assuming: { add: { commutative: true } },
			imposeContext: { add: { commutative: false } }
		},
		{
			s: "vd*cd -> cd*vd",
			assuming: { multiply: { commutative: true } },
			imposeContext: { multiply: { commutative: false } }
		},
		{
			l: "n+-n1",
			r: "n-n1"
		},
		{
			l: "n+-(n1)",
			r: "n-(n1)"
		},
		{
			s: "n*(n1^-1) -> n/n1",
			assuming: { multiply: { commutative: true } }
		},
		{
			s: "n*n1^-n2 -> n/n1^n2",
			assuming: { multiply: { commutative: true } }
		},
		{
			s: "n^-1 -> 1/n",
			assuming: { multiply: { commutative: true } }
		},
		{
			l: "n^1",
			r: "n"
		},
		{
			s: "n*(n1/n2) -> (n*n1)/n2",
			assuming: { multiply: { associative: true } }
		},
		{
			s: "n-(n1+n2) -> n-n1-n2",
			assuming: { addition: {
				associative: true,
				commutative: true
			} }
		},
		{
			l: "1*n",
			r: "n",
			imposeContext: { multiply: { commutative: true } }
		},
		{
			s: "n1/(n2/n3) -> (n1*n3)/n2",
			assuming: { multiply: { associative: true } }
		},
		{
			l: "n1/(-n2)",
			r: "-n1/n2"
		}
	];
	/**
	* Takes any rule object as allowed by the specification in simplify
	* and puts it in a standard form used by applyRule
	*/
	function _canonicalizeRule(ruleObject, context) {
		var newRule = {};
		if (ruleObject.s) {
			var lr = ruleObject.s.split("->");
			if (lr.length === 2) {
				newRule.l = lr[0];
				newRule.r = lr[1];
			} else throw SyntaxError("Could not parse rule: " + ruleObject.s);
		} else {
			newRule.l = ruleObject.l;
			newRule.r = ruleObject.r;
		}
		newRule.l = removeParens(parse(newRule.l));
		newRule.r = removeParens(parse(newRule.r));
		for (var prop of [
			"imposeContext",
			"repeat",
			"assuming"
		]) if (prop in ruleObject) newRule[prop] = ruleObject[prop];
		if (ruleObject.evaluate) newRule.evaluate = parse(ruleObject.evaluate);
		if (isAssociative(newRule.l, context)) {
			var nonCommutative = !isCommutative(newRule.l, context);
			var leftExpandsym;
			if (nonCommutative) leftExpandsym = _getExpandPlaceholderSymbol();
			var makeNode = createMakeNodeFunction(newRule.l);
			var expandsym = _getExpandPlaceholderSymbol();
			newRule.expanded = {};
			newRule.expanded.l = makeNode([newRule.l, expandsym]);
			flatten(newRule.expanded.l, context);
			unflattenr(newRule.expanded.l, context);
			newRule.expanded.r = makeNode([newRule.r, expandsym]);
			if (nonCommutative) {
				newRule.expandedNC1 = {};
				newRule.expandedNC1.l = makeNode([leftExpandsym, newRule.l]);
				newRule.expandedNC1.r = makeNode([leftExpandsym, newRule.r]);
				newRule.expandedNC2 = {};
				newRule.expandedNC2.l = makeNode([leftExpandsym, newRule.expanded.l]);
				newRule.expandedNC2.r = makeNode([leftExpandsym, newRule.expanded.r]);
			}
		}
		return newRule;
	}
	/**
	* Parse the string array of rules into nodes
	*
	* Example syntax for rules:
	*
	* Position constants to the left in a product:
	* { l: 'n1 * c1', r: 'c1 * n1' }
	* n1 is any Node, and c1 is a ConstantNode.
	*
	* Apply difference of squares formula:
	* { l: '(n1 - n2) * (n1 + n2)', r: 'n1^2 - n2^2' }
	* n1, n2 mean any Node.
	*
	* Short hand notation:
	* 'n1 * c1 -> c1 * n1'
	*/
	function _buildRules(rules, context) {
		var ruleSet = [];
		for (var i = 0; i < rules.length; i++) {
			var rule = rules[i];
			var newRule = void 0;
			var ruleType = typeof rule;
			switch (ruleType) {
				case "string": rule = { s: rule };
				case "object":
					newRule = _canonicalizeRule(rule, context);
					break;
				case "function":
					newRule = rule;
					break;
				default: throw TypeError("Unsupported type of rule: " + ruleType);
			}
			ruleSet.push(newRule);
		}
		return ruleSet;
	}
	var _lastsym = 0;
	function _getExpandPlaceholderSymbol() {
		return new SymbolNode("_p" + _lastsym++);
	}
	function _simplify(expr, rules) {
		var scope = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : createEmptyMap();
		var options = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
		var debug = options.consoleDebug;
		rules = _buildRules(rules || simplify.rules, options.context);
		var res = resolve(expr, scope);
		res = removeParens(res);
		var visited = {};
		var str = res.toString({ parenthesis: "all" });
		while (!visited[str]) {
			visited[str] = true;
			_lastsym = 0;
			var laststr = str;
			if (debug) console.log("Working on: ", str);
			for (var i = 0; i < rules.length; i++) {
				var rulestr = "";
				if (typeof rules[i] === "function") {
					res = rules[i](res, options);
					if (debug) rulestr = rules[i].name;
				} else {
					flatten(res, options.context);
					res = applyRule(res, rules[i], options.context);
					if (debug) rulestr = "".concat(rules[i].l.toString(), " -> ").concat(rules[i].r.toString());
				}
				if (debug) {
					var newstr = res.toString({ parenthesis: "all" });
					if (newstr !== laststr) {
						console.log("Applying", rulestr, "produced", newstr);
						laststr = newstr;
					}
				}
				unflattenl(res, options.context);
			}
			str = res.toString({ parenthesis: "all" });
		}
		return res;
	}
	function mapRule(nodes, rule, context) {
		var resNodes = nodes;
		if (nodes) for (var i = 0; i < nodes.length; ++i) {
			var newNode = applyRule(nodes[i], rule, context);
			if (newNode !== nodes[i]) {
				if (resNodes === nodes) resNodes = nodes.slice();
				resNodes[i] = newNode;
			}
		}
		return resNodes;
	}
	/**
	* Returns a simplfied form of node, or the original node if no simplification was possible.
	*
	* @param  {ConstantNode | SymbolNode | ParenthesisNode | FunctionNode | OperatorNode} node
	* @param  {Object | Function} rule
	* @param  {Object} context -- information about assumed properties of operators
	* @return {ConstantNode | SymbolNode | ParenthesisNode | FunctionNode | OperatorNode} The simplified form of `expr`, or the original node if no simplification was possible.
	*/
	function applyRule(node, rule, context) {
		if (rule.assuming) {
			for (var symbol in rule.assuming) for (var property in rule.assuming[symbol]) if (hasProperty(symbol, property, context) !== rule.assuming[symbol][property]) return node;
		}
		var mergedContext = mergeContext(rule.imposeContext, context);
		var res = node;
		if (res instanceof OperatorNode || res instanceof FunctionNode) {
			var newArgs = mapRule(res.args, rule, context);
			if (newArgs !== res.args) {
				res = res.clone();
				res.args = newArgs;
			}
		} else if (res instanceof ParenthesisNode) {
			if (res.content) {
				var newContent = applyRule(res.content, rule, context);
				if (newContent !== res.content) res = new ParenthesisNode(newContent);
			}
		} else if (res instanceof ArrayNode) {
			var newItems = mapRule(res.items, rule, context);
			if (newItems !== res.items) res = new ArrayNode(newItems);
		} else if (res instanceof AccessorNode) {
			var newObj = res.object;
			if (res.object) newObj = applyRule(res.object, rule, context);
			var newIndex = res.index;
			if (res.index) newIndex = applyRule(res.index, rule, context);
			if (newObj !== res.object || newIndex !== res.index) res = new AccessorNode(newObj, newIndex);
		} else if (res instanceof IndexNode) {
			var newDims = mapRule(res.dimensions, rule, context);
			if (newDims !== res.dimensions) res = new IndexNode(newDims);
		} else if (res instanceof ObjectNode) {
			var changed = false;
			var newProps = {};
			for (var prop in res.properties) {
				newProps[prop] = applyRule(res.properties[prop], rule, context);
				if (newProps[prop] !== res.properties[prop]) changed = true;
			}
			if (changed) res = new ObjectNode(newProps);
		}
		var repl = rule.r;
		var matches = _ruleMatch(rule.l, res, mergedContext)[0];
		if (!matches && rule.expanded) {
			repl = rule.expanded.r;
			matches = _ruleMatch(rule.expanded.l, res, mergedContext)[0];
		}
		if (!matches && rule.expandedNC1) {
			repl = rule.expandedNC1.r;
			matches = _ruleMatch(rule.expandedNC1.l, res, mergedContext)[0];
			if (!matches) {
				repl = rule.expandedNC2.r;
				matches = _ruleMatch(rule.expandedNC2.l, res, mergedContext)[0];
			}
		}
		if (matches) {
			var implicit = res.implicit;
			res = repl.clone();
			if (implicit && "implicit" in repl) res.implicit = true;
			res = res.transform(function(node) {
				if (node.isSymbolNode && hasOwnProperty(matches.placeholders, node.name)) return matches.placeholders[node.name].clone();
				else return node;
			});
		}
		if (rule.repeat && res !== node) res = applyRule(res, rule, context);
		return res;
	}
	/**
	* Get (binary) combinations of a flattened binary node
	* e.g. +(node1, node2, node3) -> [
	*        +(node1,  +(node2, node3)),
	*        +(node2,  +(node1, node3)),
	*        +(node3,  +(node1, node2))]
	*
	*/
	function getSplits(node, context) {
		var res = [];
		var right, rightArgs;
		var makeNode = createMakeNodeFunction(node);
		if (isCommutative(node, context)) for (var i = 0; i < node.args.length; i++) {
			rightArgs = node.args.slice(0);
			rightArgs.splice(i, 1);
			right = rightArgs.length === 1 ? rightArgs[0] : makeNode(rightArgs);
			res.push(makeNode([node.args[i], right]));
		}
		else for (var _i = 1; _i < node.args.length; _i++) {
			var left = node.args[0];
			if (_i > 1) left = makeNode(node.args.slice(0, _i));
			rightArgs = node.args.slice(_i);
			right = rightArgs.length === 1 ? rightArgs[0] : makeNode(rightArgs);
			res.push(makeNode([left, right]));
		}
		return res;
	}
	/**
	* Returns the set union of two match-placeholders or null if there is a conflict.
	*/
	function mergeMatch(match1, match2) {
		var res = { placeholders: {} };
		if (!match1.placeholders && !match2.placeholders) return res;
		else if (!match1.placeholders) return match2;
		else if (!match2.placeholders) return match1;
		for (var key in match1.placeholders) if (hasOwnProperty(match1.placeholders, key)) {
			res.placeholders[key] = match1.placeholders[key];
			if (hasOwnProperty(match2.placeholders, key)) {
				if (!_exactMatch(match1.placeholders[key], match2.placeholders[key])) return null;
			}
		}
		for (var _key in match2.placeholders) if (hasOwnProperty(match2.placeholders, _key)) res.placeholders[_key] = match2.placeholders[_key];
		return res;
	}
	/**
	* Combine two lists of matches by applying mergeMatch to the cartesian product of two lists of matches.
	* Each list represents matches found in one child of a node.
	*/
	function combineChildMatches(list1, list2) {
		var res = [];
		if (list1.length === 0 || list2.length === 0) return res;
		var merged;
		for (var i1 = 0; i1 < list1.length; i1++) for (var i2 = 0; i2 < list2.length; i2++) {
			merged = mergeMatch(list1[i1], list2[i2]);
			if (merged) res.push(merged);
		}
		return res;
	}
	/**
	* Combine multiple lists of matches by applying mergeMatch to the cartesian product of two lists of matches.
	* Each list represents matches found in one child of a node.
	* Returns a list of unique matches.
	*/
	function mergeChildMatches(childMatches) {
		if (childMatches.length === 0) return childMatches;
		var sets = childMatches.reduce(combineChildMatches);
		var uniqueSets = [];
		var unique = {};
		for (var i = 0; i < sets.length; i++) {
			var s = JSON.stringify(sets[i], replacer);
			if (!unique[s]) {
				unique[s] = true;
				uniqueSets.push(sets[i]);
			}
		}
		return uniqueSets;
	}
	/**
	* Determines whether node matches rule.
	*
	* @param {ConstantNode | SymbolNode | ParenthesisNode | FunctionNode | OperatorNode} rule
	* @param {ConstantNode | SymbolNode | ParenthesisNode | FunctionNode | OperatorNode} node
	* @param {Object} context -- provides assumed properties of operators
	* @param {Boolean} isSplit -- whether we are in process of splitting an
	*                    n-ary operator node into possible binary combinations.
	*                    Defaults to false.
	* @return {Object} Information about the match, if it exists.
	*/
	function _ruleMatch(rule, node, context, isSplit) {
		var res = [{ placeholders: {} }];
		if (rule instanceof OperatorNode && node instanceof OperatorNode || rule instanceof FunctionNode && node instanceof FunctionNode) {
			if (rule instanceof OperatorNode) {
				if (rule.op !== node.op || rule.fn !== node.fn) return [];
			} else if (rule instanceof FunctionNode) {
				if (rule.name !== node.name) return [];
			}
			if (node.args.length === 1 && rule.args.length === 1 || !isAssociative(node, context) && node.args.length === rule.args.length || isSplit) {
				var childMatches = [];
				for (var i = 0; i < rule.args.length; i++) {
					var childMatch = _ruleMatch(rule.args[i], node.args[i], context);
					if (childMatch.length === 0) break;
					childMatches.push(childMatch);
				}
				if (childMatches.length !== rule.args.length) {
					if (!isCommutative(node, context) || rule.args.length === 1) return [];
					if (rule.args.length > 2) throw new Error("permuting >2 commutative non-associative rule arguments not yet implemented");
					var leftMatch = _ruleMatch(rule.args[0], node.args[1], context);
					if (leftMatch.length === 0) return [];
					var rightMatch = _ruleMatch(rule.args[1], node.args[0], context);
					if (rightMatch.length === 0) return [];
					childMatches = [leftMatch, rightMatch];
				}
				res = mergeChildMatches(childMatches);
			} else if (node.args.length >= 2 && rule.args.length === 2) {
				var splits = getSplits(node, context);
				var splitMatches = [];
				for (var _i2 = 0; _i2 < splits.length; _i2++) {
					var matchSet = _ruleMatch(rule, splits[_i2], context, true);
					splitMatches = splitMatches.concat(matchSet);
				}
				return splitMatches;
			} else if (rule.args.length > 2) throw Error("Unexpected non-binary associative function: " + rule.toString());
			else return [];
		} else if (rule instanceof SymbolNode) {
			if (rule.name.length === 0) throw new Error("Symbol in rule has 0 length...!?");
			if (SUPPORTED_CONSTANTS[rule.name]) {
				if (rule.name !== node.name) return [];
			} else switch (rule.name[1] >= "a" && rule.name[1] <= "z" ? rule.name.substring(0, 2) : rule.name[0]) {
				case "n":
				case "_p":
					res[0].placeholders[rule.name] = node;
					break;
				case "c":
				case "cl":
					if (isConstantNode(node)) res[0].placeholders[rule.name] = node;
					else return [];
					break;
				case "v":
					if (!isConstantNode(node)) res[0].placeholders[rule.name] = node;
					else return [];
					break;
				case "vl":
					if (isSymbolNode(node)) res[0].placeholders[rule.name] = node;
					else return [];
					break;
				case "cd":
					if (isNumericNode(node)) res[0].placeholders[rule.name] = node;
					else return [];
					break;
				case "vd":
					if (!isNumericNode(node)) res[0].placeholders[rule.name] = node;
					else return [];
					break;
				case "ce":
					if (isConstantExpression(node)) res[0].placeholders[rule.name] = node;
					else return [];
					break;
				case "ve":
					if (!isConstantExpression(node)) res[0].placeholders[rule.name] = node;
					else return [];
					break;
				default: throw new Error("Invalid symbol in rule: " + rule.name);
			}
		} else if (rule instanceof ConstantNode) {
			if (!equal(rule.value, node.value)) return [];
		} else return [];
		return res;
	}
	/**
	* Determines whether p and q (and all their children nodes) are identical.
	*
	* @param {ConstantNode | SymbolNode | ParenthesisNode | FunctionNode | OperatorNode} p
	* @param {ConstantNode | SymbolNode | ParenthesisNode | FunctionNode | OperatorNode} q
	* @return {Object} Information about the match, if it exists.
	*/
	function _exactMatch(p, q) {
		if (p instanceof ConstantNode && q instanceof ConstantNode) {
			if (!equal(p.value, q.value)) return false;
		} else if (p instanceof SymbolNode && q instanceof SymbolNode) {
			if (p.name !== q.name) return false;
		} else if (p instanceof OperatorNode && q instanceof OperatorNode || p instanceof FunctionNode && q instanceof FunctionNode) {
			if (p instanceof OperatorNode) {
				if (p.op !== q.op || p.fn !== q.fn) return false;
			} else if (p instanceof FunctionNode) {
				if (p.name !== q.name) return false;
			}
			if (p.args.length !== q.args.length) return false;
			for (var i = 0; i < p.args.length; i++) if (!_exactMatch(p.args[i], q.args[i])) return false;
		} else return false;
		return true;
	}
	return simplify;
});
var createSimplifyConstant = /* #__PURE__ */ factory("simplifyConstant", [
	"typed",
	"config",
	"mathWithTransform",
	"matrix",
	"isBounded",
	"?fraction",
	"?bignumber",
	"AccessorNode",
	"ArrayNode",
	"ConstantNode",
	"FunctionNode",
	"IndexNode",
	"ObjectNode",
	"OperatorNode",
	"SymbolNode"
], (_ref) => {
	var { typed, config, mathWithTransform, matrix, isBounded, fraction, bignumber, AccessorNode, ArrayNode, ConstantNode, FunctionNode, IndexNode, ObjectNode, OperatorNode, SymbolNode } = _ref;
	var { isCommutative, isAssociative, allChildren, createMakeNodeFunction } = createUtil({
		FunctionNode,
		OperatorNode,
		SymbolNode
	});
	/**
	* simplifyConstant() takes a mathjs expression (either a Node representing
	* a parse tree or a string which it parses to produce a node), and replaces
	* any subexpression of it consisting entirely of constants with the computed
	* value of that subexpression.
	*
	* Syntax:
	*
	*     math.simplifyConstant(expr)
	*     math.simplifyConstant(expr, options)
	*
	* Examples:
	*
	*     math.simplifyConstant('x + 4*3/6')  // Node "x + 2"
	*     math.simplifyConstant('z cos(0)')   // Node "z 1"
	*     math.simplifyConstant('(5.2 + 1.08)t', {exactFractions: false})  // Node "6.28 t"
	*
	* See also:
	*
	*     simplify, simplifyCore, resolve, derivative
	*
	* @param {Node | string} node
	*     The expression to be simplified
	* @param {Object} options
	*     Simplification options, as per simplify()
	* @return {Node} Returns expression with constant subexpressions evaluated
	*/
	var simplifyConstant = typed("simplifyConstant", {
		Node: (node) => _ensureNode(foldFraction(node, {})),
		"Node, Object": function Node_Object(expr, options) {
			return _ensureNode(foldFraction(expr, options));
		}
	});
	function _removeFractions(thing) {
		if (isFraction(thing)) return thing.valueOf();
		if (thing instanceof Array) return thing.map(_removeFractions);
		if (isMatrix(thing)) return matrix(_removeFractions(thing.valueOf()));
		return thing;
	}
	function _eval(fnname, args, options) {
		try {
			return mathWithTransform[fnname].apply(null, args);
		} catch (ignore) {
			args = args.map(_removeFractions);
			return _toNumber(mathWithTransform[fnname].apply(null, args), options);
		}
	}
	var _toNode = typed({
		Fraction: _fractionToNode,
		number: function number(n) {
			if (n < 0) return unaryMinusNode(new ConstantNode(-n));
			return new ConstantNode(n);
		},
		BigNumber: function BigNumber(n) {
			if (n < 0) return unaryMinusNode(new ConstantNode(-n));
			return new ConstantNode(n);
		},
		bigint: function bigint(n) {
			if (n < 0n) return unaryMinusNode(new ConstantNode(-n));
			return new ConstantNode(n);
		},
		Complex: function Complex(s) {
			throw new Error("Cannot convert Complex number to Node");
		},
		string: function string(s) {
			return new ConstantNode(s);
		},
		Matrix: function Matrix(m) {
			return new ArrayNode(m.valueOf().map((e) => _toNode(e)));
		}
	});
	function _ensureNode(thing) {
		if (isNode(thing)) return thing;
		return _toNode(thing);
	}
	function _exactFraction(n, options) {
		if (options && options.exactFractions !== false && isBounded(n) && fraction) {
			var f = fraction(n);
			var fractionsLimit = options && typeof options.fractionsLimit === "number" ? options.fractionsLimit : Infinity;
			if (f.valueOf() === n && f.n < fractionsLimit && f.d < fractionsLimit) return f;
		}
		return n;
	}
	var _toNumber = typed({
		"string, Object": function string_Object(s, options) {
			var numericType = safeNumberType(s, config);
			if (numericType === "BigNumber") {
				if (bignumber === void 0) noBignumber();
				return bignumber(s);
			} else if (numericType === "bigint") return BigInt(s);
			else if (numericType === "Fraction") {
				if (fraction === void 0) noFraction();
				return fraction(s);
			} else return _exactFraction(parseFloat(s), options);
		},
		"Fraction, Object": function Fraction_Object(s, options) {
			return s;
		},
		"BigNumber, Object": function BigNumber_Object(s, options) {
			return s;
		},
		"number, Object": function number_Object(s, options) {
			return _exactFraction(s, options);
		},
		"bigint, Object": function bigint_Object(s, options) {
			return s;
		},
		"Complex, Object": function Complex_Object(s, options) {
			if (s.im !== 0) return s;
			return _exactFraction(s.re, options);
		},
		"Matrix, Object": function Matrix_Object(s, options) {
			return matrix(_exactFraction(s.valueOf()));
		},
		"Array, Object": function Array_Object(s, options) {
			return s.map(_exactFraction);
		}
	});
	function unaryMinusNode(n) {
		return new OperatorNode("-", "unaryMinus", [n]);
	}
	function _fractionToNode(f) {
		var fromBigInt = (value) => config.number === "BigNumber" && bignumber ? bignumber(value) : Number(value);
		var numeratorValue = f.s * f.n;
		var numeratorNode = numeratorValue < 0n ? new OperatorNode("-", "unaryMinus", [new ConstantNode(-fromBigInt(numeratorValue))]) : new ConstantNode(fromBigInt(numeratorValue));
		return f.d === 1n ? numeratorNode : new OperatorNode("/", "divide", [numeratorNode, new ConstantNode(fromBigInt(f.d))]);
	}
	function _foldAccessor(obj, index, options) {
		if (!isIndexNode(index)) return new AccessorNode(_ensureNode(obj), _ensureNode(index));
		if (isArrayNode(obj) || isMatrix(obj)) {
			var remainingDims = Array.from(index.dimensions);
			while (remainingDims.length > 0) if (isConstantNode(remainingDims[0]) && typeof remainingDims[0].value !== "string") {
				var first = _toNumber(remainingDims.shift().value, options);
				if (isArrayNode(obj)) obj = obj.items[first - 1];
				else {
					obj = obj.valueOf()[first - 1];
					if (obj instanceof Array) obj = matrix(obj);
				}
			} else if (remainingDims.length > 1 && isConstantNode(remainingDims[1]) && typeof remainingDims[1].value !== "string") {
				var second = _toNumber(remainingDims[1].value, options);
				var tryItems = [];
				var fromItems = isArrayNode(obj) ? obj.items : obj.valueOf();
				for (var item of fromItems) if (isArrayNode(item)) tryItems.push(item.items[second - 1]);
				else if (isMatrix(obj)) tryItems.push(item[second - 1]);
				else break;
				if (tryItems.length === fromItems.length) {
					if (isArrayNode(obj)) obj = new ArrayNode(tryItems);
					else obj = matrix(tryItems);
					remainingDims.splice(1, 1);
				} else break;
			} else break;
			if (remainingDims.length === index.dimensions.length) return new AccessorNode(_ensureNode(obj), index);
			if (remainingDims.length > 0) {
				index = new IndexNode(remainingDims);
				return new AccessorNode(_ensureNode(obj), index);
			}
			return obj;
		}
		if (isObjectNode(obj) && index.dimensions.length === 1 && isConstantNode(index.dimensions[0])) {
			var key = index.dimensions[0].value;
			if (key in obj.properties) return obj.properties[key];
			return new ConstantNode();
		}
		return new AccessorNode(_ensureNode(obj), index);
	}
	function foldOp(fn, args, makeNode, options) {
		var first = args.shift();
		var reduction = args.reduce((sofar, next) => {
			if (!isNode(next)) {
				var last = sofar.pop();
				if (isNode(last)) return [last, next];
				try {
					sofar.push(_eval(fn, [last, next], options));
					return sofar;
				} catch (ignoreandcontinue) {
					sofar.push(last);
				}
			}
			sofar.push(_ensureNode(sofar.pop()));
			return [makeNode([sofar.length === 1 ? sofar[0] : makeNode(sofar), _ensureNode(next)])];
		}, [first]);
		if (reduction.length === 1) return reduction[0];
		return makeNode([reduction[0], _toNode(reduction[1])]);
	}
	function foldFraction(node, options) {
		switch (node.type) {
			case "SymbolNode": return node;
			case "ConstantNode":
				switch (typeof node.value) {
					case "number": return _toNumber(node.value, options);
					case "bigint": return _toNumber(node.value, options);
					case "string": return node.value;
					default: if (!isNaN(node.value)) return _toNumber(node.value, options);
				}
				return node;
			case "FunctionNode":
				if (mathWithTransform[node.name] && mathWithTransform[node.name].rawArgs) return node;
				if (!["add", "multiply"].includes(node.name)) {
					var args = node.args.map((arg) => foldFraction(arg, options));
					if (!args.some(isNode)) try {
						return _eval(node.name, args, options);
					} catch (ignoreandcontinue) {}
					if (node.name === "size" && args.length === 1 && isArrayNode(args[0])) {
						var sz = [];
						var section = args[0];
						while (isArrayNode(section)) {
							sz.push(section.items.length);
							section = section.items[0];
						}
						return matrix(sz);
					}
					return new FunctionNode(node.name, args.map(_ensureNode));
				}
			case "OperatorNode":
				var fn = node.fn.toString();
				var _args;
				var res;
				var makeNode = createMakeNodeFunction(node);
				if (isOperatorNode(node) && node.isUnary()) {
					_args = [foldFraction(node.args[0], options)];
					if (!isNode(_args[0])) res = _eval(fn, _args, options);
					else res = makeNode(_args);
				} else if (isAssociative(node, options.context)) {
					_args = allChildren(node, options.context);
					_args = _args.map((arg) => foldFraction(arg, options));
					if (isCommutative(fn, options.context)) {
						var consts = [];
						var vars = [];
						for (var i = 0; i < _args.length; i++) if (!isNode(_args[i])) consts.push(_args[i]);
						else vars.push(_args[i]);
						if (consts.length > 1) {
							res = foldOp(fn, consts, makeNode, options);
							vars.unshift(res);
							res = foldOp(fn, vars, makeNode, options);
						} else res = foldOp(fn, _args, makeNode, options);
					} else res = foldOp(fn, _args, makeNode, options);
				} else {
					_args = node.args.map((arg) => foldFraction(arg, options));
					res = foldOp(fn, _args, makeNode, options);
				}
				return res;
			case "ParenthesisNode": return foldFraction(node.content, options);
			case "AccessorNode": return _foldAccessor(foldFraction(node.object, options), foldFraction(node.index, options), options);
			case "ArrayNode":
				var foldItems = node.items.map((item) => foldFraction(item, options));
				if (foldItems.some(isNode)) return new ArrayNode(foldItems.map(_ensureNode));
				return matrix(foldItems);
			case "IndexNode": return new IndexNode(node.dimensions.map((n) => simplifyConstant(n, options)));
			case "ObjectNode":
				var foldProps = {};
				for (var prop in node.properties) foldProps[prop] = simplifyConstant(node.properties[prop], options);
				return new ObjectNode(foldProps);
			default: throw new Error("Unimplemented node type in simplifyConstant: ".concat(node.type));
		}
	}
	return simplifyConstant;
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/operators.js
var properties = [
	{
		AssignmentNode: {},
		FunctionAssignmentNode: {}
	},
	{ ConditionalNode: {
		latexLeftParens: false,
		latexRightParens: false,
		latexParens: false
	} },
	{ "OperatorNode:or": {
		op: "or",
		associativity: "left",
		associativeWith: []
	} },
	{ "OperatorNode:xor": {
		op: "xor",
		associativity: "left",
		associativeWith: []
	} },
	{ "OperatorNode:and": {
		op: "and",
		associativity: "left",
		associativeWith: []
	} },
	{ "OperatorNode:bitOr": {
		op: "|",
		associativity: "left",
		associativeWith: []
	} },
	{ "OperatorNode:bitXor": {
		op: "^|",
		associativity: "left",
		associativeWith: []
	} },
	{ "OperatorNode:bitAnd": {
		op: "&",
		associativity: "left",
		associativeWith: []
	} },
	{
		"OperatorNode:equal": {
			op: "==",
			associativity: "left",
			associativeWith: []
		},
		"OperatorNode:unequal": {
			op: "!=",
			associativity: "left",
			associativeWith: []
		},
		"OperatorNode:smaller": {
			op: "<",
			associativity: "left",
			associativeWith: []
		},
		"OperatorNode:larger": {
			op: ">",
			associativity: "left",
			associativeWith: []
		},
		"OperatorNode:smallerEq": {
			op: "<=",
			associativity: "left",
			associativeWith: []
		},
		"OperatorNode:largerEq": {
			op: ">=",
			associativity: "left",
			associativeWith: []
		},
		RelationalNode: {
			associativity: "left",
			associativeWith: []
		}
	},
	{
		"OperatorNode:leftShift": {
			op: "<<",
			associativity: "left",
			associativeWith: []
		},
		"OperatorNode:rightArithShift": {
			op: ">>",
			associativity: "left",
			associativeWith: []
		},
		"OperatorNode:rightLogShift": {
			op: ">>>",
			associativity: "left",
			associativeWith: []
		}
	},
	{ "OperatorNode:to": {
		op: "to",
		associativity: "left",
		associativeWith: []
	} },
	{ RangeNode: {} },
	{
		"OperatorNode:add": {
			op: "+",
			associativity: "left",
			associativeWith: ["OperatorNode:add", "OperatorNode:subtract"]
		},
		"OperatorNode:subtract": {
			op: "-",
			associativity: "left",
			associativeWith: []
		}
	},
	{
		"OperatorNode:multiply": {
			op: "*",
			associativity: "left",
			associativeWith: [
				"OperatorNode:multiply",
				"OperatorNode:divide",
				"Operator:dotMultiply",
				"Operator:dotDivide"
			]
		},
		"OperatorNode:divide": {
			op: "/",
			associativity: "left",
			associativeWith: [],
			latexLeftParens: false,
			latexRightParens: false,
			latexParens: false
		},
		"OperatorNode:dotMultiply": {
			op: ".*",
			associativity: "left",
			associativeWith: [
				"OperatorNode:multiply",
				"OperatorNode:divide",
				"OperatorNode:dotMultiply",
				"OperatorNode:doDivide"
			]
		},
		"OperatorNode:dotDivide": {
			op: "./",
			associativity: "left",
			associativeWith: []
		},
		"OperatorNode:mod": {
			op: "mod",
			associativity: "left",
			associativeWith: []
		}
	},
	{ "OperatorNode:multiply": {
		associativity: "left",
		associativeWith: [
			"OperatorNode:multiply",
			"OperatorNode:divide",
			"Operator:dotMultiply",
			"Operator:dotDivide"
		]
	} },
	{
		"OperatorNode:unaryPlus": {
			op: "+",
			associativity: "right"
		},
		"OperatorNode:unaryMinus": {
			op: "-",
			associativity: "right"
		},
		"OperatorNode:bitNot": {
			op: "~",
			associativity: "right"
		},
		"OperatorNode:not": {
			op: "not",
			associativity: "right"
		}
	},
	{
		"OperatorNode:pow": {
			op: "^",
			associativity: "right",
			associativeWith: [],
			latexRightParens: false
		},
		"OperatorNode:dotPow": {
			op: ".^",
			associativity: "right",
			associativeWith: []
		}
	},
	{ "OperatorNode:nullish": {
		op: "??",
		associativity: "left",
		associativeWith: []
	} },
	{ "OperatorNode:factorial": {
		op: "!",
		associativity: "left"
	} },
	{ "OperatorNode:ctranspose": {
		op: "'",
		associativity: "left"
	} }
];
/**
* Returns the first non-parenthesis internal node, but only
* when the 'parenthesis' option is unset or auto.
* @param {Node} _node
* @param {string} parenthesis
* @return {Node}
*/
function unwrapParen(_node, parenthesis) {
	if (!parenthesis || parenthesis !== "auto") return _node;
	var node = _node;
	while (isParenthesisNode(node)) node = node.content;
	return node;
}
/**
* Get the precedence of a Node.
* Higher number for higher precedence, starting with 0.
* Returns null if the precedence is undefined.
*
* @param {Node} _node
* @param {string} parenthesis
* @param {string} implicit
* @param {Node} parent (for determining context for implicit multiplication)
* @return {number | null}
*/
function getPrecedence(_node, parenthesis, implicit, parent) {
	var node = _node;
	if (parenthesis !== "keep") node = _node.getContent();
	var identifier = node.getIdentifier();
	var precedence = null;
	for (var i = 0; i < properties.length; i++) if (identifier in properties[i]) {
		precedence = i;
		break;
	}
	if (identifier === "OperatorNode:multiply" && node.implicit && implicit !== "show") {
		var leftArg = unwrapParen(node.args[0], parenthesis);
		if (!(isConstantNode(leftArg) && parent && parent.getIdentifier() === "OperatorNode:divide" && rule2Node(unwrapParen(parent.args[0], parenthesis))) && !(leftArg.getIdentifier() === "OperatorNode:divide" && rule2Node(unwrapParen(leftArg.args[0], parenthesis)) && isConstantNode(unwrapParen(leftArg.args[1])))) precedence += 1;
	}
	return precedence;
}
/**
* Get the associativity of an operator (left or right).
* Returns a string containing 'left' or 'right' or null if
* the associativity is not defined.
*
* @param {Node} _node
* @param {string} parenthesis
* @return {string|null}
* @throws {Error}
*/
function getAssociativity(_node, parenthesis) {
	var node = _node;
	if (parenthesis !== "keep") node = _node.getContent();
	var identifier = node.getIdentifier();
	var index = getPrecedence(node, parenthesis);
	if (index === null) return null;
	var property = properties[index][identifier];
	if (hasOwnProperty(property, "associativity")) {
		if (property.associativity === "left") return "left";
		if (property.associativity === "right") return "right";
		throw Error("'" + identifier + "' has the invalid associativity '" + property.associativity + "'.");
	}
	return null;
}
/**
* Check if an operator is associative with another operator.
* Returns either true or false or null if not defined.
*
* @param {Node} nodeA
* @param {Node} nodeB
* @param {string} parenthesis
* @return {boolean | null}
*/
function isAssociativeWith(nodeA, nodeB, parenthesis) {
	var a = parenthesis !== "keep" ? nodeA.getContent() : nodeA;
	var b = parenthesis !== "keep" ? nodeA.getContent() : nodeB;
	var identifierA = a.getIdentifier();
	var identifierB = b.getIdentifier();
	var index = getPrecedence(a, parenthesis);
	if (index === null) return null;
	var property = properties[index][identifierA];
	if (hasOwnProperty(property, "associativeWith") && property.associativeWith instanceof Array) {
		for (var i = 0; i < property.associativeWith.length; i++) if (property.associativeWith[i] === identifierB) return true;
		return false;
	}
	return null;
}
/**
* Get the operator associated with a function name.
* Returns a string with the operator symbol, or null if the
* input is not the name of a function associated with an
* operator.
*
* @param {string} Function name
* @return {string | null} Associated operator symbol, if any
*/
function getOperator(fn) {
	var identifier = "OperatorNode:" + fn;
	for (var group of properties) if (identifier in group) return group[identifier].op;
	return null;
}
//#endregion
//#region node_modules/mathjs/lib/esm/function/algebra/simplifyCore.js
var name$26 = "simplifyCore";
var createSimplifyCore = /* #__PURE__ */ factory(name$26, [
	"typed",
	"parse",
	"equal",
	"isZero",
	"add",
	"subtract",
	"multiply",
	"divide",
	"pow",
	"AccessorNode",
	"ArrayNode",
	"ConstantNode",
	"FunctionNode",
	"IndexNode",
	"ObjectNode",
	"OperatorNode",
	"ParenthesisNode",
	"SymbolNode"
], (_ref) => {
	var { typed, parse, equal, isZero, add, subtract, multiply, divide, pow, AccessorNode, ArrayNode, ConstantNode, FunctionNode, IndexNode, ObjectNode, OperatorNode, ParenthesisNode, SymbolNode } = _ref;
	var node0 = new ConstantNode(0);
	var node1 = new ConstantNode(1);
	var nodeT = new ConstantNode(true);
	var nodeF = new ConstantNode(false);
	function isAlwaysBoolean(node) {
		return isOperatorNode(node) && [
			"and",
			"not",
			"or"
		].includes(node.op);
	}
	var { hasProperty, isCommutative } = createUtil({
		FunctionNode,
		OperatorNode,
		SymbolNode
	});
	/**
	* simplifyCore() performs single pass simplification suitable for
	* applications requiring ultimate performance. To roughly summarize,
	* it handles cases along the lines of simplifyConstant() but where
	* knowledge of a single argument is sufficient to determine the value.
	* In contrast, simplify() extends simplifyCore() with additional passes
	* to provide deeper simplification (such as gathering like terms).
	*
	* Specifically, simplifyCore:
	*
	* * Converts all function calls with operator equivalents to their
	*   operator forms.
	* * Removes operators or function calls that are guaranteed to have no
	*   effect (such as unary '+').
	* * Removes double unary '-', '~', and 'not'
	* * Eliminates addition/subtraction of 0 and multiplication/division/powers
	*   by 1 or 0.
	* * Converts addition of a negation into subtraction.
	* * Eliminates logical operations with constant true or false leading
	*   arguments.
	* * Puts constants on the left of a product, if multiplication is
	*   considered commutative by the options (which is the default)
	*
	* Syntax:
	*
	*     math.simplifyCore(expr)
	*     math.simplifyCore(expr, options)
	*
	* Examples:
	*
	*     const f = math.parse('2 * 1 * x ^ (1 - 0)')
	*     math.simplifyCore(f)                          // Node "2 * x"
	*     math.simplify('2 * 1 * x ^ (1 - 0)', [math.simplifyCore]) // Node "2 * x"
	*
	* See also:
	*
	*     simplify, simplifyConstant, resolve, derivative
	*
	* @param {Node | string} node
	*     The expression to be simplified
	* @param {Object} options
	*     Simplification options, as per simplify()
	* @return {Node} Returns expression with basic simplifications applied
	*/
	function _simplifyCore(nodeToSimplify) {
		var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		var context = options ? options.context : void 0;
		if (hasProperty(nodeToSimplify, "trivial", context)) {
			if (isFunctionNode(nodeToSimplify) && nodeToSimplify.args.length === 1) return _simplifyCore(nodeToSimplify.args[0], options);
			var simpChild = false;
			var childCount = 0;
			nodeToSimplify.forEach((c) => {
				++childCount;
				if (childCount === 1) simpChild = _simplifyCore(c, options);
			});
			if (childCount === 1) return simpChild;
		}
		var node = nodeToSimplify;
		if (isFunctionNode(node)) {
			var op = getOperator(node.name);
			if (op) {
				if (node.args.length > 2 && hasProperty(node, "associative", context)) while (node.args.length > 2) {
					var last = node.args.pop();
					var seclast = node.args.pop();
					node.args.push(new OperatorNode(op, node.name, [last, seclast]));
				}
				node = new OperatorNode(op, node.name, node.args);
			} else return new FunctionNode(_simplifyCore(node.fn), node.args.map((n) => _simplifyCore(n, options)));
		}
		if (isOperatorNode(node) && node.isUnary()) {
			var a0 = _simplifyCore(node.args[0], options);
			if (node.op === "~") {
				if (isOperatorNode(a0) && a0.isUnary() && a0.op === "~") return a0.args[0];
			}
			if (node.op === "not") {
				if (isOperatorNode(a0) && a0.isUnary() && a0.op === "not") {
					if (isAlwaysBoolean(a0.args[0])) return a0.args[0];
				}
			}
			var finish = true;
			if (node.op === "-") {
				if (isOperatorNode(a0)) {
					if (a0.isBinary() && a0.fn === "subtract") {
						node = new OperatorNode("-", "subtract", [a0.args[1], a0.args[0]]);
						finish = false;
					}
					if (a0.isUnary() && a0.op === "-") return a0.args[0];
				}
			}
			if (finish) return new OperatorNode(node.op, node.fn, [a0]);
		}
		if (isOperatorNode(node) && node.isBinary()) {
			var _a = _simplifyCore(node.args[0], options);
			var a1 = _simplifyCore(node.args[1], options);
			if (node.op === "+") {
				if (isConstantNode(_a) && isZero(_a.value)) return a1;
				if (isConstantNode(a1) && isZero(a1.value)) return _a;
				if (isOperatorNode(a1) && a1.isUnary() && a1.op === "-") {
					a1 = a1.args[0];
					node = new OperatorNode("-", "subtract", [_a, a1]);
				}
			}
			if (node.op === "-") {
				if (isOperatorNode(a1) && a1.isUnary() && a1.op === "-") return _simplifyCore(new OperatorNode("+", "add", [_a, a1.args[0]]), options);
				if (isConstantNode(_a) && isZero(_a.value)) return _simplifyCore(new OperatorNode("-", "unaryMinus", [a1]));
				if (isConstantNode(a1) && isZero(a1.value)) return _a;
				return new OperatorNode(node.op, node.fn, [_a, a1]);
			}
			if (node.op === "*") {
				if (isConstantNode(_a)) {
					if (isZero(_a.value)) return node0;
					else if (equal(_a.value, 1)) return a1;
				}
				if (isConstantNode(a1)) {
					if (isZero(a1.value)) return node0;
					else if (equal(a1.value, 1)) return _a;
					if (isCommutative(node, context)) return new OperatorNode(node.op, node.fn, [a1, _a], node.implicit);
				}
				return new OperatorNode(node.op, node.fn, [_a, a1], node.implicit);
			}
			if (node.op === "/") {
				if (isConstantNode(_a) && isZero(_a.value)) return node0;
				if (isConstantNode(a1) && equal(a1.value, 1)) return _a;
				return new OperatorNode(node.op, node.fn, [_a, a1]);
			}
			if (node.op === "^") {
				if (isConstantNode(a1)) {
					if (isZero(a1.value)) return node1;
					else if (equal(a1.value, 1)) return _a;
				}
			}
			if (node.op === "and") {
				if (isConstantNode(_a)) {
					if (_a.value) {
						if (isAlwaysBoolean(a1)) return a1;
						if (isConstantNode(a1)) return a1.value ? nodeT : nodeF;
					} else return nodeF;
				}
				if (isConstantNode(a1)) {
					if (a1.value) {
						if (isAlwaysBoolean(_a)) return _a;
					} else return nodeF;
				}
			}
			if (node.op === "or") {
				if (isConstantNode(_a)) {
					if (_a.value) return nodeT;
					else if (isAlwaysBoolean(a1)) return a1;
				}
				if (isConstantNode(a1)) {
					if (a1.value) return nodeT;
					else if (isAlwaysBoolean(_a)) return _a;
				}
			}
			return new OperatorNode(node.op, node.fn, [_a, a1]);
		}
		if (isOperatorNode(node)) return new OperatorNode(node.op, node.fn, node.args.map((a) => _simplifyCore(a, options)));
		if (isArrayNode(node)) return new ArrayNode(node.items.map((n) => _simplifyCore(n, options)));
		if (isAccessorNode(node)) return new AccessorNode(_simplifyCore(node.object, options), _simplifyCore(node.index, options));
		if (isIndexNode(node)) return new IndexNode(node.dimensions.map((n) => _simplifyCore(n, options)));
		if (isObjectNode(node)) {
			var newProps = {};
			for (var prop in node.properties) newProps[prop] = _simplifyCore(node.properties[prop], options);
			return new ObjectNode(newProps);
		}
		return node;
	}
	return typed(name$26, {
		Node: _simplifyCore,
		"Node,Object": _simplifyCore
	});
});
//#endregion
//#region node_modules/mathjs/lib/esm/function/algebra/derivative.js
var name$25 = "derivative";
var createDerivative = /* #__PURE__ */ factory(name$25, [
	"typed",
	"config",
	"parse",
	"simplify",
	"equal",
	"isZero",
	"numeric",
	"ConstantNode",
	"FunctionNode",
	"OperatorNode",
	"ParenthesisNode",
	"SymbolNode"
], (_ref) => {
	var { typed, config, parse, simplify, equal, isZero, numeric, ConstantNode, FunctionNode, OperatorNode, ParenthesisNode, SymbolNode } = _ref;
	/**
	* Takes the derivative of an expression expressed in parser Nodes.
	* The derivative will be taken over the supplied variable in the
	* second parameter. If there are multiple variables in the expression,
	* it will return a partial derivative.
	*
	* This uses rules of differentiation which can be found here:
	*
	* - [Differentiation rules (Wikipedia)](https://en.wikipedia.org/wiki/Differentiation_rules)
	*
	* Syntax:
	*
	*     math.derivative(expr, variable)
	*     math.derivative(expr, variable, options)
	*
	* Examples:
	*
	*     math.derivative('x^2', 'x')                     // Node '2 * x'
	*     math.derivative('x^2', 'x', {simplify: false})  // Node '2 * 1 * x ^ (2 - 1)'
	*     math.derivative('sin(2x)', 'x'))                // Node '2 * cos(2 * x)'
	*     math.derivative('2*x', 'x').evaluate()          // number 2
	*     math.derivative('x^2', 'x').evaluate({x: 4})    // number 8
	*     const f = math.parse('x^2')
	*     const x = math.parse('x')
	*     math.derivative(f, x)                           // Node {2 * x}
	*
	* See also:
	*
	*     simplify, parse, evaluate
	*
	* @param  {Node | string} expr           The expression to differentiate
	* @param  {SymbolNode | string} variable The variable over which to differentiate
	* @param  {{simplify: boolean}} [options]
	*                         There is one option available, `simplify`, which
	*                         is true by default. When false, output will not
	*                         be simplified.
	* @return {ConstantNode | SymbolNode | ParenthesisNode | FunctionNode | OperatorNode}    The derivative of `expr`
	*/
	function plainDerivative(expr, variable) {
		var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : { simplify: true };
		var cache = /* @__PURE__ */ new Map();
		var variableName = variable.name;
		function isConstCached(node) {
			var cached = cache.get(node);
			if (cached !== void 0) return cached;
			var res = _isConst(isConstCached, node, variableName);
			cache.set(node, res);
			return res;
		}
		var res = _derivative(expr, isConstCached);
		return options.simplify ? simplify(res) : res;
	}
	function parseIdentifier(string) {
		var symbol = parse(string);
		if (!symbol.isSymbolNode) throw new TypeError("Invalid variable. " + "Cannot parse ".concat(JSON.stringify(string), " into a variable in function derivative"));
		return symbol;
	}
	var derivative = typed(name$25, {
		"Node, SymbolNode": plainDerivative,
		"Node, SymbolNode, Object": plainDerivative,
		"Node, string": (node, symbol) => plainDerivative(node, parseIdentifier(symbol)),
		"Node, string, Object": (node, symbol, options) => plainDerivative(node, parseIdentifier(symbol), options)
	});
	derivative._simplify = true;
	derivative.toTex = function(deriv) {
		return _derivTex.apply(null, deriv.args);
	};
	var _derivTex = typed("_derivTex", {
		"Node, SymbolNode": function Node_SymbolNode(expr, x) {
			if (isConstantNode(expr) && typeOf(expr.value) === "string") return _derivTex(parse(expr.value).toString(), x.toString(), 1);
			else return _derivTex(expr.toTex(), x.toString(), 1);
		},
		"Node, ConstantNode": function Node_ConstantNode(expr, x) {
			if (typeOf(x.value) === "string") return _derivTex(expr, parse(x.value));
			else throw new Error("The second parameter to 'derivative' is a non-string constant");
		},
		"Node, SymbolNode, ConstantNode": function Node_SymbolNode_ConstantNode(expr, x, order) {
			return _derivTex(expr.toString(), x.name, order.value);
		},
		"string, string, number": function string_string_number(expr, x, order) {
			var d;
			if (order === 1) d = "{d\\over d" + x + "}";
			else d = "{d^{" + order + "}\\over d" + x + "^{" + order + "}}";
			return d + "\\left[".concat(expr, "\\right]");
		}
	});
	/**
	* Checks if a node is constants (e.g. 2 + 2).
	* Accepts (usually memoized) version of self as the first parameter for recursive calls.
	* Classification is done as follows:
	*
	*   1. ConstantNodes are constants.
	*   2. If there exists a SymbolNode, of which we are differentiating over,
	*      in the subtree it is not constant.
	*
	* @param  {function} isConst  Function that tells whether sub-expression is a constant
	* @param  {ConstantNode | SymbolNode | ParenthesisNode | FunctionNode | OperatorNode} node
	* @param  {string} varName     Variable that we are differentiating
	* @return {boolean}  if node is constant
	*/
	var _isConst = typed("_isConst", {
		"function, ConstantNode, string": function function_ConstantNode_string() {
			return true;
		},
		"function, SymbolNode, string": function function_SymbolNode_string(isConst, node, varName) {
			return node.name !== varName;
		},
		"function, ParenthesisNode, string": function function_ParenthesisNode_string(isConst, node, varName) {
			return isConst(node.content, varName);
		},
		"function, FunctionAssignmentNode, string": function function_FunctionAssignmentNode_string(isConst, node, varName) {
			if (!node.params.includes(varName)) return true;
			return isConst(node.expr, varName);
		},
		"function, FunctionNode | OperatorNode, string": function function_FunctionNode__OperatorNode_string(isConst, node, varName) {
			return node.args.every((arg) => isConst(arg, varName));
		}
	});
	/**
	* Applies differentiation rules.
	*
	* @param  {ConstantNode | SymbolNode | ParenthesisNode | FunctionNode | OperatorNode} node
	* @param  {function} isConst  Function that tells if a node is constant
	* @return {ConstantNode | SymbolNode | ParenthesisNode | FunctionNode | OperatorNode}    The derivative of `expr`
	*/
	var _derivative = typed("_derivative", {
		"ConstantNode, function": function ConstantNode_function() {
			return createConstantNode(0);
		},
		"SymbolNode, function": function SymbolNode_function(node, isConst) {
			if (isConst(node)) return createConstantNode(0);
			return createConstantNode(1);
		},
		"ParenthesisNode, function": function ParenthesisNode_function(node, isConst) {
			return new ParenthesisNode(_derivative(node.content, isConst));
		},
		"FunctionAssignmentNode, function": function FunctionAssignmentNode_function(node, isConst) {
			if (isConst(node)) return createConstantNode(0);
			return _derivative(node.expr, isConst);
		},
		"FunctionNode, function": function FunctionNode_function(node, isConst) {
			if (isConst(node)) return createConstantNode(0);
			var arg0 = node.args[0];
			var arg1;
			var div = false;
			var negative = false;
			var funcDerivative;
			switch (node.name) {
				case "cbrt":
					div = true;
					funcDerivative = new OperatorNode("*", "multiply", [createConstantNode(3), new OperatorNode("^", "pow", [arg0, new OperatorNode("/", "divide", [createConstantNode(2), createConstantNode(3)])])]);
					break;
				case "sqrt":
				case "nthRoot":
					if (node.args.length === 1) {
						div = true;
						funcDerivative = new OperatorNode("*", "multiply", [createConstantNode(2), new FunctionNode("sqrt", [arg0])]);
					} else if (node.args.length === 2) {
						arg1 = new OperatorNode("/", "divide", [createConstantNode(1), node.args[1]]);
						return _derivative(new OperatorNode("^", "pow", [arg0, arg1]), isConst);
					}
					break;
				case "log10": arg1 = createConstantNode(10);
				case "log":
					if (!arg1 && node.args.length === 1) {
						funcDerivative = arg0.clone();
						div = true;
					} else if (node.args.length === 1 && arg1 || node.args.length === 2 && isConst(node.args[1])) {
						funcDerivative = new OperatorNode("*", "multiply", [arg0.clone(), new FunctionNode("log", [arg1 || node.args[1]])]);
						div = true;
					} else if (node.args.length === 2) return _derivative(new OperatorNode("/", "divide", [new FunctionNode("log", [arg0]), new FunctionNode("log", [node.args[1]])]), isConst);
					break;
				case "pow":
					if (node.args.length === 2) return _derivative(new OperatorNode("^", "pow", [arg0, node.args[1]]), isConst);
					break;
				case "exp":
					funcDerivative = new FunctionNode("exp", [arg0.clone()]);
					break;
				case "sin":
					funcDerivative = new FunctionNode("cos", [arg0.clone()]);
					break;
				case "cos":
					funcDerivative = new OperatorNode("-", "unaryMinus", [new FunctionNode("sin", [arg0.clone()])]);
					break;
				case "tan":
					funcDerivative = new OperatorNode("^", "pow", [new FunctionNode("sec", [arg0.clone()]), createConstantNode(2)]);
					break;
				case "sec":
					funcDerivative = new OperatorNode("*", "multiply", [node, new FunctionNode("tan", [arg0.clone()])]);
					break;
				case "csc":
					negative = true;
					funcDerivative = new OperatorNode("*", "multiply", [node, new FunctionNode("cot", [arg0.clone()])]);
					break;
				case "cot":
					negative = true;
					funcDerivative = new OperatorNode("^", "pow", [new FunctionNode("csc", [arg0.clone()]), createConstantNode(2)]);
					break;
				case "asin":
					div = true;
					funcDerivative = new FunctionNode("sqrt", [new OperatorNode("-", "subtract", [createConstantNode(1), new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)])])]);
					break;
				case "acos":
					div = true;
					negative = true;
					funcDerivative = new FunctionNode("sqrt", [new OperatorNode("-", "subtract", [createConstantNode(1), new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)])])]);
					break;
				case "atan":
					div = true;
					funcDerivative = new OperatorNode("+", "add", [new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)]), createConstantNode(1)]);
					break;
				case "asec":
					div = true;
					funcDerivative = new OperatorNode("*", "multiply", [new FunctionNode("abs", [arg0.clone()]), new FunctionNode("sqrt", [new OperatorNode("-", "subtract", [new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)]), createConstantNode(1)])])]);
					break;
				case "acsc":
					div = true;
					negative = true;
					funcDerivative = new OperatorNode("*", "multiply", [new FunctionNode("abs", [arg0.clone()]), new FunctionNode("sqrt", [new OperatorNode("-", "subtract", [new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)]), createConstantNode(1)])])]);
					break;
				case "acot":
					div = true;
					negative = true;
					funcDerivative = new OperatorNode("+", "add", [new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)]), createConstantNode(1)]);
					break;
				case "sinh":
					funcDerivative = new FunctionNode("cosh", [arg0.clone()]);
					break;
				case "cosh":
					funcDerivative = new FunctionNode("sinh", [arg0.clone()]);
					break;
				case "tanh":
					funcDerivative = new OperatorNode("^", "pow", [new FunctionNode("sech", [arg0.clone()]), createConstantNode(2)]);
					break;
				case "sech":
					negative = true;
					funcDerivative = new OperatorNode("*", "multiply", [node, new FunctionNode("tanh", [arg0.clone()])]);
					break;
				case "csch":
					negative = true;
					funcDerivative = new OperatorNode("*", "multiply", [node, new FunctionNode("coth", [arg0.clone()])]);
					break;
				case "coth":
					negative = true;
					funcDerivative = new OperatorNode("^", "pow", [new FunctionNode("csch", [arg0.clone()]), createConstantNode(2)]);
					break;
				case "asinh":
					div = true;
					funcDerivative = new FunctionNode("sqrt", [new OperatorNode("+", "add", [new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)]), createConstantNode(1)])]);
					break;
				case "acosh":
					div = true;
					funcDerivative = new FunctionNode("sqrt", [new OperatorNode("-", "subtract", [new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)]), createConstantNode(1)])]);
					break;
				case "atanh":
					div = true;
					funcDerivative = new OperatorNode("-", "subtract", [createConstantNode(1), new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)])]);
					break;
				case "asech":
					div = true;
					negative = true;
					funcDerivative = new OperatorNode("*", "multiply", [arg0.clone(), new FunctionNode("sqrt", [new OperatorNode("-", "subtract", [createConstantNode(1), new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)])])])]);
					break;
				case "acsch":
					div = true;
					negative = true;
					funcDerivative = new OperatorNode("*", "multiply", [new FunctionNode("abs", [arg0.clone()]), new FunctionNode("sqrt", [new OperatorNode("+", "add", [new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)]), createConstantNode(1)])])]);
					break;
				case "acoth":
					div = true;
					negative = true;
					funcDerivative = new OperatorNode("-", "subtract", [createConstantNode(1), new OperatorNode("^", "pow", [arg0.clone(), createConstantNode(2)])]);
					break;
				case "abs":
					funcDerivative = new OperatorNode("/", "divide", [new FunctionNode(new SymbolNode("abs"), [arg0.clone()]), arg0.clone()]);
					break;
				default: throw new Error("Cannot process function \"" + node.name + "\" in derivative: the function is not supported, undefined, or the number of arguments passed to it are not supported");
			}
			var op, func;
			if (div) {
				op = "/";
				func = "divide";
			} else {
				op = "*";
				func = "multiply";
			}
			var chainDerivative = _derivative(arg0, isConst);
			if (negative) chainDerivative = new OperatorNode("-", "unaryMinus", [chainDerivative]);
			return new OperatorNode(op, func, [chainDerivative, funcDerivative]);
		},
		"OperatorNode, function": function OperatorNode_function(node, isConst) {
			if (isConst(node)) return createConstantNode(0);
			if (node.op === "+") return new OperatorNode(node.op, node.fn, node.args.map(function(arg) {
				return _derivative(arg, isConst);
			}));
			if (node.op === "-") {
				if (node.isUnary()) return new OperatorNode(node.op, node.fn, [_derivative(node.args[0], isConst)]);
				if (node.isBinary()) return new OperatorNode(node.op, node.fn, [_derivative(node.args[0], isConst), _derivative(node.args[1], isConst)]);
			}
			if (node.op === "*") {
				var constantTerms = node.args.filter(function(arg) {
					return isConst(arg);
				});
				if (constantTerms.length > 0) {
					var nonConstantTerms = node.args.filter(function(arg) {
						return !isConst(arg);
					});
					var nonConstantNode = nonConstantTerms.length === 1 ? nonConstantTerms[0] : new OperatorNode("*", "multiply", nonConstantTerms);
					return new OperatorNode("*", "multiply", constantTerms.concat(_derivative(nonConstantNode, isConst)));
				}
				return new OperatorNode("+", "add", node.args.map(function(argOuter) {
					return new OperatorNode("*", "multiply", node.args.map(function(argInner) {
						return argInner === argOuter ? _derivative(argInner, isConst) : argInner.clone();
					}));
				}));
			}
			if (node.op === "/" && node.isBinary()) {
				var arg0 = node.args[0];
				var arg1 = node.args[1];
				if (isConst(arg1)) return new OperatorNode("/", "divide", [_derivative(arg0, isConst), arg1]);
				if (isConst(arg0)) return new OperatorNode("*", "multiply", [new OperatorNode("-", "unaryMinus", [arg0]), new OperatorNode("/", "divide", [_derivative(arg1, isConst), new OperatorNode("^", "pow", [arg1.clone(), createConstantNode(2)])])]);
				return new OperatorNode("/", "divide", [new OperatorNode("-", "subtract", [new OperatorNode("*", "multiply", [_derivative(arg0, isConst), arg1.clone()]), new OperatorNode("*", "multiply", [arg0.clone(), _derivative(arg1, isConst)])]), new OperatorNode("^", "pow", [arg1.clone(), createConstantNode(2)])]);
			}
			if (node.op === "^" && node.isBinary()) {
				var _arg = node.args[0];
				var _arg2 = node.args[1];
				if (isConst(_arg)) {
					if (isConstantNode(_arg) && (isZero(_arg.value) || equal(_arg.value, 1))) return createConstantNode(0);
					return new OperatorNode("*", "multiply", [node, new OperatorNode("*", "multiply", [new FunctionNode("log", [_arg.clone()]), _derivative(_arg2.clone(), isConst)])]);
				}
				if (isConst(_arg2)) {
					if (isConstantNode(_arg2)) {
						if (isZero(_arg2.value)) return createConstantNode(0);
						if (equal(_arg2.value, 1)) return _derivative(_arg, isConst);
					}
					var powMinusOne = new OperatorNode("^", "pow", [_arg.clone(), new OperatorNode("-", "subtract", [_arg2, createConstantNode(1)])]);
					return new OperatorNode("*", "multiply", [_arg2.clone(), new OperatorNode("*", "multiply", [_derivative(_arg, isConst), powMinusOne])]);
				}
				return new OperatorNode("*", "multiply", [new OperatorNode("^", "pow", [_arg.clone(), _arg2.clone()]), new OperatorNode("+", "add", [new OperatorNode("*", "multiply", [_derivative(_arg, isConst), new OperatorNode("/", "divide", [_arg2.clone(), _arg.clone()])]), new OperatorNode("*", "multiply", [_derivative(_arg2, isConst), new FunctionNode("log", [_arg.clone()])])])]);
			}
			throw new Error("Cannot process operator \"" + node.op + "\" in derivative: the operator is not supported, undefined, or the number of arguments passed to it are not supported");
		}
	});
	/**
	* Helper function to create a constant node with a specific type
	* (number, BigNumber, Fraction)
	* @param {number} value
	* @param {string} [valueType]
	* @return {ConstantNode}
	*/
	function createConstantNode(value, valueType) {
		return new ConstantNode(numeric(value, valueType || safeNumberType(String(value), config)));
	}
	return derivative;
});
//#endregion
//#region node_modules/mathjs/lib/esm/function/algebra/rationalize.js
var name$24 = "rationalize";
var createRationalize = /* #__PURE__ */ factory(name$24, [
	"config",
	"typed",
	"equal",
	"isZero",
	"add",
	"subtract",
	"multiply",
	"divide",
	"pow",
	"parse",
	"simplifyConstant",
	"simplifyCore",
	"simplify",
	"?bignumber",
	"?fraction",
	"mathWithTransform",
	"matrix",
	"AccessorNode",
	"ArrayNode",
	"ConstantNode",
	"FunctionNode",
	"IndexNode",
	"ObjectNode",
	"OperatorNode",
	"SymbolNode",
	"ParenthesisNode"
], (_ref) => {
	var { config, typed, equal, isZero, add, subtract, multiply, divide, pow, parse, simplifyConstant, simplifyCore, simplify, fraction, bignumber, mathWithTransform, matrix, AccessorNode, ArrayNode, ConstantNode, FunctionNode, IndexNode, ObjectNode, OperatorNode, SymbolNode, ParenthesisNode } = _ref;
	/**
	* Transform a rationalizable expression in a rational fraction.
	* If rational fraction is one variable polynomial then converts
	* the numerator and denominator in canonical form, with decreasing
	* exponents, returning the coefficients of numerator.
	*
	* Syntax:
	*
	*     math.rationalize(expr)
	*     math.rationalize(expr, detailed)
	*     math.rationalize(expr, scope)
	*     math.rationalize(expr, scope, detailed)
	*
	* Examples:
	*
	*     math.rationalize('sin(x)+y')
	*                   //  Error: There is an unsolved function call
	*     math.rationalize('2x/y - y/(x+1)')
	*                   // (2*x^2-y^2+2*x)/(x*y+y)
	*     math.rationalize('(2x+1)^6')
	*                   // 64*x^6+192*x^5+240*x^4+160*x^3+60*x^2+12*x+1
	*     math.rationalize('2x/( (2x-1) / (3x+2) ) - 5x/ ( (3x+4) / (2x^2-5) ) + 3')
	*                   // -20*x^4+28*x^3+104*x^2+6*x-12)/(6*x^2+5*x-4)
	*     math.rationalize('x/(1-x)/(x-2)/(x-3)/(x-4) + 2x/ ( (1-2x)/(2-3x) )/ ((3-4x)/(4-5x) )') =
	*                   // (-30*x^7+344*x^6-1506*x^5+3200*x^4-3472*x^3+1846*x^2-381*x)/
	*                   //     (-8*x^6+90*x^5-383*x^4+780*x^3-797*x^2+390*x-72)
	*
	*     math.rationalize('x+x+x+y',{y:1}) // 3*x+1
	*     math.rationalize('x+x+x+y',{})    // 3*x+y
	*
	*     const ret = math.rationalize('x+x+x+y',{},true)
	*                   // ret.expression=3*x+y, ret.variables = ["x","y"]
	*     const ret = math.rationalize('-2+5x^2',{},true)
	*                   // ret.expression=5*x^2-2, ret.variables = ["x"], ret.coefficients=[-2,0,5]
	*
	* See also:
	*
	*     simplify
	*
	* @param  {Node|string} expr    The expression to check if is a polynomial expression
	* @param  {Object|boolean}      optional scope of expression or true for already evaluated rational expression at input
	* @param  {Boolean}  detailed   optional True if return an object, false if return expression node (default)
	*
	* @return {Object | Node}    The rational polynomial of `expr` or an object
	*            `{expression, numerator, denominator, variables, coefficients}`, where
	*              `expression` is a `Node` with the node simplified expression,
	*              `numerator` is a `Node` with the simplified numerator of expression,
	*              `denominator` is a `Node` or `boolean` with the simplified denominator or `false` (if there is no denominator),
	*              `variables` is an array with variable names,
	*              and `coefficients` is an array with coefficients of numerator sorted by increased exponent
	*           {Expression Node}  node simplified expression
	*
	*/
	function _rationalize(expr) {
		var scope = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		var detailed = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
		var setRules = rulesRationalize();
		var polyRet = polynomial(expr, scope, true, setRules.firstRules);
		var nVars = polyRet.variables.length;
		var noExactFractions = { exactFractions: false };
		var withExactFractions = { exactFractions: true };
		expr = polyRet.expression;
		if (nVars >= 1) {
			expr = expandPower(expr);
			var sBefore;
			var rules;
			var eDistrDiv = true;
			var redoInic = false;
			expr = simplify(expr, setRules.firstRules, {}, noExactFractions);
			var s;
			while (true) {
				rules = eDistrDiv ? setRules.distrDivRules : setRules.sucDivRules;
				expr = simplify(expr, rules, {}, withExactFractions);
				eDistrDiv = !eDistrDiv;
				s = expr.toString();
				if (s === sBefore) break;
				redoInic = true;
				sBefore = s;
			}
			if (redoInic) expr = simplify(expr, setRules.firstRulesAgain, {}, noExactFractions);
			expr = simplify(expr, setRules.finalRules, {}, noExactFractions);
		}
		var coefficients = [];
		var retRationalize = {};
		if (expr.type === "OperatorNode" && expr.isBinary() && expr.op === "/") {
			if (nVars === 1) {
				expr.args[0] = polyToCanonical(expr.args[0], coefficients);
				expr.args[1] = polyToCanonical(expr.args[1]);
			}
			if (detailed) {
				retRationalize.numerator = expr.args[0];
				retRationalize.denominator = expr.args[1];
			}
		} else {
			if (nVars === 1) expr = polyToCanonical(expr, coefficients);
			if (detailed) {
				retRationalize.numerator = expr;
				retRationalize.denominator = null;
			}
		}
		if (!detailed) return expr;
		retRationalize.coefficients = coefficients;
		retRationalize.variables = polyRet.variables;
		retRationalize.expression = expr;
		return retRationalize;
	}
	return typed(name$24, {
		Node: _rationalize,
		"Node, boolean": (expr, detailed) => _rationalize(expr, {}, detailed),
		"Node, Object": _rationalize,
		"Node, Object, boolean": _rationalize
	});
	/**
	*  Function to simplify an expression using an optional scope and
	*  return it if the expression is a polynomial expression, i.e.
	*  an expression with one or more variables and the operators
	*  +, -, *, and ^, where the exponent can only be a positive integer.
	*
	* Syntax:
	*
	*     polynomial(expr,scope,extended, rules)
	*
	* @param  {Node | string} expr     The expression to simplify and check if is polynomial expression
	* @param  {object} scope           Optional scope for expression simplification
	* @param  {boolean} extended       Optional. Default is false. When true allows divide operator.
	* @param  {array}  rules           Optional. Default is no rule.
	*
	*
	* @return {Object}
	*            {Object} node:   node simplified expression
	*            {Array}  variables:  variable names
	*/
	function polynomial(expr, scope, extended, rules) {
		var variables = [];
		var node = simplify(expr, rules, scope, { exactFractions: false });
		extended = !!extended;
		var oper = "+-*" + (extended ? "/" : "");
		recPoly(node);
		var retFunc = {};
		retFunc.expression = node;
		retFunc.variables = variables;
		return retFunc;
		/**
		*  Function to simplify an expression using an optional scope and
		*  return it if the expression is a polynomial expression, i.e.
		*  an expression with one or more variables and the operators
		*  +, -, *, and ^, where the exponent can only be a positive integer.
		*
		* Syntax:
		*
		*     recPoly(node)
		*
		*
		* @param  {Node} node               The current sub tree expression in recursion
		*
		* @return                           nothing, throw an exception if error
		*/
		function recPoly(node) {
			var tp = node.type;
			if (tp === "FunctionNode") throw new Error("There is an unsolved function call");
			else if (tp === "OperatorNode") {
				if (node.op === "^") {
					if (node.args[1].type !== "ConstantNode" || !isInteger(parseFloat(node.args[1].value))) throw new Error("There is a non-integer exponent");
					else recPoly(node.args[0]);
				} else {
					if (!oper.includes(node.op)) throw new Error("Operator " + node.op + " invalid in polynomial expression");
					for (var i = 0; i < node.args.length; i++) recPoly(node.args[i]);
				}
			} else if (tp === "SymbolNode") {
				var _name = node.name;
				if (variables.indexOf(_name) === -1) variables.push(_name);
			} else if (tp === "ParenthesisNode") recPoly(node.content);
			else if (tp !== "ConstantNode") throw new Error("type " + tp + " is not allowed in polynomial expression");
		}
	}
	/**
	* Return a rule set to rationalize an polynomial expression in rationalize
	*
	* Syntax:
	*
	*     rulesRationalize()
	*
	* @return {array}        rule set to rationalize an polynomial expression
	*/
	function rulesRationalize() {
		var oldRules = [
			simplifyCore,
			{
				l: "n+n",
				r: "2*n"
			},
			{
				l: "n+-n",
				r: "0"
			},
			simplifyConstant,
			{
				l: "n*(n1^-1)",
				r: "n/n1"
			},
			{
				l: "n*n1^-n2",
				r: "n/n1^n2"
			},
			{
				l: "n1^-1",
				r: "1/n1"
			},
			{
				l: "n*(n1/n2)",
				r: "(n*n1)/n2"
			},
			{
				l: "1*n",
				r: "n"
			}
		];
		var rulesFirst = [
			{
				l: "(-n1)/(-n2)",
				r: "n1/n2"
			},
			{
				l: "(-n1)*(-n2)",
				r: "n1*n2"
			},
			{
				l: "n1--n2",
				r: "n1+n2"
			},
			{
				l: "n1-n2",
				r: "n1+(-n2)"
			},
			{
				l: "(n1+n2)*n3",
				r: "(n1*n3 + n2*n3)"
			},
			{
				l: "n1*(n2+n3)",
				r: "(n1*n2+n1*n3)"
			},
			{
				l: "c1*n + c2*n",
				r: "(c1+c2)*n"
			},
			{
				l: "c1*n + n",
				r: "(c1+1)*n"
			},
			{
				l: "c1*n - c2*n",
				r: "(c1-c2)*n"
			},
			{
				l: "c1*n - n",
				r: "(c1-1)*n"
			},
			{
				l: "v/c",
				r: "(1/c)*v"
			},
			{
				l: "v/-c",
				r: "-(1/c)*v"
			},
			{
				l: "-v*-c",
				r: "c*v"
			},
			{
				l: "-v*c",
				r: "-c*v"
			},
			{
				l: "v*-c",
				r: "-c*v"
			},
			{
				l: "v*c",
				r: "c*v"
			},
			{
				l: "-(-n1*n2)",
				r: "(n1*n2)"
			},
			{
				l: "-(n1*n2)",
				r: "(-n1*n2)"
			},
			{
				l: "-(-n1+n2)",
				r: "(n1-n2)"
			},
			{
				l: "-(n1+n2)",
				r: "(-n1-n2)"
			},
			{
				l: "(n1^n2)^n3",
				r: "(n1^(n2*n3))"
			},
			{
				l: "-(-n1/n2)",
				r: "(n1/n2)"
			},
			{
				l: "-(n1/n2)",
				r: "(-n1/n2)"
			}
		];
		var rulesDistrDiv = [
			{
				l: "(n1/n2 + n3/n4)",
				r: "((n1*n4 + n3*n2)/(n2*n4))"
			},
			{
				l: "(n1/n2 + n3)",
				r: "((n1 + n3*n2)/n2)"
			},
			{
				l: "(n1 + n2/n3)",
				r: "((n1*n3 + n2)/n3)"
			}
		];
		var rulesSucDiv = [{
			l: "(n1/(n2/n3))",
			r: "((n1*n3)/n2)"
		}, {
			l: "(n1/n2/n3)",
			r: "(n1/(n2*n3))"
		}];
		var setRules = {};
		setRules.firstRules = oldRules.concat(rulesFirst, rulesSucDiv);
		setRules.distrDivRules = rulesDistrDiv;
		setRules.sucDivRules = rulesSucDiv;
		setRules.firstRulesAgain = oldRules.concat(rulesFirst);
		setRules.finalRules = [
			simplifyCore,
			{
				l: "n*-n",
				r: "-n^2"
			},
			{
				l: "n*n",
				r: "n^2"
			},
			simplifyConstant,
			{
				l: "n*-n^n1",
				r: "-n^(n1+1)"
			},
			{
				l: "n*n^n1",
				r: "n^(n1+1)"
			},
			{
				l: "n^n1*-n^n2",
				r: "-n^(n1+n2)"
			},
			{
				l: "n^n1*n^n2",
				r: "n^(n1+n2)"
			},
			{
				l: "n^n1*-n",
				r: "-n^(n1+1)"
			},
			{
				l: "n^n1*n",
				r: "n^(n1+1)"
			},
			{
				l: "n^n1/-n",
				r: "-n^(n1-1)"
			},
			{
				l: "n^n1/n",
				r: "n^(n1-1)"
			},
			{
				l: "n/-n^n1",
				r: "-n^(1-n1)"
			},
			{
				l: "n/n^n1",
				r: "n^(1-n1)"
			},
			{
				l: "n^n1/-n^n2",
				r: "n^(n1-n2)"
			},
			{
				l: "n^n1/n^n2",
				r: "n^(n1-n2)"
			},
			{
				l: "n1+(-n2*n3)",
				r: "n1-n2*n3"
			},
			{
				l: "v*(-c)",
				r: "-c*v"
			},
			{
				l: "n1+-n2",
				r: "n1-n2"
			},
			{
				l: "v*c",
				r: "c*v"
			},
			{
				l: "(n1^n2)^n3",
				r: "(n1^(n2*n3))"
			}
		];
		return setRules;
	}
	/**
	*  Expand recursively a tree node for handling with expressions with exponents
	*  (it's not for constants, symbols or functions with exponents)
	*  PS: The other parameters are internal for recursion
	*
	* Syntax:
	*
	*     expandPower(node)
	*
	* @param  {Node} node         Current expression node
	* @param  {node} parent       Parent current node inside the recursion
	* @param  (int}               Parent number of chid inside the rercursion
	*
	* @return {node}        node expression with all powers expanded.
	*/
	function expandPower(node, parent, indParent) {
		var tp = node.type;
		var internal = arguments.length > 1;
		if (tp === "OperatorNode" && node.isBinary()) {
			var does = false;
			var val;
			if (node.op === "^") {
				if ((node.args[0].type === "ParenthesisNode" || node.args[0].type === "OperatorNode") && node.args[1].type === "ConstantNode") {
					val = parseFloat(node.args[1].value);
					does = val >= 2 && isInteger(val);
				}
			}
			if (does) {
				if (val > 2) {
					var nEsqTopo = node.args[0];
					node = new OperatorNode("*", "multiply", [nEsqTopo, new OperatorNode("^", "pow", [node.args[0].cloneDeep(), new ConstantNode(val - 1)])]);
				} else node = new OperatorNode("*", "multiply", [node.args[0], node.args[0].cloneDeep()]);
				if (internal) {
					if (indParent === "content") parent.content = node;
					else parent.args[indParent] = node;
				}
			}
		}
		if (tp === "ParenthesisNode") expandPower(node.content, node, "content");
		else if (tp !== "ConstantNode" && tp !== "SymbolNode") for (var i = 0; i < node.args.length; i++) expandPower(node.args[i], node, i);
		if (!internal) return node;
	}
	/**
	* Auxilary function for rationalize
	* Convert near canonical polynomial in one variable in a canonical polynomial
	* with one term for each exponent in decreasing order
	*
	* Syntax:
	*
	*     polyToCanonical(node [, coefficients])
	*
	* @param  {Node | string} expr       The near canonical polynomial expression to convert in a a canonical polynomial expression
	*
	*        The string or tree expression needs to be at below syntax, with free spaces:
	*         (  (^(-)? | [+-]? )cte (*)? var (^expo)?  | cte )+
	*       Where 'var' is one variable with any valid name
	*             'cte' are real numeric constants with any value. It can be omitted if equal than 1
	*             'expo' are integers greater than 0. It can be omitted if equal than 1.
	*
	* @param  {array}   coefficients             Optional returns coefficients sorted by increased exponent
	*
	*
	* @return {node}        new node tree with one variable polynomial or string error.
	*/
	function polyToCanonical(node, coefficients) {
		if (coefficients === void 0) coefficients = [];
		coefficients[0] = 0;
		var o = {};
		o.cte = 1;
		o.oper = "+";
		o.fire = "";
		var maxExpo = 0;
		var varname = "";
		recurPol(node, null, o);
		maxExpo = coefficients.length - 1;
		var first = true;
		var no;
		for (var i = maxExpo; i >= 0; i--) {
			if (coefficients[i] === 0) continue;
			var n1 = new ConstantNode(first ? coefficients[i] : Math.abs(coefficients[i]));
			var op = coefficients[i] < 0 ? "-" : "+";
			if (i > 0) {
				var n2 = new SymbolNode(varname);
				if (i > 1) {
					var n3 = new ConstantNode(i);
					n2 = new OperatorNode("^", "pow", [n2, n3]);
				}
				if (coefficients[i] === -1 && first) n1 = new OperatorNode("-", "unaryMinus", [n2]);
				else if (Math.abs(coefficients[i]) === 1) n1 = n2;
				else n1 = new OperatorNode("*", "multiply", [n1, n2]);
			}
			if (first) no = n1;
			else if (op === "+") no = new OperatorNode("+", "add", [no, n1]);
			else no = new OperatorNode("-", "subtract", [no, n1]);
			first = false;
		}
		if (first) return new ConstantNode(0);
		else return no;
		/**
		* Recursive auxilary function inside polyToCanonical for
		* converting expression in canonical form
		*
		* Syntax:
		*
		*     recurPol(node, noPai, obj)
		*
		* @param  {Node} node        The current subpolynomial expression
		* @param  {Node | Null}  noPai   The current parent node
		* @param  {object}    obj        Object with many internal flags
		*
		* @return {}                    No return. If error, throws an exception
		*/
		function recurPol(node, noPai, o) {
			var tp = node.type;
			if (tp === "FunctionNode") throw new Error("There is an unsolved function call");
			else if (tp === "OperatorNode") {
				if (!"+-*^".includes(node.op)) throw new Error("Operator " + node.op + " invalid");
				if (noPai !== null) {
					if ((node.fn === "unaryMinus" || node.fn === "pow") && noPai.fn !== "add" && noPai.fn !== "subtract" && noPai.fn !== "multiply") throw new Error("Invalid " + node.op + " placing");
					if ((node.fn === "subtract" || node.fn === "add" || node.fn === "multiply") && noPai.fn !== "add" && noPai.fn !== "subtract") throw new Error("Invalid " + node.op + " placing");
					if ((node.fn === "subtract" || node.fn === "add" || node.fn === "unaryMinus") && o.noFil !== 0) throw new Error("Invalid " + node.op + " placing");
				}
				if (node.op === "^" || node.op === "*") o.fire = node.op;
				for (var _i = 0; _i < node.args.length; _i++) {
					if (node.fn === "unaryMinus") o.oper = "-";
					if (node.op === "+" || node.fn === "subtract") {
						o.fire = "";
						o.cte = 1;
						o.oper = _i === 0 ? "+" : node.op;
					}
					o.noFil = _i;
					recurPol(node.args[_i], node, o);
				}
			} else if (tp === "SymbolNode") {
				if (node.name !== varname && varname !== "") throw new Error("There is more than one variable");
				varname = node.name;
				if (noPai === null) {
					coefficients[1] = 1;
					return;
				}
				if (noPai.op === "^" && o.noFil !== 0) throw new Error("In power the variable should be the first parameter");
				if (noPai.op === "*" && o.noFil !== 1) throw new Error("In multiply the variable should be the second parameter");
				if (o.fire === "" || o.fire === "*") {
					if (maxExpo < 1) coefficients[1] = 0;
					coefficients[1] += o.cte * (o.oper === "+" ? 1 : -1);
					maxExpo = Math.max(1, maxExpo);
				}
			} else if (tp === "ConstantNode") {
				var valor = parseFloat(node.value);
				if (noPai === null) {
					coefficients[0] = valor;
					return;
				}
				if (noPai.op === "^") {
					if (o.noFil !== 1) throw new Error("Constant cannot be powered");
					if (!isInteger(valor) || valor <= 0) throw new Error("Non-integer exponent is not allowed");
					for (var _i2 = maxExpo + 1; _i2 < valor; _i2++) coefficients[_i2] = 0;
					if (valor > maxExpo) coefficients[valor] = 0;
					coefficients[valor] += o.cte * (o.oper === "+" ? 1 : -1);
					maxExpo = Math.max(valor, maxExpo);
					return;
				}
				o.cte = valor;
				if (o.fire === "") coefficients[0] += o.cte * (o.oper === "+" ? 1 : -1);
			} else throw new Error("Type " + tp + " is not allowed");
		}
	}
});
//#endregion
//#region node_modules/mathjs/lib/esm/error/IndexError.js
/**
* Create a range error with the message:
*     'Index out of range (index < min)'
*     'Index out of range (index < max)'
*
* @param {number} index     The actual index
* @param {number} [min=0]   Minimum index (included)
* @param {number} [max]     Maximum index (excluded)
* @extends RangeError
*/
function IndexError(index, min, max) {
	if (!(this instanceof IndexError)) throw new SyntaxError("Constructor must be called with the new operator");
	this.index = index;
	if (arguments.length < 3) {
		this.min = 0;
		this.max = min;
	} else {
		this.min = min;
		this.max = max;
	}
	if (this.min !== void 0 && this.index < this.min) this.message = "Index out of range (" + this.index + " < " + this.min + ")";
	else if (this.max !== void 0 && this.index >= this.max) this.message = "Index out of range (" + this.index + " > " + (this.max - 1) + ")";
	else this.message = "Index out of range (" + this.index + ")";
	this.stack = (/* @__PURE__ */ new Error()).stack;
}
IndexError.prototype = /* @__PURE__ */ new RangeError();
IndexError.prototype.constructor = RangeError;
IndexError.prototype.name = "IndexError";
IndexError.prototype.isIndexError = true;
//#endregion
//#region node_modules/mathjs/lib/esm/error/DimensionError.js
/**
* Create a range error with the message:
*     'Dimension mismatch (<actual size> != <expected size>)'
* @param {number | number[]} actual        The actual size
* @param {number | number[]} expected      The expected size
* @param {string} [relation='!=']          Optional relation between actual
*                                          and expected size: '!=', '<', etc.
* @extends RangeError
*/
function DimensionError(actual, expected, relation) {
	if (!(this instanceof DimensionError)) throw new SyntaxError("Constructor must be called with the new operator");
	this.actual = actual;
	this.expected = expected;
	this.relation = relation;
	this.message = "Dimension mismatch (" + (Array.isArray(actual) ? "[" + actual.join(", ") + "]" : actual) + " " + (this.relation || "!=") + " " + (Array.isArray(expected) ? "[" + expected.join(", ") + "]" : expected) + ")";
	this.stack = (/* @__PURE__ */ new Error()).stack;
}
DimensionError.prototype = /* @__PURE__ */ new RangeError();
DimensionError.prototype.constructor = RangeError;
DimensionError.prototype.name = "DimensionError";
DimensionError.prototype.isDimensionError = true;
//#endregion
//#region node_modules/mathjs/lib/esm/utils/array.js
var import_extends = /* @__PURE__ */ __toESM(require_extends(), 1);
/**
* Calculate the size of a multi dimensional array.
* This function checks the size of the first entry, it does not validate
* whether all dimensions match. (use function `validate` for that)
* @param {Array} x
* @return {number[]} size
*/
function arraySize(x) {
	var s = [];
	while (Array.isArray(x)) {
		s.push(x.length);
		x = x[0];
	}
	return s;
}
/**
* A safe map
* @param {Array} array
* @param {function} callback
*/
function map(array, callback) {
	return Array.prototype.map.call(array, callback);
}
/**
* A safe forEach
* @param {Array} array
* @param {function} callback
*/
function forEach(array, callback) {
	Array.prototype.forEach.call(array, callback);
}
/**
* A safe join
* @param {Array} array
* @param {string} separator
*/
function join$1(array, separator) {
	return Array.prototype.join.call(array, separator);
}
/**
* Recursively maps over each element of nested array using a provided callback function.
*
* @param {Array} array - The array to be mapped.
* @param {Function} callback - The function to execute on each element, taking three arguments:
*   - `value` (any): The current element being processed in the array.
*   - `index` (Array<number>): The index of the current element being processed in the array.
*   - `array` (Array): The array `deepMap` was called upon.
* @param {boolean} [skipIndex=false] - If true, the callback function is called with only the value.
* @returns {Array} A new array with each element being the result of the callback function.
*/
function deepMap$1(array, callback) {
	var skipIndex = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
	if (array.length === 0) return [];
	if (skipIndex) return recursiveMap(array);
	var index = [];
	return recursiveMapWithIndex(array, 0);
	function recursiveMapWithIndex(value, depth) {
		if (Array.isArray(value)) {
			var N = value.length;
			var result = Array(N);
			for (var i = 0; i < N; i++) {
				index[depth] = i;
				result[i] = recursiveMapWithIndex(value[i], depth + 1);
			}
			return result;
		} else return callback(value, index.slice(0, depth), array);
	}
	function recursiveMap(value) {
		if (Array.isArray(value)) {
			var N = value.length;
			var result = Array(N);
			for (var i = 0; i < N; i++) result[i] = recursiveMap(value[i]);
			return result;
		} else return callback(value);
	}
}
//#endregion
//#region node_modules/mathjs/lib/esm/utils/collection.js
/**
* Execute the callback function element wise for each element in array and any
* nested array
* Returns an array with the results
* @param {Array | Matrix} array
* @param {Function} callback   The callback is called with two parameters:
*                              value1 and value2, which contain the current
*                              element of both arrays.
* @param {boolean} [skipZeros] Invoke callback function for non-zero values only.
*
* @return {Array | Matrix} res
*/
function deepMap(array, callback, skipZeros) {
	if (!skipZeros) {
		if (isMatrix(array)) return array.map((x) => callback(x), false, true);
		else return deepMap$1(array, callback, true);
	}
	var skipZerosCallback = (x) => x === 0 ? x : callback(x);
	if (isMatrix(array)) return array.map((x) => skipZerosCallback(x), false, true);
	else return deepMap$1(array, skipZerosCallback, true);
}
//#endregion
//#region node_modules/mathjs/lib/esm/utils/lruQueue.js
function lruQueue(limit) {
	var size = 0;
	var base = 1;
	var queue = Object.create(null);
	var map = Object.create(null);
	var index = 0;
	var del = function del(id) {
		var oldIndex = map[id];
		if (!oldIndex) return;
		delete queue[oldIndex];
		delete map[id];
		--size;
		if (base !== oldIndex) return;
		if (!size) {
			index = 0;
			base = 1;
			return;
		}
		while (!Object.prototype.hasOwnProperty.call(queue, ++base));
	};
	limit = Math.abs(limit);
	return {
		hit: function hit(id) {
			var oldIndex = map[id];
			var nuIndex = ++index;
			queue[nuIndex] = id;
			map[id] = nuIndex;
			if (!oldIndex) {
				++size;
				if (size <= limit) return void 0;
				id = queue[base];
				del(id);
				return id;
			}
			delete queue[oldIndex];
			if (base !== oldIndex) return void 0;
			while (!Object.prototype.hasOwnProperty.call(queue, ++base));
		},
		delete: del,
		clear: function clear() {
			size = index = 0;
			base = 1;
			queue = Object.create(null);
			map = Object.create(null);
		}
	};
}
//#endregion
//#region node_modules/mathjs/lib/esm/utils/function.js
/**
* Memoize a given function by caching the computed result.
* The cache of a memoized function can be cleared by deleting the `cache`
* property of the function.
*
* @param {function} fn                     The function to be memoized.
*                                          Must be a pure function.
* @param {Object} [options]
* @param {function(args: Array): string} [options.hasher]
*    A custom hash builder. Is JSON.stringify by default.
* @param {number | undefined} [options.limit]
*    Maximum number of values that may be cached. Undefined indicates
*    unlimited (default)
* @return {function}                       Returns the memoized function
*/
function memoize(fn) {
	var { hasher, limit } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	limit = limit == null ? Number.POSITIVE_INFINITY : limit;
	hasher = hasher == null ? JSON.stringify : hasher;
	return function memoize() {
		if (typeof memoize.cache !== "object") memoize.cache = {
			values: /* @__PURE__ */ new Map(),
			lru: lruQueue(limit || Number.POSITIVE_INFINITY)
		};
		var args = [];
		for (var i = 0; i < arguments.length; i++) args[i] = arguments[i];
		var hash = hasher(args);
		if (memoize.cache.values.has(hash)) {
			memoize.cache.lru.hit(hash);
			return memoize.cache.values.get(hash);
		}
		var newVal = fn.apply(fn, args);
		memoize.cache.values.set(hash, newVal);
		memoize.cache.values.delete(memoize.cache.lru.hit(hash));
		return newVal;
	};
}
//#endregion
//#region node_modules/mathjs/lib/esm/utils/bignumber/constants.js
/**
* Calculate BigNumber e
* @param {function} BigNumber   BigNumber constructor
* @returns {BigNumber} Returns e
*/
var createBigNumberE = memoize(function(BigNumber) {
	return new BigNumber(1).exp();
}, { hasher });
memoize(function(BigNumber) {
	return new BigNumber(1).plus(new BigNumber(5).sqrt()).div(2);
}, { hasher });
/**
* Calculate BigNumber pi.
* @param {function} BigNumber   BigNumber constructor
* @returns {BigNumber} Returns pi
*/
var createBigNumberPi = memoize(function(BigNumber) {
	return BigNumber.acos(-1);
}, { hasher });
memoize(function(BigNumber) {
	return createBigNumberPi(BigNumber).times(2);
}, { hasher });
/**
* Create a hash for a BigNumber constructor function. The created has is
* the configured precision
* @param {Array} args         Supposed to contain a single entry with
*                             a BigNumber constructor
* @return {number} precision
* @private
*/
function hasher(args) {
	return args[0].precision;
}
//#endregion
//#region node_modules/mathjs/lib/esm/constants.js
var createPi = /* #__PURE__ */ recreateFactory("pi", ["config", "?BigNumber"], (_ref3) => {
	var { config, BigNumber } = _ref3;
	return config.number === "BigNumber" ? createBigNumberPi(BigNumber) : pi;
});
var createE = /* #__PURE__ */ recreateFactory("e", ["config", "?BigNumber"], (_ref5) => {
	var { config, BigNumber } = _ref5;
	return config.number === "BigNumber" ? createBigNumberE(BigNumber) : e;
});
function recreateFactory(name, dependencies, create) {
	return factory(name, dependencies, create, { recreateOnConfigChange: true });
}
//#endregion
//#region node_modules/mathjs/lib/esm/type/number.js
var name$23 = "number";
var dependencies$21 = ["typed"];
/**
* Separates the radix, integer part, and fractional part of a non decimal number string
* @param {string} input string to parse
* @returns {object} the parts of the string or null if not a valid input
*/
function getNonDecimalNumberParts(input) {
	var nonDecimalWithRadixMatch = input.match(/(0[box])([0-9a-fA-F]*)\.([0-9a-fA-F]*)/);
	if (nonDecimalWithRadixMatch) return {
		input,
		radix: {
			"0b": 2,
			"0o": 8,
			"0x": 16
		}[nonDecimalWithRadixMatch[1]],
		integerPart: nonDecimalWithRadixMatch[2],
		fractionalPart: nonDecimalWithRadixMatch[3]
	};
	else return null;
}
/**
* Makes a number from a radix, and integer part, and a fractional part
* @param {parts} [x] parts of the number string (from getNonDecimalNumberParts)
* @returns {number} the number
*/
function makeNumberFromNonDecimalParts(parts) {
	var n = parseInt(parts.integerPart, parts.radix);
	var f = 0;
	for (var i = 0; i < parts.fractionalPart.length; i++) {
		var digitValue = parseInt(parts.fractionalPart[i], parts.radix);
		f += digitValue / Math.pow(parts.radix, i + 1);
	}
	var result = n + f;
	if (isNaN(result)) throw new SyntaxError("String \"" + parts.input + "\" is not a valid number");
	return result;
}
var createNumber = /* #__PURE__ */ factory(name$23, dependencies$21, (_ref) => {
	var { typed } = _ref;
	/**
	* Create a number or convert a string, boolean, or unit to a number.
	* When value is a matrix, all elements will be converted to number.
	*
	* Syntax:
	*
	*    math.number(value)
	*    math.number(unit, valuelessUnit)
	*
	* Examples:
	*
	*    math.number(2)                         // returns number 2
	*    math.number('7.2')                     // returns number 7.2
	*    math.number(true)                      // returns number 1
	*    math.number([true, false, true, true]) // returns [1, 0, 1, 1]
	*    math.number(math.unit('52cm'), 'm')    // returns 0.52
	*
	* See also:
	*
	*    bignumber, bigint, boolean, numeric, complex, index, matrix, string, unit
	*
	* @param {string | number | BigNumber | Fraction | boolean | Array | Matrix | Unit | null} [value]  Value to be converted
	* @param {Unit | string} [valuelessUnit] A valueless unit, used to convert a unit to a number
	* @return {number | Array | Matrix} The created number
	*/
	var number = typed("number", {
		"": function _() {
			return 0;
		},
		number: function number(x) {
			return x;
		},
		string: function string(x) {
			if (x === "NaN") return NaN;
			var nonDecimalNumberParts = getNonDecimalNumberParts(x);
			if (nonDecimalNumberParts) return makeNumberFromNonDecimalParts(nonDecimalNumberParts);
			var size = 0;
			var wordSizeSuffixMatch = x.match(/(0[box][0-9a-fA-F]*)i([0-9]*)/);
			if (wordSizeSuffixMatch) {
				size = Number(wordSizeSuffixMatch[2]);
				x = wordSizeSuffixMatch[1];
			}
			var num = Number(x);
			if (isNaN(num)) throw new SyntaxError("String \"" + x + "\" is not a valid number");
			if (wordSizeSuffixMatch) {
				if (num > 2 ** size - 1) throw new SyntaxError("String \"".concat(x, "\" is out of range"));
				if (num >= 2 ** (size - 1)) num = num - 2 ** size;
			}
			return num;
		},
		BigNumber: function BigNumber(x) {
			return x.toNumber();
		},
		bigint: function bigint(x) {
			return Number(x);
		},
		Fraction: function Fraction(x) {
			return x.valueOf();
		},
		Unit: typed.referToSelf((self) => (x) => {
			var clone = x.clone();
			clone.value = self(x.value);
			return clone;
		}),
		null: function _null(x) {
			return 0;
		},
		"Unit, string | Unit": function Unit_string__Unit(unit, valuelessUnit) {
			return unit.toNumber(valuelessUnit);
		},
		"Array | Matrix": typed.referToSelf((self) => (x) => deepMap(x, self))
	});
	number.fromJSON = function(json) {
		return parseFloat(json.value);
	};
	return number;
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/keywords.js
var keywords = /* @__PURE__ */ new Set(["end"]);
var createNode = /* #__PURE__ */ factory("Node", ["mathWithTransform"], (_ref) => {
	var { mathWithTransform } = _ref;
	/**
	* Validate the symbol names of a scope.
	* Throws an error when the scope contains an illegal symbol.
	* @param {Object} scope
	*/
	function _validateScope(scope) {
		for (var symbol of [...keywords]) if (scope.has(symbol)) throw new Error("Scope contains an illegal symbol, \"" + symbol + "\" is a reserved keyword");
	}
	class Node {
		get type() {
			return "Node";
		}
		get isNode() {
			return true;
		}
		/**
		* Evaluate the node
		* @param {Object} [scope]  Scope to read/write variables
		* @return {*}              Returns the result
		*/
		evaluate(scope) {
			return this.compile().evaluate(scope);
		}
		/**
		* Compile the node into an optimized, evauatable JavaScript function
		* @return {{evaluate: function([Object])}} object
		*                Returns an object with a function 'evaluate',
		*                which can be invoked as expr.evaluate([scope: Object]),
		*                where scope is an optional object with
		*                variables.
		*/
		compile() {
			var expr = this._compile(mathWithTransform, {});
			var args = {};
			var context = null;
			function evaluate(scope) {
				var s = createMap(scope);
				_validateScope(s);
				return expr(s, args, context);
			}
			return { evaluate };
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			throw new Error("Method _compile must be implemented by type " + this.type);
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			throw new Error("Cannot run forEach on a Node interface");
		}
		/**
		* Create a new Node whose children are the results of calling the
		* provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {OperatorNode} Returns a transformed copy of the node
		*/
		map(callback) {
			throw new Error("Cannot run map on a Node interface");
		}
		/**
		* Validate whether an object is a Node, for use with map
		* @param {Node} node
		* @returns {Node} Returns the input if it's a node, else throws an Error
		* @protected
		*/
		_ifNode(node) {
			if (!isNode(node)) throw new TypeError("Callback function must return a Node");
			return node;
		}
		/**
		* Recursively traverse all nodes in a node tree. Executes given callback for
		* this node and each of its child nodes.
		* @param {function(node: Node, path: string, parent: Node)} callback
		*          A callback called for every node in the node tree.
		*/
		traverse(callback) {
			callback(this, null, null);
			function _traverse(node, callback) {
				node.forEach(function(child, path, parent) {
					callback(child, path, parent);
					_traverse(child, callback);
				});
			}
			_traverse(this, callback);
		}
		/**
		* Recursively transform a node tree via a transform function.
		*
		* For example, to replace all nodes of type SymbolNode having name 'x' with
		* a ConstantNode with value 2:
		*
		*     const res = Node.transform(function (node, path, parent) {
		*       if (node && node.isSymbolNode) && (node.name === 'x')) {
		*         return new ConstantNode(2)
		*       }
		*       else {
		*         return node
		*       }
		*     })
		*
		* @param {function(node: Node, path: string, parent: Node) : Node} callback
		*          A mapping function accepting a node, and returning
		*          a replacement for the node or the original node. The "signature"
		*          of the callback must be:
		*          callback(node: Node, index: string, parent: Node) : Node
		* @return {Node} Returns the original node or its replacement
		*/
		transform(callback) {
			function _transform(child, path, parent) {
				var replacement = callback(child, path, parent);
				if (replacement !== child) return replacement;
				return child.map(_transform);
			}
			return _transform(this, null, null);
		}
		/**
		* Find any node in the node tree matching given filter function. For
		* example, to find all nodes of type SymbolNode having name 'x':
		*
		*     const results = Node.filter(function (node) {
		*       return (node && node.isSymbolNode) && (node.name === 'x')
		*     })
		*
		* @param {function(node: Node, path: string, parent: Node) : Node} callback
		*            A test function returning true when a node matches, and false
		*            otherwise. Function signature:
		*            callback(node: Node, index: string, parent: Node) : boolean
		* @return {Node[]} nodes
		*            An array with nodes matching given filter criteria
		*/
		filter(callback) {
			var nodes = [];
			this.traverse(function(node, path, parent) {
				if (callback(node, path, parent)) nodes.push(node);
			});
			return nodes;
		}
		/**
		* Create a shallow clone of this node
		* @return {Node}
		*/
		clone() {
			throw new Error("Cannot clone a Node interface");
		}
		/**
		* Create a deep clone of this node
		* @return {Node}
		*/
		cloneDeep() {
			return this.map(function(node) {
				return node.cloneDeep();
			});
		}
		/**
		* Deep compare this node with another node.
		* @param {Node} other
		* @return {boolean} Returns true when both nodes are of the same type and
		*                   contain the same values (as do their childs)
		*/
		equals(other) {
			return other ? this.type === other.type && deepStrictEqual(this, other) : false;
		}
		/**
		* Get string representation. (wrapper function)
		*
		* This function can get an object of the following form:
		* {
		*    handler: //This can be a callback function of the form
		*             // "function callback(node, options)"or
		*             // a map that maps function names (used in FunctionNodes)
		*             // to callbacks
		*    parenthesis: "keep" //the parenthesis option (This is optional)
		* }
		*
		* @param {Object} [options]
		* @return {string}
		*/
		toString(options) {
			var customString = this._getCustomString(options);
			if (typeof customString !== "undefined") return customString;
			return this._toString(options);
		}
		/**
		* Internal function to generate the string output.
		* This has to be implemented by every Node
		*
		* @throws {Error}
		*/
		_toString() {
			throw new Error("_toString not implemented for " + this.type);
		}
		/**
		* Get a JSON representation of the node
		* Both .toJSON() and the static .fromJSON(json) should be implemented by all
		* implementations of Node
		* @returns {Object}
		*/
		toJSON() {
			throw new Error("Cannot serialize object: toJSON not implemented by " + this.type);
		}
		/**
		* Get HTML representation. (wrapper function)
		*
		* This function can get an object of the following form:
		* {
		*    handler: //This can be a callback function of the form
		*             // "function callback(node, options)" or
		*             // a map that maps function names (used in FunctionNodes)
		*             // to callbacks
		*    parenthesis: "keep" //the parenthesis option (This is optional)
		* }
		*
		* @param {Object} [options]
		* @return {string}
		*/
		toHTML(options) {
			var customString = this._getCustomString(options);
			if (typeof customString !== "undefined") return customString;
			return this._toHTML(options);
		}
		/**
		* Internal function to generate the HTML output.
		* This has to be implemented by every Node
		*
		* @throws {Error}
		*/
		_toHTML() {
			throw new Error("_toHTML not implemented for " + this.type);
		}
		/**
		* Get LaTeX representation. (wrapper function)
		*
		* This function can get an object of the following form:
		* {
		*    handler: //This can be a callback function of the form
		*             // "function callback(node, options)"or
		*             // a map that maps function names (used in FunctionNodes)
		*             // to callbacks
		*    parenthesis: "keep" //the parenthesis option (This is optional)
		* }
		*
		* @param {Object} [options]
		* @return {string}
		*/
		toTex(options) {
			var customString = this._getCustomString(options);
			if (typeof customString !== "undefined") return customString;
			return this._toTex(options);
		}
		/**
		* Internal function to generate the LaTeX output.
		* This has to be implemented by every Node
		*
		* @param {Object} [options]
		* @throws {Error}
		*/
		_toTex(options) {
			throw new Error("_toTex not implemented for " + this.type);
		}
		/**
		* Helper used by `to...` functions.
		*/
		_getCustomString(options) {
			if (options && typeof options === "object") switch (typeof options.handler) {
				case "object":
				case "undefined": return;
				case "function": return options.handler(this, options);
				default: throw new TypeError("Object or function expected as callback");
			}
		}
		/**
		* Get identifier.
		* @return {string}
		*/
		getIdentifier() {
			return this.type;
		}
		/**
		* Get the content of the current Node.
		* @return {Node} node
		**/
		getContent() {
			return this;
		}
	}
	return Node;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/transform/utils/errorTransform.js
/**
* Transform zero-based indices to one-based indices in errors
* @param {Error} err
* @returns {Error | IndexError} Returns the transformed error
*/
function errorTransform(err) {
	if (err && err.isIndexError) return new IndexError(err.index + 1, err.min + 1, err.max !== void 0 ? err.max + 1 : void 0);
	return err;
}
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/utils/access.js
function accessFactory(_ref) {
	var { subset } = _ref;
	/**
	* Retrieve part of an object:
	*
	* - Retrieve a property from an object
	* - Retrieve a part of a string
	* - Retrieve a matrix subset
	*
	* @param {Object | Array | Matrix | string} object
	* @param {Index} index
	* @return {Object | Array | Matrix | string} Returns the subset
	*/
	return function access(object, index) {
		try {
			if (Array.isArray(object)) return subset(object, index);
			else if (object && typeof object.subset === "function") return object.subset(index);
			else if (typeof object === "string") return subset(object, index);
			else if (typeof object === "object") {
				if (!index.isObjectProperty()) throw new TypeError("Cannot apply a numeric index as object property");
				return getSafeProperty(object, index.getObjectProperty());
			} else throw new TypeError("Cannot apply index: unsupported type of object");
		} catch (err) {
			throw errorTransform(err);
		}
	};
}
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/AccessorNode.js
var name$21 = "AccessorNode";
var createAccessorNode = /* #__PURE__ */ factory(name$21, ["subset", "Node"], (_ref) => {
	var { subset, Node } = _ref;
	var access = accessFactory({ subset });
	/**
	* Are parenthesis needed?
	* @private
	*/
	function needParenthesis(node) {
		return !(isAccessorNode(node) || isArrayNode(node) || isConstantNode(node) || isFunctionNode(node) || isObjectNode(node) || isParenthesisNode(node) || isSymbolNode(node));
	}
	class AccessorNode extends Node {
		/**
		* @constructor AccessorNode
		* @extends {Node}
		* Access an object property or get a matrix subset
		*
		* @param {Node} object                 The object from which to retrieve
		*                                      a property or subset.
		* @param {IndexNode} index             IndexNode containing ranges
		* @param {boolean} [optionalChaining=false]
		*     Optional property, if the accessor was written as optional-chaining
		*     using `a?.b`, or `a?.["b"] with bracket notation.
		*     Forces evaluate to undefined if the given object is undefined or null.
		*/
		constructor(object, index) {
			var optionalChaining = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
			super();
			if (!isNode(object)) throw new TypeError("Node expected for parameter \"object\"");
			if (!isIndexNode(index)) throw new TypeError("IndexNode expected for parameter \"index\"");
			this.object = object;
			this.index = index;
			this.optionalChaining = optionalChaining;
		}
		get name() {
			if (this.index) return this.index.isObjectProperty() ? this.index.getObjectProperty() : "";
			else return this.object.name || "";
		}
		get type() {
			return name$21;
		}
		get isAccessorNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var evalObject = this.object._compile(math, argNames);
			var evalIndex = this.index._compile(math, argNames);
			var optionalChaining = this.optionalChaining;
			var prevOptionalChaining = isAccessorNode(this.object) && this.object.optionalChaining;
			if (this.index.isObjectProperty()) {
				var prop = this.index.getObjectProperty();
				return function evalAccessorNode(scope, args, context) {
					var ctx = context || {};
					var object = evalObject(scope, args, ctx);
					if (optionalChaining && object == null) {
						ctx.optionalShortCircuit = true;
						return;
					}
					if (prevOptionalChaining && ctx !== null && ctx !== void 0 && ctx.optionalShortCircuit) return;
					return getSafeProperty(object, prop);
				};
			} else return function evalAccessorNode(scope, args, context) {
				var ctx = context || {};
				var object = evalObject(scope, args, ctx);
				if (optionalChaining && object == null) {
					ctx.optionalShortCircuit = true;
					return;
				}
				if (prevOptionalChaining && ctx !== null && ctx !== void 0 && ctx.optionalShortCircuit) return;
				return access(object, evalIndex(scope, args, object));
			};
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			callback(this.object, "object", this);
			callback(this.index, "index", this);
		}
		/**
		* Create a new AccessorNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {AccessorNode} Returns a transformed copy of the node
		*/
		map(callback) {
			return new AccessorNode(this._ifNode(callback(this.object, "object", this)), this._ifNode(callback(this.index, "index", this)), this.optionalChaining);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {AccessorNode}
		*/
		clone() {
			return new AccessorNode(this.object, this.index, this.optionalChaining);
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string}
		*/
		_toString(options) {
			var object = this.object.toString(options);
			if (needParenthesis(this.object)) object = "(" + object + ")";
			var optionalChaining = this.optionalChaining ? this.index.dotNotation ? "?" : "?." : "";
			return object + optionalChaining + this.index.toString(options);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string}
		*/
		_toHTML(options) {
			var object = this.object.toHTML(options);
			if (needParenthesis(this.object)) object = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + object + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
			return object + this.index.toHTML(options);
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string}
		*/
		_toTex(options) {
			var object = this.object.toTex(options);
			if (needParenthesis(this.object)) object = "\\left(' + object + '\\right)";
			return object + this.index.toTex(options);
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$21,
				object: this.object,
				index: this.index,
				optionalChaining: this.optionalChaining
			};
		}
		/**
		* Instantiate an AccessorNode from its JSON representation
		* @param {Object} json
		*     An object structured like
		*     `{"mathjs": "AccessorNode", object: ..., index: ...}`,
		*     where mathjs is optional
		* @returns {AccessorNode}
		*/
		static fromJSON(json) {
			return new AccessorNode(json.object, json.index, json.optionalChaining);
		}
	}
	(0, import_defineProperty.default)(AccessorNode, "name", name$21);
	return AccessorNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/ArrayNode.js
var name$20 = "ArrayNode";
var createArrayNode = /* #__PURE__ */ factory(name$20, ["Node"], (_ref) => {
	var { Node } = _ref;
	class ArrayNode extends Node {
		/**
		* @constructor ArrayNode
		* @extends {Node}
		* Holds an 1-dimensional array with items
		* @param {Node[]} [items]   1 dimensional array with items
		*/
		constructor(items) {
			super();
			this.items = items || [];
			if (!Array.isArray(this.items) || !this.items.every(isNode)) throw new TypeError("Array containing Nodes expected");
		}
		get type() {
			return name$20;
		}
		get isArrayNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var evalItems = map(this.items, function(item) {
				return item._compile(math, argNames);
			});
			if (math.config.matrix !== "Array") {
				var matrix = math.matrix;
				return function evalArrayNode(scope, args, context) {
					return matrix(map(evalItems, function(evalItem) {
						return evalItem(scope, args, context);
					}));
				};
			} else return function evalArrayNode(scope, args, context) {
				return map(evalItems, function(evalItem) {
					return evalItem(scope, args, context);
				});
			};
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			for (var i = 0; i < this.items.length; i++) {
				var node = this.items[i];
				callback(node, "items[" + i + "]", this);
			}
		}
		/**
		* Create a new ArrayNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {ArrayNode} Returns a transformed copy of the node
		*/
		map(callback) {
			var items = [];
			for (var i = 0; i < this.items.length; i++) items[i] = this._ifNode(callback(this.items[i], "items[" + i + "]", this));
			return new ArrayNode(items);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {ArrayNode}
		*/
		clone() {
			return new ArrayNode(this.items.slice(0));
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toString(options) {
			return "[" + this.items.map(function(node) {
				return node.toString(options);
			}).join(", ") + "]";
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$20,
				items: this.items
			};
		}
		/**
		* Instantiate an ArrayNode from its JSON representation
		* @param {Object} json  An object structured like
		*                       `{"mathjs": "ArrayNode", items: [...]}`,
		*                       where mathjs is optional
		* @returns {ArrayNode}
		*/
		static fromJSON(json) {
			return new ArrayNode(json.items);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toHTML(options) {
			return "<span class=\"math-parenthesis math-square-parenthesis\">[</span>" + this.items.map(function(node) {
				return node.toHTML(options);
			}).join("<span class=\"math-separator\">,</span>") + "<span class=\"math-parenthesis math-square-parenthesis\">]</span>";
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			function itemsToTex(items, nested) {
				var mixedItems = items.some(isArrayNode) && !items.every(isArrayNode);
				var itemsFormRow = nested || mixedItems;
				var itemSep = itemsFormRow ? "&" : "\\\\";
				var itemsTex = items.map(function(node) {
					if (node.items) return itemsToTex(node.items, !nested);
					else return node.toTex(options);
				}).join(itemSep);
				return mixedItems || !itemsFormRow || itemsFormRow && !nested ? "\\begin{bmatrix}" + itemsTex + "\\end{bmatrix}" : itemsTex;
			}
			return itemsToTex(this.items, false);
		}
	}
	(0, import_defineProperty.default)(ArrayNode, "name", name$20);
	return ArrayNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/utils/assign.js
function assignFactory(_ref) {
	var { subset, matrix } = _ref;
	/**
	* Replace part of an object:
	*
	* - Assign a property to an object
	* - Replace a part of a string
	* - Replace a matrix subset
	*
	* @param {Object | Array | Matrix | string} object
	* @param {Index} index
	* @param {*} value
	* @return {Object | Array | Matrix | string} Returns the original object
	*                                            except in case of a string
	*/
	return function assign(object, index, value) {
		try {
			if (Array.isArray(object)) {
				matrix(object).subset(index, value).valueOf().forEach((item, index) => {
					object[index] = item;
				});
				return object;
			} else if (object && typeof object.subset === "function") return object.subset(index, value);
			else if (typeof object === "string") return subset(object, index, value);
			else if (typeof object === "object") {
				if (!index.isObjectProperty()) throw TypeError("Cannot apply a numeric index as object property");
				setSafeProperty(object, index.getObjectProperty(), value);
				return object;
			} else throw new TypeError("Cannot apply index: unsupported type of object");
		} catch (err) {
			throw errorTransform(err);
		}
	};
}
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/AssignmentNode.js
var name$19 = "AssignmentNode";
var createAssignmentNode = /* #__PURE__ */ factory(name$19, [
	"subset",
	"?matrix",
	"Node"
], (_ref) => {
	var { subset, matrix, Node } = _ref;
	var access = accessFactory({ subset });
	var assign = assignFactory({
		subset,
		matrix
	});
	function needParenthesis(node, parenthesis, implicit) {
		if (!parenthesis) parenthesis = "keep";
		var precedence = getPrecedence(node, parenthesis, implicit);
		var exprPrecedence = getPrecedence(node.value, parenthesis, implicit);
		return parenthesis === "all" || exprPrecedence !== null && exprPrecedence <= precedence;
	}
	class AssignmentNode extends Node {
		/**
		* @constructor AssignmentNode
		* @extends {Node}
		*
		* Define a symbol, like `a=3.2`, update a property like `a.b=3.2`, or
		* replace a subset of a matrix like `A[2,2]=42`.
		*
		* Syntax:
		*
		*     new AssignmentNode(symbol, value)
		*     new AssignmentNode(object, index, value)
		*
		* Usage:
		*
		*    new AssignmentNode(new SymbolNode('a'), new ConstantNode(2))  // a=2
		*    new AssignmentNode(new SymbolNode('a'),
		*                       new IndexNode('b'),
		*                       new ConstantNode(2))   // a.b=2
		*    new AssignmentNode(new SymbolNode('a'),
		*                       new IndexNode(1, 2),
		*                       new ConstantNode(3))  // a[1,2]=3
		*
		* @param {SymbolNode | AccessorNode} object
		*     Object on which to assign a value
		* @param {IndexNode} [index=null]
		*     Index, property name or matrix index. Optional. If not provided
		*     and `object` is a SymbolNode, the property is assigned to the
		*     global scope.
		* @param {Node} value
		*     The value to be assigned
		*/
		constructor(object, index, value) {
			super();
			this.object = object;
			this.index = value ? index : null;
			this.value = value || index;
			if (!isSymbolNode(object) && !isAccessorNode(object)) throw new TypeError("SymbolNode or AccessorNode expected as \"object\"");
			if (isSymbolNode(object) && object.name === "end") throw new Error("Cannot assign to symbol \"end\"");
			if (this.index && !isIndexNode(this.index)) throw new TypeError("IndexNode expected as \"index\"");
			if (!isNode(this.value)) throw new TypeError("Node expected as \"value\"");
		}
		get name() {
			if (this.index) return this.index.isObjectProperty() ? this.index.getObjectProperty() : "";
			else return this.object.name || "";
		}
		get type() {
			return name$19;
		}
		get isAssignmentNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var evalObject = this.object._compile(math, argNames);
			var evalIndex = this.index ? this.index._compile(math, argNames) : null;
			var evalValue = this.value._compile(math, argNames);
			var name = this.object.name;
			if (!this.index) {
				if (!isSymbolNode(this.object)) throw new TypeError("SymbolNode expected as object");
				return function evalAssignmentNode(scope, args, context) {
					var value = evalValue(scope, args, context);
					scope.set(name, value);
					return value;
				};
			} else if (this.index.isObjectProperty()) {
				var prop = this.index.getObjectProperty();
				return function evalAssignmentNode(scope, args, context) {
					var object = evalObject(scope, args, context);
					var value = evalValue(scope, args, context);
					setSafeProperty(object, prop, value);
					return value;
				};
			} else if (isSymbolNode(this.object)) return function evalAssignmentNode(scope, args, context) {
				var childObject = evalObject(scope, args, context);
				var value = evalValue(scope, args, context);
				var index = evalIndex(scope, args, childObject);
				scope.set(name, assign(childObject, index, value));
				return value;
			};
			else {
				var evalParentObject = this.object.object._compile(math, argNames);
				if (this.object.index.isObjectProperty()) {
					var parentProp = this.object.index.getObjectProperty();
					return function evalAssignmentNode(scope, args, context) {
						var parent = evalParentObject(scope, args, context);
						var childObject = getSafeProperty(parent, parentProp);
						var index = evalIndex(scope, args, childObject);
						var value = evalValue(scope, args, context);
						setSafeProperty(parent, parentProp, assign(childObject, index, value));
						return value;
					};
				} else {
					var evalParentIndex = this.object.index._compile(math, argNames);
					return function evalAssignmentNode(scope, args, context) {
						var parent = evalParentObject(scope, args, context);
						var parentIndex = evalParentIndex(scope, args, parent);
						var childObject = access(parent, parentIndex);
						var index = evalIndex(scope, args, childObject);
						var value = evalValue(scope, args, context);
						assign(parent, parentIndex, assign(childObject, index, value));
						return value;
					};
				}
			}
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			callback(this.object, "object", this);
			if (this.index) callback(this.index, "index", this);
			callback(this.value, "value", this);
		}
		/**
		* Create a new AssignmentNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {AssignmentNode} Returns a transformed copy of the node
		*/
		map(callback) {
			var object = this._ifNode(callback(this.object, "object", this));
			var index = this.index ? this._ifNode(callback(this.index, "index", this)) : null;
			var value = this._ifNode(callback(this.value, "value", this));
			return new AssignmentNode(object, index, value);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {AssignmentNode}
		*/
		clone() {
			return new AssignmentNode(this.object, this.index, this.value);
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string}
		*/
		_toString(options) {
			var object = this.object.toString(options);
			var index = this.index ? this.index.toString(options) : "";
			var value = this.value.toString(options);
			if (needParenthesis(this, options && options.parenthesis, options && options.implicit)) value = "(" + value + ")";
			return object + index + " = " + value;
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$19,
				object: this.object,
				index: this.index,
				value: this.value
			};
		}
		/**
		* Instantiate an AssignmentNode from its JSON representation
		* @param {Object} json
		*     An object structured like
		*     `{"mathjs": "AssignmentNode", object: ..., index: ..., value: ...}`,
		*     where mathjs is optional
		* @returns {AssignmentNode}
		*/
		static fromJSON(json) {
			return new AssignmentNode(json.object, json.index, json.value);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string}
		*/
		_toHTML(options) {
			var object = this.object.toHTML(options);
			var index = this.index ? this.index.toHTML(options) : "";
			var value = this.value.toHTML(options);
			if (needParenthesis(this, options && options.parenthesis, options && options.implicit)) value = "<span class=\"math-paranthesis math-round-parenthesis\">(</span>" + value + "<span class=\"math-paranthesis math-round-parenthesis\">)</span>";
			return object + index + "<span class=\"math-operator math-assignment-operator math-variable-assignment-operator math-binary-operator\">=</span>" + value;
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string}
		*/
		_toTex(options) {
			var object = this.object.toTex(options);
			var index = this.index ? this.index.toTex(options) : "";
			var value = this.value.toTex(options);
			if (needParenthesis(this, options && options.parenthesis, options && options.implicit)) value = "\\left(".concat(value, "\\right)");
			return object + index + "=" + value;
		}
	}
	(0, import_defineProperty.default)(AssignmentNode, "name", name$19);
	return AssignmentNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/BlockNode.js
var name$18 = "BlockNode";
var createBlockNode = /* #__PURE__ */ factory(name$18, ["ResultSet", "Node"], (_ref) => {
	var { ResultSet, Node } = _ref;
	class BlockNode extends Node {
		/**
		* @constructor BlockNode
		* @extends {Node}
		* Holds a set with blocks
		* @param {Array.<{node: Node} | {node: Node, visible: boolean}>} blocks
		*            An array with blocks, where a block is constructed as an
		*            Object with properties block, which is a Node, and visible,
		*            which is a boolean. The property visible is optional and
		*            is true by default
		*/
		constructor(blocks) {
			super();
			if (!Array.isArray(blocks)) throw new Error("Array expected");
			this.blocks = blocks.map(function(block) {
				var node = block && block.node;
				var visible = block && block.visible !== void 0 ? block.visible : true;
				if (!isNode(node)) throw new TypeError("Property \"node\" must be a Node");
				if (typeof visible !== "boolean") throw new TypeError("Property \"visible\" must be a boolean");
				return {
					node,
					visible
				};
			});
		}
		get type() {
			return name$18;
		}
		get isBlockNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var evalBlocks = map(this.blocks, function(block) {
				return {
					evaluate: block.node._compile(math, argNames),
					visible: block.visible
				};
			});
			return function evalBlockNodes(scope, args, context) {
				var results = [];
				forEach(evalBlocks, function evalBlockNode(block) {
					var result = block.evaluate(scope, args, context);
					if (block.visible) results.push(result);
				});
				return new ResultSet(results);
			};
		}
		/**
		* Execute a callback for each of the child blocks of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			for (var i = 0; i < this.blocks.length; i++) callback(this.blocks[i].node, "blocks[" + i + "].node", this);
		}
		/**
		* Create a new BlockNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {BlockNode} Returns a transformed copy of the node
		*/
		map(callback) {
			var blocks = [];
			for (var i = 0; i < this.blocks.length; i++) {
				var block = this.blocks[i];
				var node = this._ifNode(callback(block.node, "blocks[" + i + "].node", this));
				blocks[i] = {
					node,
					visible: block.visible
				};
			}
			return new BlockNode(blocks);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {BlockNode}
		*/
		clone() {
			var blocks = this.blocks.map(function(block) {
				return {
					node: block.node,
					visible: block.visible
				};
			});
			return new BlockNode(blocks);
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toString(options) {
			return this.blocks.map(function(param) {
				return param.node.toString(options) + (param.visible ? "" : ";");
			}).join("\n");
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$18,
				blocks: this.blocks
			};
		}
		/**
		* Instantiate an BlockNode from its JSON representation
		* @param {Object} json
		*     An object structured like
		*     `{"mathjs": "BlockNode", blocks: [{node: ..., visible: false}, ...]}`,
		*     where mathjs is optional
		* @returns {BlockNode}
		*/
		static fromJSON(json) {
			return new BlockNode(json.blocks);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toHTML(options) {
			return this.blocks.map(function(param) {
				return param.node.toHTML(options) + (param.visible ? "" : "<span class=\"math-separator\">;</span>");
			}).join("<span class=\"math-separator\"><br /></span>");
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			return this.blocks.map(function(param) {
				return param.node.toTex(options) + (param.visible ? "" : ";");
			}).join("\\;\\;\n");
		}
	}
	(0, import_defineProperty.default)(BlockNode, "name", name$18);
	return BlockNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/ConditionalNode.js
var name$17 = "ConditionalNode";
var createConditionalNode = /* #__PURE__ */ factory(name$17, ["Node"], (_ref) => {
	var { Node } = _ref;
	/**
	* Test whether a condition is met
	* @param {*} condition
	* @returns {boolean} true if condition is true or non-zero, else false
	*/
	function testCondition(condition) {
		if (typeof condition === "number" || typeof condition === "boolean" || typeof condition === "string") return !!condition;
		if (condition) {
			if (isBigNumber(condition)) return !condition.isZero();
			if (isComplex(condition)) return !!(condition.re || condition.im);
			if (isUnit(condition)) return !!condition.value;
		}
		if (condition === null || condition === void 0) return false;
		throw new TypeError("Unsupported type of condition \"" + typeOf(condition) + "\"");
	}
	class ConditionalNode extends Node {
		/**
		* A lazy evaluating conditional operator: 'condition ? trueExpr : falseExpr'
		*
		* @param {Node} condition   Condition, must result in a boolean
		* @param {Node} trueExpr    Expression evaluated when condition is true
		* @param {Node} falseExpr   Expression evaluated when condition is true
		*
		* @constructor ConditionalNode
		* @extends {Node}
		*/
		constructor(condition, trueExpr, falseExpr) {
			super();
			if (!isNode(condition)) throw new TypeError("Parameter condition must be a Node");
			if (!isNode(trueExpr)) throw new TypeError("Parameter trueExpr must be a Node");
			if (!isNode(falseExpr)) throw new TypeError("Parameter falseExpr must be a Node");
			this.condition = condition;
			this.trueExpr = trueExpr;
			this.falseExpr = falseExpr;
		}
		get type() {
			return name$17;
		}
		get isConditionalNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var evalCondition = this.condition._compile(math, argNames);
			var evalTrueExpr = this.trueExpr._compile(math, argNames);
			var evalFalseExpr = this.falseExpr._compile(math, argNames);
			return function evalConditionalNode(scope, args, context) {
				return testCondition(evalCondition(scope, args, context)) ? evalTrueExpr(scope, args, context) : evalFalseExpr(scope, args, context);
			};
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			callback(this.condition, "condition", this);
			callback(this.trueExpr, "trueExpr", this);
			callback(this.falseExpr, "falseExpr", this);
		}
		/**
		* Create a new ConditionalNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {ConditionalNode} Returns a transformed copy of the node
		*/
		map(callback) {
			return new ConditionalNode(this._ifNode(callback(this.condition, "condition", this)), this._ifNode(callback(this.trueExpr, "trueExpr", this)), this._ifNode(callback(this.falseExpr, "falseExpr", this)));
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {ConditionalNode}
		*/
		clone() {
			return new ConditionalNode(this.condition, this.trueExpr, this.falseExpr);
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string} str
		*/
		_toString(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var precedence = getPrecedence(this, parenthesis, options && options.implicit);
			var condition = this.condition.toString(options);
			var conditionPrecedence = getPrecedence(this.condition, parenthesis, options && options.implicit);
			if (parenthesis === "all" || this.condition.type === "OperatorNode" || conditionPrecedence !== null && conditionPrecedence <= precedence) condition = "(" + condition + ")";
			var trueExpr = this.trueExpr.toString(options);
			var truePrecedence = getPrecedence(this.trueExpr, parenthesis, options && options.implicit);
			if (parenthesis === "all" || this.trueExpr.type === "OperatorNode" || truePrecedence !== null && truePrecedence <= precedence) trueExpr = "(" + trueExpr + ")";
			var falseExpr = this.falseExpr.toString(options);
			var falsePrecedence = getPrecedence(this.falseExpr, parenthesis, options && options.implicit);
			if (parenthesis === "all" || this.falseExpr.type === "OperatorNode" || falsePrecedence !== null && falsePrecedence <= precedence) falseExpr = "(" + falseExpr + ")";
			return condition + " ? " + trueExpr + " : " + falseExpr;
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$17,
				condition: this.condition,
				trueExpr: this.trueExpr,
				falseExpr: this.falseExpr
			};
		}
		/**
		* Instantiate an ConditionalNode from its JSON representation
		* @param {Object} json
		*     An object structured like
		*     ```
		*     {"mathjs": "ConditionalNode",
		*      "condition": ...,
		*      "trueExpr": ...,
		*      "falseExpr": ...}
		*     ```
		*     where mathjs is optional
		* @returns {ConditionalNode}
		*/
		static fromJSON(json) {
			return new ConditionalNode(json.condition, json.trueExpr, json.falseExpr);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		*/
		_toHTML(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var precedence = getPrecedence(this, parenthesis, options && options.implicit);
			var condition = this.condition.toHTML(options);
			var conditionPrecedence = getPrecedence(this.condition, parenthesis, options && options.implicit);
			if (parenthesis === "all" || this.condition.type === "OperatorNode" || conditionPrecedence !== null && conditionPrecedence <= precedence) condition = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + condition + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
			var trueExpr = this.trueExpr.toHTML(options);
			var truePrecedence = getPrecedence(this.trueExpr, parenthesis, options && options.implicit);
			if (parenthesis === "all" || this.trueExpr.type === "OperatorNode" || truePrecedence !== null && truePrecedence <= precedence) trueExpr = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + trueExpr + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
			var falseExpr = this.falseExpr.toHTML(options);
			var falsePrecedence = getPrecedence(this.falseExpr, parenthesis, options && options.implicit);
			if (parenthesis === "all" || this.falseExpr.type === "OperatorNode" || falsePrecedence !== null && falsePrecedence <= precedence) falseExpr = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + falseExpr + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
			return condition + "<span class=\"math-operator math-conditional-operator\">?</span>" + trueExpr + "<span class=\"math-operator math-conditional-operator\">:</span>" + falseExpr;
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			return "\\begin{cases} {" + this.trueExpr.toTex(options) + "}, &\\quad{\\text{if }\\;" + this.condition.toTex(options) + "}\\\\{" + this.falseExpr.toTex(options) + "}, &\\quad{\\text{otherwise}}\\end{cases}";
		}
	}
	(0, import_defineProperty.default)(ConditionalNode, "name", name$17);
	return ConditionalNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/utils/latex.js
var import_dist = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _extends = Object.assign || function(target) {
		for (var i = 1; i < arguments.length; i++) {
			var source = arguments[i];
			for (var key in source) if (Object.prototype.hasOwnProperty.call(source, key)) target[key] = source[key];
		}
		return target;
	};
	var defaultEscapes = {
		"{": "\\{",
		"}": "\\}",
		"\\": "\\textbackslash{}",
		"#": "\\#",
		$: "\\$",
		"%": "\\%",
		"&": "\\&",
		"^": "\\textasciicircum{}",
		_: "\\_",
		"~": "\\textasciitilde{}"
	};
	var formatEscapes = {
		"–": "\\--",
		"—": "\\---",
		" ": "~",
		"	": "\\qquad{}",
		"\r\n": "\\newline{}",
		"\n": "\\newline{}"
	};
	var defaultEscapeMapFn = function defaultEscapeMapFn(defaultEscapes, formatEscapes) {
		return _extends({}, defaultEscapes, formatEscapes);
	};
	/**
	* Escape a string to be used in LaTeX documents.
	* @param {string} str the string to be escaped.
	* @param {boolean} params.preserveFormatting whether formatting escapes should
	*  be performed (default: false).
	* @param {function} params.escapeMapFn the function to modify the escape maps.
	* @return {string} the escaped string, ready to be used in LaTeX.
	*/
	module.exports = function(str) {
		var _ref = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, _ref$preserveFormatti = _ref.preserveFormatting, preserveFormatting = _ref$preserveFormatti === void 0 ? false : _ref$preserveFormatti, _ref$escapeMapFn = _ref.escapeMapFn, escapeMapFn = _ref$escapeMapFn === void 0 ? defaultEscapeMapFn : _ref$escapeMapFn;
		var runningStr = String(str);
		var result = "";
		var escapes = escapeMapFn(_extends({}, defaultEscapes), preserveFormatting ? _extends({}, formatEscapes) : {});
		var escapeKeys = Object.keys(escapes);
		var _loop = function _loop() {
			var specialCharFound = false;
			escapeKeys.forEach(function(key, index) {
				if (specialCharFound) return;
				if (runningStr.length >= key.length && runningStr.slice(0, key.length) === key) {
					result += escapes[escapeKeys[index]];
					runningStr = runningStr.slice(key.length, runningStr.length);
					specialCharFound = true;
				}
			});
			if (!specialCharFound) {
				result += runningStr.slice(0, 1);
				runningStr = runningStr.slice(1, runningStr.length);
			}
		};
		while (runningStr) _loop();
		return result;
	};
})))(), 1);
var latexSymbols = {
	Alpha: "A",
	alpha: "\\alpha",
	Beta: "B",
	beta: "\\beta",
	Gamma: "\\Gamma",
	gamma: "\\gamma",
	Delta: "\\Delta",
	delta: "\\delta",
	Epsilon: "E",
	epsilon: "\\epsilon",
	varepsilon: "\\varepsilon",
	Zeta: "Z",
	zeta: "\\zeta",
	Eta: "H",
	eta: "\\eta",
	Theta: "\\Theta",
	theta: "\\theta",
	vartheta: "\\vartheta",
	Iota: "I",
	iota: "\\iota",
	Kappa: "K",
	kappa: "\\kappa",
	varkappa: "\\varkappa",
	Lambda: "\\Lambda",
	lambda: "\\lambda",
	Mu: "M",
	mu: "\\mu",
	Nu: "N",
	nu: "\\nu",
	Xi: "\\Xi",
	xi: "\\xi",
	Omicron: "O",
	omicron: "o",
	Pi: "\\Pi",
	pi: "\\pi",
	varpi: "\\varpi",
	Rho: "P",
	rho: "\\rho",
	varrho: "\\varrho",
	Sigma: "\\Sigma",
	sigma: "\\sigma",
	varsigma: "\\varsigma",
	Tau: "T",
	tau: "\\tau",
	Upsilon: "\\Upsilon",
	upsilon: "\\upsilon",
	Phi: "\\Phi",
	phi: "\\phi",
	varphi: "\\varphi",
	Chi: "X",
	chi: "\\chi",
	Psi: "\\Psi",
	psi: "\\psi",
	Omega: "\\Omega",
	omega: "\\omega",
	true: "\\mathrm{True}",
	false: "\\mathrm{False}",
	i: "i",
	inf: "\\infty",
	Inf: "\\infty",
	infinity: "\\infty",
	Infinity: "\\infty",
	oo: "\\infty",
	lim: "\\lim",
	undefined: "\\mathbf{?}"
};
var latexOperators = {
	transpose: "^\\top",
	ctranspose: "^H",
	factorial: "!",
	pow: "^",
	dotPow: ".^\\wedge",
	unaryPlus: "+",
	unaryMinus: "-",
	bitNot: "\\~",
	not: "\\neg",
	multiply: "\\cdot",
	divide: "\\frac",
	dotMultiply: ".\\cdot",
	dotDivide: ".:",
	mod: "\\mod",
	add: "+",
	subtract: "-",
	to: "\\rightarrow",
	leftShift: "<<",
	rightArithShift: ">>",
	rightLogShift: ">>>",
	equal: "=",
	unequal: "\\neq",
	smaller: "<",
	larger: ">",
	smallerEq: "\\leq",
	largerEq: "\\geq",
	bitAnd: "\\&",
	bitXor: "\\underline{|}",
	bitOr: "|",
	and: "\\wedge",
	xor: "\\veebar",
	or: "\\vee"
};
var latexFunctions = {
	abs: { 1: "\\left|${args[0]}\\right|" },
	add: { 2: "\\left(${args[0]}".concat(latexOperators.add, "${args[1]}\\right)") },
	cbrt: { 1: "\\sqrt[3]{${args[0]}}" },
	ceil: { 1: "\\left\\lceil${args[0]}\\right\\rceil" },
	cube: { 1: "\\left(${args[0]}\\right)^3" },
	divide: { 2: "\\frac{${args[0]}}{${args[1]}}" },
	dotDivide: { 2: "\\left(${args[0]}".concat(latexOperators.dotDivide, "${args[1]}\\right)") },
	dotMultiply: { 2: "\\left(${args[0]}".concat(latexOperators.dotMultiply, "${args[1]}\\right)") },
	dotPow: { 2: "\\left(${args[0]}".concat(latexOperators.dotPow, "${args[1]}\\right)") },
	exp: { 1: "\\exp\\left(${args[0]}\\right)" },
	expm1: "\\left(e".concat(latexOperators.pow, "{${args[0]}}-1\\right)"),
	fix: { 1: "\\mathrm{${name}}\\left(${args[0]}\\right)" },
	floor: { 1: "\\left\\lfloor${args[0]}\\right\\rfloor" },
	fraction: { 2: "\\frac{${args[0]}}{${args[1]}}" },
	gcd: "\\gcd\\left(${args}\\right)",
	hypot: "\\hypot\\left(${args}\\right)",
	log: {
		1: "\\ln\\left(${args[0]}\\right)",
		2: "\\log_{${args[1]}}\\left(${args[0]}\\right)"
	},
	log10: { 1: "\\log_{10}\\left(${args[0]}\\right)" },
	log1p: {
		1: "\\ln\\left(${args[0]}+1\\right)",
		2: "\\log_{${args[1]}}\\left(${args[0]}+1\\right)"
	},
	log2: "\\log_{2}\\left(${args[0]}\\right)",
	mod: { 2: "\\left(${args[0]}".concat(latexOperators.mod, "${args[1]}\\right)") },
	multiply: { 2: "\\left(${args[0]}".concat(latexOperators.multiply, "${args[1]}\\right)") },
	norm: {
		1: "\\left\\|${args[0]}\\right\\|",
		2: void 0
	},
	nthRoot: { 2: "\\sqrt[${args[1]}]{${args[0]}}" },
	nthRoots: { 2: "\\{y : y^${args[1]} = {${args[0]}}\\}" },
	pow: { 2: "\\left(${args[0]}\\right)".concat(latexOperators.pow, "{${args[1]}}") },
	round: {
		1: "\\left\\lfloor${args[0]}\\right\\rceil",
		2: void 0
	},
	sign: { 1: "\\mathrm{${name}}\\left(${args[0]}\\right)" },
	sqrt: { 1: "\\sqrt{${args[0]}}" },
	square: { 1: "\\left(${args[0]}\\right)^2" },
	subtract: { 2: "\\left(${args[0]}".concat(latexOperators.subtract, "${args[1]}\\right)") },
	unaryMinus: { 1: "".concat(latexOperators.unaryMinus, "\\left(${args[0]}\\right)") },
	unaryPlus: { 1: "".concat(latexOperators.unaryPlus, "\\left(${args[0]}\\right)") },
	bitAnd: { 2: "\\left(${args[0]}".concat(latexOperators.bitAnd, "${args[1]}\\right)") },
	bitNot: { 1: latexOperators.bitNot + "\\left(${args[0]}\\right)" },
	bitOr: { 2: "\\left(${args[0]}".concat(latexOperators.bitOr, "${args[1]}\\right)") },
	bitXor: { 2: "\\left(${args[0]}".concat(latexOperators.bitXor, "${args[1]}\\right)") },
	leftShift: { 2: "\\left(${args[0]}".concat(latexOperators.leftShift, "${args[1]}\\right)") },
	rightArithShift: { 2: "\\left(${args[0]}".concat(latexOperators.rightArithShift, "${args[1]}\\right)") },
	rightLogShift: { 2: "\\left(${args[0]}".concat(latexOperators.rightLogShift, "${args[1]}\\right)") },
	bellNumbers: { 1: "\\mathrm{B}_{${args[0]}}" },
	catalan: { 1: "\\mathrm{C}_{${args[0]}}" },
	stirlingS2: { 2: "\\mathrm{S}\\left(${args}\\right)" },
	arg: { 1: "\\arg\\left(${args[0]}\\right)" },
	conj: { 1: "\\left(${args[0]}\\right)^*" },
	im: { 1: "\\Im\\left\\lbrace${args[0]}\\right\\rbrace" },
	re: { 1: "\\Re\\left\\lbrace${args[0]}\\right\\rbrace" },
	and: { 2: "\\left(${args[0]}".concat(latexOperators.and, "${args[1]}\\right)") },
	not: { 1: latexOperators.not + "\\left(${args[0]}\\right)" },
	or: { 2: "\\left(${args[0]}".concat(latexOperators.or, "${args[1]}\\right)") },
	xor: { 2: "\\left(${args[0]}".concat(latexOperators.xor, "${args[1]}\\right)") },
	cross: { 2: "\\left(${args[0]}\\right)\\times\\left(${args[1]}\\right)" },
	ctranspose: { 1: "\\left(${args[0]}\\right)".concat(latexOperators.ctranspose) },
	det: { 1: "\\det\\left(${args[0]}\\right)" },
	dot: { 2: "\\left(${args[0]}\\cdot${args[1]}\\right)" },
	expm: { 1: "\\exp\\left(${args[0]}\\right)" },
	inv: { 1: "\\left(${args[0]}\\right)^{-1}" },
	pinv: { 1: "\\left(${args[0]}\\right)^{+}" },
	sqrtm: { 1: "{${args[0]}}".concat(latexOperators.pow, "{\\frac{1}{2}}") },
	trace: { 1: "\\mathrm{tr}\\left(${args[0]}\\right)" },
	transpose: { 1: "\\left(${args[0]}\\right)".concat(latexOperators.transpose) },
	combinations: { 2: "\\binom{${args[0]}}{${args[1]}}" },
	combinationsWithRep: { 2: "\\left(\\!\\!{\\binom{${args[0]}}{${args[1]}}}\\!\\!\\right)" },
	factorial: { 1: "\\left(${args[0]}\\right)".concat(latexOperators.factorial) },
	gamma: { 1: "\\Gamma\\left(${args[0]}\\right)" },
	lgamma: { 1: "\\ln\\Gamma\\left(${args[0]}\\right)" },
	equal: { 2: "\\left(${args[0]}".concat(latexOperators.equal, "${args[1]}\\right)") },
	larger: { 2: "\\left(${args[0]}".concat(latexOperators.larger, "${args[1]}\\right)") },
	largerEq: { 2: "\\left(${args[0]}".concat(latexOperators.largerEq, "${args[1]}\\right)") },
	smaller: { 2: "\\left(${args[0]}".concat(latexOperators.smaller, "${args[1]}\\right)") },
	smallerEq: { 2: "\\left(${args[0]}".concat(latexOperators.smallerEq, "${args[1]}\\right)") },
	unequal: { 2: "\\left(${args[0]}".concat(latexOperators.unequal, "${args[1]}\\right)") },
	erf: { 1: "erf\\left(${args[0]}\\right)" },
	max: "\\max\\left(${args}\\right)",
	min: "\\min\\left(${args}\\right)",
	variance: "\\mathrm{Var}\\left(${args}\\right)",
	acos: { 1: "\\cos^{-1}\\left(${args[0]}\\right)" },
	acosh: { 1: "\\cosh^{-1}\\left(${args[0]}\\right)" },
	acot: { 1: "\\cot^{-1}\\left(${args[0]}\\right)" },
	acoth: { 1: "\\coth^{-1}\\left(${args[0]}\\right)" },
	acsc: { 1: "\\csc^{-1}\\left(${args[0]}\\right)" },
	acsch: { 1: "\\mathrm{csch}^{-1}\\left(${args[0]}\\right)" },
	asec: { 1: "\\sec^{-1}\\left(${args[0]}\\right)" },
	asech: { 1: "\\mathrm{sech}^{-1}\\left(${args[0]}\\right)" },
	asin: { 1: "\\sin^{-1}\\left(${args[0]}\\right)" },
	asinh: { 1: "\\sinh^{-1}\\left(${args[0]}\\right)" },
	atan: { 1: "\\tan^{-1}\\left(${args[0]}\\right)" },
	atan2: { 2: "\\mathrm{atan2}\\left(${args}\\right)" },
	atanh: { 1: "\\tanh^{-1}\\left(${args[0]}\\right)" },
	cos: { 1: "\\cos\\left(${args[0]}\\right)" },
	cosh: { 1: "\\cosh\\left(${args[0]}\\right)" },
	cot: { 1: "\\cot\\left(${args[0]}\\right)" },
	coth: { 1: "\\coth\\left(${args[0]}\\right)" },
	csc: { 1: "\\csc\\left(${args[0]}\\right)" },
	csch: { 1: "\\mathrm{csch}\\left(${args[0]}\\right)" },
	sec: { 1: "\\sec\\left(${args[0]}\\right)" },
	sech: { 1: "\\mathrm{sech}\\left(${args[0]}\\right)" },
	sin: { 1: "\\sin\\left(${args[0]}\\right)" },
	sinh: { 1: "\\sinh\\left(${args[0]}\\right)" },
	tan: { 1: "\\tan\\left(${args[0]}\\right)" },
	tanh: { 1: "\\tanh\\left(${args[0]}\\right)" },
	to: { 2: "\\left(${args[0]}".concat(latexOperators.to, "${args[1]}\\right)") },
	numeric: function numeric(node, options) {
		return node.args[0].toTex();
	},
	number: {
		0: "0",
		1: "\\left(${args[0]}\\right)",
		2: "\\left(\\left(${args[0]}\\right)${args[1]}\\right)"
	},
	string: {
		0: "\\mathtt{\"\"}",
		1: "\\mathrm{string}\\left(${args[0]}\\right)"
	},
	bignumber: {
		0: "0",
		1: "\\left(${args[0]}\\right)"
	},
	bigint: {
		0: "0",
		1: "\\left(${args[0]}\\right)"
	},
	complex: {
		0: "0",
		1: "\\left(${args[0]}\\right)",
		2: "\\left(\\left(${args[0]}\\right)+".concat(latexSymbols.i, "\\cdot\\left(${args[1]}\\right)\\right)")
	},
	matrix: {
		0: "\\begin{bmatrix}\\end{bmatrix}",
		1: "\\left(${args[0]}\\right)",
		2: "\\left(${args[0]}\\right)"
	},
	sparse: {
		0: "\\begin{bsparse}\\end{bsparse}",
		1: "\\left(${args[0]}\\right)"
	},
	unit: {
		1: "\\left(${args[0]}\\right)",
		2: "\\left(\\left(${args[0]}\\right)${args[1]}\\right)"
	}
};
var defaultTemplate = "\\mathrm{${name}}\\left(${args}\\right)";
var latexUnits = { deg: "^\\circ" };
function escapeLatex(string) {
	return (0, import_dist.default)(string, { preserveFormatting: true });
}
function toSymbol(name, isUnit) {
	isUnit = typeof isUnit === "undefined" ? false : isUnit;
	if (isUnit) {
		if (hasOwnProperty(latexUnits, name)) return latexUnits[name];
		return "\\mathrm{" + escapeLatex(name) + "}";
	}
	if (hasOwnProperty(latexSymbols, name)) return latexSymbols[name];
	return escapeLatex(name);
}
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/ConstantNode.js
var name$16 = "ConstantNode";
var createConstantNode = /* #__PURE__ */ factory(name$16, ["Node", "isBounded"], (_ref) => {
	var { Node, isBounded } = _ref;
	class ConstantNode extends Node {
		/**
		* A ConstantNode holds a constant value like a number or string.
		*
		* Usage:
		*
		*     new ConstantNode(2.3)
		*     new ConstantNode('hello')
		*
		* @param {*} value    Value can be any type (number, BigNumber, bigint, string, ...)
		* @constructor ConstantNode
		* @extends {Node}
		*/
		constructor(value) {
			super();
			this.value = value;
		}
		get type() {
			return name$16;
		}
		get isConstantNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var value = this.value;
			return function evalConstantNode() {
				return value;
			};
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {}
		/**
		* Create a new ConstantNode with children produced by the given callback.
		* Trivial because there are no children.
		* @param {function(child: Node, path: string, parent: Node) : Node} callback
		* @returns {ConstantNode} Returns a clone of the node
		*/
		map(callback) {
			return this.clone();
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {ConstantNode}
		*/
		clone() {
			return new ConstantNode(this.value);
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string} str
		*/
		_toString(options) {
			return format(this.value, options);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		*/
		_toHTML(options) {
			var value = this._toString(options);
			switch (typeOf(this.value)) {
				case "number":
				case "bigint":
				case "BigNumber":
				case "Fraction": return "<span class=\"math-number\">" + value + "</span>";
				case "string": return "<span class=\"math-string\">" + value + "</span>";
				case "boolean": return "<span class=\"math-boolean\">" + value + "</span>";
				case "null": return "<span class=\"math-null-symbol\">" + value + "</span>";
				case "undefined": return "<span class=\"math-undefined\">" + value + "</span>";
				default: return "<span class=\"math-symbol\">" + value + "</span>";
			}
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$16,
				value: this.value
			};
		}
		/**
		* Instantiate a ConstantNode from its JSON representation
		* @param {Object} json  An object structured like
		*                       `{"mathjs": "SymbolNode", value: 2.3}`,
		*                       where mathjs is optional
		* @returns {ConstantNode}
		*/
		static fromJSON(json) {
			return new ConstantNode(json.value);
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			var value = this._toString(options);
			switch (typeOf(this.value)) {
				case "string": return "\\mathtt{" + escapeLatex(value) + "}";
				case "number":
				case "BigNumber":
					if (!isBounded(this.value)) return this.value.valueOf() < 0 ? "-\\infty" : "\\infty";
					var index = value.toLowerCase().indexOf("e");
					if (index !== -1) return value.substring(0, index) + "\\cdot10^{" + value.substring(index + 1) + "}";
					return value;
				case "bigint": return value.toString();
				case "Fraction": return this.value.toLatex();
				default: return value;
			}
		}
	}
	(0, import_defineProperty.default)(ConstantNode, "name", name$16);
	return ConstantNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/FunctionAssignmentNode.js
var name$15 = "FunctionAssignmentNode";
var createFunctionAssignmentNode = /* #__PURE__ */ factory(name$15, ["typed", "Node"], (_ref) => {
	var { typed, Node } = _ref;
	/**
	* Is parenthesis needed?
	* @param {Node} node
	* @param {Object} parenthesis
	* @param {string} implicit
	* @private
	*/
	function needParenthesis(node, parenthesis, implicit) {
		var precedence = getPrecedence(node, parenthesis, implicit);
		var exprPrecedence = getPrecedence(node.expr, parenthesis, implicit);
		return parenthesis === "all" || exprPrecedence !== null && exprPrecedence <= precedence;
	}
	class FunctionAssignmentNode extends Node {
		/**
		* @constructor FunctionAssignmentNode
		* @extends {Node}
		* Function assignment
		*
		* @param {string} name           Function name
		* @param {string[] | Array.<{name: string, type: string}>} params
		*                                Array with function parameter names, or an
		*                                array with objects containing the name
		*                                and type of the parameter
		* @param {Node} expr             The function expression
		*/
		constructor(name, params, expr) {
			super();
			if (typeof name !== "string") throw new TypeError("String expected for parameter \"name\"");
			if (!Array.isArray(params)) throw new TypeError("Array containing strings or objects expected for parameter \"params\"");
			if (!isNode(expr)) throw new TypeError("Node expected for parameter \"expr\"");
			if (keywords.has(name)) throw new Error("Illegal function name, \"" + name + "\" is a reserved keyword");
			var paramNames = /* @__PURE__ */ new Set();
			for (var param of params) {
				var _name = typeof param === "string" ? param : param.name;
				if (paramNames.has(_name)) throw new Error("Duplicate parameter name \"".concat(_name, "\""));
				else paramNames.add(_name);
			}
			this.name = name;
			this.params = params.map(function(param) {
				return param && param.name || param;
			});
			this.types = params.map(function(param) {
				return param && param.type || "any";
			});
			this.expr = expr;
		}
		get type() {
			return name$15;
		}
		get isFunctionAssignmentNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var childArgNames = Object.create(argNames);
			forEach(this.params, function(param) {
				childArgNames[param] = true;
			});
			var expr = this.expr;
			var evalExpr = expr._compile(math, childArgNames);
			var name = this.name;
			var params = this.params;
			var signature = join$1(this.types, ",");
			var syntax = name + "(" + join$1(this.params, ", ") + ")";
			return function evalFunctionAssignmentNode(scope, args, context) {
				var signatures = {};
				signatures[signature] = function() {
					var childArgs = Object.create(args);
					for (var i = 0; i < params.length; i++) childArgs[params[i]] = arguments[i];
					return evalExpr(scope, childArgs, context);
				};
				var fn = typed(name, signatures);
				fn.syntax = syntax;
				fn.expr = expr.toString();
				scope.set(name, fn);
				return fn;
			};
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			callback(this.expr, "expr", this);
		}
		/**
		* Create a new FunctionAssignmentNode whose children are the results of
		* calling the provided callback function for each child of the original
		* node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {FunctionAssignmentNode} Returns a transformed copy of the node
		*/
		map(callback) {
			var expr = this._ifNode(callback(this.expr, "expr", this));
			return new FunctionAssignmentNode(this.name, this.params.slice(0), expr);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {FunctionAssignmentNode}
		*/
		clone() {
			return new FunctionAssignmentNode(this.name, this.params.slice(0), this.expr);
		}
		/**
		* get string representation
		* @param {Object} options
		* @return {string} str
		*/
		_toString(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var expr = this.expr.toString(options);
			if (needParenthesis(this, parenthesis, options && options.implicit)) expr = "(" + expr + ")";
			return this.name + "(" + this.params.join(", ") + ") = " + expr;
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			var types = this.types;
			return {
				mathjs: name$15,
				name: this.name,
				params: this.params.map(function(param, index) {
					return {
						name: param,
						type: types[index]
					};
				}),
				expr: this.expr
			};
		}
		/**
		* Instantiate an FunctionAssignmentNode from its JSON representation
		* @param {Object} json
		*     An object structured like
		*     ```
		*     {"mathjs": "FunctionAssignmentNode",
		*      name: ..., params: ..., expr: ...}
		*     ```
		*     where mathjs is optional
		* @returns {FunctionAssignmentNode}
		*/
		static fromJSON(json) {
			return new FunctionAssignmentNode(json.name, json.params, json.expr);
		}
		/**
		* get HTML representation
		* @param {Object} options
		* @return {string} str
		*/
		_toHTML(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var params = [];
			for (var i = 0; i < this.params.length; i++) params.push("<span class=\"math-symbol math-parameter\">" + escape(this.params[i]) + "</span>");
			var expr = this.expr.toHTML(options);
			if (needParenthesis(this, parenthesis, options && options.implicit)) expr = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + expr + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
			return "<span class=\"math-function\">" + escape(this.name) + "</span><span class=\"math-parenthesis math-round-parenthesis\">(</span>" + params.join("<span class=\"math-separator\">,</span>") + "<span class=\"math-parenthesis math-round-parenthesis\">)</span><span class=\"math-operator math-assignment-operator math-variable-assignment-operator math-binary-operator\">=</span>" + expr;
		}
		/**
		* get LaTeX representation
		* @param {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var expr = this.expr.toTex(options);
			if (needParenthesis(this, parenthesis, options && options.implicit)) expr = "\\left(".concat(expr, "\\right)");
			return "\\mathrm{" + this.name + "}\\left(" + this.params.map(toSymbol).join(",") + "\\right)=" + expr;
		}
	}
	(0, import_defineProperty.default)(FunctionAssignmentNode, "name", name$15);
	return FunctionAssignmentNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/IndexNode.js
var name$14 = "IndexNode";
var createIndexNode = /* #__PURE__ */ factory(name$14, ["Node", "size"], (_ref) => {
	var { Node, size } = _ref;
	class IndexNode extends Node {
		/**
		* @constructor IndexNode
		* @extends Node
		*
		* Describes a subset of a matrix or an object property.
		* Cannot be used on its own, needs to be used within an AccessorNode or
		* AssignmentNode.
		*
		* @param {Node[]} dimensions
		* @param {boolean} [dotNotation=false]
		*     Optional property describing whether this index was written using dot
		*     notation like `a.b`, or using bracket notation like `a["b"]`
		*     (which is the default). This property is used for string conversion.
		*/
		constructor(dimensions, dotNotation) {
			super();
			this.dimensions = dimensions;
			this.dotNotation = dotNotation || false;
			if (!Array.isArray(dimensions) || !dimensions.every(isNode)) throw new TypeError("Array containing Nodes expected for parameter \"dimensions\"");
			if (this.dotNotation && !this.isObjectProperty()) throw new Error("dotNotation only applicable for object properties");
		}
		get type() {
			return name$14;
		}
		get isIndexNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var evalDimensions = map(this.dimensions, function(dimension, i) {
				if (dimension.filter((node) => node.isSymbolNode && node.name === "end").length > 0) {
					var childArgNames = Object.create(argNames);
					childArgNames.end = true;
					var _evalDimension = dimension._compile(math, childArgNames);
					return function evalDimension(scope, args, context) {
						if (!isMatrix(context) && !isArray(context) && !isString(context)) throw new TypeError("Cannot resolve \"end\": context must be a Matrix, Array, or string but is " + typeOf(context));
						var s = size(context);
						var childArgs = Object.create(args);
						childArgs.end = s[i];
						return _evalDimension(scope, childArgs, context);
					};
				} else return dimension._compile(math, argNames);
			});
			var index = getSafeProperty(math, "index");
			return function evalIndexNode(scope, args, context) {
				return index(...map(evalDimensions, function(evalDimension) {
					return evalDimension(scope, args, context);
				}));
			};
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			for (var i = 0; i < this.dimensions.length; i++) callback(this.dimensions[i], "dimensions[" + i + "]", this);
		}
		/**
		* Create a new IndexNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {IndexNode} Returns a transformed copy of the node
		*/
		map(callback) {
			var dimensions = [];
			for (var i = 0; i < this.dimensions.length; i++) dimensions[i] = this._ifNode(callback(this.dimensions[i], "dimensions[" + i + "]", this));
			return new IndexNode(dimensions, this.dotNotation);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {IndexNode}
		*/
		clone() {
			return new IndexNode(this.dimensions.slice(0), this.dotNotation);
		}
		/**
		* Test whether this IndexNode contains a single property name
		* @return {boolean}
		*/
		isObjectProperty() {
			return this.dimensions.length === 1 && isConstantNode(this.dimensions[0]) && typeof this.dimensions[0].value === "string";
		}
		/**
		* Returns the property name if IndexNode contains a property.
		* If not, returns null.
		* @return {string | null}
		*/
		getObjectProperty() {
			return this.isObjectProperty() ? this.dimensions[0].value : null;
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string} str
		*/
		_toString(options) {
			return this.dotNotation ? "." + this.getObjectProperty() : "[" + this.dimensions.join(", ") + "]";
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$14,
				dimensions: this.dimensions,
				dotNotation: this.dotNotation
			};
		}
		/**
		* Instantiate an IndexNode from its JSON representation
		* @param {Object} json
		*     An object structured like
		*     `{"mathjs": "IndexNode", dimensions: [...], dotNotation: false}`,
		*     where mathjs is optional
		* @returns {IndexNode}
		*/
		static fromJSON(json) {
			return new IndexNode(json.dimensions, json.dotNotation);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		*/
		_toHTML(options) {
			var dimensions = [];
			for (var i = 0; i < this.dimensions.length; i++) dimensions[i] = this.dimensions[i].toHTML();
			if (this.dotNotation) return "<span class=\"math-operator math-accessor-operator\">.</span><span class=\"math-symbol math-property\">" + escape(this.getObjectProperty()) + "</span>";
			else return "<span class=\"math-parenthesis math-square-parenthesis\">[</span>" + dimensions.join("<span class=\"math-separator\">,</span>") + "<span class=\"math-parenthesis math-square-parenthesis\">]</span>";
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			var dimensions = this.dimensions.map(function(range) {
				return range.toTex(options);
			});
			return this.dotNotation ? "." + this.getObjectProperty() : "_{" + dimensions.join(",") + "}";
		}
	}
	(0, import_defineProperty.default)(IndexNode, "name", name$14);
	return IndexNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/ObjectNode.js
var name$13 = "ObjectNode";
var createObjectNode = /* #__PURE__ */ factory(name$13, ["Node"], (_ref) => {
	var { Node } = _ref;
	class ObjectNode extends Node {
		/**
		* @constructor ObjectNode
		* @extends {Node}
		* Holds an object with keys/values
		* @param {Object.<string, Node>} [properties]   object with key/value pairs
		*/
		constructor(properties) {
			super();
			this.properties = properties || {};
			if (properties) {
				if (!(typeof properties === "object") || !Object.keys(properties).every(function(key) {
					return isNode(properties[key]);
				})) throw new TypeError("Object containing Nodes expected");
			}
		}
		get type() {
			return name$13;
		}
		get isObjectNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var evalEntries = {};
			for (var key in this.properties) if (hasOwnProperty(this.properties, key)) {
				var stringifiedKey = stringify(key);
				var parsedKey = JSON.parse(stringifiedKey);
				evalEntries[parsedKey] = getSafeProperty(this.properties, key)._compile(math, argNames);
			}
			return function evalObjectNode(scope, args, context) {
				var obj = {};
				for (var _key in evalEntries) if (hasOwnProperty(evalEntries, _key)) obj[_key] = evalEntries[_key](scope, args, context);
				return obj;
			};
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			for (var key in this.properties) if (hasOwnProperty(this.properties, key)) callback(this.properties[key], "properties[" + stringify(key) + "]", this);
		}
		/**
		* Create a new ObjectNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {ObjectNode} Returns a transformed copy of the node
		*/
		map(callback) {
			var properties = {};
			for (var key in this.properties) if (hasOwnProperty(this.properties, key)) properties[key] = this._ifNode(callback(this.properties[key], "properties[" + stringify(key) + "]", this));
			return new ObjectNode(properties);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {ObjectNode}
		*/
		clone() {
			var properties = {};
			for (var key in this.properties) if (hasOwnProperty(this.properties, key)) properties[key] = this.properties[key];
			return new ObjectNode(properties);
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toString(options) {
			var entries = [];
			for (var key in this.properties) if (hasOwnProperty(this.properties, key)) entries.push(stringify(key) + ": " + this.properties[key].toString(options));
			return "{" + entries.join(", ") + "}";
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$13,
				properties: this.properties
			};
		}
		/**
		* Instantiate an OperatorNode from its JSON representation
		* @param {Object} json  An object structured like
		*                       `{"mathjs": "ObjectNode", "properties": {...}}`,
		*                       where mathjs is optional
		* @returns {ObjectNode}
		*/
		static fromJSON(json) {
			return new ObjectNode(json.properties);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toHTML(options) {
			var entries = [];
			for (var key in this.properties) if (hasOwnProperty(this.properties, key)) entries.push("<span class=\"math-symbol math-property\">" + escape(key) + "</span><span class=\"math-operator math-assignment-operator math-property-assignment-operator math-binary-operator\">:</span>" + this.properties[key].toHTML(options));
			return "<span class=\"math-parenthesis math-curly-parenthesis\">{</span>" + entries.join("<span class=\"math-separator\">,</span>") + "<span class=\"math-parenthesis math-curly-parenthesis\">}</span>";
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			var entries = [];
			for (var key in this.properties) if (hasOwnProperty(this.properties, key)) entries.push("\\mathbf{" + key + ":} & " + this.properties[key].toTex(options) + "\\\\");
			return "\\left\\{\\begin{array}{ll}" + entries.join("\n") + "\\end{array}\\right\\}";
		}
	}
	(0, import_defineProperty.default)(ObjectNode, "name", name$13);
	return ObjectNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/utils/scope.js
/**
* Create a new scope which can access the parent scope,
* but does not affect it when written. This is suitable for variable definitions
* within a block node, or function definition.
*
* If parent scope has a createSubScope method, it delegates to that. Otherwise,
* creates an empty map, and copies the parent scope to it, adding in
* the remaining `args`.
*
* @param {Map} parentScope
* @param  {Object} args
* @returns {PartitionedMap}
*/
function createSubScope(parentScope, args) {
	return new PartitionedMap(parentScope, new ObjectWrappingMap(args), new Set(Object.keys(args)));
}
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/OperatorNode.js
var name$12 = "OperatorNode";
var createOperatorNode = /* #__PURE__ */ factory(name$12, ["Node"], (_ref) => {
	var { Node } = _ref;
	/**
	* Returns true if the expression starts with a constant, under
	* the current parenthesization:
	* @param {Node} expression
	* @param {string} parenthesis
	* @return {boolean}
	*/
	function startsWithConstant(expr, parenthesis) {
		var curNode = expr;
		if (parenthesis === "auto") while (isParenthesisNode(curNode)) curNode = curNode.content;
		if (isConstantNode(curNode)) return true;
		if (isOperatorNode(curNode)) return startsWithConstant(curNode.args[0], parenthesis);
		return false;
	}
	/**
	* Calculate which parentheses are necessary. Gets an OperatorNode
	* (which is the root of the tree) and an Array of Nodes
	* (this.args) and returns an array where 'true' means that an argument
	* has to be enclosed in parentheses whereas 'false' means the opposite.
	*
	* @param {OperatorNode} root
	* @param {string} parenthesis
	* @param {Node[]} args
	* @param {boolean} latex
	* @return {boolean[]}
	* @private
	*/
	function calculateNecessaryParentheses(root, parenthesis, implicit, args, latex) {
		var precedence = getPrecedence(root, parenthesis, implicit);
		var associativity = getAssociativity(root, parenthesis);
		if (parenthesis === "all" || args.length > 2 && root.getIdentifier() !== "OperatorNode:add" && root.getIdentifier() !== "OperatorNode:multiply") return args.map(function(arg) {
			switch (arg.getContent().type) {
				case "ArrayNode":
				case "ConstantNode":
				case "SymbolNode":
				case "ParenthesisNode": return false;
				default: return true;
			}
		});
		var result;
		switch (args.length) {
			case 0:
				result = [];
				break;
			case 1:
				var operandPrecedence = getPrecedence(args[0], parenthesis, implicit, root);
				if (latex && operandPrecedence !== null) {
					var operandIdentifier;
					var rootIdentifier;
					if (parenthesis === "keep") {
						operandIdentifier = args[0].getIdentifier();
						rootIdentifier = root.getIdentifier();
					} else {
						operandIdentifier = args[0].getContent().getIdentifier();
						rootIdentifier = root.getContent().getIdentifier();
					}
					if (properties[precedence][rootIdentifier].latexLeftParens === false) {
						result = [false];
						break;
					}
					if (properties[operandPrecedence][operandIdentifier].latexParens === false) {
						result = [false];
						break;
					}
				}
				if (operandPrecedence === null) {
					result = [false];
					break;
				}
				if (operandPrecedence <= precedence) {
					result = [true];
					break;
				}
				result = [false];
				break;
			case 2:
				var lhsParens;
				var lhsPrecedence = getPrecedence(args[0], parenthesis, implicit, root);
				var assocWithLhs = isAssociativeWith(root, args[0], parenthesis);
				if (lhsPrecedence === null) lhsParens = false;
				else if (lhsPrecedence === precedence && associativity === "right" && !assocWithLhs) lhsParens = true;
				else if (lhsPrecedence < precedence) lhsParens = true;
				else lhsParens = false;
				var rhsParens;
				var rhsPrecedence = getPrecedence(args[1], parenthesis, implicit, root);
				var assocWithRhs = isAssociativeWith(root, args[1], parenthesis);
				if (rhsPrecedence === null) rhsParens = false;
				else if (rhsPrecedence === precedence && associativity === "left" && !assocWithRhs) rhsParens = true;
				else if (rhsPrecedence < precedence) rhsParens = true;
				else rhsParens = false;
				if (latex) {
					var _rootIdentifier;
					var lhsIdentifier;
					var rhsIdentifier;
					if (parenthesis === "keep") {
						_rootIdentifier = root.getIdentifier();
						lhsIdentifier = root.args[0].getIdentifier();
						rhsIdentifier = root.args[1].getIdentifier();
					} else {
						_rootIdentifier = root.getContent().getIdentifier();
						lhsIdentifier = root.args[0].getContent().getIdentifier();
						rhsIdentifier = root.args[1].getContent().getIdentifier();
					}
					if (lhsPrecedence !== null) {
						if (properties[precedence][_rootIdentifier].latexLeftParens === false) lhsParens = false;
						if (properties[lhsPrecedence][lhsIdentifier].latexParens === false) lhsParens = false;
					}
					if (rhsPrecedence !== null) {
						if (properties[precedence][_rootIdentifier].latexRightParens === false) rhsParens = false;
						if (properties[rhsPrecedence][rhsIdentifier].latexParens === false) rhsParens = false;
					}
				}
				result = [lhsParens, rhsParens];
				break;
			default: if (root.getIdentifier() === "OperatorNode:add" || root.getIdentifier() === "OperatorNode:multiply") result = args.map(function(arg) {
				var argPrecedence = getPrecedence(arg, parenthesis, implicit, root);
				var assocWithArg = isAssociativeWith(root, arg, parenthesis);
				var argAssociativity = getAssociativity(arg, parenthesis);
				if (argPrecedence === null) return false;
				else if (precedence === argPrecedence && associativity === argAssociativity && !assocWithArg) return true;
				else if (argPrecedence < precedence) return true;
				return false;
			});
		}
		if (args.length >= 2 && root.getIdentifier() === "OperatorNode:multiply" && root.implicit && parenthesis !== "all" && implicit === "hide") {
			for (var i = 1; i < result.length; ++i) if (startsWithConstant(args[i], parenthesis) && !result[i - 1] && (parenthesis !== "keep" || !isParenthesisNode(args[i - 1]))) result[i] = true;
		}
		return result;
	}
	class OperatorNode extends Node {
		/**
		* @constructor OperatorNode
		* @extends {Node}
		* An operator with two arguments, like 2+3
		*
		* @param {string} op           Operator name, for example '+'
		* @param {string} fn           Function name, for example 'add'
		* @param {Node[]} args         Operator arguments
		* @param {boolean} [implicit]  Is this an implicit multiplication?
		* @param {boolean} [isPercentage] Is this an percentage Operation?
		*/
		constructor(op, fn, args, implicit, isPercentage) {
			super();
			if (typeof op !== "string") throw new TypeError("string expected for parameter \"op\"");
			if (typeof fn !== "string") throw new TypeError("string expected for parameter \"fn\"");
			if (!Array.isArray(args) || !args.every(isNode)) throw new TypeError("Array containing Nodes expected for parameter \"args\"");
			this.implicit = implicit === true;
			this.isPercentage = isPercentage === true;
			this.op = op;
			this.fn = fn;
			this.args = args || [];
		}
		get type() {
			return name$12;
		}
		get isOperatorNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			if (typeof this.fn !== "string" || !isSafeMethod(math, this.fn)) {
				if (!math[this.fn]) throw new Error("Function " + this.fn + " missing in provided namespace \"math\"");
				else throw new Error("No access to function \"" + this.fn + "\"");
			}
			var fn = getSafeProperty(math, this.fn);
			var evalArgs = map(this.args, function(arg) {
				return arg._compile(math, argNames);
			});
			if (typeof fn === "function" && fn.rawArgs === true) {
				var rawArgs = this.args;
				return function evalOperatorNode(scope, args, context) {
					return fn(rawArgs, math, createSubScope(scope, args));
				};
			} else if (evalArgs.length === 1) {
				var evalArg0 = evalArgs[0];
				return function evalOperatorNode(scope, args, context) {
					return fn(evalArg0(scope, args, context));
				};
			} else if (evalArgs.length === 2) {
				var _evalArg = evalArgs[0];
				var evalArg1 = evalArgs[1];
				return function evalOperatorNode(scope, args, context) {
					return fn(_evalArg(scope, args, context), evalArg1(scope, args, context));
				};
			} else return function evalOperatorNode(scope, args, context) {
				return fn.apply(null, map(evalArgs, function(evalArg) {
					return evalArg(scope, args, context);
				}));
			};
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			for (var i = 0; i < this.args.length; i++) callback(this.args[i], "args[" + i + "]", this);
		}
		/**
		* Create a new OperatorNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {OperatorNode} Returns a transformed copy of the node
		*/
		map(callback) {
			var args = [];
			for (var i = 0; i < this.args.length; i++) args[i] = this._ifNode(callback(this.args[i], "args[" + i + "]", this));
			return new OperatorNode(this.op, this.fn, args, this.implicit, this.isPercentage);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {OperatorNode}
		*/
		clone() {
			return new OperatorNode(this.op, this.fn, this.args.slice(0), this.implicit, this.isPercentage);
		}
		/**
		* Check whether this is an unary OperatorNode:
		* has exactly one argument, like `-a`.
		* @return {boolean}
		*     Returns true when an unary operator node, false otherwise.
		*/
		isUnary() {
			return this.args.length === 1;
		}
		/**
		* Check whether this is a binary OperatorNode:
		* has exactly two arguments, like `a + b`.
		* @return {boolean}
		*     Returns true when a binary operator node, false otherwise.
		*/
		isBinary() {
			return this.args.length === 2;
		}
		/**
		* Get string representation.
		* @param {Object} options
		* @return {string} str
		*/
		_toString(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var implicit = options && options.implicit ? options.implicit : "hide";
			var args = this.args;
			var parens = calculateNecessaryParentheses(this, parenthesis, implicit, args, false);
			if (args.length === 1) {
				var assoc = getAssociativity(this, parenthesis);
				var operand = args[0].toString(options);
				if (parens[0]) operand = "(" + operand + ")";
				var opIsNamed = /[a-zA-Z]+/.test(this.op);
				if (assoc === "right") return this.op + (opIsNamed ? " " : "") + operand;
				else if (assoc === "left") return operand + (opIsNamed ? " " : "") + this.op;
				return operand + this.op;
			} else if (args.length === 2) {
				var lhs = args[0].toString(options);
				var rhs = args[1].toString(options);
				if (parens[0]) lhs = "(" + lhs + ")";
				if (parens[1]) rhs = "(" + rhs + ")";
				if (this.implicit && this.getIdentifier() === "OperatorNode:multiply" && implicit === "hide") return lhs + " " + rhs;
				return lhs + " " + this.op + " " + rhs;
			} else if (args.length > 2 && (this.getIdentifier() === "OperatorNode:add" || this.getIdentifier() === "OperatorNode:multiply")) {
				var stringifiedArgs = args.map(function(arg, index) {
					arg = arg.toString(options);
					if (parens[index]) arg = "(" + arg + ")";
					return arg;
				});
				if (this.implicit && this.getIdentifier() === "OperatorNode:multiply" && implicit === "hide") return stringifiedArgs.join(" ");
				return stringifiedArgs.join(" " + this.op + " ");
			} else return this.fn + "(" + this.args.join(", ") + ")";
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$12,
				op: this.op,
				fn: this.fn,
				args: this.args,
				implicit: this.implicit,
				isPercentage: this.isPercentage
			};
		}
		/**
		* Instantiate an OperatorNode from its JSON representation
		* @param {Object} json
		*     An object structured like
		*     ```
		*     {"mathjs": "OperatorNode",
		*      "op": "+", "fn": "add", "args": [...],
		*      "implicit": false,
		*      "isPercentage":false}
		*     ```
		*     where mathjs is optional
		* @returns {OperatorNode}
		*/
		static fromJSON(json) {
			return new OperatorNode(json.op, json.fn, json.args, json.implicit, json.isPercentage);
		}
		/**
		* Get HTML representation.
		* @param {Object} options
		* @return {string} str
		*/
		_toHTML(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var implicit = options && options.implicit ? options.implicit : "hide";
			var args = this.args;
			var parens = calculateNecessaryParentheses(this, parenthesis, implicit, args, false);
			if (args.length === 1) {
				var assoc = getAssociativity(this, parenthesis);
				var operand = args[0].toHTML(options);
				if (parens[0]) operand = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + operand + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
				if (assoc === "right") return "<span class=\"math-operator math-unary-operator math-lefthand-unary-operator\">" + escape(this.op) + "</span>" + operand;
				else return operand + "<span class=\"math-operator math-unary-operator math-righthand-unary-operator\">" + escape(this.op) + "</span>";
			} else if (args.length === 2) {
				var lhs = args[0].toHTML(options);
				var rhs = args[1].toHTML(options);
				if (parens[0]) lhs = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + lhs + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
				if (parens[1]) rhs = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + rhs + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
				if (this.implicit && this.getIdentifier() === "OperatorNode:multiply" && implicit === "hide") return lhs + "<span class=\"math-operator math-binary-operator math-implicit-binary-operator\"></span>" + rhs;
				return lhs + "<span class=\"math-operator math-binary-operator math-explicit-binary-operator\">" + escape(this.op) + "</span>" + rhs;
			} else {
				var stringifiedArgs = args.map(function(arg, index) {
					arg = arg.toHTML(options);
					if (parens[index]) arg = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + arg + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
					return arg;
				});
				if (args.length > 2 && (this.getIdentifier() === "OperatorNode:add" || this.getIdentifier() === "OperatorNode:multiply")) {
					if (this.implicit && this.getIdentifier() === "OperatorNode:multiply" && implicit === "hide") return stringifiedArgs.join("<span class=\"math-operator math-binary-operator math-implicit-binary-operator\"></span>");
					return stringifiedArgs.join("<span class=\"math-operator math-binary-operator math-explicit-binary-operator\">" + escape(this.op) + "</span>");
				} else return "<span class=\"math-function\">" + escape(this.fn) + "</span><span class=\"math-paranthesis math-round-parenthesis\">(</span>" + stringifiedArgs.join("<span class=\"math-separator\">,</span>") + "<span class=\"math-paranthesis math-round-parenthesis\">)</span>";
			}
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var implicit = options && options.implicit ? options.implicit : "hide";
			var args = this.args;
			var parens = calculateNecessaryParentheses(this, parenthesis, implicit, args, true);
			var op = latexOperators[this.fn];
			op = typeof op === "undefined" ? this.op : op;
			if (args.length === 1) {
				var assoc = getAssociativity(this, parenthesis);
				var operand = args[0].toTex(options);
				if (parens[0]) operand = "\\left(".concat(operand, "\\right)");
				if (assoc === "right") return op + operand;
				else if (assoc === "left") return operand + op;
				return operand + op;
			} else if (args.length === 2) {
				var lhs = args[0];
				var lhsTex = lhs.toTex(options);
				if (parens[0]) lhsTex = "\\left(".concat(lhsTex, "\\right)");
				var rhsTex = args[1].toTex(options);
				if (parens[1]) rhsTex = "\\left(".concat(rhsTex, "\\right)");
				var lhsIdentifier;
				if (parenthesis === "keep") lhsIdentifier = lhs.getIdentifier();
				else lhsIdentifier = lhs.getContent().getIdentifier();
				switch (this.getIdentifier()) {
					case "OperatorNode:divide": return op + "{" + lhsTex + "}{" + rhsTex + "}";
					case "OperatorNode:pow":
						lhsTex = "{" + lhsTex + "}";
						rhsTex = "{" + rhsTex + "}";
						switch (lhsIdentifier) {
							case "ConditionalNode":
							case "OperatorNode:divide": lhsTex = "\\left(".concat(lhsTex, "\\right)");
						}
						break;
					case "OperatorNode:multiply": if (this.implicit && implicit === "hide") return lhsTex + "~" + rhsTex;
				}
				return lhsTex + op + rhsTex;
			} else if (args.length > 2 && (this.getIdentifier() === "OperatorNode:add" || this.getIdentifier() === "OperatorNode:multiply")) {
				var texifiedArgs = args.map(function(arg, index) {
					arg = arg.toTex(options);
					if (parens[index]) arg = "\\left(".concat(arg, "\\right)");
					return arg;
				});
				if (this.getIdentifier() === "OperatorNode:multiply" && this.implicit && implicit === "hide") return texifiedArgs.join("~");
				return texifiedArgs.join(op);
			} else return "\\mathrm{" + this.fn + "}\\left(" + args.map(function(arg) {
				return arg.toTex(options);
			}).join(",") + "\\right)";
		}
		/**
		* Get identifier.
		* @return {string}
		*/
		getIdentifier() {
			return this.type + ":" + this.fn;
		}
	}
	(0, import_defineProperty.default)(OperatorNode, "name", name$12);
	return OperatorNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/ParenthesisNode.js
var name$11 = "ParenthesisNode";
var createParenthesisNode = /* #__PURE__ */ factory(name$11, ["Node"], (_ref) => {
	var { Node } = _ref;
	class ParenthesisNode extends Node {
		/**
		* @constructor ParenthesisNode
		* @extends {Node}
		* A parenthesis node describes manual parenthesis from the user input
		* @param {Node} content
		* @extends {Node}
		*/
		constructor(content) {
			super();
			if (!isNode(content)) throw new TypeError("Node expected for parameter \"content\"");
			this.content = content;
		}
		get type() {
			return name$11;
		}
		get isParenthesisNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			return this.content._compile(math, argNames);
		}
		/**
		* Get the content of the current Node.
		* @return {Node} content
		* @override
		**/
		getContent() {
			return this.content.getContent();
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			callback(this.content, "content", this);
		}
		/**
		* Create a new ParenthesisNode whose child is the result of calling
		* the provided callback function on the child of this node.
		* @param {function(child: Node, path: string, parent: Node) : Node} callback
		* @returns {ParenthesisNode} Returns a clone of the node
		*/
		map(callback) {
			var content = callback(this.content, "content", this);
			return new ParenthesisNode(content);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {ParenthesisNode}
		*/
		clone() {
			return new ParenthesisNode(this.content);
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toString(options) {
			if (!options || options && !options.parenthesis || options && options.parenthesis === "keep") return "(" + this.content.toString(options) + ")";
			return this.content.toString(options);
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$11,
				content: this.content
			};
		}
		/**
		* Instantiate an ParenthesisNode from its JSON representation
		* @param {Object} json  An object structured like
		*                       `{"mathjs": "ParenthesisNode", "content": ...}`,
		*                       where mathjs is optional
		* @returns {ParenthesisNode}
		*/
		static fromJSON(json) {
			return new ParenthesisNode(json.content);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toHTML(options) {
			if (!options || options && !options.parenthesis || options && options.parenthesis === "keep") return "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + this.content.toHTML(options) + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
			return this.content.toHTML(options);
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toTex(options) {
			if (!options || options && !options.parenthesis || options && options.parenthesis === "keep") return "\\left(".concat(this.content.toTex(options), "\\right)");
			return this.content.toTex(options);
		}
	}
	(0, import_defineProperty.default)(ParenthesisNode, "name", name$11);
	return ParenthesisNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/RangeNode.js
var name$10 = "RangeNode";
var createRangeNode = /* #__PURE__ */ factory(name$10, ["Node"], (_ref) => {
	var { Node } = _ref;
	/**
	* Calculate the necessary parentheses
	* @param {Node} node
	* @param {string} parenthesis
	* @param {string} implicit
	* @return {Object} parentheses
	* @private
	*/
	function calculateNecessaryParentheses(node, parenthesis, implicit) {
		var precedence = getPrecedence(node, parenthesis, implicit);
		var parens = {};
		var startPrecedence = getPrecedence(node.start, parenthesis, implicit);
		parens.start = startPrecedence !== null && startPrecedence <= precedence || parenthesis === "all";
		if (node.step) {
			var stepPrecedence = getPrecedence(node.step, parenthesis, implicit);
			parens.step = stepPrecedence !== null && stepPrecedence <= precedence || parenthesis === "all";
		}
		var endPrecedence = getPrecedence(node.end, parenthesis, implicit);
		parens.end = endPrecedence !== null && endPrecedence <= precedence || parenthesis === "all";
		return parens;
	}
	class RangeNode extends Node {
		/**
		* @constructor RangeNode
		* @extends {Node}
		* create a range
		* @param {Node} start  included lower-bound
		* @param {Node} end    included upper-bound
		* @param {Node} [step] optional step
		*/
		constructor(start, end, step) {
			super();
			if (!isNode(start)) throw new TypeError("Node expected");
			if (!isNode(end)) throw new TypeError("Node expected");
			if (step && !isNode(step)) throw new TypeError("Node expected");
			if (arguments.length > 3) throw new Error("Too many arguments");
			this.start = start;
			this.end = end;
			this.step = step || null;
		}
		get type() {
			return name$10;
		}
		get isRangeNode() {
			return true;
		}
		/**
		* Check whether the RangeNode needs the `end` symbol to be defined.
		* This end is the size of the Matrix in current dimension.
		* @return {boolean}
		*/
		needsEnd() {
			return this.filter(function(node) {
				return isSymbolNode(node) && node.name === "end";
			}).length > 0;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var range = math.range;
			var evalStart = this.start._compile(math, argNames);
			var evalEnd = this.end._compile(math, argNames);
			if (this.step) {
				var evalStep = this.step._compile(math, argNames);
				return function evalRangeNode(scope, args, context) {
					return range(evalStart(scope, args, context), evalEnd(scope, args, context), evalStep(scope, args, context));
				};
			} else return function evalRangeNode(scope, args, context) {
				return range(evalStart(scope, args, context), evalEnd(scope, args, context));
			};
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			callback(this.start, "start", this);
			callback(this.end, "end", this);
			if (this.step) callback(this.step, "step", this);
		}
		/**
		* Create a new RangeNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {RangeNode} Returns a transformed copy of the node
		*/
		map(callback) {
			return new RangeNode(this._ifNode(callback(this.start, "start", this)), this._ifNode(callback(this.end, "end", this)), this.step && this._ifNode(callback(this.step, "step", this)));
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {RangeNode}
		*/
		clone() {
			return new RangeNode(this.start, this.end, this.step && this.step);
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string} str
		*/
		_toString(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var parens = calculateNecessaryParentheses(this, parenthesis, options && options.implicit);
			var str;
			var start = this.start.toString(options);
			if (parens.start) start = "(" + start + ")";
			str = start;
			if (this.step) {
				var step = this.step.toString(options);
				if (parens.step) step = "(" + step + ")";
				str += ":" + step;
			}
			var end = this.end.toString(options);
			if (parens.end) end = "(" + end + ")";
			str += ":" + end;
			return str;
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$10,
				start: this.start,
				end: this.end,
				step: this.step
			};
		}
		/**
		* Instantiate an RangeNode from its JSON representation
		* @param {Object} json
		*     An object structured like
		*     `{"mathjs": "RangeNode", "start": ..., "end": ..., "step": ...}`,
		*     where mathjs is optional
		* @returns {RangeNode}
		*/
		static fromJSON(json) {
			return new RangeNode(json.start, json.end, json.step);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		*/
		_toHTML(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var parens = calculateNecessaryParentheses(this, parenthesis, options && options.implicit);
			var str;
			var start = this.start.toHTML(options);
			if (parens.start) start = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + start + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
			str = start;
			if (this.step) {
				var step = this.step.toHTML(options);
				if (parens.step) step = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + step + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
				str += "<span class=\"math-operator math-range-operator\">:</span>" + step;
			}
			var end = this.end.toHTML(options);
			if (parens.end) end = "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + end + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>";
			str += "<span class=\"math-operator math-range-operator\">:</span>" + end;
			return str;
		}
		/**
		* Get LaTeX representation
		* @params {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var parens = calculateNecessaryParentheses(this, parenthesis, options && options.implicit);
			var str = this.start.toTex(options);
			if (parens.start) str = "\\left(".concat(str, "\\right)");
			if (this.step) {
				var step = this.step.toTex(options);
				if (parens.step) step = "\\left(".concat(step, "\\right)");
				str += ":" + step;
			}
			var end = this.end.toTex(options);
			if (parens.end) end = "\\left(".concat(end, "\\right)");
			str += ":" + end;
			return str;
		}
	}
	(0, import_defineProperty.default)(RangeNode, "name", name$10);
	return RangeNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/RelationalNode.js
var name$9 = "RelationalNode";
var createRelationalNode = /* #__PURE__ */ factory(name$9, ["Node"], (_ref) => {
	var { Node } = _ref;
	var operatorMap = {
		equal: "==",
		unequal: "!=",
		smaller: "<",
		larger: ">",
		smallerEq: "<=",
		largerEq: ">="
	};
	class RelationalNode extends Node {
		/**
		* A node representing a chained conditional expression, such as 'x > y > z'
		*
		* @param {String[]} conditionals
		*     An array of conditional operators used to compare the parameters
		* @param {Node[]} params
		*     The parameters that will be compared
		*
		* @constructor RelationalNode
		* @extends {Node}
		*/
		constructor(conditionals, params) {
			super();
			if (!Array.isArray(conditionals)) throw new TypeError("Parameter conditionals must be an array");
			if (!Array.isArray(params)) throw new TypeError("Parameter params must be an array");
			if (conditionals.length !== params.length - 1) throw new TypeError("Parameter params must contain exactly one more element than parameter conditionals");
			this.conditionals = conditionals;
			this.params = params;
		}
		get type() {
			return name$9;
		}
		get isRelationalNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var self = this;
			var compiled = this.params.map((p) => p._compile(math, argNames));
			return function evalRelationalNode(scope, args, context) {
				var evalLhs;
				var evalRhs = compiled[0](scope, args, context);
				for (var i = 0; i < self.conditionals.length; i++) {
					evalLhs = evalRhs;
					evalRhs = compiled[i + 1](scope, args, context);
					if (!getSafeProperty(math, self.conditionals[i])(evalLhs, evalRhs)) return false;
				}
				return true;
			};
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			this.params.forEach((n, i) => callback(n, "params[" + i + "]", this), this);
		}
		/**
		* Create a new RelationalNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {RelationalNode} Returns a transformed copy of the node
		*/
		map(callback) {
			return new RelationalNode(this.conditionals.slice(), this.params.map((n, i) => this._ifNode(callback(n, "params[" + i + "]", this)), this));
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {RelationalNode}
		*/
		clone() {
			return new RelationalNode(this.conditionals, this.params);
		}
		/**
		* Get string representation.
		* @param {Object} options
		* @return {string} str
		*/
		_toString(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var precedence = getPrecedence(this, parenthesis, options && options.implicit);
			var paramStrings = this.params.map(function(p, index) {
				var paramPrecedence = getPrecedence(p, parenthesis, options && options.implicit);
				return parenthesis === "all" || paramPrecedence !== null && paramPrecedence <= precedence ? "(" + p.toString(options) + ")" : p.toString(options);
			});
			var ret = paramStrings[0];
			for (var i = 0; i < this.conditionals.length; i++) {
				ret += " " + operatorMap[this.conditionals[i]];
				ret += " " + paramStrings[i + 1];
			}
			return ret;
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$9,
				conditionals: this.conditionals,
				params: this.params
			};
		}
		/**
		* Instantiate a RelationalNode from its JSON representation
		* @param {Object} json
		*     An object structured like
		*     `{"mathjs": "RelationalNode", "conditionals": ..., "params": ...}`,
		*     where mathjs is optional
		* @returns {RelationalNode}
		*/
		static fromJSON(json) {
			return new RelationalNode(json.conditionals, json.params);
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		*/
		_toHTML(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var precedence = getPrecedence(this, parenthesis, options && options.implicit);
			var paramStrings = this.params.map(function(p, index) {
				var paramPrecedence = getPrecedence(p, parenthesis, options && options.implicit);
				return parenthesis === "all" || paramPrecedence !== null && paramPrecedence <= precedence ? "<span class=\"math-parenthesis math-round-parenthesis\">(</span>" + p.toHTML(options) + "<span class=\"math-parenthesis math-round-parenthesis\">)</span>" : p.toHTML(options);
			});
			var ret = paramStrings[0];
			for (var i = 0; i < this.conditionals.length; i++) ret += "<span class=\"math-operator math-binary-operator math-explicit-binary-operator\">" + escape(operatorMap[this.conditionals[i]]) + "</span>" + paramStrings[i + 1];
			return ret;
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			var parenthesis = options && options.parenthesis ? options.parenthesis : "keep";
			var precedence = getPrecedence(this, parenthesis, options && options.implicit);
			var paramStrings = this.params.map(function(p, index) {
				var paramPrecedence = getPrecedence(p, parenthesis, options && options.implicit);
				return parenthesis === "all" || paramPrecedence !== null && paramPrecedence <= precedence ? "\\left(" + p.toTex(options) + "\right)" : p.toTex(options);
			});
			var ret = paramStrings[0];
			for (var i = 0; i < this.conditionals.length; i++) ret += latexOperators[this.conditionals[i]] + paramStrings[i + 1];
			return ret;
		}
	}
	(0, import_defineProperty.default)(RelationalNode, "name", name$9);
	return RelationalNode;
}, {
	isClass: true,
	isNode: true
});
var createSymbolNode = /* #__PURE__ */ factory("SymbolNode", [
	"math",
	"?Unit",
	"Node"
], (_ref) => {
	var { math, Unit, Node } = _ref;
	/**
	* Check whether some name is a valueless unit like "inch".
	* @param {string} name
	* @return {boolean}
	*/
	function isValuelessUnit(name) {
		return Unit ? Unit.isValuelessUnit(name) : false;
	}
	class SymbolNode extends Node {
		/**
		* @constructor SymbolNode
		* @extends {Node}
		* A symbol node can hold and resolve a symbol
		* @param {string} name
		* @extends {Node}
		*/
		constructor(name) {
			super();
			if (typeof name !== "string") throw new TypeError("String expected for parameter \"name\"");
			this.name = name;
		}
		get type() {
			return "SymbolNode";
		}
		get isSymbolNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var name = this.name;
			if (argNames[name] === true) return function(scope, args, context) {
				return getSafeProperty(args, name);
			};
			else if (name in math) return function(scope, args, context) {
				return scope.has(name) ? scope.get(name) : getSafeProperty(math, name);
			};
			else {
				var isUnit = isValuelessUnit(name);
				return function(scope, args, context) {
					return scope.has(name) ? scope.get(name) : isUnit ? new Unit(null, name) : SymbolNode.onUndefinedSymbol(name);
				};
			}
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {}
		/**
		* Create a new SymbolNode with children produced by the given callback.
		* Trivial since a SymbolNode has no children
		* @param {function(child: Node, path: string, parent: Node) : Node} callback
		* @returns {SymbolNode} Returns a clone of the node
		*/
		map(callback) {
			return this.clone();
		}
		/**
		* Throws an error 'Undefined symbol {name}'
		* @param {string} name
		*/
		static onUndefinedSymbol(name) {
			throw new Error("Undefined symbol " + name);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {SymbolNode}
		*/
		clone() {
			return new SymbolNode(this.name);
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toString(options) {
			return this.name;
		}
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toHTML(options) {
			var name = escape(this.name);
			if (name === "true" || name === "false") return "<span class=\"math-symbol math-boolean\">" + name + "</span>";
			else if (name === "i") return "<span class=\"math-symbol math-imaginary-symbol\">" + name + "</span>";
			else if (name === "Infinity") return "<span class=\"math-symbol math-infinity-symbol\">" + name + "</span>";
			else if (name === "NaN") return "<span class=\"math-symbol math-nan-symbol\">" + name + "</span>";
			else if (name === "null") return "<span class=\"math-symbol math-null-symbol\">" + name + "</span>";
			else if (name === "undefined") return "<span class=\"math-symbol math-undefined-symbol\">" + name + "</span>";
			return "<span class=\"math-symbol\">" + name + "</span>";
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: "SymbolNode",
				name: this.name
			};
		}
		/**
		* Instantiate a SymbolNode from its JSON representation
		* @param {Object} json  An object structured like
		*                       `{"mathjs": "SymbolNode", name: "x"}`,
		*                       where mathjs is optional
		* @returns {SymbolNode}
		*/
		static fromJSON(json) {
			return new SymbolNode(json.name);
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		_toTex(options) {
			var isUnit = false;
			if (typeof math[this.name] === "undefined" && isValuelessUnit(this.name)) isUnit = true;
			var symbol = toSymbol(this.name, isUnit);
			if (symbol[0] === "\\") return symbol;
			return " " + symbol;
		}
	}
	return SymbolNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/node/FunctionNode.js
var name$7 = "FunctionNode";
var createFunctionNode = /* #__PURE__ */ factory(name$7, [
	"math",
	"Node",
	"SymbolNode"
], (_ref) => {
	var _FunctionNode;
	var { math, Node, SymbolNode } = _ref;
	var strin = (entity) => format(entity, { truncate: 78 });
	function expandTemplate(template, node, options) {
		var latex = "";
		var regex = /\$(?:\{([a-z_][a-z_0-9]*)(?:\[([0-9]+)\])?\}|\$)/gi;
		var inputPos = 0;
		var match;
		while ((match = regex.exec(template)) !== null) {
			latex += template.substring(inputPos, match.index);
			inputPos = match.index;
			if (match[0] === "$$") {
				latex += "$";
				inputPos++;
			} else {
				inputPos += match[0].length;
				var property = node[match[1]];
				if (!property) throw new ReferenceError("Template: Property " + match[1] + " does not exist.");
				if (match[2] === void 0) switch (typeof property) {
					case "string":
						latex += property;
						break;
					case "object":
						if (isNode(property)) latex += property.toTex(options);
						else if (Array.isArray(property)) latex += property.map(function(arg, index) {
							if (isNode(arg)) return arg.toTex(options);
							throw new TypeError("Template: " + match[1] + "[" + index + "] is not a Node.");
						}).join(",");
						else throw new TypeError("Template: " + match[1] + " has to be a Node, String or array of Nodes");
						break;
					default: throw new TypeError("Template: " + match[1] + " has to be a Node, String or array of Nodes");
				}
				else if (isNode(property[match[2]] && property[match[2]])) latex += property[match[2]].toTex(options);
				else throw new TypeError("Template: " + match[1] + "[" + match[2] + "] is not a Node.");
			}
		}
		latex += template.slice(inputPos);
		return latex;
	}
	class FunctionNode extends Node {
		/**
		* @constructor FunctionNode
		* @extends {./Node}
		* invoke a list with arguments on a node
		* @param {./Node | string} fn
		*     Item resolving to a function on which to invoke
		*     the arguments, typically a SymbolNode or AccessorNode
		* @param {./Node[]} args
		*/
		constructor(fn, args, optional) {
			super();
			if (typeof fn === "string") fn = new SymbolNode(fn);
			if (!isNode(fn)) throw new TypeError("Node expected as parameter \"fn\"");
			if (!Array.isArray(args) || !args.every(isNode)) throw new TypeError("Array containing Nodes expected for parameter \"args\"");
			var optionalType = typeof optional;
			if (!(optionalType === "undefined" || optionalType === "boolean")) throw new TypeError("optional flag, if specified, must be boolean");
			this.fn = fn;
			this.args = args || [];
			this.optional = !!optional;
		}
		get name() {
			return this.fn.name || "";
		}
		get type() {
			return name$7;
		}
		get isFunctionNode() {
			return true;
		}
		/**
		* Compile a node into a JavaScript function.
		* This basically pre-calculates as much as possible and only leaves open
		* calculations which depend on a dynamic scope with variables.
		* @param {Object} math     Math.js namespace with functions and constants.
		* @param {Object} argNames An object with argument names as key and `true`
		*                          as value. Used in the SymbolNode to optimize
		*                          for arguments from user assigned functions
		*                          (see FunctionAssignmentNode) or special symbols
		*                          like `end` (see IndexNode).
		* @return {function} Returns a function which can be called like:
		*                        evalNode(scope: Object, args: Object, context: *)
		*/
		_compile(math, argNames) {
			var evalArgs = this.args.map((arg) => arg._compile(math, argNames));
			var fromOptionalChaining = this.optional || isAccessorNode(this.fn) && this.fn.optionalChaining;
			if (isSymbolNode(this.fn)) {
				var _name = this.fn.name;
				if (!argNames[_name]) {
					var fn = _name in math ? getSafeProperty(math, _name) : void 0;
					var isRaw = typeof fn === "function" && fn.rawArgs === true;
					var resolveFn = (scope) => {
						var value;
						if (scope.has(_name)) value = scope.get(_name);
						else if (_name in math) value = getSafeProperty(math, _name);
						else if (fromOptionalChaining) value = void 0;
						else return FunctionNode.onUndefinedFunction(_name);
						if (typeof value === "function" || fromOptionalChaining && value === void 0) return value;
						throw new TypeError("'".concat(_name, "' is not a function; its value is:\n  ").concat(strin(value)));
					};
					if (isRaw) {
						var rawArgs = this.args;
						return function evalFunctionNode(scope, args, context) {
							var fn = resolveFn(scope);
							if (fn.rawArgs === true) return fn(rawArgs, math, createSubScope(scope, args));
							else return fn(...evalArgs.map((evalArg) => evalArg(scope, args, context)));
						};
					} else switch (evalArgs.length) {
						case 0: return function evalFunctionNode(scope, args, context) {
							var fn = resolveFn(scope);
							if (fromOptionalChaining && fn === void 0) return void 0;
							return fn();
						};
						case 1: return function evalFunctionNode(scope, args, context) {
							var fn = resolveFn(scope);
							if (fromOptionalChaining && fn === void 0) return void 0;
							var evalArg0 = evalArgs[0];
							return fn(evalArg0(scope, args, context));
						};
						case 2: return function evalFunctionNode(scope, args, context) {
							var fn = resolveFn(scope);
							if (fromOptionalChaining && fn === void 0) return void 0;
							var evalArg0 = evalArgs[0];
							var evalArg1 = evalArgs[1];
							return fn(evalArg0(scope, args, context), evalArg1(scope, args, context));
						};
						default: return function evalFunctionNode(scope, args, context) {
							var fn = resolveFn(scope);
							if (fromOptionalChaining && fn === void 0) return void 0;
							return fn(...evalArgs.map((evalArg) => evalArg(scope, args, context)));
						};
					}
				} else {
					var _rawArgs = this.args;
					return function evalFunctionNode(scope, args, context) {
						var fn = getSafeProperty(args, _name);
						if (fromOptionalChaining && fn === void 0) return void 0;
						if (typeof fn !== "function") throw new TypeError("Argument '".concat(_name, "' was not a function; received: ").concat(strin(fn)));
						if (fn.rawArgs) return fn(_rawArgs, math, createSubScope(scope, args));
						else {
							var values = evalArgs.map((evalArg) => evalArg(scope, args, context));
							return fn.apply(fn, values);
						}
					};
				}
			} else if (isAccessorNode(this.fn) && isIndexNode(this.fn.index) && this.fn.index.isObjectProperty()) {
				var evalObject = this.fn.object._compile(math, argNames);
				var prop = this.fn.index.getObjectProperty();
				var _rawArgs2 = this.args;
				return function evalFunctionNode(scope, args, context) {
					var object = evalObject(scope, args, context);
					if (fromOptionalChaining && (object == null || object[prop] === void 0)) return;
					var fn = getSafeMethod(object, prop);
					if (fn !== null && fn !== void 0 && fn.rawArgs) return fn(_rawArgs2, math, createSubScope(scope, args));
					else {
						var values = evalArgs.map((evalArg) => evalArg(scope, args, context));
						return fn.apply(object, values);
					}
				};
			} else {
				var fnExpr = this.fn.toString();
				var evalFn = this.fn._compile(math, argNames);
				var _rawArgs3 = this.args;
				return function evalFunctionNode(scope, args, context) {
					var fn = evalFn(scope, args, context);
					if (fromOptionalChaining && fn === void 0) return void 0;
					if (typeof fn !== "function") throw new TypeError("Expression '".concat(fnExpr, "' did not evaluate to a function; value is:") + "\n  ".concat(strin(fn)));
					if (fn.rawArgs) return fn(_rawArgs3, math, createSubScope(scope, args));
					else {
						var values = evalArgs.map((evalArg) => evalArg(scope, args, context));
						return fn.apply(fn, values);
					}
				};
			}
		}
		/**
		* Execute a callback for each of the child nodes of this node
		* @param {function(child: Node, path: string, parent: Node)} callback
		*/
		forEach(callback) {
			callback(this.fn, "fn", this);
			for (var i = 0; i < this.args.length; i++) callback(this.args[i], "args[" + i + "]", this);
		}
		/**
		* Create a new FunctionNode whose children are the results of calling
		* the provided callback function for each child of the original node.
		* @param {function(child: Node, path: string, parent: Node): Node} callback
		* @returns {FunctionNode} Returns a transformed copy of the node
		*/
		map(callback) {
			var fn = this._ifNode(callback(this.fn, "fn", this));
			var args = [];
			for (var i = 0; i < this.args.length; i++) args[i] = this._ifNode(callback(this.args[i], "args[" + i + "]", this));
			return new FunctionNode(fn, args);
		}
		/**
		* Create a clone of this node, a shallow copy
		* @return {FunctionNode}
		*/
		clone() {
			return new FunctionNode(this.fn, this.args.slice(0));
		}
		/**
		* Throws an error 'Undefined function {name}'
		* @param {string} name
		*/
		/**
		* Get string representation. (wrapper function)
		* This overrides parts of Node's toString function.
		* If callback is an object containing callbacks, it
		* calls the correct callback for the current node,
		* otherwise it falls back to calling Node's toString
		* function.
		*
		* @param {Object} options
		* @return {string} str
		* @override
		*/
		toString(options) {
			var customString;
			var name = this.fn.toString(options);
			if (options && typeof options.handler === "object" && hasOwnProperty(options.handler, name)) customString = options.handler[name](this, options);
			if (typeof customString !== "undefined") return customString;
			return super.toString(options);
		}
		/**
		* Get string representation
		* @param {Object} options
		* @return {string} str
		*/
		_toString(options) {
			var args = this.args.map(function(arg) {
				return arg.toString(options);
			});
			return (isFunctionAssignmentNode(this.fn) ? "(" + this.fn.toString(options) + ")" : this.fn.toString(options)) + "(" + args.join(", ") + ")";
		}
		/**
		* Get a JSON representation of the node
		* @returns {Object}
		*/
		toJSON() {
			return {
				mathjs: name$7,
				fn: this.fn,
				args: this.args
			};
		}
		/**
		* Instantiate an AssignmentNode from its JSON representation
		* @param {Object} json  An object structured like
		*                       `{"mathjs": "FunctionNode", fn: ..., args: ...}`,
		*                       where mathjs is optional
		* @returns {FunctionNode}
		*/
		/**
		* Get HTML representation
		* @param {Object} options
		* @return {string} str
		*/
		_toHTML(options) {
			var args = this.args.map(function(arg) {
				return arg.toHTML(options);
			});
			return "<span class=\"math-function\">" + escape(this.fn) + "</span><span class=\"math-paranthesis math-round-parenthesis\">(</span>" + args.join("<span class=\"math-separator\">,</span>") + "<span class=\"math-paranthesis math-round-parenthesis\">)</span>";
		}
		/**
		* Get LaTeX representation. (wrapper function)
		* This overrides parts of Node's toTex function.
		* If callback is an object containing callbacks, it
		* calls the correct callback for the current node,
		* otherwise it falls back to calling Node's toTex
		* function.
		*
		* @param {Object} options
		* @return {string}
		*/
		toTex(options) {
			var customTex;
			if (options && typeof options.handler === "object" && hasOwnProperty(options.handler, this.name)) customTex = options.handler[this.name](this, options);
			if (typeof customTex !== "undefined") return customTex;
			return super.toTex(options);
		}
		/**
		* Get LaTeX representation
		* @param {Object} options
		* @return {string} str
		*/
		_toTex(options) {
			var args = this.args.map(function(arg) {
				return arg.toTex(options);
			});
			var latexConverter;
			if (latexFunctions[this.name]) latexConverter = latexFunctions[this.name];
			if (math[this.name] && (typeof math[this.name].toTex === "function" || typeof math[this.name].toTex === "object" || typeof math[this.name].toTex === "string")) latexConverter = math[this.name].toTex;
			var customToTex;
			switch (typeof latexConverter) {
				case "function":
					customToTex = latexConverter(this, options);
					break;
				case "string":
					customToTex = expandTemplate(latexConverter, this, options);
					break;
				case "object": switch (typeof latexConverter[args.length]) {
					case "function":
						customToTex = latexConverter[args.length](this, options);
						break;
					case "string": customToTex = expandTemplate(latexConverter[args.length], this, options);
				}
			}
			if (typeof customToTex !== "undefined") return customToTex;
			return expandTemplate(defaultTemplate, this, options);
		}
		/**
		* Get identifier.
		* @return {string}
		*/
		getIdentifier() {
			return this.type + ":" + this.name;
		}
	}
	_FunctionNode = FunctionNode;
	(0, import_defineProperty.default)(FunctionNode, "name", name$7);
	(0, import_defineProperty.default)(FunctionNode, "onUndefinedFunction", function(name) {
		throw new Error("Undefined function " + name);
	});
	(0, import_defineProperty.default)(FunctionNode, "fromJSON", function(json) {
		return new _FunctionNode(json.fn, json.args);
	});
	return FunctionNode;
}, {
	isClass: true,
	isNode: true
});
//#endregion
//#region node_modules/mathjs/lib/esm/expression/parse.js
var name$6 = "parse";
var createParse = /* #__PURE__ */ factory(name$6, [
	"typed",
	"numeric",
	"config",
	"AccessorNode",
	"ArrayNode",
	"AssignmentNode",
	"BlockNode",
	"ConditionalNode",
	"ConstantNode",
	"FunctionAssignmentNode",
	"FunctionNode",
	"IndexNode",
	"ObjectNode",
	"OperatorNode",
	"ParenthesisNode",
	"RangeNode",
	"RelationalNode",
	"SymbolNode"
], (_ref) => {
	var { typed, numeric, config, AccessorNode, ArrayNode, AssignmentNode, BlockNode, ConditionalNode, ConstantNode, FunctionAssignmentNode, FunctionNode, IndexNode, ObjectNode, OperatorNode, ParenthesisNode, RangeNode, RelationalNode, SymbolNode } = _ref;
	/**
	* Parse an expression. Returns a node tree, which can be evaluated by
	* invoking node.evaluate() or transformed into a functional object via node.compile().
	*
	* Note the evaluating arbitrary expressions may involve security risks,
	* see [https://mathjs.org/docs/expressions/security.html](https://mathjs.org/docs/expressions/security.html) for more information.
	*
	* Syntax:
	*
	*     math.parse(expr)
	*     math.parse(expr, options)
	*     math.parse([expr1, expr2, expr3, ...])
	*     math.parse([expr1, expr2, expr3, ...], options)
	*
	* Example:
	*
	*     const node1 = math.parse('sqrt(3^2 + 4^2)')
	*     node1.compile().evaluate() // 5
	*
	*     let scope = {a:3, b:4}
	*     const node2 = math.parse('a * b')
	*     node2.evaluate(scope) // 12
	*     const code2 = node2.compile()
	*     code2.evaluate(scope) // 12
	*     scope.a = 5
	*     code2.evaluate(scope) // 20
	*
	*     const nodes = math.parse(['a = 3', 'b = 4', 'a * b'])
	*     nodes[2].compile().evaluate() // 12
	*
	* See also:
	*
	*     evaluate, compile
	*
	* History:
	*
	*     v0.9   Created
	*     v0.13  Switched to one-based indices
	*     v0.14  Added `[1,2;3,4]` notation for matrices
	*     v0.18  Dropped the `function` keyword
	*     v0.20  Added ternary conditional
	*     v0.27  Allow multi-line expressions; allow functions that receive
	*            unevaluated parameters (`rawArgs`)
	*     v3     Add object notation; allow assignments internal to other
	*            expressions
	*     v7.3   Supported binary, octal, and hexadecimal notation
	*     v9.5   Support for calculations with percentages
	*     v12.4  Allow trailing commas in matrices
	*     v14.8  Add nullish coalescing operator
	*     v15.1  Add optional chaining operator
	*
	* @param {string | string[] | Matrix} expr          Expression to be parsed
	* @param {{nodes: Object<string, Node>}} [options]  Available options:
	*                                                   - `nodes` a set of custom nodes
	* @return {Node | Node[]} node
	* @throws {Error}
	*/
	var parse = typed(name$6, {
		string: function string(expression) {
			return parseStart(expression, {});
		},
		"Array | Matrix": function Array__Matrix(expressions) {
			return parseMultiple(expressions, {});
		},
		"string, Object": function string_Object(expression, options) {
			return parseStart(expression, options.nodes !== void 0 ? options.nodes : {});
		},
		"Array | Matrix, Object": parseMultiple
	});
	function parseMultiple(expressions) {
		var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		var extraNodes = options.nodes !== void 0 ? options.nodes : {};
		return deepMap(expressions, function(elem) {
			if (typeof elem !== "string") throw new TypeError("String expected");
			return parseStart(elem, extraNodes);
		});
	}
	var TOKENTYPE = {
		NULL: 0,
		DELIMITER: 1,
		NUMBER: 2,
		SYMBOL: 3,
		UNKNOWN: 4
	};
	var DELIMITERS = {
		",": true,
		"(": true,
		")": true,
		"[": true,
		"]": true,
		"{": true,
		"}": true,
		"\"": true,
		"'": true,
		";": true,
		"+": true,
		"-": true,
		"*": true,
		".*": true,
		"/": true,
		"./": true,
		"%": true,
		"^": true,
		".^": true,
		"~": true,
		"!": true,
		"&": true,
		"|": true,
		"^|": true,
		"=": true,
		":": true,
		"?": true,
		"?.": true,
		"??": true,
		"==": true,
		"!=": true,
		"<": true,
		">": true,
		"<=": true,
		">=": true,
		"<<": true,
		">>": true,
		">>>": true
	};
	var NAMED_DELIMITERS = {
		mod: true,
		to: true,
		in: true,
		and: true,
		xor: true,
		or: true,
		not: true
	};
	var CONSTANTS = {
		true: true,
		false: false,
		null: null,
		undefined: void 0
	};
	var NUMERIC_CONSTANTS = ["NaN", "Infinity"];
	var ESCAPE_CHARACTERS = {
		"\"": "\"",
		"'": "'",
		"\\": "\\",
		"/": "/",
		b: "\b",
		f: "\f",
		n: "\n",
		r: "\r",
		t: "	"
	};
	function initialState() {
		return {
			extraNodes: {},
			expression: "",
			comment: "",
			index: 0,
			token: "",
			tokenType: TOKENTYPE.NULL,
			nestingLevel: 0,
			conditionalLevel: null
		};
	}
	/**
	* View upto `length` characters of the expression starting at the current character.
	*
	* @param {Object} state
	* @param {number} [length=1] Number of characters to view
	* @returns {string}
	* @private
	*/
	function currentString(state, length) {
		return state.expression.substr(state.index, length);
	}
	/**
	* View the current character. Returns '' if end of expression is reached.
	*
	* @param {Object} state
	* @returns {string}
	* @private
	*/
	function currentCharacter(state) {
		return currentString(state, 1);
	}
	/**
	* Get the next character from the expression.
	* The character is stored into the char c. If the end of the expression is
	* reached, the function puts an empty string in c.
	* @private
	*/
	function next(state) {
		state.index++;
	}
	/**
	* Preview the previous character from the expression.
	* @return {string} cNext
	* @private
	*/
	function prevCharacter(state) {
		return state.expression.charAt(state.index - 1);
	}
	/**
	* Preview the next character from the expression.
	* @return {string} cNext
	* @private
	*/
	function nextCharacter(state) {
		return state.expression.charAt(state.index + 1);
	}
	/**
	* Get next token in the current string expr.
	* The token and token type are available as token and tokenType
	* @private
	*/
	function getToken(state) {
		state.tokenType = TOKENTYPE.NULL;
		state.token = "";
		state.comment = "";
		while (true) {
			if (currentCharacter(state) === "#") while (currentCharacter(state) !== "\n" && currentCharacter(state) !== "") {
				state.comment += currentCharacter(state);
				next(state);
			}
			if (parse.isWhitespace(currentCharacter(state), state.nestingLevel)) next(state);
			else break;
		}
		if (currentCharacter(state) === "") {
			state.tokenType = TOKENTYPE.DELIMITER;
			return;
		}
		if (currentCharacter(state) === "\n" && !state.nestingLevel) {
			state.tokenType = TOKENTYPE.DELIMITER;
			state.token = currentCharacter(state);
			next(state);
			return;
		}
		var c1 = currentCharacter(state);
		var c2 = currentString(state, 2);
		var c3 = currentString(state, 3);
		if (c3.length === 3 && DELIMITERS[c3]) {
			state.tokenType = TOKENTYPE.DELIMITER;
			state.token = c3;
			next(state);
			next(state);
			next(state);
			return;
		}
		if (c2.length === 2 && DELIMITERS[c2] && (c2 !== "?." || !parse.isDigit(state.expression.charAt(state.index + 2)))) {
			state.tokenType = TOKENTYPE.DELIMITER;
			state.token = c2;
			next(state);
			next(state);
			return;
		}
		if (DELIMITERS[c1]) {
			state.tokenType = TOKENTYPE.DELIMITER;
			state.token = c1;
			next(state);
			return;
		}
		if (parse.isDigitDot(c1)) {
			state.tokenType = TOKENTYPE.NUMBER;
			var _c = currentString(state, 2);
			if (_c === "0b" || _c === "0o" || _c === "0x") {
				state.token += currentCharacter(state);
				next(state);
				state.token += currentCharacter(state);
				next(state);
				while (parse.isAlpha(currentCharacter(state), prevCharacter(state), nextCharacter(state)) || parse.isDigit(currentCharacter(state))) {
					state.token += currentCharacter(state);
					next(state);
				}
				if (currentCharacter(state) === ".") {
					state.token += ".";
					next(state);
					while (parse.isAlpha(currentCharacter(state), prevCharacter(state), nextCharacter(state)) || parse.isDigit(currentCharacter(state))) {
						state.token += currentCharacter(state);
						next(state);
					}
				} else if (currentCharacter(state) === "i") {
					state.token += "i";
					next(state);
					while (parse.isDigit(currentCharacter(state))) {
						state.token += currentCharacter(state);
						next(state);
					}
				}
				return;
			}
			if (currentCharacter(state) === ".") {
				state.token += currentCharacter(state);
				next(state);
				if (!parse.isDigit(currentCharacter(state))) {
					state.tokenType = TOKENTYPE.DELIMITER;
					return;
				}
			} else {
				while (parse.isDigit(currentCharacter(state))) {
					state.token += currentCharacter(state);
					next(state);
				}
				if (parse.isDecimalMark(currentCharacter(state), nextCharacter(state))) {
					state.token += currentCharacter(state);
					next(state);
				}
			}
			while (parse.isDigit(currentCharacter(state))) {
				state.token += currentCharacter(state);
				next(state);
			}
			if (currentCharacter(state) === "E" || currentCharacter(state) === "e") {
				if (parse.isDigit(nextCharacter(state)) || nextCharacter(state) === "-" || nextCharacter(state) === "+") {
					state.token += currentCharacter(state);
					next(state);
					if (currentCharacter(state) === "+" || currentCharacter(state) === "-") {
						state.token += currentCharacter(state);
						next(state);
					}
					if (!parse.isDigit(currentCharacter(state))) throw createSyntaxError(state, "Digit expected, got \"" + currentCharacter(state) + "\"");
					while (parse.isDigit(currentCharacter(state))) {
						state.token += currentCharacter(state);
						next(state);
					}
					if (parse.isDecimalMark(currentCharacter(state), nextCharacter(state))) throw createSyntaxError(state, "Digit expected, got \"" + currentCharacter(state) + "\"");
				} else if (parse.isDecimalMark(nextCharacter(state), state.expression.charAt(state.index + 2))) {
					next(state);
					throw createSyntaxError(state, "Digit expected, got \"" + currentCharacter(state) + "\"");
				}
			}
			return;
		}
		if (parse.isAlpha(currentCharacter(state), prevCharacter(state), nextCharacter(state))) {
			while (parse.isAlpha(currentCharacter(state), prevCharacter(state), nextCharacter(state)) || parse.isDigit(currentCharacter(state))) {
				state.token += currentCharacter(state);
				next(state);
			}
			if (hasOwnProperty(NAMED_DELIMITERS, state.token)) state.tokenType = TOKENTYPE.DELIMITER;
			else state.tokenType = TOKENTYPE.SYMBOL;
			return;
		}
		state.tokenType = TOKENTYPE.UNKNOWN;
		while (currentCharacter(state) !== "") {
			state.token += currentCharacter(state);
			next(state);
		}
		throw createSyntaxError(state, "Syntax error in part \"" + state.token + "\"");
	}
	/**
	* Get next token and skip newline tokens
	*/
	function getTokenSkipNewline(state) {
		do
			getToken(state);
		while (state.token === "\n");
	}
	/**
	* Open parameters.
	* New line characters will be ignored until closeParams(state) is called
	*/
	function openParams(state) {
		state.nestingLevel++;
	}
	/**
	* Close parameters.
	* New line characters will no longer be ignored
	*/
	function closeParams(state) {
		state.nestingLevel--;
	}
	/**
	* Checks whether the current character `c` is a valid alpha character:
	*
	* - A latin letter (upper or lower case) Ascii: a-z, A-Z
	* - An underscore                        Ascii: _
	* - A dollar sign                        Ascii: $
	* - A latin letter with accents          Unicode: \u00C0 - \u02AF
	* - A greek letter                       Unicode: \u0370 - \u03FF
	* - A mathematical alphanumeric symbol   Unicode: \u{1D400} - \u{1D7FF} excluding invalid code points
	*
	* The previous and next characters are needed to determine whether
	* this character is part of a unicode surrogate pair.
	*
	* @param {string} c      Current character in the expression
	* @param {string} cPrev  Previous character
	* @param {string} cNext  Next character
	* @return {boolean}
	*/
	parse.isAlpha = function isAlpha(c, cPrev, cNext) {
		return parse.isValidLatinOrGreek(c) || parse.isValidMathSymbol(c, cNext) || parse.isValidMathSymbol(cPrev, c);
	};
	/**
	* Test whether a character is a valid latin, greek, or letter-like character
	* @param {string} c
	* @return {boolean}
	*/
	parse.isValidLatinOrGreek = function isValidLatinOrGreek(c) {
		return /^[a-zA-Z_$\u00C0-\u02AF\u0370-\u03FF\u2100-\u214F]$/.test(c);
	};
	/**
	* Test whether two given 16 bit characters form a surrogate pair of a
	* unicode math symbol.
	*
	* https://unicode-table.com/en/
	* https://www.wikiwand.com/en/Mathematical_operators_and_symbols_in_Unicode
	*
	* Note: In ES6 will be unicode aware:
	* https://stackoverflow.com/questions/280712/javascript-unicode-regexes
	* https://mathiasbynens.be/notes/es6-unicode-regex
	*
	* @param {string} high
	* @param {string} low
	* @return {boolean}
	*/
	parse.isValidMathSymbol = function isValidMathSymbol(high, low) {
		return /^[\uD835]$/.test(high) && /^[\uDC00-\uDFFF]$/.test(low) && /^[^\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDFCC\uDFCD]$/.test(low);
	};
	/**
	* Check whether given character c is a white space character: space, tab, or enter
	* @param {string} c
	* @param {number} nestingLevel
	* @return {boolean}
	*/
	parse.isWhitespace = function isWhitespace(c, nestingLevel) {
		return c === " " || c === "	" || c === "\xA0" || c === "\n" && nestingLevel > 0;
	};
	/**
	* Test whether the character c is a decimal mark (dot).
	* This is the case when it's not the start of a delimiter '.*', './', or '.^'
	* @param {string} c
	* @param {string} cNext
	* @return {boolean}
	*/
	parse.isDecimalMark = function isDecimalMark(c, cNext) {
		return c === "." && cNext !== "/" && cNext !== "*" && cNext !== "^";
	};
	/**
	* checks if the given char c is a digit or dot
	* @param {string} c   a string with one character
	* @return {boolean}
	*/
	parse.isDigitDot = function isDigitDot(c) {
		return c >= "0" && c <= "9" || c === ".";
	};
	/**
	* checks if the given char c is a digit
	* @param {string} c   a string with one character
	* @return {boolean}
	*/
	parse.isDigit = function isDigit(c) {
		return c >= "0" && c <= "9";
	};
	/**
	* Start of the parse levels below, in order of precedence
	* @return {Node} node
	* @private
	*/
	function parseStart(expression, extraNodes) {
		var state = initialState();
		(0, import_extends.default)(state, {
			expression,
			extraNodes
		});
		getToken(state);
		var node = parseBlock(state);
		if (state.token !== "") {
			if (state.tokenType === TOKENTYPE.DELIMITER) throw createError(state, "Unexpected operator " + state.token);
			else throw createSyntaxError(state, "Unexpected part \"" + state.token + "\"");
		}
		return node;
	}
	/**
	* Parse a block with expressions. Expressions can be separated by a newline
	* character '\n', or by a semicolon ';'. In case of a semicolon, no output
	* of the preceding line is returned.
	* @return {Node} node
	* @private
	*/
	function parseBlock(state) {
		var node;
		var blocks = [];
		var visible;
		if (state.token !== "" && state.token !== "\n" && state.token !== ";") {
			node = parseAssignment(state);
			if (state.comment) node.comment = state.comment;
		}
		while (state.token === "\n" || state.token === ";") {
			if (blocks.length === 0 && node) {
				visible = state.token !== ";";
				blocks.push({
					node,
					visible
				});
			}
			getToken(state);
			if (state.token !== "\n" && state.token !== ";" && state.token !== "") {
				node = parseAssignment(state);
				if (state.comment) node.comment = state.comment;
				visible = state.token !== ";";
				blocks.push({
					node,
					visible
				});
			}
		}
		if (blocks.length > 0) return new BlockNode(blocks);
		else {
			if (!node) {
				node = new ConstantNode(void 0);
				if (state.comment) node.comment = state.comment;
			}
			return node;
		}
	}
	/**
	* Assignment of a function or variable,
	* - can be a variable like 'a=2.3'
	* - or a updating an existing variable like 'matrix(2,3:5)=[6,7,8]'
	* - defining a function like 'f(x) = x^2'
	* @return {Node} node
	* @private
	*/
	function parseAssignment(state) {
		var name, args, value, valid;
		var node = parseConditional(state);
		if (state.token === "=") {
			if (isSymbolNode(node)) {
				name = node.name;
				getTokenSkipNewline(state);
				value = parseAssignment(state);
				return new AssignmentNode(new SymbolNode(name), value);
			} else if (isAccessorNode(node)) {
				if (node.optionalChaining) throw createSyntaxError(state, "Cannot assign to optional chain");
				getTokenSkipNewline(state);
				value = parseAssignment(state);
				return new AssignmentNode(node.object, node.index, value);
			} else if (isFunctionNode(node) && isSymbolNode(node.fn)) {
				valid = true;
				args = [];
				name = node.name;
				node.args.forEach(function(arg, index) {
					if (isSymbolNode(arg)) args[index] = arg.name;
					else valid = false;
				});
				if (valid) {
					getTokenSkipNewline(state);
					value = parseAssignment(state);
					return new FunctionAssignmentNode(name, args, value);
				}
			}
			throw createSyntaxError(state, "Invalid left hand side of assignment operator =");
		}
		return node;
	}
	/**
	* conditional operation
	*
	*     condition ? truePart : falsePart
	*
	* Note: conditional operator is right-associative
	*
	* @return {Node} node
	* @private
	*/
	function parseConditional(state) {
		var node = parseLogicalOr(state);
		while (state.token === "?") {
			var prev = state.conditionalLevel;
			state.conditionalLevel = state.nestingLevel;
			getTokenSkipNewline(state);
			var condition = node;
			var trueExpr = parseAssignment(state);
			if (state.token !== ":") throw createSyntaxError(state, "False part of conditional expression expected");
			state.conditionalLevel = null;
			getTokenSkipNewline(state);
			node = new ConditionalNode(condition, trueExpr, parseAssignment(state));
			state.conditionalLevel = prev;
		}
		return node;
	}
	/**
	* logical or, 'x or y'
	* @return {Node} node
	* @private
	*/
	function parseLogicalOr(state) {
		var node = parseLogicalXor(state);
		while (state.token === "or") {
			getTokenSkipNewline(state);
			node = new OperatorNode("or", "or", [node, parseLogicalXor(state)]);
		}
		return node;
	}
	/**
	* logical exclusive or, 'x xor y'
	* @return {Node} node
	* @private
	*/
	function parseLogicalXor(state) {
		var node = parseLogicalAnd(state);
		while (state.token === "xor") {
			getTokenSkipNewline(state);
			node = new OperatorNode("xor", "xor", [node, parseLogicalAnd(state)]);
		}
		return node;
	}
	/**
	* logical and, 'x and y'
	* @return {Node} node
	* @private
	*/
	function parseLogicalAnd(state) {
		var node = parseBitwiseOr(state);
		while (state.token === "and") {
			getTokenSkipNewline(state);
			node = new OperatorNode("and", "and", [node, parseBitwiseOr(state)]);
		}
		return node;
	}
	/**
	* bitwise or, 'x | y'
	* @return {Node} node
	* @private
	*/
	function parseBitwiseOr(state) {
		var node = parseBitwiseXor(state);
		while (state.token === "|") {
			getTokenSkipNewline(state);
			node = new OperatorNode("|", "bitOr", [node, parseBitwiseXor(state)]);
		}
		return node;
	}
	/**
	* bitwise exclusive or (xor), 'x ^| y'
	* @return {Node} node
	* @private
	*/
	function parseBitwiseXor(state) {
		var node = parseBitwiseAnd(state);
		while (state.token === "^|") {
			getTokenSkipNewline(state);
			node = new OperatorNode("^|", "bitXor", [node, parseBitwiseAnd(state)]);
		}
		return node;
	}
	/**
	* bitwise and, 'x & y'
	* @return {Node} node
	* @private
	*/
	function parseBitwiseAnd(state) {
		var node = parseRelational(state);
		while (state.token === "&") {
			getTokenSkipNewline(state);
			node = new OperatorNode("&", "bitAnd", [node, parseRelational(state)]);
		}
		return node;
	}
	/**
	* Parse a chained conditional, like 'a > b >= c'
	* @return {Node} node
	*/
	function parseRelational(state) {
		var params = [parseShift(state)];
		var conditionals = [];
		var operators = {
			"==": "equal",
			"!=": "unequal",
			"<": "smaller",
			">": "larger",
			"<=": "smallerEq",
			">=": "largerEq"
		};
		while (hasOwnProperty(operators, state.token)) {
			var cond = {
				name: state.token,
				fn: operators[state.token]
			};
			conditionals.push(cond);
			getTokenSkipNewline(state);
			params.push(parseShift(state));
		}
		if (params.length === 1) return params[0];
		else if (params.length === 2) return new OperatorNode(conditionals[0].name, conditionals[0].fn, params);
		else return new RelationalNode(conditionals.map((c) => c.fn), params);
	}
	/**
	* Bitwise left shift, bitwise right arithmetic shift, bitwise right logical shift
	* @return {Node} node
	* @private
	*/
	function parseShift(state) {
		var node = parseConversion(state), name, fn, params;
		var operators = {
			"<<": "leftShift",
			">>": "rightArithShift",
			">>>": "rightLogShift"
		};
		while (hasOwnProperty(operators, state.token)) {
			name = state.token;
			fn = operators[name];
			getTokenSkipNewline(state);
			params = [node, parseConversion(state)];
			node = new OperatorNode(name, fn, params);
		}
		return node;
	}
	/**
	* conversion operators 'to' and 'in'
	* @return {Node} node
	* @private
	*/
	function parseConversion(state) {
		var node = parseRange(state), name, fn, params;
		var operators = {
			to: "to",
			in: "to"
		};
		while (hasOwnProperty(operators, state.token)) {
			name = state.token;
			fn = operators[name];
			getTokenSkipNewline(state);
			if (name === "in" && "])},;".includes(state.token)) node = new OperatorNode("*", "multiply", [node, new SymbolNode("in")], true);
			else {
				params = [node, parseRange(state)];
				node = new OperatorNode(name, fn, params);
			}
		}
		return node;
	}
	/**
	* parse range, "start:end", "start:step:end", ":", "start:", ":end", etc
	* @return {Node} node
	* @private
	*/
	function parseRange(state) {
		var node;
		var params = [];
		if (state.token === ":") {
			if (state.conditionalLevel === state.nestingLevel) throw createSyntaxError(state, "The true-expression of a conditional operator may not be empty");
			else node = new ConstantNode(1);
		} else node = parseAddSubtract(state);
		if (state.token === ":" && state.conditionalLevel !== state.nestingLevel) {
			params.push(node);
			while (state.token === ":" && params.length < 3) {
				getTokenSkipNewline(state);
				if (state.token === ")" || state.token === "]" || state.token === "," || state.token === "") params.push(new SymbolNode("end"));
				else params.push(parseAddSubtract(state));
			}
			if (params.length === 3) node = new RangeNode(params[0], params[2], params[1]);
			else node = new RangeNode(params[0], params[1]);
		}
		return node;
	}
	/**
	* add or subtract
	* @return {Node} node
	* @private
	*/
	function parseAddSubtract(state) {
		var node = parseMultiplyDivideModulus(state), name, fn, params;
		var operators = {
			"+": "add",
			"-": "subtract"
		};
		while (hasOwnProperty(operators, state.token)) {
			name = state.token;
			fn = operators[name];
			getTokenSkipNewline(state);
			var rightNode = parseMultiplyDivideModulus(state);
			if (rightNode.isPercentage) params = [node, new OperatorNode("*", "multiply", [node, rightNode])];
			else params = [node, rightNode];
			node = new OperatorNode(name, fn, params);
		}
		return node;
	}
	/**
	* multiply, divide, modulus
	* @return {Node} node
	* @private
	*/
	function parseMultiplyDivideModulus(state) {
		var node = parseImplicitMultiplication(state), last = node, name, fn;
		var operators = {
			"*": "multiply",
			".*": "dotMultiply",
			"/": "divide",
			"./": "dotDivide",
			"%": "mod",
			mod: "mod"
		};
		while (true) if (hasOwnProperty(operators, state.token)) {
			name = state.token;
			fn = operators[name];
			getTokenSkipNewline(state);
			last = parseImplicitMultiplication(state);
			node = new OperatorNode(name, fn, [node, last]);
		} else break;
		return node;
	}
	/**
	* implicit multiplication
	* @return {Node} node
	* @private
	*/
	function parseImplicitMultiplication(state) {
		var node = parseRule2(state), last = node;
		while (true) if (state.tokenType === TOKENTYPE.SYMBOL || state.token === "in" && isConstantNode(node) || state.token === "in" && isOperatorNode(node) && node.fn === "unaryMinus" && isConstantNode(node.args[0]) || state.tokenType === TOKENTYPE.NUMBER && !isConstantNode(last) && (!isOperatorNode(last) || last.op === "!") || state.token === "(") {
			last = parseRule2(state);
			node = new OperatorNode("*", "multiply", [node, last], true);
		} else break;
		return node;
	}
	/**
	* Infamous "rule 2" as described in https://github.com/josdejong/mathjs/issues/792#issuecomment-361065370
	* And as amended in https://github.com/josdejong/mathjs/issues/2370#issuecomment-1054052164
	* Explicit division gets higher precedence than implicit multiplication
	* when the division matches this pattern:
	*   [unaryPrefixOp]?[number] / [number] [symbol]
	* @return {Node} node
	* @private
	*/
	function parseRule2(state) {
		var node = parseUnaryPercentage(state);
		var last = node;
		var tokenStates = [];
		while (true) if (state.token === "/" && rule2Node(last)) {
			tokenStates.push((0, import_extends.default)({}, state));
			getTokenSkipNewline(state);
			if (state.tokenType === TOKENTYPE.NUMBER) {
				tokenStates.push((0, import_extends.default)({}, state));
				getTokenSkipNewline(state);
				if (state.tokenType === TOKENTYPE.SYMBOL || state.token === "(" || state.token === "in") {
					(0, import_extends.default)(state, tokenStates.pop());
					tokenStates.pop();
					last = parseUnaryPercentage(state);
					node = new OperatorNode("/", "divide", [node, last]);
				} else {
					tokenStates.pop();
					(0, import_extends.default)(state, tokenStates.pop());
					break;
				}
			} else {
				(0, import_extends.default)(state, tokenStates.pop());
				break;
			}
		} else break;
		return node;
	}
	/**
	* Unary percentage operator (treated as `value / 100`)
	* @return {Node} node
	* @private
	*/
	function parseUnaryPercentage(state) {
		var node = parseUnary(state);
		if (state.token === "%") {
			var previousState = (0, import_extends.default)({}, state);
			getTokenSkipNewline(state);
			try {
				parseUnary(state);
				(0, import_extends.default)(state, previousState);
			} catch (_unused) {
				node = new OperatorNode("/", "divide", [node, new ConstantNode(100)], false, true);
			}
		}
		return node;
	}
	/**
	* Unary plus and minus, and logical and bitwise not
	* @return {Node} node
	* @private
	*/
	function parseUnary(state) {
		var name, params, fn;
		var operators = {
			"-": "unaryMinus",
			"+": "unaryPlus",
			"~": "bitNot",
			not: "not"
		};
		if (hasOwnProperty(operators, state.token)) {
			fn = operators[state.token];
			name = state.token;
			getTokenSkipNewline(state);
			params = [parseUnary(state)];
			return new OperatorNode(name, fn, params);
		}
		return parsePow(state);
	}
	/**
	* power
	* Note: power operator is right associative
	* @return {Node} node
	* @private
	*/
	function parsePow(state) {
		var node = parseNullishCoalescing(state), name, fn, params;
		if (state.token === "^" || state.token === ".^") {
			name = state.token;
			fn = name === "^" ? "pow" : "dotPow";
			getTokenSkipNewline(state);
			params = [node, parseUnary(state)];
			node = new OperatorNode(name, fn, params);
		}
		return node;
	}
	/**
	* nullish coalescing operator
	* @return {Node} node
	* @private
	*/
	function parseNullishCoalescing(state) {
		var node = parseLeftHandOperators(state);
		while (state.token === "??") {
			getTokenSkipNewline(state);
			node = new OperatorNode("??", "nullish", [node, parseLeftHandOperators(state)]);
		}
		return node;
	}
	/**
	* Left hand operators: factorial x!, ctranspose x'
	* @return {Node} node
	* @private
	*/
	function parseLeftHandOperators(state) {
		var node = parseCustomNodes(state), name, fn, params;
		var operators = {
			"!": "factorial",
			"'": "ctranspose"
		};
		while (hasOwnProperty(operators, state.token)) {
			name = state.token;
			fn = operators[name];
			getToken(state);
			params = [node];
			node = new OperatorNode(name, fn, params);
			node = parseAccessors(state, node);
		}
		return node;
	}
	/**
	* Parse a custom node handler. A node handler can be used to process
	* nodes in a custom way, for example for handling a plot.
	*
	* A handler must be passed as second argument of the parse function.
	* - must extend math.Node
	* - must contain a function _compile(defs: Object) : string
	* - must contain a function find(filter: Object) : Node[]
	* - must contain a function toString() : string
	* - the constructor is called with a single argument containing all parameters
	*
	* For example:
	*
	*     nodes = {
	*       'plot': PlotHandler
	*     }
	*
	* The constructor of the handler is called as:
	*
	*     node = new PlotHandler(params)
	*
	* The handler will be invoked when evaluating an expression like:
	*
	*     node = math.parse('plot(sin(x), x)', nodes)
	*
	* @return {Node} node
	* @private
	*/
	function parseCustomNodes(state) {
		var params = [];
		if (state.tokenType === TOKENTYPE.SYMBOL && hasOwnProperty(state.extraNodes, state.token)) {
			var CustomNode = state.extraNodes[state.token];
			getToken(state);
			if (state.token === "(") {
				params = [];
				openParams(state);
				getToken(state);
				if (state.token !== ")") {
					params.push(parseAssignment(state));
					while (state.token === ",") {
						getToken(state);
						params.push(parseAssignment(state));
					}
				}
				if (state.token !== ")") throw createSyntaxError(state, "Parenthesis ) expected");
				closeParams(state);
				getToken(state);
			}
			return new CustomNode(params);
		}
		return parseSymbol(state);
	}
	/**
	* parse symbols: functions, variables, constants, units
	* @return {Node} node
	* @private
	*/
	function parseSymbol(state) {
		var node, name;
		if (state.tokenType === TOKENTYPE.SYMBOL || state.tokenType === TOKENTYPE.DELIMITER && state.token in NAMED_DELIMITERS) {
			name = state.token;
			getToken(state);
			if (hasOwnProperty(CONSTANTS, name)) node = new ConstantNode(CONSTANTS[name]);
			else if (NUMERIC_CONSTANTS.includes(name)) node = new ConstantNode(numeric(name, "number"));
			else node = new SymbolNode(name);
			node = parseAccessors(state, node);
			return node;
		}
		return parseString(state);
	}
	/**
	* parse accessors:
	* - function invocation in round brackets (...), for example sqrt(2) or sqrt?.(2) with optional chaining
	* - index enclosed in square brackets [...], for example A[2,3] or A?.[2,3] with optional chaining
	* - dot notation for properties, like foo.bar or foo?.bar with optional chaining
	* @param {Object} state
	* @param {Node} node    Node on which to apply the parameters. If there
	*                       are no parameters in the expression, the node
	*                       itself is returned
	* @param {string[]} [types]  Filter the types of notations
	*                            can be ['(', '[', '.']
	* @return {Node} node
	* @private
	*/
	function parseAccessors(state, node, types) {
		var params;
		while (true) {
			var optional = false;
			if (state.token === "?.") {
				optional = true;
				getToken(state);
			}
			var hasNextAccessor = (state.token === "(" || state.token === "[" || state.token === ".") && (!types || types.includes(state.token));
			if (!(optional || hasNextAccessor)) break;
			params = [];
			if (state.token === "(") {
				if (optional || isSymbolNode(node) || isAccessorNode(node)) {
					openParams(state);
					getToken(state);
					if (state.token !== ")") {
						params.push(parseAssignment(state));
						while (state.token === ",") {
							getToken(state);
							params.push(parseAssignment(state));
						}
					}
					if (state.token !== ")") throw createSyntaxError(state, "Parenthesis ) expected");
					closeParams(state);
					getToken(state);
					node = new FunctionNode(node, params, optional);
				} else return node;
			} else if (state.token === "[") {
				openParams(state);
				getToken(state);
				if (state.token !== "]") {
					params.push(parseAssignment(state));
					while (state.token === ",") {
						getToken(state);
						params.push(parseAssignment(state));
					}
				}
				if (state.token !== "]") throw createSyntaxError(state, "Parenthesis ] expected");
				closeParams(state);
				getToken(state);
				node = new AccessorNode(node, new IndexNode(params), optional);
			} else {
				if (!optional) getToken(state);
				if (!(state.tokenType === TOKENTYPE.SYMBOL || state.tokenType === TOKENTYPE.DELIMITER && state.token in NAMED_DELIMITERS)) {
					var message = "Property name expected after ";
					message += optional ? "optional chain" : "dot";
					throw createSyntaxError(state, message);
				}
				params.push(new ConstantNode(state.token));
				getToken(state);
				node = new AccessorNode(node, new IndexNode(params, true), optional);
			}
		}
		return node;
	}
	/**
	* Parse a single or double quoted string.
	* @return {Node} node
	* @private
	*/
	function parseString(state) {
		var node, str;
		if (state.token === "\"" || state.token === "'") {
			str = parseStringToken(state, state.token);
			node = new ConstantNode(str);
			node = parseAccessors(state, node);
			return node;
		}
		return parseMatrix(state);
	}
	/**
	* Parse a string surrounded by single or double quotes
	* @param {Object} state
	* @param {"'" | "\""} quote
	* @return {string}
	*/
	function parseStringToken(state, quote) {
		var str = "";
		while (currentCharacter(state) !== "" && currentCharacter(state) !== quote) if (currentCharacter(state) === "\\") {
			next(state);
			var char = currentCharacter(state);
			var escapeChar = ESCAPE_CHARACTERS[char];
			if (escapeChar !== void 0) {
				str += escapeChar;
				state.index += 1;
			} else if (char === "u") {
				var unicode = state.expression.slice(state.index + 1, state.index + 5);
				if (/^[0-9A-Fa-f]{4}$/.test(unicode)) {
					str += String.fromCharCode(parseInt(unicode, 16));
					state.index += 5;
				} else throw createSyntaxError(state, "Invalid unicode character \\u".concat(unicode));
			} else throw createSyntaxError(state, "Bad escape character \\".concat(char));
		} else {
			str += currentCharacter(state);
			next(state);
		}
		getToken(state);
		if (state.token !== quote) throw createSyntaxError(state, "End of string ".concat(quote, " expected"));
		getToken(state);
		return str;
	}
	/**
	* parse the matrix
	* @return {Node} node
	* @private
	*/
	function parseMatrix(state) {
		var array, params, rows, cols;
		if (state.token === "[") {
			openParams(state);
			getToken(state);
			if (state.token !== "]") {
				var row = parseRow(state);
				if (state.token === ";") {
					rows = 1;
					params = [row];
					while (state.token === ";") {
						getToken(state);
						if (state.token !== "]") {
							params[rows] = parseRow(state);
							rows++;
						}
					}
					if (state.token !== "]") throw createSyntaxError(state, "End of matrix ] expected");
					closeParams(state);
					getToken(state);
					cols = params[0].items.length;
					for (var r = 1; r < rows; r++) if (params[r].items.length !== cols) throw createError(state, "Column dimensions mismatch (" + params[r].items.length + " !== " + cols + ")");
					array = new ArrayNode(params);
				} else {
					if (state.token !== "]") throw createSyntaxError(state, "End of matrix ] expected");
					closeParams(state);
					getToken(state);
					array = row;
				}
			} else {
				closeParams(state);
				getToken(state);
				array = new ArrayNode([]);
			}
			return parseAccessors(state, array);
		}
		return parseObject(state);
	}
	/**
	* Parse a single comma-separated row from a matrix, like 'a, b, c'
	* @return {ArrayNode} node
	*/
	function parseRow(state) {
		var params = [parseAssignment(state)];
		var len = 1;
		while (state.token === ",") {
			getToken(state);
			if (state.token !== "]" && state.token !== ";") {
				params[len] = parseAssignment(state);
				len++;
			}
		}
		return new ArrayNode(params);
	}
	/**
	* parse an object, enclosed in angle brackets{...}, for example {value: 2}
	* @return {Node} node
	* @private
	*/
	function parseObject(state) {
		if (state.token === "{") {
			openParams(state);
			var key;
			var properties = {};
			do {
				getToken(state);
				if (state.token !== "}") {
					if (state.token === "\"" || state.token === "'") key = parseStringToken(state, state.token);
					else if (state.tokenType === TOKENTYPE.SYMBOL || state.tokenType === TOKENTYPE.DELIMITER && state.token in NAMED_DELIMITERS) {
						key = state.token;
						getToken(state);
					} else throw createSyntaxError(state, "Symbol or string expected as object key");
					if (state.token !== ":") throw createSyntaxError(state, "Colon : expected after object key");
					getToken(state);
					properties[key] = parseAssignment(state);
				}
			} while (state.token === ",");
			if (state.token !== "}") throw createSyntaxError(state, "Comma , or bracket } expected after object value");
			closeParams(state);
			getToken(state);
			var node = new ObjectNode(properties);
			node = parseAccessors(state, node);
			return node;
		}
		return parseNumber(state);
	}
	/**
	* parse a number
	* @return {Node} node
	* @private
	*/
	function parseNumber(state) {
		var numberStr;
		if (state.tokenType === TOKENTYPE.NUMBER) {
			numberStr = state.token;
			getToken(state);
			var numericType = safeNumberType(numberStr, config);
			return new ConstantNode(numeric(numberStr, numericType));
		}
		return parseParentheses(state);
	}
	/**
	* parentheses
	* @return {Node} node
	* @private
	*/
	function parseParentheses(state) {
		var node;
		if (state.token === "(") {
			openParams(state);
			getToken(state);
			node = parseAssignment(state);
			if (state.token !== ")") throw createSyntaxError(state, "Parenthesis ) expected");
			closeParams(state);
			getToken(state);
			node = new ParenthesisNode(node);
			node = parseAccessors(state, node);
			return node;
		}
		return parseEnd(state);
	}
	/**
	* Evaluated when the expression is not yet ended but expected to end
	* @return {Node} res
	* @private
	*/
	function parseEnd(state) {
		if (state.token === "") throw createSyntaxError(state, "Unexpected end of expression");
		else throw createSyntaxError(state, "Value expected");
	}
	/**
	* Shortcut for getting the current row value (one based)
	* Returns the line of the currently handled expression
	* @private
	*/
	/**
	* Shortcut for getting the current col value (one based)
	* Returns the column (position) where the last state.token starts
	* @private
	*/
	function col(state) {
		return state.index - state.token.length + 1;
	}
	/**
	* Create an error
	* @param {Object} state
	* @param {string} message
	* @return {SyntaxError} instantiated error
	* @private
	*/
	function createSyntaxError(state, message) {
		var c = col(state);
		var error = /* @__PURE__ */ new SyntaxError(message + " (char " + c + ")");
		error.char = c;
		return error;
	}
	/**
	* Create an error
	* @param {Object} state
	* @param {string} message
	* @return {Error} instantiated error
	* @private
	*/
	function createError(state, message) {
		var c = col(state);
		var error = /* @__PURE__ */ new SyntaxError(message + " (char " + c + ")");
		error.char = c;
		return error;
	}
	typed.addConversion({
		from: "string",
		to: "Node",
		convert: parse
	});
	return parse;
});
//#endregion
//#region node_modules/mathjs/lib/esm/function/matrix/size.js
var name$5 = "size";
var createSize = /* #__PURE__ */ factory(name$5, ["typed"], (_ref) => {
	var { typed } = _ref;
	/**
	* Calculate the size of a matrix or scalar. Always returns an Array containing numbers.
	*
	* Note that in mathjs v14 and older, function size could return a Matrix depending on
	* the input type and configuration.
	*
	* Syntax:
	*
	*     math.size(x)
	*
	* Examples:
	*
	*     math.size(2.3)                       // returns []
	*     math.size('hello world')             // returns [11]
	*
	*     const A = [[1, 2, 3], [4, 5, 6]]
	*     math.size(A)                         // returns [2, 3]
	*     math.size(math.range(1,6).toArray()) // returns [5]
	*
	* See also:
	*
	*     count, resize, squeeze, subset
	*
	* @param {boolean | number | Complex | Unit | string | Array | Matrix} x  A matrix
	* @return {Array} A vector with size of `x`.
	*/
	return typed(name$5, {
		Matrix: (x) => x.size(),
		Array: arraySize,
		string: (x) => [x.length],
		"number | Complex | BigNumber | Unit | boolean | null": (_x) => []
	});
});
//#endregion
//#region node_modules/mathjs/lib/esm/function/relational/equalScalar.js
var name$4 = "equalScalar";
var createEqualScalarNumber = factory(name$4, ["typed", "config"], (_ref2) => {
	var { typed, config } = _ref2;
	return typed(name$4, { "number, number": function number_number(x, y) {
		return nearlyEqual(x, y, config.relTol, config.absTol);
	} });
});
//#endregion
//#region node_modules/mathjs/lib/esm/function/relational/equal.js
var name$3 = "equal";
var createEqualNumber = factory(name$3, ["typed", "equalScalar"], (_ref2) => {
	var { typed, equalScalar } = _ref2;
	return typed(name$3, { "any, any": function any_any(x, y) {
		if (x === null) return y === null;
		if (y === null) return x === null;
		if (x === void 0) return y === void 0;
		if (y === void 0) return x === void 0;
		return equalScalar(x, y);
	} });
});
//#endregion
//#region node_modules/mathjs/lib/esm/function/utils/isBounded.js
var name$2 = "isBounded";
var createIsBounded = /* #__PURE__ */ factory(name$2, ["typed"], (_ref) => {
	var { typed } = _ref;
	/**
	* Test whether a value is bounded. For scalars, this test is equivalent
	* to the isFinite finiteness test. On the other hand, a Matrix or Array
	* is defined to be bounded if every entry is finite.
	*
	* Syntax:
	*
	*     math.isBounded(x)
	*
	* Examples:
	*
	*    math.isBounded(0)                        // returns true
	*    math.isBounded(NaN)                      // returns false
	*    math.isBounded(math.bignumber(Infinity)) // returns false
	*    math.isBounded(math.fraction(1,3))       // returns true
	*    math.isBounded(math.complex('2 - 4i'))   // returns true
	*    math.isBounded(-10000000000000000n)      // returns true
	*    math.isBounded(undefined)                // returns false
	*    math.isBounded(null)                     // returns false
	*    math.isBounded([0.001, -3n, 0])          // returns true
	*    math.isBounded([2, -Infinity, -3])       // returns false
	*
	* See also:
	*
	*    isFinite, isNumeric, isPositive, isNegative, isNaN
	*
	* @param {number | BigNumber | bigint | Complex | Fraction | Unit | Array | Matrix} x       Value to be tested
	* @return {boolean}  Returns true when `x` is bounded.
	*/
	return typed(name$2, {
		number: (n) => Number.isFinite(n),
		"BigNumber | Complex": (x) => x.isFinite(),
		"bigint | Fraction": () => true,
		"null | undefined": () => false,
		Unit: typed.referToSelf((self) => (x) => self(x.value)),
		"Array | Matrix": typed.referToSelf((self) => (A) => {
			if (!Array.isArray(A)) A = A.valueOf();
			return A.every((entry) => self(entry));
		})
	});
});
var createNumeric = /* #__PURE__ */ factory("numeric", [
	"number",
	"?bignumber",
	"?fraction"
], (_ref) => {
	var { number: _number, bignumber, fraction } = _ref;
	var validInputTypes = {
		string: true,
		number: true,
		BigNumber: true,
		Fraction: true
	};
	var validOutputTypes = {
		number: (x) => _number(x),
		BigNumber: bignumber ? (x) => bignumber(x) : noBignumber,
		bigint: (x) => BigInt(x),
		Fraction: fraction ? (x) => fraction(x) : noFraction
	};
	/**
	* Convert a numeric input to a specific numeric type: number, BigNumber, bigint, or Fraction.
	*
	* Syntax:
	*
	*    math.numeric(x)
	*    math.numeric(value, outputType)
	*
	* Examples:
	*
	*    math.numeric('4')                           // returns 4
	*    math.numeric('4', 'number')                 // returns 4
	*    math.numeric('4', 'bigint')                 // returns 4n
	*    math.numeric('4', 'BigNumber')              // returns BigNumber 4
	*    math.numeric('4', 'Fraction')               // returns Fraction 4
	*    math.numeric(4, 'Fraction')                 // returns Fraction 4
	*    math.numeric(math.fraction(2, 5), 'number') // returns 0.4
	*
	* See also:
	*
	*    number, fraction, bignumber, bigint, string, format
	*
	* History:
	*
	*    v6       Created
	*    v13      Added `bigint` support
	*    v14.2.1  Prefer mathjs `bigint()` to built-in `BigInt()`
	*
	* @param {string | number | BigNumber | bigint | Fraction } value
	*              A numeric value or a string containing a numeric value
	* @param {string} outputType
	*              Desired numeric output type.
	*              Available values: 'number', 'BigNumber', or 'Fraction'
	* @return {number | BigNumber | bigint | Fraction}
	*              Returns an instance of the numeric in the requested type
	*/
	return function numeric(value) {
		var outputType = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "number";
		if ((arguments.length > 2 ? arguments[2] : void 0) !== void 0) throw new SyntaxError("numeric() takes one or two arguments");
		var inputType = typeOf(value);
		if (!(inputType in validInputTypes)) throw new TypeError("Cannot convert " + value + " of type \"" + inputType + "\"; valid input types are " + Object.keys(validInputTypes).join(", "));
		if (!(outputType in validOutputTypes)) throw new TypeError("Cannot convert " + value + " to type \"" + outputType + "\"; valid output types are " + Object.keys(validOutputTypes).join(", "));
		if (outputType === inputType) return value;
		else return validOutputTypes[outputType](value);
	};
});
var createReplacer = /* #__PURE__ */ factory("replacer", [], () => {
	/**
	* Stringify data types into their JSON representation.
	* Most data types can be serialized using their `.toJSON` method,
	* but not all, for example the number `Infinity`. For these cases you have
	* to use the replacer. Example usage:
	*
	*     JSON.stringify([2, Infinity], math.replacer)
	*
	* @param {string} key
	* @param {*} value
	* @returns {*} Returns the replaced object
	*/
	return function replacer(key, value) {
		if (typeof value === "number" && (!Number.isFinite(value) || isNaN(value))) return {
			mathjs: "number",
			value: String(value)
		};
		if (typeof value === "bigint") return {
			mathjs: "bigint",
			value: String(value)
		};
		return value;
	};
});
//#endregion
//#region node_modules/mathjs/lib/esm/factoriesNumber.js
var createUnaryMinus = /* #__PURE__ */ createNumberFactory("unaryMinus", unaryMinusNumber);
var createUnaryPlus = /* #__PURE__ */ createNumberFactory("unaryPlus", unaryPlusNumber);
var createAbs = /* #__PURE__ */ createNumberFactory("abs", absNumber);
var createExp = /* #__PURE__ */ createNumberFactory("exp", expNumber);
var createMultiply = /* #__PURE__ */ createNumberFactory("multiply", multiplyNumber);
var createSqrt = /* #__PURE__ */ createNumberFactory("sqrt", sqrtNumber);
var createSubtract = /* #__PURE__ */ createNumberFactory("subtract", subtractNumber);
var createPow = /* #__PURE__ */ createNumberFactory("pow", powNumber);
var createLog = /* #__PURE__ */ createNumberOptionalSecondArgFactory("log", logNumber);
var createAdd = /* #__PURE__ */ createNumberFactory("add", addNumber);
var createDivide = /* #__PURE__ */ createNumberFactory("divide", divideNumber);
var createMatrix = /* #__PURE__ */ factory("matrix", [], () => noMatrix);
var createSubset = /* #__PURE__ */ factory("subset", [], () => noSubset);
createNumberFactory("combinations", combinationsNumber);
createNumberFactory("gamma", gammaNumber);
createNumberFactory("lgamma", lgammaNumber);
var createCos = /* #__PURE__ */ createNumberFactory("cos", cosNumber);
var createSin = /* #__PURE__ */ createNumberFactory("sin", sinNumber);
var createTan = /* #__PURE__ */ createNumberFactory("tan", tanNumber);
var createIsZero = /* #__PURE__ */ createNumberFactory("isZero", isZeroNumber);
function createNumberFactory(name, fn) {
	return factory(name, ["typed"], (_ref) => {
		var { typed } = _ref;
		return typed(fn);
	});
}
function createNumberOptionalSecondArgFactory(name, fn) {
	return factory(name, ["typed"], (_ref2) => {
		var { typed } = _ref2;
		return typed({
			number: fn,
			"number,number": fn
		});
	});
}
//#endregion
//#region node_modules/mathjs/lib/esm/error/ArgumentsError.js
/**
* Create a syntax error with the message:
*     'Wrong number of arguments in function <fn> (<count> provided, <min>-<max> expected)'
* @param {string} fn     Function name
* @param {number} count  Actual argument count
* @param {number} min    Minimum required argument count
* @param {number} [max]  Maximum required argument count
* @extends Error
*/
function ArgumentsError(fn, count, min, max) {
	if (!(this instanceof ArgumentsError)) throw new SyntaxError("Constructor must be called with the new operator");
	this.fn = fn;
	this.count = count;
	this.min = min;
	this.max = max;
	this.message = "Wrong number of arguments in function " + fn + " (" + count + " provided, " + min + (max !== void 0 && max !== null ? "-" + max : "") + " expected)";
	this.stack = (/* @__PURE__ */ new Error()).stack;
}
ArgumentsError.prototype = /* @__PURE__ */ new Error();
ArgumentsError.prototype.constructor = Error;
ArgumentsError.prototype.name = "ArgumentsError";
ArgumentsError.prototype.isArgumentsError = true;
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesTyped.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var typedDependencies = { createTyped };
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesAbs.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var absDependencies = {
	typedDependencies,
	createAbs
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var NodeDependencies = { createNode };
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesSubset.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var subsetDependencies = { createSubset };
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesAccessorNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var AccessorNodeDependencies = {
	NodeDependencies,
	subsetDependencies,
	createAccessorNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesAdd.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var addDependencies = {
	typedDependencies,
	createAdd
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesArrayNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var ArrayNodeDependencies = {
	NodeDependencies,
	createArrayNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesMatrix.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var matrixDependencies = { createMatrix };
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesAssignmentNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var AssignmentNodeDependencies = {
	matrixDependencies,
	NodeDependencies,
	subsetDependencies,
	createAssignmentNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesNumber.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var numberDependencies = {
	typedDependencies,
	createNumber
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesPow.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var powDependencies = {
	typedDependencies,
	createPow
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesBlockNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var BlockNodeDependencies = {
	NodeDependencies,
	ResultSetDependencies: { createResultSet },
	createBlockNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesConditionalNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var ConditionalNodeDependencies = {
	NodeDependencies,
	createConditionalNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesIsBounded.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var isBoundedDependencies = {
	typedDependencies,
	createIsBounded
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesConstantNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var ConstantNodeDependencies = {
	NodeDependencies,
	isBoundedDependencies,
	createConstantNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesFunctionAssignmentNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var FunctionAssignmentNodeDependencies = {
	NodeDependencies,
	typedDependencies,
	createFunctionAssignmentNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesSymbolNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var SymbolNodeDependencies = {
	NodeDependencies,
	createSymbolNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesFunctionNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var FunctionNodeDependencies = {
	NodeDependencies,
	SymbolNodeDependencies,
	createFunctionNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesIndexNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var IndexNodeDependencies = {
	NodeDependencies,
	sizeDependencies: {
		typedDependencies,
		createSize
	},
	createIndexNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesObjectNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var ObjectNodeDependencies = {
	NodeDependencies,
	createObjectNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesOperatorNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var OperatorNodeDependencies = {
	NodeDependencies,
	createOperatorNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesParenthesisNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var ParenthesisNodeDependencies = {
	NodeDependencies,
	createParenthesisNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesRangeNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var RangeNodeDependencies = {
	NodeDependencies,
	createRangeNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesRelationalNode.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var RelationalNodeDependencies = {
	NodeDependencies,
	createRelationalNode
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesNumeric.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var numericDependencies = {
	numberDependencies,
	createNumeric
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesParse.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var parseDependencies = {
	AccessorNodeDependencies,
	ArrayNodeDependencies,
	AssignmentNodeDependencies,
	BlockNodeDependencies,
	ConditionalNodeDependencies,
	ConstantNodeDependencies,
	FunctionAssignmentNodeDependencies,
	FunctionNodeDependencies,
	IndexNodeDependencies,
	ObjectNodeDependencies,
	OperatorNodeDependencies,
	ParenthesisNodeDependencies,
	RangeNodeDependencies,
	RelationalNodeDependencies,
	SymbolNodeDependencies,
	numericDependencies,
	typedDependencies,
	createParse
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesDivide.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var divideDependencies = {
	typedDependencies,
	createDivide
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesMultiply.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var multiplyDependencies = {
	typedDependencies,
	createMultiply
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesSqrt.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var sqrtDependencies = {
	typedDependencies,
	createSqrt
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesSubtract.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var subtractDependencies = {
	typedDependencies,
	createSubtract
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesCos.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var cosDependencies = {
	typedDependencies,
	createCos
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesUnaryPlus.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var unaryPlusDependencies = {
	typedDependencies,
	createUnaryPlus
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesEqual.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var equalDependencies = {
	equalScalarDependencies: {
		typedDependencies,
		createEqualScalar: createEqualScalarNumber
	},
	typedDependencies,
	createEqual: createEqualNumber
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesIsZero.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var isZeroDependencies = {
	typedDependencies,
	createIsZero
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesReplacer.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var replacerDependencies = { createReplacer };
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesResolve.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var resolveDependencies = {
	ConstantNodeDependencies,
	FunctionNodeDependencies,
	OperatorNodeDependencies,
	ParenthesisNodeDependencies,
	parseDependencies,
	typedDependencies,
	createResolve
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesSimplifyConstant.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var simplifyConstantDependencies = {
	AccessorNodeDependencies,
	ArrayNodeDependencies,
	ConstantNodeDependencies,
	FunctionNodeDependencies,
	IndexNodeDependencies,
	ObjectNodeDependencies,
	OperatorNodeDependencies,
	SymbolNodeDependencies,
	isBoundedDependencies,
	matrixDependencies,
	typedDependencies,
	createSimplifyConstant
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesSimplifyCore.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var simplifyCoreDependencies = {
	AccessorNodeDependencies,
	ArrayNodeDependencies,
	ConstantNodeDependencies,
	FunctionNodeDependencies,
	IndexNodeDependencies,
	ObjectNodeDependencies,
	OperatorNodeDependencies,
	ParenthesisNodeDependencies,
	SymbolNodeDependencies,
	addDependencies,
	divideDependencies,
	equalDependencies,
	isZeroDependencies,
	multiplyDependencies,
	parseDependencies,
	powDependencies,
	subtractDependencies,
	typedDependencies,
	createSimplifyCore
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesSimplify.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var simplifyDependencies = {
	AccessorNodeDependencies,
	ArrayNodeDependencies,
	ConstantNodeDependencies,
	FunctionNodeDependencies,
	IndexNodeDependencies,
	ObjectNodeDependencies,
	OperatorNodeDependencies,
	ParenthesisNodeDependencies,
	SymbolNodeDependencies,
	equalDependencies,
	parseDependencies,
	replacerDependencies,
	resolveDependencies,
	simplifyConstantDependencies,
	simplifyCoreDependencies,
	typedDependencies,
	createSimplify
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesDerivative.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var derivativeDependencies = {
	ConstantNodeDependencies,
	FunctionNodeDependencies,
	OperatorNodeDependencies,
	ParenthesisNodeDependencies,
	SymbolNodeDependencies,
	equalDependencies,
	isZeroDependencies,
	numericDependencies,
	parseDependencies,
	simplifyDependencies,
	typedDependencies,
	createDerivative
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesE.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var eDependencies = { createE };
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesExp.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var expDependencies = {
	typedDependencies,
	createExp
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesLog.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var logDependencies = {
	typedDependencies,
	createLog
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesPi.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var piDependencies = { createPi };
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesRationalize.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var rationalizeDependencies = {
	AccessorNodeDependencies,
	ArrayNodeDependencies,
	ConstantNodeDependencies,
	FunctionNodeDependencies,
	IndexNodeDependencies,
	ObjectNodeDependencies,
	OperatorNodeDependencies,
	ParenthesisNodeDependencies,
	SymbolNodeDependencies,
	addDependencies,
	divideDependencies,
	equalDependencies,
	isZeroDependencies,
	matrixDependencies,
	multiplyDependencies,
	parseDependencies,
	powDependencies,
	simplifyDependencies,
	simplifyConstantDependencies,
	simplifyCoreDependencies,
	subtractDependencies,
	typedDependencies,
	createRationalize
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesSin.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var sinDependencies = {
	typedDependencies,
	createSin
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesTan.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var tanDependencies = {
	typedDependencies,
	createTan
};
//#endregion
//#region node_modules/mathjs/lib/esm/entry/dependenciesNumber/dependenciesUnaryMinus.generated.js
/**
* THIS FILE IS AUTO-GENERATED
* DON'T MAKE CHANGES HERE
*/
var unaryMinusDependencies = {
	typedDependencies,
	createUnaryMinus
};
//#endregion
//#region node_modules/mathjs/lib/esm/utils/emitter.js
var import_tiny_emitter = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	function E() {}
	E.prototype = {
		on: function(name, callback, ctx) {
			var e = this.e || (this.e = {});
			(e[name] || (e[name] = [])).push({
				fn: callback,
				ctx
			});
			return this;
		},
		once: function(name, callback, ctx) {
			var self = this;
			function listener() {
				self.off(name, listener);
				callback.apply(ctx, arguments);
			}
			listener._ = callback;
			return this.on(name, listener, ctx);
		},
		emit: function(name) {
			var data = [].slice.call(arguments, 1);
			var evtArr = ((this.e || (this.e = {}))[name] || []).slice();
			var i = 0;
			var len = evtArr.length;
			for (; i < len; i++) evtArr[i].fn.apply(evtArr[i].ctx, data);
			return this;
		},
		off: function(name, callback) {
			var e = this.e || (this.e = {});
			var evts = e[name];
			var liveEvents = [];
			if (evts && callback) {
				for (var i = 0, len = evts.length; i < len; i++) if (evts[i].fn !== callback && evts[i].fn._ !== callback) liveEvents.push(evts[i]);
			}
			liveEvents.length ? e[name] = liveEvents : delete e[name];
			return this;
		}
	};
	module.exports = E;
	module.exports.TinyEmitter = E;
})))(), 1);
/**
* Extend given object with emitter functions `on`, `off`, `once`, `emit`
* @param {Object} obj
* @return {Object} obj
*/
function mixin(obj) {
	var emitter = new import_tiny_emitter.default();
	obj.on = emitter.on.bind(emitter);
	obj.off = emitter.off.bind(emitter);
	obj.once = emitter.once.bind(emitter);
	obj.emit = emitter.emit.bind(emitter);
	return obj;
}
//#endregion
//#region node_modules/mathjs/lib/esm/core/function/import.js
function importFactory(typed, load, math, importedFactories) {
	/**
	* Import functions from an object or a module.
	*
	* This function is only available on a mathjs instance created using `create`.
	*
	* Syntax:
	*
	*    math.import(functions)
	*    math.import(functions, options)
	*
	* Where:
	*
	* - `functions: Object`
	*   An object with functions or factories to be imported.
	* - `options: Object` An object with import options. Available options:
	*   - `override: boolean`
	*     If true, existing functions will be overwritten. False by default.
	*   - `silent: boolean`
	*     If true, the function will not throw errors on duplicates or invalid
	*     types. False by default.
	*   - `wrap: boolean`
	*     If true, the functions will be wrapped in a wrapper function
	*     which converts data types like Matrix to primitive data types like Array.
	*     The wrapper is needed when extending math.js with libraries which do not
	*     support these data type. False by default.
	*
	* Examples:
	*
	*    import { create, all } from 'mathjs'
	*    import * as numbers from 'numbers'
	*
	*    // create a mathjs instance
	*    const math = create(all)
	*
	*    // define new functions and variables
	*    math.import({
	*      myvalue: 42,
	*      hello: function (name) {
	*        return 'hello, ' + name + '!'
	*      }
	*    })
	*
	*    // use the imported function and variable
	*    math.myvalue * 2               // 84
	*    math.hello('user')             // 'hello, user!'
	*
	*    // import the npm module 'numbers'
	*    // (must be installed first with `npm install numbers`)
	*    math.import(numbers, {wrap: true})
	*
	*    math.fibonacci(7) // returns 13
	*
	* History:
	*
	*    v0.2   Created
	*    v0.7   Changed second parameter to an options object
	*    v2     Dropped support for direct import of a module by name
	*    v14.2  Add facility for specifying the former name of an import
	*
	* @param {Object | Array} functions  Object with functions to be imported.
	* @param {Object} [options]          Import options.
	*/
	function mathImport(functions, options) {
		var num = arguments.length;
		if (num !== 1 && num !== 2) throw new ArgumentsError("import", num, 1, 2);
		if (!options) options = {};
		function flattenImports(flatValues, value, name) {
			if (Array.isArray(value)) value.forEach((item) => flattenImports(flatValues, item));
			else if (isObject(value) || isModule(value)) {
				for (var _name in value) if (hasOwnProperty(value, _name)) flattenImports(flatValues, value[_name], _name);
			} else if (isFactory(value) || name !== void 0) {
				var flatName = isFactory(value) ? isTransformFunctionFactory(value) ? value.fn + ".transform" : value.fn : name;
				if (hasOwnProperty(flatValues, flatName) && flatValues[flatName] !== value && !options.silent) throw new Error("Cannot import \"" + flatName + "\" twice");
				flatValues[flatName] = value;
			} else if (!options.silent) throw new TypeError("Factory, Object, or Array expected");
		}
		var flatValues = {};
		flattenImports(flatValues, functions);
		for (var name in flatValues) if (hasOwnProperty(flatValues, name)) {
			var value = flatValues[name];
			if (isFactory(value)) _importFactory(value, options);
			else if (isSupportedType(value)) _import(name, value, options);
			else if (!options.silent) throw new TypeError("Factory, Object, or Array expected");
		}
	}
	/**
	* Add a property to the math namespace
	* @param {string} name
	* @param {*} value
	* @param {Object} options  See import for a description of the options
	* @private
	*/
	function _import(name, value, options) {
		var _math$Unit;
		if (options.wrap && typeof value === "function") value = _wrap(value);
		if (hasTypedFunctionSignature(value)) value = typed(name, { [value.signature]: value });
		if (typed.isTypedFunction(math[name]) && typed.isTypedFunction(value)) {
			if (options.override) value = typed(name, value.signatures);
			else value = typed(math[name], value);
			math[name] = value;
			delete importedFactories[name];
			_importTransform(name, value);
			math.emit("import", name, function resolver() {
				return value;
			});
			return;
		}
		var isDefined = math[name] !== void 0;
		var isValuelessUnit = (_math$Unit = math.Unit) === null || _math$Unit === void 0 ? void 0 : _math$Unit.isValuelessUnit(name);
		if (!isDefined && !isValuelessUnit || options.override) {
			math[name] = value;
			delete importedFactories[name];
			_importTransform(name, value);
			math.emit("import", name, function resolver() {
				return value;
			});
			return;
		}
		if (!options.silent) throw new Error("Cannot import \"" + name + "\": already exists");
	}
	function _importTransform(name, value) {
		if (value && typeof value.transform === "function") {
			math.expression.transform[name] = value.transform;
			if (allowedInExpressions(name)) math.expression.mathWithTransform[name] = value.transform;
		} else {
			delete math.expression.transform[name];
			if (allowedInExpressions(name)) math.expression.mathWithTransform[name] = value;
		}
	}
	function _deleteTransform(name) {
		delete math.expression.transform[name];
		if (allowedInExpressions(name)) math.expression.mathWithTransform[name] = math[name];
		else delete math.expression.mathWithTransform[name];
	}
	/**
	* Create a wrapper a round an function which converts the arguments
	* to their primitive values (like convert a Matrix to Array)
	* @param {Function} fn
	* @return {Function} Returns the wrapped function
	* @private
	*/
	function _wrap(fn) {
		var wrapper = function wrapper() {
			var args = [];
			for (var i = 0, len = arguments.length; i < len; i++) {
				var arg = arguments[i];
				args[i] = arg && arg.valueOf();
			}
			return fn.apply(math, args);
		};
		if (fn.transform) wrapper.transform = fn.transform;
		return wrapper;
	}
	/**
	* Import an instance of a factory into math.js
	* @param {function(scope: object)} factory
	* @param {Object} options  See import for a description of the options
	* @param {string} [name=factory.name] Optional custom name
	* @private
	*/
	function _importFactory(factory, options) {
		var _factory$meta$formerl, _factory$meta;
		var name = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : factory.fn;
		if (name.includes(".")) throw new Error("Factory name should not contain a nested path. Name: " + JSON.stringify(name));
		var namespace = isTransformFunctionFactory(factory) ? math.expression.transform : math;
		var existingTransform = name in math.expression.transform;
		var existing = hasOwnProperty(namespace, name) ? namespace[name] : void 0;
		var resolver = function resolver() {
			var dependencies = {};
			factory.dependencies.map(stripOptionalNotation).forEach((dependency) => {
				if (dependency.includes(".")) throw new Error("Factory dependency should not contain a nested path. Name: " + JSON.stringify(dependency));
				if (dependency === "math") dependencies.math = math;
				else if (dependency === "mathWithTransform") dependencies.mathWithTransform = math.expression.mathWithTransform;
				else if (dependency === "classes") dependencies.classes = math;
				else dependencies[dependency] = math[dependency];
			});
			var instance = /* #__PURE__ */ factory(dependencies);
			if (instance && typeof instance.transform === "function") throw new Error("Transforms cannot be attached to factory functions. Please create a separate function for it with export const path = \"expression.transform\"");
			if (existing === void 0 || options.override) return instance;
			if (typed.isTypedFunction(existing) && typed.isTypedFunction(instance)) return typed(existing, instance);
			if (options.silent) return existing;
			else throw new Error("Cannot import \"" + name + "\": already exists");
		};
		var former = (_factory$meta$formerl = (_factory$meta = factory.meta) === null || _factory$meta === void 0 ? void 0 : _factory$meta.formerly) !== null && _factory$meta$formerl !== void 0 ? _factory$meta$formerl : "";
		var needsTransform = isTransformFunctionFactory(factory) || factoryAllowedInExpressions(factory);
		var withTransform = math.expression.mathWithTransform;
		if (!factory.meta || factory.meta.lazy !== false) {
			lazy(namespace, name, resolver);
			if (former) lazy(namespace, former, resolver);
			if (existing && existingTransform) {
				_deleteTransform(name);
				if (former) _deleteTransform(former);
			} else if (needsTransform) {
				lazy(withTransform, name, () => namespace[name]);
				if (former) lazy(withTransform, former, () => namespace[name]);
			}
		} else {
			namespace[name] = resolver();
			if (former) namespace[former] = namespace[name];
			if (existing && existingTransform) {
				_deleteTransform(name);
				if (former) _deleteTransform(former);
			} else if (needsTransform) {
				lazy(withTransform, name, () => namespace[name]);
				if (former) lazy(withTransform, former, () => namespace[name]);
			}
		}
		importedFactories[name] = factory;
		math.emit("import", name, resolver);
	}
	/**
	* Check whether given object is a type which can be imported
	* @param {Function | number | string | boolean | null | Unit | Complex} object
	* @return {boolean}
	* @private
	*/
	function isSupportedType(object) {
		return typeof object === "function" || typeof object === "number" || typeof object === "string" || typeof object === "boolean" || object === null || isUnit(object) || isComplex(object) || isBigNumber(object) || isFraction(object) || isMatrix(object) || Array.isArray(object);
	}
	function isModule(object) {
		return typeof object === "object" && object[Symbol.toStringTag] === "Module";
	}
	function hasTypedFunctionSignature(fn) {
		return typeof fn === "function" && typeof fn.signature === "string";
	}
	function allowedInExpressions(name) {
		return !hasOwnProperty(unsafe, name);
	}
	function factoryAllowedInExpressions(factory) {
		return !factory.fn.includes(".") && !hasOwnProperty(unsafe, factory.fn) && (!factory.meta || !factory.meta.isClass);
	}
	function isTransformFunctionFactory(factory) {
		return factory !== void 0 && factory.meta !== void 0 && factory.meta.isTransformFunction === true || false;
	}
	var unsafe = {
		expression: true,
		type: true,
		docs: true,
		error: true,
		json: true,
		chain: true
	};
	return mathImport;
}
//#endregion
//#region node_modules/mathjs/lib/esm/core/create.js
/**
* Create a mathjs instance from given factory functions and optionally config
*
* Usage:
*
*     const mathjs1 = create({ createAdd, createMultiply, ...})
*     const config = { number: 'BigNumber' }
*     const mathjs2 = create(all, config)
*
* @param {Object} [factories] An object with factory functions
*                             The object can contain nested objects,
*                             all nested objects will be flattened.
* @param {Object} [config]    Available options:
*                            {number} relTol
*                              Minimum relative difference between two
*                              compared values, used by all comparison functions.
*                            {number} absTol
*                              Minimum absolute difference between two
*                              compared values, used by all comparison functions.
*                            {string} matrix
*                              A string 'Matrix' (default) or 'Array'.
*                            {string} number
*                              A string 'number' (default), 'BigNumber', or 'Fraction'
*                            {number} precision
*                              The number of significant digits for BigNumbers.
*                              Not applicable for Numbers.
*                            {boolean} predictable
*                              Predictable output type of functions. When true,
*                              output type depends only on the input types. When
*                              false (default), output type can vary depending
*                              on input values. For example `math.sqrt(-4)`
*                              returns `complex('2i')` when predictable is false, and
*                              returns `NaN` when true.
*                            {string} randomSeed
*                              Random seed for seeded pseudo random number generator.
*                              Set to null to randomly seed.
* @returns {Object} Returns a bare-bone math.js instance containing
*                   functions:
*                   - `import` to add new functions
*                   - `config` to change configuration
*                   - `on`, `off`, `once`, `emit` for events
*/
function create(factories, config) {
	var configInternal = (0, import_extends.default)({}, DEFAULT_CONFIG, config);
	if (typeof Object.create !== "function") throw new Error("ES5 not supported by this JavaScript engine. Please load the es5-shim and es5-sham library for compatibility.");
	var math = mixin({
		isNumber,
		isComplex,
		isBigNumber,
		isBigInt,
		isFraction,
		isUnit,
		isString,
		isArray,
		isMatrix,
		isCollection,
		isDenseMatrix,
		isSparseMatrix,
		isRange,
		isIndex,
		isBoolean,
		isResultSet,
		isHelp,
		isFunction,
		isDate,
		isRegExp,
		isObject,
		isMap,
		isPartitionedMap,
		isObjectWrappingMap,
		isNull,
		isUndefined,
		isAccessorNode,
		isArrayNode,
		isAssignmentNode,
		isBlockNode,
		isConditionalNode,
		isConstantNode,
		isFunctionAssignmentNode,
		isFunctionNode,
		isIndexNode,
		isNode,
		isObjectNode,
		isOperatorNode,
		isParenthesisNode,
		isRangeNode,
		isRelationalNode,
		isSymbolNode,
		isChain
	});
	math.config = configFactory(configInternal, math.emit);
	math.expression = {
		transform: {},
		mathWithTransform: { config: math.config }
	};
	var legacyFactories = [];
	var legacyInstances = [];
	/**
	* Load a function or data type from a factory.
	* If the function or data type already exists, the existing instance is
	* returned.
	* @param {Function} factory
	* @returns {*}
	*/
	function load(factory) {
		if (isFactory(factory)) return factory(math);
		var firstProperty = factory[Object.keys(factory)[0]];
		if (isFactory(firstProperty)) return firstProperty(math);
		if (!isLegacyFactory(factory)) {
			console.warn("Factory object with properties `type`, `name`, and `factory` expected", factory);
			throw new Error("Factory object with properties `type`, `name`, and `factory` expected");
		}
		var index = legacyFactories.indexOf(factory);
		var instance;
		if (index === -1) {
			if (factory.math === true) instance = factory.factory(math.type, configInternal, load, math.typed, math);
			else instance = factory.factory(math.type, configInternal, load, math.typed);
			legacyFactories.push(factory);
			legacyInstances.push(instance);
		} else instance = legacyInstances[index];
		return instance;
	}
	var importedFactories = {};
	function lazyTyped() {
		for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
		return math.typed.apply(math.typed, args);
	}
	lazyTyped.isTypedFunction = import_typed_function.default.isTypedFunction;
	var internalImport = importFactory(lazyTyped, load, math, importedFactories);
	math.import = internalImport;
	math.on("config", () => {
		Object.values(importedFactories).forEach((factory) => {
			if (factory && factory.meta && factory.meta.recreateOnConfigChange) internalImport(factory, { override: true });
		});
	});
	math.create = create.bind(null, factories);
	math.factory = factory;
	math.import(Object.values(deepFlatten(factories)));
	math.ArgumentsError = ArgumentsError;
	math.DimensionError = DimensionError;
	math.IndexError = IndexError;
	return math;
}
//#endregion
//#region src/lib/formula-math.js
const formulaMath = create({
	...parseDependencies,
	...simplifyDependencies,
	...rationalizeDependencies,
	...sqrtDependencies,
	...absDependencies,
	...sinDependencies,
	...cosDependencies,
	...tanDependencies,
	...expDependencies,
	...logDependencies,
	...eDependencies,
	...piDependencies,
	...addDependencies,
	...subtractDependencies,
	...multiplyDependencies,
	...divideDependencies,
	...powDependencies,
	...unaryMinusDependencies,
	...unaryPlusDependencies,
	...derivativeDependencies
}, {
	relTol: Number.MIN_VALUE,
	absTol: 0
});
//#endregion
//#region src/lib/formula-calculus.js
const { parse: parse$1, derivative, rationalize: rationalize$1 } = formulaMath;
//#endregion
//#region src/lib/formula.js
const { parse, simplify, rationalize } = formulaMath;
new Set("alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi omicron pi rho sigma tau upsilon phi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Upsilon Phi Psi Omega varepsilon vartheta varpi varrho varsigma varphi".split(" "));
Object.freeze([
	"objectives",
	"families",
	"concepts"
]);
//#endregion
//#region tools/lib/load.mjs
function parseFile(path) {
	const raw = readFileSync(path, "utf8");
	if (extname(path) === ".json") return JSON.parse(raw);
	return load(raw);
}
//#endregion
//#region src/lib/tiers.js
const isOptional = (b) => typeof b?.optional === "boolean" ? b.optional : b?.tier === "depth";
const tierOf = (b) => isOptional(b) ? "depth" : "spine";
//#endregion
//#region tools/lib/digest.mjs
const DATA = /* @__PURE__ */ new Set([
	".yaml",
	".yml",
	".json"
]);
const dataFiles = (dir) => existsSync(dir) ? readdirSync(dir).filter((f) => DATA.has(extname(f))).sort() : [];
const stem$1 = (f) => basename(f, extname(f));
const read = (p) => {
	try {
		return parseFile(p) || {};
	} catch {
		return {};
	}
};
/** leading digits of a filename: "03-linear" -> 3, "2-integrals" -> 2 */
const num = (f) => Number(/^(\d+)/.exec(f)?.[1] ?? 0);
const cited = (blocks) => {
	const out = /* @__PURE__ */ new Set();
	for (const m of JSON.stringify(blocks || []).matchAll(/<c\s+k=\\?"([^"\\]+)/g)) out.add(m[1]);
	return [...out];
};
/** One line per subsection: id, title, what it defines, what it states, what it cites. */
function subLine(u, id) {
	const blocks = Array.isArray(u.blocks) ? u.blocks : [];
	const defs = blocks.filter((b) => b?.t === "def").map((b) => b.term).filter(Boolean);
	const keys = blocks.filter((b) => b?.t === "key").map((b) => b.label).filter(Boolean);
	const types = (Array.isArray(u.quiz) ? u.quiz : []).map((q) => q?.type).filter(Boolean);
	const parts = [`${id} ${u.title || "(untitled)"}`];
	if (defs.length) parts.push(`defines: ${defs.join("; ")}`);
	if (keys.length) parts.push(`states: ${keys.join("; ")}`);
	const c = cited(blocks);
	if (c.length) parts.push(`cites: ${c.join(",")}`);
	const cats = [...new Set(blocks.map((b) => b?.cat).filter(Boolean))];
	if (cats.length) parts.push(`cat: ${cats.join(",")}`);
	if (types.length) parts.push(`quiz: ${types.join(",")}`);
	const claims = blocks.filter((b) => CLAIMY.has(b?.t));
	if (claims.length) {
		const withCore = claims.filter((b) => b.core).length;
		const withGist = claims.filter((b) => b.gist).length;
		if (withCore + withGist < claims.length) parts.push(`unclaimed: ${claims.length - withCore - withGist}/${claims.length}`);
	}
	if (!blocks.length) parts.push("EMPTY");
	return parts.join(" | ");
}
const CLAIMY = /* @__PURE__ */ new Set([
	"def",
	"key",
	"trap"
]);
/**
* Walk a course folder, however far along it is.
* Returns the structured view (for planning) and `text` (for prompts).
*/
function digest(dir) {
	const sections = [];
	const secRoot = join(dir, "sections");
	for (const d of existsSync(secRoot) ? readdirSync(secRoot).sort() : []) {
		const path = join(secRoot, d);
		if (!existsSync(path) || !statSync(path).isDirectory()) continue;
		if (!readdirSync(path).length) continue;
		const meta = dataFiles(path).find((f) => stem$1(f) === "_section");
		const s = meta ? read(join(path, meta)) : {};
		const id = `s${num(d)}`;
		const subs = dataFiles(path).filter((f) => stem$1(f) !== "_section").map((f) => ({
			file: f,
			n: num(f),
			data: read(join(path, f))
		})).sort((a, b) => a.n - b.n).map((f, i) => ({
			id: `${id}-${i + 1}`,
			file: join(path, f.file),
			title: f.data.title || stem$1(f.file),
			blocks: Array.isArray(f.data.blocks) ? f.data.blocks.length : 0,
			spine: Array.isArray(f.data.blocks) ? f.data.blocks.filter((b) => b && !isOptional(b)).length : 0,
			quiz: Array.isArray(f.data.quiz) ? f.data.quiz.length : 0,
			tiers: new Set((Array.isArray(f.data.blocks) ? f.data.blocks : []).map(tierOf)),
			line: subLine(f.data, `${id}-${i + 1}`)
		}));
		sections.push({
			id,
			dir: path,
			title: s.title || d,
			blurb: !!s.blurb,
			subs
		});
	}
	const conceptMap = /* @__PURE__ */ new Map();
	const canonicalPath = [
		"yaml",
		"yml",
		"json"
	].map((ext) => join(dir, "categorize", `concepts.${ext}`)).find(existsSync);
	if (canonicalPath) {
		const list = read(canonicalPath);
		if (Array.isArray(list)) {
			for (const c of list) if (c && typeof c.id === "string") conceptMap.set(c.id, c);
		}
	}
	for (const f of dataFiles(join(dir, "concepts"))) {
		const c = read(join(dir, "concepts", f));
		const key = c.id || c.key || stem$1(f);
		if (!conceptMap.has(key)) conceptMap.set(key, c);
		else Object.assign(conceptMap.get(key), c);
	}
	const concepts = [...conceptMap].map(([key, c]) => ({
		key,
		term: c.term || key,
		review: !!c.review,
		body: !!c.body,
		variants: (read(join(dir, "practice", `${key}.yaml`)).items || read(join(dir, "drills", `${key}.yaml`)).items || []).length
	}));
	const cats = dataFiles(join(dir, "categories")).map((f) => {
		const c = read(join(dir, "categories", f));
		return {
			key: stem$1(f),
			name: c.name || stem$1(f),
			boundary: c.boundary || "",
			siblings: c.siblings || []
		};
	});
	return {
		sections,
		subs: sections.flatMap((s) => s.subs),
		concepts,
		cats,
		text: [
			sections.length ? "SECTIONS AND SUBSECTIONS (id, title, coverage)" : "",
			...sections.map((s) => [`${s.id} ${s.title}`, ...s.subs.map((u) => "  " + u.line)].join("\n")),
			concepts.length ? "\nCONCEPTS (key, term, practice variants)" : "",
			...concepts.map((c) => `  ${c.key} — ${c.term} — ${c.variants} variants`),
			cats.length ? "\nCATEGORIES (key — name — boundary) — tag into these, never beside them" : "",
			...cats.map((c) => `  ${c.key} — ${c.name} — ${c.boundary.replace(/\s+/g, " ").trim()}`)
		].filter(Boolean).join("\n")
	};
}
//#endregion
//#region tools/lib/sources.mjs
const SYSTEM = [
	"/bin",
	"/boot",
	"/dev",
	"/etc",
	"/lib",
	"/proc",
	"/sbin",
	"/sys",
	"/usr",
	"/private/etc",
	"/System",
	"/Library",
	"/Applications"
];
const BROAD = [
	"/var",
	"/private",
	"/private/var",
	"/Users",
	"/home",
	"/opt",
	"/Volumes",
	"/mnt"
];
const within = (child, parent) => child === parent || child.startsWith(parent + sep);
function roots(courseDir, paths = [], base = process.cwd()) {
	const repo = resolve(courseDir, "..", "..");
	const courses = join(repo, "courses");
	const own = join(courseDir, "sources");
	const out = existsSync(own) ? [realpathSync(own)] : [];
	for (const p of paths) {
		const abs = resolve(base, p.replace(/^~(?=$|\/)/, homedir()));
		if (!existsSync(abs)) throw new Error(`--source ${p}: ${abs} does not exist`);
		const real = realpathSync(abs);
		const home = realpathSync(homedir());
		const refuse = (why) => {
			throw new Error(`--source ${p}: refused, ${why}`);
		};
		if (real === sep || real === home || within(home, real)) refuse("it contains your whole home folder or more");
		if (SYSTEM.some((s) => within(real, s))) refuse("it is a system folder");
		if (BROAD.includes(real)) refuse("it is too broad; name the folder you mean");
		if (within(realpathSync(repo), real)) refuse("it contains this repository, and with it every private course");
		if (within(real, realpathSync(courses)) && !within(real, realpathSync(courseDir))) refuse("it is inside another course");
		if (!out.some((r) => within(real, r))) out.push(real);
	}
	return out;
}
const DOC = /* @__PURE__ */ new Set([
	".md",
	".markdown",
	".mdx",
	".txt",
	".tex",
	".html",
	".htm",
	".rst",
	".adoc",
	".org"
]);
const CODE = /* @__PURE__ */ new Set([
	".js",
	".mjs",
	".cjs",
	".jsx",
	".ts",
	".tsx",
	".py",
	".rb",
	".go",
	".rs",
	".java",
	".kt",
	".swift",
	".c",
	".h",
	".cc",
	".cpp",
	".hpp",
	".cs",
	".php",
	".scala",
	".sh",
	".sql",
	".r",
	".jl",
	".lua",
	".dart",
	".vue",
	".svelte",
	".css",
	".scss",
	".json",
	".yaml",
	".yml",
	".toml",
	".ini",
	".csv",
	".xml",
	".proto",
	".graphql",
	".ipynb"
]);
/** Extraction registration only. `doc` and `text` retain their older meaning:
binary teaching sources are catalogued, but never read as UTF-8 here. */
const SOURCE_FORMATS = new Map([
	...[...DOC, ...CODE].map((ext) => [ext, "text"]),
	[".pdf", "pdf"],
	[".pptx", "pptx"],
	[".ppt", "ppt"],
	[".png", "image"],
	[".jpg", "image"],
	[".jpeg", "image"],
	[".gif", "image"],
	[".webp", "image"],
	[".svg", "image"]
]);
const SECRET = /(^|\/)(\.env[^/]*|.*\.(pem|key|p12|pfx|keystore|jks)|id_(rsa|dsa|ecdsa|ed25519)[^/]*|\.?(credentials|secrets?)(\.[^/]*)?|\.netrc|\.npmrc|\.pypirc)$/i;
const BULK_DIR = /(^|\/)(node_modules|vendor|dist|build|out|target|coverage|__pycache__|\.[^/]*)(\/|$)/;
const BULK_FILE = /(^|\/)(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|Cargo\.lock|poetry\.lock|go\.sum|[^/]*\.min\.(js|css)|[^/]*\.map)$/;
const LIMIT = 2e4;
const skip = (rel) => SECRET.test(rel) || BULK_DIR.test(rel) || BULK_FILE.test(rel);
function gitFiles(dir) {
	const git = (args) => execFileSync("git", [
		"-C",
		dir,
		...args
	], {
		encoding: "utf8",
		maxBuffer: 268435456,
		stdio: [
			"ignore",
			"pipe",
			"ignore"
		]
	});
	try {
		git(["rev-parse", "--show-toplevel"]);
	} catch {
		return null;
	}
	try {
		git([
			"check-ignore",
			"-q",
			"."
		]);
		return null;
	} catch {}
	try {
		return git([
			"ls-files",
			"-co",
			"--exclude-standard",
			"-z",
			"--",
			"."
		]).split("\0").filter(Boolean);
	} catch {
		return null;
	}
}
function walk(dir) {
	const out = [];
	const go = (d) => {
		for (const f of readdirSync(d).sort()) {
			if (out.length >= LIMIT) return;
			const path = join(d, f);
			const rel = relative(dir, path);
			if (skip(rel)) continue;
			const st = lstatSync(path);
			if (st.isDirectory()) go(path);
			else if (st.isFile() || st.isSymbolicLink()) out.push(rel);
		}
	};
	go(dir);
	return out;
}
/** Every material file under the roots, sorted, each checked to stay inside
its root (a symlink pointing out is dropped, not followed). */
function list(rootsList) {
	const out = [];
	for (const root of rootsList) {
		if (statSync(root).isFile()) {
			out.push(entry(dirname(root), basename(root), root));
			continue;
		}
		const rels = (gitFiles(root) || walk(root)).filter((r) => !skip(r)).sort().slice(0, LIMIT);
		for (const rel of rels) {
			const path = join(root, rel);
			let real;
			try {
				real = realpathSync(path);
			} catch {
				continue;
			}
			if (!within(real, root) || !statSync(real).isFile()) continue;
			out.push(entry(root, rel, path));
		}
	}
	return out;
}
function entry(root, rel, path) {
	const ext = extname(rel).toLowerCase();
	return {
		root,
		rel,
		path,
		doc: DOC.has(ext),
		text: DOC.has(ext) || CODE.has(ext),
		bytes: statSync(path).size,
		format: SOURCE_FORMATS.get(ext) || "binary"
	};
}
const mapPath = (repo, id) => join(repo, ".author", id, "map.txt");
function loadMap(repo, id) {
	const p = mapPath(repo, id);
	const out = {};
	if (!existsSync(p)) return out;
	for (const line of readFileSync(p, "utf8").split("\n")) {
		const m = /^(\S[^:]*\.(?:ya?ml|json)):\s*(.*)$/.exec(line.trim());
		if (m) out[m[1]] = m[2].split("|").map((x) => x.trim()).filter((x) => x && !/^none$/i.test(x));
	}
	return out;
}
/** Does map entry `name` ("/abs/f.md" or "/abs/f.md#Heading") cover this topic? */
const names = (name, path, heading) => {
	const [file, head] = splitName(name);
	return file === path && (!head || bare(head) === bare(heading));
};
const splitName = (name) => {
	const i = name.indexOf("#");
	return i < 0 ? [name, null] : [name.slice(0, i), name.slice(i + 1)];
};
const FIGURE = /^(Figure \d|The (horizontal|vertical) axis|The (graph|differential equation) (is|shows)|.{0,40}is shown below)|axis is labeled|is marked on|\b(starts|ends) (from|at) \(|toward (the )?(upper|lower) (left|right)/i;
const describesFigure = (paragraph) => FIGURE.test(paragraph.trim());
const SMALL = /^(a|an|and|as|at|by|for|from|in|of|on|or|the|to|vs\.?|with)$/;
const NOT_TOPIC = /^(Figure|Example|Solution|Remark|Table|Interactive|Continued|Historical|Note|Theorem|Definition|Rule|Algorithm|Principle|Proof|Corollary)\b/;
const titleCase = (s) => {
	const w = s.trim().split(/\s+/);
	if (w.length < 2 || w.length > 9 || NOT_TOPIC.test(s)) return false;
	if (/[.,;:!?)]$/.test(s) || !/^[\w\s’'\-–,&]+$/.test(s)) return false;
	return /^[A-Z0-9]/.test(w[0]) && /^[A-Z]/.test(w[w.length - 1]) && w.every((x) => /^[A-Z0-9]/.test(x) || SMALL.test(x));
};
/** A line's heading and the prose it runs into, or null when it is not one. */
function headingOf(line) {
	if (line.length > 1e3) return null;
	const marked = /^##+\s+(.+?)\s*$/.exec(line);
	if (marked) return {
		heading: marked[1],
		rest: "",
		kind: "marked"
	};
	if (titleCase(line)) return {
		heading: line.trim(),
		rest: "",
		kind: "inferred"
	};
	for (const m of line.matchAll(/[a-z](?=[A-Z])/g)) {
		const head = line.slice(0, m.index + 1);
		if (titleCase(head.replace(/^\d+(\.\d+)*\s+/, "X "))) return {
			heading: head,
			rest: line.slice(m.index + 1),
			kind: "inferred"
		};
	}
	return null;
}
const bare = (s) => s.replace(/^\d+(\.\d+)*\s+/, "").replace(/\s+/g, " ").trim();
function readableHtml(html) {
	return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ").replace(/<img\b[^>]*>/gi, " ").replace(/<h1\b[^>]*>/gi, "\n# ").replace(/<h[2-6]\b[^>]*>/gi, "\n## ").replace(/<\/h[1-6]>/gi, "\n").replace(/<\/(?:p|li|section|div)>/gi, "\n\n").replace(/<[^>]+>/g, " ").replace(/&(?:nbsp|#160);/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&#(?:39|x27);/gi, "'");
}
/** Text split into the topics its headings name. Text before any heading
belongs to the `# ` title, or to "(untitled)". */
function topics(md) {
	if (/^\s*(?:<!doctype html|<html\b)/i.test(md)) md = readableHtml(md);
	const title = /^#\s+(.+)$/m.exec(md)?.[1] || "(untitled)";
	const out = [{
		heading: title,
		lines: [],
		kind: "title"
	}];
	for (const line of md.replace(/^#\s.*$/m, "").replace(/<!--[\s\S]*?-->/g, "").split("\n")) {
		const h = headingOf(line);
		if (h && bare(h.heading) !== bare(title)) out.push({
			heading: h.heading,
			lines: [h.rest],
			kind: h.kind
		});
		else out[out.length - 1].lines.push(h ? h.rest : line);
	}
	return out.map((t) => ({
		heading: t.heading,
		body: t.lines.join("\n").trim(),
		kind: t.kind
	})).filter((t, i) => i === 0 || t.body);
}
//#endregion
//#region tools/lib/coverage.mjs
const STOP = new Set(`a about above after again against all also an and any are as at be
because been before being below between both but by can could did do does doing down
during each few for from further had has have having here how however if in into is it
its itself just let may more most much must no nor not now of off on once only or other
our out over own same shall should since so some such than that the their them then there
these they this those through thus to too under until up upon very was we were what when
where which while who whom why will with would you your example solution figure problem
problems section equation equations eq see find given use using used get show shown note
recall one two three called form following obtain obtained follows
write written thereby hence therefore consider case cases now since readily`.split(/\s+/));
const stem = (w) => w.endsWith("ss") ? w : w.replace(/ies$/, "y").replace(/(ing|ed|es|s|ly)$/, "").replace(/(.)\1$/, "$1");
/** Stemmed content words of `text`, with markup and math removed. */
function terms(text) {
	const plain = String(text).replace(/\$\$[\s\S]*?\$\$/g, " ").replace(/\$[^$\n]*\$/g, " ").replace(/<m>[\s\S]*?<\/m>/g, " ").replace(/<[^>]+>/g, " ").replace(/\\[a-zA-Z]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2");
	const out = /* @__PURE__ */ new Set();
	for (const w of plain.toLowerCase().split(/[^a-z]+/)) {
		if (w.length < 3 || STOP.has(w)) continue;
		const s = stem(w);
		if (s.length >= 3 && !STOP.has(s)) out.add(s);
	}
	return out;
}
const MIN_TERMS = 3;
const HEADING = 3;
const TOP = 10;
/**
* A topic as a bag of words: each term counted once per paragraph it
* appears in. That count is the "distribution" half of the score: a term the
* source returns to in four paragraphs is what the topic is about; a term
* that appears once ("journey", "blown") is colour.
*/
function bag(heading, body) {
	const tf = /* @__PURE__ */ new Map();
	const add = (ts, n) => {
		for (const t of ts) tf.set(t, (tf.get(t) || 0) + n);
	};
	add(terms(heading), HEADING);
	for (const para of body.split(/\n\s*\n/)) {
		const text = para.trim();
		if (/^\[figure/.test(text) || describesFigure(text)) continue;
		const ts = terms(text);
		if (ts.size >= MIN_TERMS) add(ts, 1);
	}
	return tf;
}
/** Rarity of every term across a set of bags (inverse document frequency). */
function idf(bags) {
	const df = /* @__PURE__ */ new Map();
	for (const b of bags) for (const t of b.keys()) df.set(t, (df.get(t) || 0) + 1);
	const w = /* @__PURE__ */ new Map();
	for (const [t, d] of df) w.set(t, Math.log((bags.length + 1) / (d + 1)));
	return w;
}
const weightIn = (tf, w) => {
	const out = /* @__PURE__ */ new Map();
	for (const [t, n] of tf) out.set(t, (w.get(t) || 0) * (1 + Math.log(n)));
	return out;
};
/**
* How much of a topic `have` says: the weight of the topic's heaviest terms
* that `have` contains, over the weight of all of them. 1 when the topic has
* no weighted terms (nothing to miss). `missing` is what the gap is about,
* heaviest first.
*/
function score(tf, have, w) {
	const top = [...weightIn(tf, w)].sort((a, b) => b[1] - a[1]).slice(0, TOP);
	let hit = 0, all = 0;
	for (const [t, x] of top) {
		all += x;
		if (have.has(t)) hit += x;
	}
	const missing = top.filter(([t]) => !have.has(t)).map(([t]) => t);
	return {
		score: all ? hit / all : 1,
		weight: all,
		missing
	};
}
/** Every string anywhere inside a parsed YAML value, joined. */
function textOf(value) {
	if (typeof value === "string") return value;
	if (Array.isArray(value)) return value.map(textOf).join("\n");
	if (value && typeof value === "object") return Object.values(value).map(textOf).join("\n");
	return "";
}
//#endregion
//#region tools/lib/paths.mjs
const holdsSpec = (d) => existsSync(join(d, "docs", "create_course.md")) || existsSync(join(d, "courses", "_template")) || existsSync(join(d, "template", "course.yaml"));
function findEngine(from) {
	for (let d = from, up = 0; up < 5; d = dirname(d), up++) if (holdsSpec(d)) return d;
	return resolve(from, "..");
}
/** The folder the running script was installed in (this repo, or the package). */
const ENGINE = findEngine(dirname(fileURLToPath(import.meta.url)));
const here = () => resolve(process.env.INIT_CWD || process.cwd());
const workspaceAt = process.argv.indexOf("--workspace");
const requestedWorkspace = workspaceAt >= 0 ? process.argv[workspaceAt + 1] : null;
if (workspaceAt >= 0 && (!requestedWorkspace || requestedWorkspace.startsWith("--"))) throw new Error("--workspace needs a directory path");
const WORKSPACE = requestedWorkspace ? resolve(requestedWorkspace) : process.env.AUTHOR_WORKSPACE ? resolve(process.env.AUTHOR_WORKSPACE) : here();
const COURSES = join(WORKSPACE, "courses");
const STATE = join(WORKSPACE, ".author");
existsSync(join(ENGINE, "courses", "_template")) ? join(ENGINE, "courses", "_template") : join(ENGINE, "template");
existsSync(join(ENGINE, "docs")) && join(ENGINE, "docs");
//#endregion
//#region tools/lib/coverage-report.mjs
const reviewPath = (id) => join(COURSES, id, "materials", "coverage-review.yaml");
const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
const sourceKey = (own, path) => path.startsWith(own + sep) ? relative(own, path) : path;
const disposition = (value) => typeof value === "string" ? { disposition: value } : value || {};
function reviewProblem(value) {
	const row = disposition(value);
	if (![
		"taught",
		"bridged",
		"moved",
		"skipped",
		"false-match"
	].includes(row.disposition)) return "choose taught, bridged, moved, skipped, or false-match";
	if (row.disposition === "skipped" && !String(row.reason || "").trim()) return "skipped needs a reason";
	if (row.disposition === "false-match" && !String(row.reason || "").trim()) return "false-match needs a reason";
	if (row.disposition === "moved" && !String(row.to || "").trim()) return "moved needs a destination in to:";
	return null;
}
function readReview(id) {
	const path = reviewPath(id);
	if (!existsSync(path)) return {
		topics: {},
		files: {}
	};
	const data = parseFile(path);
	if (!data || typeof data !== "object" || Array.isArray(data) || data.topics && (typeof data.topics !== "object" || Array.isArray(data.topics)) || data.files && (typeof data.files !== "object" || Array.isArray(data.files))) throw new Error(`${path}: expected topics: and files: mappings`);
	return {
		...data,
		topics: data.topics || {},
		files: data.files || {}
	};
}
const suspect = (rows) => {
	const inferred = rows.filter((t) => t.kind === "inferred");
	return inferred.length >= 120 && inferred.filter((t) => t.body.length < 120).length / inferred.length >= .75;
};
function coverageReport(id, below = .25) {
	const dir = join(COURSES, id);
	const own = realpathSync(dir);
	const saved = join(STATE, id, "roots.txt");
	const files = list(roots(dir, (existsSync(saved) ? readFileSync(saved, "utf8").split("\n").filter(Boolean) : []).filter(existsSync))).filter((f) => f.doc);
	const map = loadMap(WORKSPACE, id);
	const mapped = Object.keys(map).length > 0;
	const subs = digest(dir).subs.map((u) => ({
		id: u.id,
		sources: map[relative(dir, u.file)] || [],
		have: terms(textOf(parseFile(u.file)?.blocks))
	}));
	const found = files.map((f) => {
		const extracted = topics(readFileSync(f.path, "utf8"));
		if (suspect(extracted)) throw new Error(`${f.path}: ${extracted.length} topics, mostly short inferred headings; topic extraction looks wrong. Mark real headings in the source or split it before reviewing coverage`);
		const key = sourceKey(own, f.path);
		const repeats = /* @__PURE__ */ new Map();
		return {
			path: f.path,
			key,
			label: f.path.startsWith(own + sep) ? relative(own, f.path) : f.rel || basename(f.path),
			id: `f-${hash(key)}`,
			topics: extracted.map((t) => {
				const heading = t.heading.replace(/\s+/g, " ").trim();
				const occurrence = (repeats.get(heading) || 0) + 1;
				repeats.set(heading, occurrence);
				return {
					id: `t-${hash(`${key}\0${heading}\0${occurrence}`)}`,
					heading: t.heading,
					tf: bag(t.heading, t.body)
				};
			})
		};
	});
	const weights = idf(found.flatMap((f) => f.topics.map((t) => t.tf)));
	const entries = subs.flatMap((s) => s.sources);
	const review = readReview(id);
	const rows = [], targets = [];
	for (const file of found) {
		const unowned = mapped && !entries.some((n) => n.split("#")[0] === file.path);
		const fileRows = file.topics.map((t) => {
			const best = (unowned ? [] : mapped ? subs.filter((s) => s.sources.some((n) => names(n, file.path, t.heading))) : subs).map((s) => ({
				id: s.id,
				...score(t.tf, s.have, weights)
			})).sort((a, b) => b.score - a.score)[0] || {
				id: "no subsection is mapped to it",
				score: 0,
				missing: score(t.tf, /* @__PURE__ */ new Set(), weights).missing
			};
			return {
				...t,
				source: file.path,
				sourceLabel: file.label,
				fileId: file.id,
				unowned,
				best: best.id,
				score: best.score,
				missing: best.missing,
				low: best.score < below
			};
		});
		rows.push(...fileRows);
		if (unowned && fileRows.some((r) => r.low)) targets.push({
			id: file.id,
			kind: "files",
			source: file.path,
			sourceLabel: file.label,
			heading: "(unmapped file)"
		});
		else targets.push(...fileRows.filter((r) => r.low).map((r) => ({
			...r,
			kind: "topics"
		})));
	}
	return {
		files,
		mapped,
		rows,
		targets,
		unresolved: targets.map((t) => ({
			...t,
			problem: reviewProblem(review[t.kind][t.id])
		})).filter((t) => t.problem),
		review,
		below
	};
}
function initCoverageReview(id, report) {
	const review = report.review;
	let added = 0;
	for (const target of report.targets) {
		if (target.id in review[target.kind]) continue;
		review[target.kind][target.id] = {
			disposition: "pending",
			source: target.sourceLabel,
			heading: target.heading
		};
		added++;
	}
	if (added) {
		const path = reviewPath(id);
		mkdirSync(dirname(path), { recursive: true });
		writeFileSync(path, "# Review low coverage leads; scores are not proof.\n" + dump(review, {
			lineWidth: 100,
			sortKeys: true
		}));
	}
	return added;
}
//#endregion
//#region tools/coverage.mjs
const args = process.argv.slice(2);
const at = args.indexOf("--below");
const pa = args.indexOf("--profile");
const below = at < 0 ? .25 : Number(args[at + 1]);
const profile = pa < 0 ? "draft" : args[pa + 1];
const id = args.find((a, i) => !a.startsWith("--") && (at < 0 || i !== at + 1) && (pa < 0 || i !== pa + 1));
if (!id || !Number.isFinite(below) || below < 0 || below > 1 || !["draft", "publish"].includes(profile)) {
	console.error("usage: coverage.mjs <course> [--all] [--below 0.25] [--init-review] [--profile draft|publish]");
	process.exit(2);
}
let report;
try {
	report = coverageReport(id, below);
} catch (e) {
	console.error(e.message);
	process.exit(2);
}
if (!report.files.length) {
	console.log(`Coverage unavailable: courses/${id} has no readable source documents. Inspect the source catalog for visual or unresolved sources.`);
	process.exit(0);
}
if (args.includes("--init-review")) {
	const added = initCoverageReview(id, report);
	console.log(`review checklist: ${reviewPath(id)} (${added} new leads)`);
	report = coverageReport(id, below);
}
if (!report.mapped) console.log("No finished subsections recorded yet: topics use their best match anywhere (lenient).\n");
let shownCount = 0;
let omitted = 0;
const limit = args.includes("--all") ? Infinity : 60;
for (const source of [...new Set(report.rows.map((r) => r.source))]) {
	const rows = report.rows.filter((r) => r.source === source);
	if (rows[0]?.unowned) {
		const target = report.targets.find((t) => t.kind === "files" && t.source === source);
		if (shownCount++ < limit) console.log(`${source}  [${target?.id || "no low topics"}] — no finished subsection maps this file`);
		else omitted++;
		continue;
	}
	const shown = args.includes("--all") ? rows : rows.filter((r) => r.low);
	if (!shown.length) continue;
	if (shownCount < limit) console.log(source);
	for (const row of shown) {
		if (shownCount++ >= limit) {
			omitted++;
			continue;
		}
		console.log(`  ${row.low ? "!" : " "} ${row.id} ${Math.round(row.score * 100)}%  ${row.sourceLabel}#${row.heading}   (${row.best})`);
	}
}
if (omitted) console.log(`… ${omitted} more leads; use --all to print every score or --init-review for the checklist`);
const average = report.rows.length ? Math.round(100 * report.rows.reduce((n, r) => n + r.score, 0) / report.rows.length) : null;
console.log(`\nLexical coverage: ${average == null ? "unavailable" : average + "%"} (mean topic overlap, not mastery). ${report.rows.filter((r) => r.low).length} of ${report.rows.length} source topics below ${Math.round(below * 100)}%. ${report.unresolved.length} review decisions pending. Scores are leads, not proof; run coverage ${id} --init-review to create the checklist.`);
if (profile === "publish" && report.unresolved.length) {
	for (const t of report.unresolved.slice(0, 30)) console.log(`       ! ${t.id} ${t.sourceLabel}#${t.heading}: ${t.problem}`);
	if (report.unresolved.length > 30) console.log(`       ! ${report.unresolved.length - 30} more unresolved leads`);
}
//#endregion
export {};
