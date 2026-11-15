'use strict';

var _server = require('./server');

var _server2 = _interopRequireDefault(_server);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var port = process.env.port || 80;

_server2.default.listen(port, function () {
    console.log('App is running on port ' + port);
});
//# sourceMappingURL=index.js.map