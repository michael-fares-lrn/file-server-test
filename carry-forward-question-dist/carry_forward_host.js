/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./carry_forward_host.js"
/*!*******************************!*\
  !*** ./carry_forward_host.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _host_carryForwardHost__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./host/carryForwardHost */ \"./host/carryForwardHost.js\");\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9jYXJyeV9mb3J3YXJkX2hvc3QuanMiLCJtYXBwaW5ncyI6Ijs7QUFJTyIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL2NhcnJ5X2ZvcndhcmRfaG9zdC5qcz9jOGFkIl0sInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogRW50cnkgZm9yIHRoZSBob3N0LXBhZ2UgaGVscGVyIGJ1bmRsZSAoZGlzdC9jYXJyeV9mb3J3YXJkX2hvc3QuanMpLlxuICogRXhwb3NlcyB3aW5kb3cuTHJuQ2FycnlGb3J3YXJkSG9zdC4gTG9hZCBpdCBvbiB0aGUgZGVsaXZlcnkgcGFnZSBBRlRFUiB0aGUgTGVhcm5vc2l0eSBBUEkgc2NyaXB0LlxuICovXG5pbXBvcnQgJy4vaG9zdC9jYXJyeUZvcndhcmRIb3N0JztcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./carry_forward_host.js\n\n}");

/***/ },

