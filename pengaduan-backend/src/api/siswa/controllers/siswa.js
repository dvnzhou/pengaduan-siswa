'use strict';

/**
 * siswa controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::siswa.siswa', ({ strapi }) => ({
  async loginByNis(ctx) {
    const { nis, password } = ctx.request.body || {};

    if (!nis || !password) {
      return ctx.badRequest('nis dan password wajib diisi');
    }

    const nisNumber = Number(nis);
    if (!Number.isInteger(nisNumber)) {
      return ctx.badRequest('nis harus berupa angka');
    }

    const siswa = await strapi.db.query('api::siswa.siswa').findOne({
      where: { nis: nisNumber },
      populate: { user: { populate: ['role'] } }
    });

    if (!siswa || !siswa.user) {
      return ctx.unauthorized('NIS tidak ditemukan atau belum terhubung ke user');
    }

    const user = siswa.user;

    if (user.blocked) {
      return ctx.unauthorized('Akun diblokir');
    }

    const userService = strapi.service('plugin::users-permissions.user');
    const jwtService = strapi.service('plugin::users-permissions.jwt');

    const isValidPassword = await userService.validatePassword(
      password,
      user.password
    );

    if (!isValidPassword) {
      return ctx.unauthorized('NIS atau password salah');
    }

    const jwt = jwtService.issue({ id: user.id });

    ctx.send({
      jwt,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role ? { id: user.role.id, name: user.role.name } : null
      },
      siswa: {
        id: siswa.id,
        documentId: siswa.documentId,
        nis: siswa.nis,
        kelas: siswa.kelas
      }
    });
  }
}));
