'use strict';

module.exports = function(app) {
  const api = require('../controllers/APIcontroller');

  app.post('/api/withdraw', api.withdraw);
};
/*{
  "address" : "0x3598EC75533a49C56A8DfE40ae0694688F7E19C2",
  "amount" : 50
}*/