/***/ "./host/carryForwardHost.js"
/*!**********************************!*\
  !*** ./host/carryForwardHost.js ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction attach(app, options) {\n  const settings = Object.assign({ log: false }, options || {});\n  const subscriptions = {};\n  function log() {\n    if (settings.log && typeof console !== \"undefined\") {\n      console.log.apply(console, [\"[carry-forward]\"].concat(Array.prototype.slice.call(arguments)));\n    }\n  }\n  function allQuestions() {\n    try {\n      return app && typeof app.questions === \"function\" && app.questions() || {};\n    } catch (e) {\n      return {};\n    }\n  }\n  function isCarryForward(questionInterface) {\n    return !!(questionInterface && questionInterface.carryForward && typeof questionInterface.carryForward.setSource === \"function\");\n  }\n  function resolveSourceId(config, questions) {\n    if (config.source_response_id) {\n      return questions[config.source_response_id] ? config.source_response_id : null;\n    }\n    if (config.source_item_reference && typeof app.getItems === \"function\") {\n      const items = app.getItems() || {};\n      const ref = config.source_item_reference;\n      const item = items[ref] || Object.keys(items).map((key) => items[key]).filter((it) => it && (it.source && it.source.reference === ref || it.reference === ref))[0];\n      const responseIds = item && Array.isArray(item.response_ids) ? item.response_ids : [];\n      return responseIds[config.source_question_index || 0] || null;\n    }\n    return null;\n  }\n  function push(carryId, sourceId) {\n    const carry = app.question(carryId);\n    const source = app.question(sourceId);\n    if (!isCarryForward(carry) || !source) {\n      return null;\n    }\n    const sourceQuestion = source.getQuestion();\n    const result = carry.carryForward.setSource({\n      sourceType: sourceQuestion && sourceQuestion.type,\n      sourceQuestion,\n      response: source.getResponse(),\n      sourceResponseId: sourceId\n    });\n    log(`${sourceId} -> ${carryId}`, result);\n    return result;\n  }\n  function sync() {\n    const questions = allQuestions();\n    Object.keys(questions).forEach((carryId) => {\n      const carry = questions[carryId];\n      if (!isCarryForward(carry)) {\n        return;\n      }\n      const config = carry.carryForward.getConfig();\n      const sourceId = resolveSourceId(config, questions);\n      if (!sourceId) {\n        if (config.source_response_id || config.source_item_reference) {\n          carry.carryForward.setSourceMissing(config.source_response_id || config.source_item_reference);\n        }\n        return;\n      }\n      const key = `${sourceId}->${carryId}`;\n      if (!subscriptions[key]) {\n        questions[sourceId].on(\"changed\", () => push(carryId, sourceId));\n        subscriptions[key] = true;\n      }\n      push(carryId, sourceId);\n    });\n  }\n  sync();\n  return {\n    sync,\n    links: () => Object.keys(subscriptions)\n  };\n}\nconst LrnCarryForwardHost = { attach };\nif (typeof window !== \"undefined\") {\n  window.LrnCarryForwardHost = LrnCarryForwardHost;\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (LrnCarryForwardHost);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QU87QUFFbkMsVUFBSSxDQUFDLGNBQWMsR0FBRyxHQUFHO0FBQ3JCLGtCQUFVLFFBQVEsRUFBRSxHQUFHLFdBQVcsTUFBTSxLQUFLLFNBQVMsUUFBUSxDQUFDO0FBQy9ELHNCQUFjLEdBQUcsSUFBSTtBQUFBLE1BQ3pCO0FBRUEsV0FBSyxTQUFTLFFBQVE7QUFBQSxJQUMxQixDQUFDO0FBQUEsRUFDTDtBQUVBLE9BQUs7QUFFTCxTQUFPO0FBQUEsSUFDSDtBQUFBLElBQ0EsT0FBTyxNQUFNLE9BQU8sS0FBSyxhQUFhO0FBQUEsRUFDMUM7QUFDSjtBQUVBLE1BQU0sc0JBQXNCLEVBQUUsT0FBTztBQUVyQyxJQUFJLE9BQU8sV0FBVyxhQUFhO0FBQy9CLFNBQU8sc0JBQXNCO0FBQ2pDO0FBRUEsaUVBQWUsbUJBQW1CLEVBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vLi9ob3N0L2NhcnJ5Rm9yd2FyZEhvc3QuanM/NTg4MiJdLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIENhcnJ5LWZvcndhcmQgaG9zdCBoZWxwZXIuXG4gKlxuICogUnVucyBvbiB0aGUgSE9TVCBQQUdFIChub3QgaW5zaWRlIHRoZSBjdXN0b20gcXVlc3Rpb24pLiBJdCBmaW5kcyBldmVyeSBjYXJyeS1mb3J3YXJkIHF1ZXN0aW9uIGluXG4gKiB0aGUgYXNzZXNzbWVudCwgcmVzb2x2ZXMgaXRzIGRlY2xhcmVkIHNvdXJjZSBxdWVzdGlvbiwgYW5kIHB1c2hlcyB0aGUgc291cmNlJ3MgcmVzcG9uc2UgaW50byBpdFxuICogd2hlbmV2ZXIgdGhlIHNvdXJjZSBjaGFuZ2VzLlxuICpcbiAqIFVzZXMgb25seSBkb2N1bWVudGVkIHB1YmxpYyBtZXRob2RzLCB3aGljaCBleGlzdCBvbiBib3RoIFF1ZXN0aW9ucyBBUEkgKHF1ZXN0aW9uc0FwcCkgYW5kXG4gKiBJdGVtcyBBUEkgKGl0ZW1zQXBwKTpcbiAqICAgYXBwLnF1ZXN0aW9ucygpICAgICAgICAgICAgICAgICAgICAtPiB7IHJlc3BvbnNlSWQ6IHF1ZXN0aW9uSW50ZXJmYWNlIH1cbiAqICAgYXBwLnF1ZXN0aW9uKGlkKSAgICAgICAgICAgICAgICAgICAtPiBxdWVzdGlvbkludGVyZmFjZVxuICogICBxdWVzdGlvbi5nZXRRdWVzdGlvbigpICAgICAgICAgICAgIC0+IFF1ZXN0aW9uIEpTT04gKGZvciB0aGUgc291cmNlJ3MgYHR5cGVgLCBNQ1EgbGFiZWxzKVxuICogICBxdWVzdGlvbi5nZXRSZXNwb25zZSgpICAgICAgICAgICAgIC0+IHsgdmFsdWUsIHR5cGUsIC4uLiB9IHwgbnVsbFxuICogICBxdWVzdGlvbi5vbignY2hhbmdlZCcsIGNiKSAgICAgICAgIC0+IGZpcmVzIHdoZW4gdGhlIGxlYXJuZXIgY2hhbmdlcyB0aGVpciByZXNwb25zZVxuICogICBpdGVtc0FwcC5nZXRJdGVtcygpICAgICAgICAgICAgICAgIC0+IHsgaXRlbVJlZjogeyByZXNwb25zZV9pZHM6IFsuLi5dIH0gfSAgKEl0ZW1zIEFQSSBvbmx5KVxuICogcGx1cyB0aGUgY3VzdG9tIHF1ZXN0aW9uJ3Mgb3duIHB1YmxpYyBtZXRob2Q6IHF1ZXN0aW9uLmNhcnJ5Rm9yd2FyZC5zZXRTb3VyY2UoLi4uKVxuICpcbiAqIEl0IG5ldmVyIHJlYWRzIG9yIHdyaXRlcyBMZWFybm9zaXR5J3MgcmVuZGVyZWQgRE9NLCBzbyBpdCBpcyBub3QgYWZmZWN0ZWQgYnkgcGxheWVyIG1hcmt1cCBjaGFuZ2VzLlxuICpcbiAqIFVzYWdlOlxuICogICBjb25zdCBob3N0ID0gTHJuQ2FycnlGb3J3YXJkSG9zdC5hdHRhY2goYXBwKTsgICAvLyBjYWxsIGZyb20gcmVhZHlMaXN0ZW5lclxuICogICBpdGVtc0FwcC5vbignaXRlbTpjaGFuZ2VkJywgKCkgPT4gaG9zdC5zeW5jKCkpOyAvLyBJdGVtcyBBUEk6IGl0ZW1zIGFkZGVkIGxhdGVyIChicmFuY2hpbmcgLyBhZGFwdGl2ZSlcbiAqL1xuZnVuY3Rpb24gYXR0YWNoKGFwcCwgb3B0aW9ucykge1xuICAgIGNvbnN0IHNldHRpbmdzID0gT2JqZWN0LmFzc2lnbih7IGxvZzogZmFsc2UgfSwgb3B0aW9ucyB8fCB7fSk7XG4gICAgY29uc3Qgc3Vic2NyaXB0aW9ucyA9IHt9OyAvLyBcInNvdXJjZUlkLT5jYXJyeUlkXCIgLT4gdHJ1ZVxuXG4gICAgZnVuY3Rpb24gbG9nKCkge1xuICAgICAgICBpZiAoc2V0dGluZ3MubG9nICYmIHR5cGVvZiBjb25zb2xlICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgY29uc29sZS5sb2cuYXBwbHkoY29uc29sZSwgWydbY2FycnktZm9yd2FyZF0nXS5jb25jYXQoQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJndW1lbnRzKSkpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gYWxsUXVlc3Rpb25zKCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgcmV0dXJuIChhcHAgJiYgdHlwZW9mIGFwcC5xdWVzdGlvbnMgPT09ICdmdW5jdGlvbicgJiYgYXBwLnF1ZXN0aW9ucygpKSB8fCB7fTtcbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgcmV0dXJuIHt9O1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gaXNDYXJyeUZvcndhcmQocXVlc3Rpb25JbnRlcmZhY2UpIHtcbiAgICAgICAgcmV0dXJuICEhKHF1ZXN0aW9uSW50ZXJmYWNlICYmXG4gICAgICAgICAgICBxdWVzdGlvbkludGVyZmFjZS5jYXJyeUZvcndhcmQgJiZcbiAgICAgICAgICAgIHR5cGVvZiBxdWVzdGlvbkludGVyZmFjZS5jYXJyeUZvcndhcmQuc2V0U291cmNlID09PSAnZnVuY3Rpb24nKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBBIHNvdXJjZSBpcyBkZWNsYXJlZCBlaXRoZXIgYnkgaXRzIHJlc3BvbnNlIElELCBvciBieSBpdGVtIHJlZmVyZW5jZSArIHF1ZXN0aW9uIGluZGV4XG4gICAgICogKEl0ZW1zIEFQSSBvbmx5OyBlYXNpZXIgZm9yIGF1dGhvcnMsIHdobyBzZWUgaXRlbSByZWZlcmVuY2VzIGJ1dCBub3QgcmVzcG9uc2UgSURzKS5cbiAgICAgKi9cbiAgICBmdW5jdGlvbiByZXNvbHZlU291cmNlSWQoY29uZmlnLCBxdWVzdGlvbnMpIHtcbiAgICAgICAgaWYgKGNvbmZpZy5zb3VyY2VfcmVzcG9uc2VfaWQpIHtcbiAgICAgICAgICAgIHJldHVybiBxdWVzdGlvbnNbY29uZmlnLnNvdXJjZV9yZXNwb25zZV9pZF0gPyBjb25maWcuc291cmNlX3Jlc3BvbnNlX2lkIDogbnVsbDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjb25maWcuc291cmNlX2l0ZW1fcmVmZXJlbmNlICYmIHR5cGVvZiBhcHAuZ2V0SXRlbXMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgIGNvbnN0IGl0ZW1zID0gYXBwLmdldEl0ZW1zKCkgfHwge307XG4gICAgICAgICAgICBjb25zdCByZWYgPSBjb25maWcuc291cmNlX2l0ZW1fcmVmZXJlbmNlO1xuICAgICAgICAgICAgY29uc3QgaXRlbSA9IGl0ZW1zW3JlZl0gfHwgT2JqZWN0LmtleXMoaXRlbXMpXG4gICAgICAgICAgICAgICAgLm1hcCgoa2V5KSA9PiBpdGVtc1trZXldKVxuICAgICAgICAgICAgICAgIC5maWx0ZXIoKGl0KSA9PiBpdCAmJiAoKGl0LnNvdXJjZSAmJiBpdC5zb3VyY2UucmVmZXJlbmNlID09PSByZWYpIHx8IGl0LnJlZmVyZW5jZSA9PT0gcmVmKSlbMF07XG4gICAgICAgICAgICBjb25zdCByZXNwb25zZUlkcyA9IGl0ZW0gJiYgQXJyYXkuaXNBcnJheShpdGVtLnJlc3BvbnNlX2lkcykgPyBpdGVtLnJlc3BvbnNlX2lkcyA6IFtdO1xuXG4gICAgICAgICAgICByZXR1cm4gcmVzcG9uc2VJZHNbY29uZmlnLnNvdXJjZV9xdWVzdGlvbl9pbmRleCB8fCAwXSB8fCBudWxsO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gcHVzaChjYXJyeUlkLCBzb3VyY2VJZCkge1xuICAgICAgICBjb25zdCBjYXJyeSA9IGFwcC5xdWVzdGlvbihjYXJyeUlkKTtcbiAgICAgICAgY29uc3Qgc291cmNlID0gYXBwLnF1ZXN0aW9uKHNvdXJjZUlkKTtcblxuICAgICAgICBpZiAoIWlzQ2FycnlGb3J3YXJkKGNhcnJ5KSB8fCAhc291cmNlKSB7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHNvdXJjZVF1ZXN0aW9uID0gc291cmNlLmdldFF1ZXN0aW9uKCk7XG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IGNhcnJ5LmNhcnJ5Rm9yd2FyZC5zZXRTb3VyY2Uoe1xuICAgICAgICAgICAgc291cmNlVHlwZTogc291cmNlUXVlc3Rpb24gJiYgc291cmNlUXVlc3Rpb24udHlwZSxcbiAgICAgICAgICAgIHNvdXJjZVF1ZXN0aW9uLFxuICAgICAgICAgICAgcmVzcG9uc2U6IHNvdXJjZS5nZXRSZXNwb25zZSgpLFxuICAgICAgICAgICAgc291cmNlUmVzcG9uc2VJZDogc291cmNlSWRcbiAgICAgICAgfSk7XG5cbiAgICAgICAgbG9nKGAke3NvdXJjZUlkfSAtPiAke2NhcnJ5SWR9YCwgcmVzdWx0KTtcblxuICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgIH1cblxuICAgIC8qKiBXaXJlIGV2ZXJ5IGNhcnJ5LWZvcndhcmQgcXVlc3Rpb24gbm90IHlldCB3aXJlZCwgYW5kIHJlLXB1c2ggY3VycmVudCB2YWx1ZXMgdG8gYWxsIG9mIHRoZW0uICovXG4gICAgZnVuY3Rpb24gc3luYygpIHtcbiAgICAgICAgY29uc3QgcXVlc3Rpb25zID0gYWxsUXVlc3Rpb25zKCk7XG5cbiAgICAgICAgT2JqZWN0LmtleXMocXVlc3Rpb25zKS5mb3JFYWNoKChjYXJyeUlkKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBjYXJyeSA9IHF1ZXN0aW9uc1tjYXJyeUlkXTtcblxuICAgICAgICAgICAgaWYgKCFpc0NhcnJ5Rm9yd2FyZChjYXJyeSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IGNvbmZpZyA9IGNhcnJ5LmNhcnJ5Rm9yd2FyZC5nZXRDb25maWcoKTtcbiAgICAgICAgICAgIGNvbnN0IHNvdXJjZUlkID0gcmVzb2x2ZVNvdXJjZUlkKGNvbmZpZywgcXVlc3Rpb25zKTtcblxuICAgICAgICAgICAgaWYgKCFzb3VyY2VJZCkge1xuICAgICAgICAgICAgICAgIGlmIChjb25maWcuc291cmNlX3Jlc3BvbnNlX2lkIHx8IGNvbmZpZy5zb3VyY2VfaXRlbV9yZWZlcmVuY2UpIHtcbiAgICAgICAgICAgICAgICAgICAgY2FycnkuY2FycnlGb3J3YXJkLnNldFNvdXJjZU1pc3NpbmcoY29uZmlnLnNvdXJjZV9yZXNwb25zZV9pZCB8fCBjb25maWcuc291cmNlX2l0ZW1fcmVmZXJlbmNlKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IGtleSA9IGAke3NvdXJjZUlkfS0+JHtjYXJyeUlkfWA7XG5cbiAgICAgICAgICAgIGlmICghc3Vic2NyaXB0aW9uc1trZXldKSB7XG4gICAgICAgICAgICAgICAgcXVlc3Rpb25zW3NvdXJjZUlkXS5vbignY2hhbmdlZCcsICgpID0+IHB1c2goY2FycnlJZCwgc291cmNlSWQpKTtcbiAgICAgICAgICAgICAgICBzdWJzY3JpcHRpb25zW2tleV0gPSB0cnVlO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBwdXNoKGNhcnJ5SWQsIHNvdXJjZUlkKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgc3luYygpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgICAgc3luYyxcbiAgICAgICAgbGlua3M6ICgpID0+IE9iamVjdC5rZXlzKHN1YnNjcmlwdGlvbnMpXG4gICAgfTtcbn1cblxuY29uc3QgTHJuQ2FycnlGb3J3YXJkSG9zdCA9IHsgYXR0YWNoIH07XG5cbmlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJykge1xuICAgIHdpbmRvdy5Mcm5DYXJyeUZvcndhcmRIb3N0ID0gTHJuQ2FycnlGb3J3YXJkSG9zdDtcbn1cblxuZXhwb3J0IGRlZmF1bHQgTHJuQ2FycnlGb3J3YXJkSG9zdDtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./host/carryForwardHost.js\n\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./carry_forward_host.js");
/******/ 	
/******/ })()
;