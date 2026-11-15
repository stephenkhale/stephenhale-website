'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});

var _path = require('path');

var _path2 = _interopRequireDefault(_path);

var _express = require('express');

var _express2 = _interopRequireDefault(_express);

var _routes = require('./routes');

var _routes2 = _interopRequireDefault(_routes);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var app = (0, _express2.default)();

app.set('views', _path2.default.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use('/', _routes2.default);

// app.use((error, request, response, next) => {
//     console.log('request occurred');
//     response.write('test');
//     next(error);
// });

// app.use((request, response, next) => {
//     let error = new Error('Not Found');
//     error.status = 404;
//     next(error);
// });

exports.default = app;
//# sourceMappingURL=server.js.map