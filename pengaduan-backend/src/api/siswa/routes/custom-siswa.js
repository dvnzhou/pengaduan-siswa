'use strict';

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/auth/nis',
      handler: 'siswa.loginByNis',
      config: {
        auth: false
      }
    }
  ]
};
