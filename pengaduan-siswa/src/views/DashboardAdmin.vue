<template>
  <div class="admin-page">
    <nav class="nav">
      <div class="nav-left">
        <p class="nav-label">Admin Panel</p>
        <h1 class="nav-title">Dashboard Admin</h1>
        <p class="nav-subtitle">
          Ringkas, cepat, dan terstruktur untuk mengelola pengaduan.
        </p>
      </div>
      <div class="nav-actions">
        <span class="nav-chip">Pengaduan Sekolah</span>
        <button class="nav-btn primary" type="button" @click="handleLogout">
          Logout
        </button>
      </div>
    </nav>

    <header class="header">
      <h1>Dashboard Admin</h1>
      <p class="subtle">Pilih menu untuk mengelola data.</p>
    </header>

    <div class="tabs">
      <button
        class="tab"
        :class="{ active: activeSection === 'laporan' }"
        @click="activeSection = 'laporan'"
      >
        Laporan Aspirasi
      </button>
      <button
        class="tab"
        :class="{ active: activeSection === 'users' }"
        @click="activeSection = 'users'"
      >
        Kelola User
      </button>
      <button
        class="tab"
        :class="{ active: activeSection === 'kategori' }"
        @click="activeSection = 'kategori'"
      >
        Kelola Kategori
      </button>
    </div>

    <section class="summary">
      <div class="summary-card">
        <p>Total User</p>
        <h3>{{ totalUsers }}</h3>
      </div>
      <div class="summary-card">
        <p>Total Admin</p>
        <h3>{{ totalAdmins }}</h3>
      </div>
      <div class="summary-card">
        <p>Total Pengaduan</p>
        <h3>{{ totalAspirasi }}</h3>
      </div>
      <div class="summary-card">
        <p>Pengaduan Selesai</p>
        <h3>{{ totalSelesai }}</h3>
      </div>
    </section>

    <section v-if="activeSection === 'users'" class="card user-card">
      <h2>{{ editingId ? "Edit Akun" : "Tambah Akun" }}</h2>

      <form class="form" @submit.prevent="handleSubmit">
        <div class="grid">
          <label class="field">
            <span>Username</span>
            <input v-model.trim="form.username" type="text" required />
          </label>

          <label class="field">
            <span>Email</span>
            <input v-model.trim="form.email" type="email" required />
          </label>

          <label class="field">
            <span>Password {{ editingId ? "(kosongkan jika tidak diubah)" : "" }}</span>
            <input v-model="form.password" type="password" :required="!editingId" />
          </label>

          <label class="field">
            <span>Role</span>
            <select v-model.number="form.roleId" required>
              <option disabled value="">Pilih role</option>
              <option v-for="r in roles" :key="r.id" :value="r.id">
                {{ r.name }}
              </option>
            </select>
          </label>

          <label class="field">
            <span>NIS</span>
            <input v-model.trim="form.nis" type="text" inputmode="numeric" />
          </label>

          <label class="field">
            <span>Kelas</span>
            <input v-model.trim="form.kelas" type="text" />
          </label>
        </div>

        <div class="actions">
          <button class="btn" type="submit" :disabled="saving">
            {{ saving ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah" }}
          </button>
          <button
            v-if="editingId"
            class="btn ghost"
            type="button"
            @click="resetForm"
          >
            Batal
          </button>
        </div>

        <p v-if="error" class="error">{{ error }}</p>
        <p v-if="success" class="success">{{ success }}</p>
      </form>
    </section>

    <section v-if="activeSection === 'kategori'" class="card kategori-card">
      <div class="card-header">
        <h2>Kelola Kategori</h2>
      </div>

      <form class="form" @submit.prevent="submitKategori">
        <div class="grid">
          <label class="field">
            <span>Nama Kategori</span>
            <input v-model.trim="kategoriForm.ket_kategori" type="text" required />
          </label>
        </div>
        <div class="actions">
          <button class="btn" type="submit" :disabled="savingKategori">
            {{ savingKategori ? "Menyimpan..." : kategoriEditingId ? "Simpan" : "Tambah" }}
          </button>
          <button
            v-if="kategoriEditingId"
            class="btn ghost"
            type="button"
            @click="resetKategoriForm"
          >
            Batal
          </button>
        </div>
        <p v-if="kategoriError" class="error">{{ kategoriError }}</p>
        <p v-if="kategoriSuccess" class="success">{{ kategoriSuccess }}</p>
      </form>

      <div v-if="!loading && kategoris.length === 0" class="empty">
        Belum ada kategori.
      </div>

      <table v-else class="table compact">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="k in kategoris" :key="k.documentId ?? k.id">
            <td>{{ k.attributes?.ket_kategori ?? k.ket_kategori ?? "-" }}</td>
            <td class="row-actions">
              <button class="btn tiny" @click="editKategori(k)">Edit</button>
              <button class="btn tiny danger" @click="deleteKategori(k)">Hapus</button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <section v-if="activeSection === 'users'" class="card">
      <div class="card-header">
        <h2>Daftar Akun</h2>
        <div class="search">
          <input
            v-model.trim="userSearch"
            type="text"
            placeholder="Cari Username / Email / NIS..."
          />
        </div>
      </div>

      <div v-if="!loading && filteredUsers.length === 0" class="empty">
        Belum ada akun.
      </div>

      <table v-else class="table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>NIS</th>
            <th>Kelas</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="u in filteredUsers" :key="u.id">
            <td>{{ u.username }}</td>
            <td>{{ u.email }}</td>
            <td>
              <span
                class="role-pill"
                :class="(u.role?.name || '').toLowerCase() === 'admin' ? 'role-admin' : 'role-user'"
              >
                {{ u.role?.name || "-" }}
              </span>
            </td>
            <td>{{ u.nis || "-" }}</td>
            <td>{{ u.kelas || "-" }}</td>
            <td class="row-actions">
              <button class="btn tiny" @click="startEdit(u)">Edit</button>
              <button class="btn tiny danger" @click="removeUser(u)">Hapus</button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <section v-if="activeSection === 'laporan'" class="card">
      <div class="card-header">
        <h2>Laporan Aspirasi Masuk</h2>
        <div class="search-group">
          <div class="search-select">
            <select v-model="statusFilter">
              <option value="">Semua Status</option>
              <option value="menunggu">menunggu</option>
              <option value="proses">proses</option>
              <option value="selesai">selesai</option>
            </select>
            <span class="select-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="currentColor" class="icon">
                <path
                  fill-rule="evenodd"
                  d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.25a.75.75 0 0 1-1.06 0L5.25 8.29a.75.75 0 0 1-.02-1.08Z"
                  clip-rule="evenodd"
                />
              </svg>
            </span>
          </div>
          <input
            v-model.trim="aspirasiSearch"
            type="text"
            placeholder="Cari lokasi / keterangan / NIS..."
          />
        </div>
      </div>

      <div v-if="!loading && filteredAspirasis.length === 0" class="empty">
        Belum ada aspirasi.
      </div>

      <table v-else class="table">
        <thead>
          <tr>
            <th>Lokasi</th>
            <th>Kategori</th>
            <th>Siswa</th>
            <th>Status</th>
            <th>Keterangan</th>
            <th>Tanggal</th>
            <th>Feedback</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="a in filteredAspirasis" :key="a.id">
            <td>{{ a.attributes?.lokasi ?? a.lokasi ?? "-" }}</td>
            <td>{{ getKategoriFromAspirasi(a) }}</td>
            <td>
              {{ getNisFromAspirasi(a) }}
            </td>
            <td>
              <div class="cell-select">
                <select
                  class="cell-select-input"
                  :class="getStatusClass(responseDrafts[getAspirasiId(a)].status)"
                  v-model="responseDrafts[getAspirasiId(a)].status"
                  :disabled="isStatusLocked(getAspirasiId(a))"
                >
                  <option value="menunggu">menunggu</option>
                  <option value="proses">proses</option>
                  <option value="selesai">selesai</option>
                </select>
                <span class="select-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="currentColor" class="icon">
                    <path
                      fill-rule="evenodd"
                      d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.25a.75.75 0 0 1-1.06 0L5.25 8.29a.75.75 0 0 1-.02-1.08Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </span>
              </div>
            </td>
            <td>{{ a.attributes?.keterangan ?? a.keterangan ?? "-" }}</td>
            <td class="date-cell">
              <div>{{ formatDateTime(a.attributes?.createdAt ?? a.createdAt) }}</div>
              <div v-if="a.attributes?.respondedAt ?? a.respondedAt" class="date-muted">
                Selesai: {{ formatDateTime(a.attributes?.respondedAt ?? a.respondedAt) }}
              </div>
            </td>
            <td>
              <textarea
                class="cell-textarea"
                rows="2"
                v-model="responseDrafts[getAspirasiId(a)].feedback"
                placeholder="Tulis feedback..."
                :disabled="isStatusLocked(getAspirasiId(a))"
              ></textarea>
            </td>
            <td class="row-actions">
              <template v-if="!isStatusLocked(getAspirasiId(a))">
                <button
                  class="btn tiny save-btn"
                  :disabled="savingResponses[getAspirasiId(a)]"
                  @click="saveResponse(a)"
                >
                  {{
                    savingResponses[getAspirasiId(a)]
                      ? "Menyimpan..."
                      : savedResponses[getAspirasiId(a)]
                      ? "Tersimpan"
                    : "Simpan"
                  }}
                </button>
                <button
                  class="btn tiny danger"
                  type="button"
                  @click="deleteAspirasi(a)"
                >
                  Hapus
                </button>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import api from "@/services/api";
import { showToast } from "@/utils/toast";

const roles = ref([]);
const users = ref([]);
const aspirasis = ref([]);
const kategoris = ref([]);
const loading = ref(false);
const saving = ref(false);
const error = ref("");
const success = ref("");
const editingId = ref(null);
const editingSiswaId = ref(null);
const savingKategori = ref(false);
const kategoriError = ref("");
const kategoriSuccess = ref("");
const kategoriEditingId = ref(null);
const activeSection = ref("laporan");
const userSearch = ref("");
const aspirasiSearch = ref("");
const statusFilter = ref("");
const responseDrafts = ref({});
const savingResponses = ref({});
const savedResponses = ref({});
const siswaByUserId = ref(new Map());

const filteredUsers = computed(() => {
  const q = userSearch.value.trim().toLowerCase();
  if (!q) return users.value;
  return users.value.filter(u => {
    const username = (u.username || "").toLowerCase();
    const email = (u.email || "").toLowerCase();
    const nis = String(u.nis || "").toLowerCase();
    return username.includes(q) || email.includes(q) || nis.includes(q);
  });
});

const filteredAspirasis = computed(() => {
  const q = aspirasiSearch.value.trim().toLowerCase();
  const status = statusFilter.value.trim().toLowerCase();
  return aspirasis.value.filter(a => {
    const lokasi = (a.attributes?.lokasi ?? a.lokasi ?? "").toLowerCase();
    const ket = (a.attributes?.keterangan ?? a.keterangan ?? "").toLowerCase();
    const nis = String(getNisFromAspirasi(a) || "").toLowerCase();
    const statusValue = (a.attributes?.status_aspirasi ?? a.status_aspirasi ?? "").toLowerCase();
    const matchText = !q || lokasi.includes(q) || ket.includes(q) || nis.includes(q);
    const matchStatus = !status || statusValue === status;
    return matchText && matchStatus;
  });
});

const getAspirasiId = a => a?.documentId ?? a?.id;
const getStatusClass = status => {
  const value = String(status || "").toLowerCase();
  if (value === "selesai") return "status-selesai";
  if (value === "proses") return "status-proses";
  return "status-menunggu";
};
const isStatusLocked = id => {
  const status = responseDrafts.value?.[id]?.status;
  return String(status || "").toLowerCase() === "selesai";
};
const formatDateTime = value => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};
const getKategoriFromAspirasi = a => {
  const rel =
    a?.attributes?.kategorises?.data ??
    a?.kategorises?.data ??
    a?.attributes?.kategorises ??
    a?.kategorises ??
    null;

  if (Array.isArray(rel)) {
    const first = rel[0];
    return first?.attributes?.ket_kategori ?? first?.ket_kategori ?? "-";
  }

  if (rel && typeof rel === "object") {
    return rel?.attributes?.ket_kategori ?? rel?.ket_kategori ?? "-";
  }

  return "-";
};
const getNisFromAspirasi = a => {
  const direct =
    a?.attributes?.siswas?.data?.attributes?.nis ??
    a?.attributes?.siswas?.attributes?.nis ??
    a?.attributes?.siswas?.[0]?.nis ??
    a?.attributes?.siswas?.data?.[0]?.attributes?.nis ??
    a?.siswas?.data?.attributes?.nis ??
    a?.siswas?.attributes?.nis ??
    a?.siswas?.nis ??
    a?.siswas?.[0]?.nis ??
    a?.siswas?.data?.[0]?.nis ??
    "";
  if (direct) return direct;

  const userId =
    a?.attributes?.users_permissions_user?.data?.id ??
    a?.users_permissions_user?.id ??
    a?.attributes?.users_permissions_user?.id ??
    a?.users_permissions_user?.data?.id ??
    null;
  if (!userId) return "-";
  return siswaByUserId.value.get(userId)?.nis || "-";
};

const totalAdmins = computed(() =>
  users.value.filter(
    u => (u.role?.name || "").toLowerCase() === "admin"
  ).length
);
const totalUsers = computed(() => users.value.length - totalAdmins.value);
const totalAspirasi = computed(() => aspirasis.value.length);
const totalSelesai = computed(() =>
  aspirasis.value.filter(a => {
    const status =
      a?.attributes?.status_aspirasi ??
      a?.status_aspirasi ??
      a?.attributes?.status ??
      a?.status ??
      "";
    return String(status).toLowerCase() === "selesai";
  }).length
);

const form = ref({
  username: "",
  email: "",
  password: "",
  roleId: "",
  nis: "",
  kelas: ""
});

const kategoriForm = ref({
  ket_kategori: ""
});

const resetForm = () => {
  editingId.value = null;
  editingSiswaId.value = null;
  form.value = {
    username: "",
    email: "",
    password: "",
    roleId: "",
    nis: "",
    kelas: ""
  };
  error.value = "";
  success.value = "";
};

const fetchRoles = async () => {
  const res = await api.get("/users-permissions/roles");
  roles.value = res.data?.roles || [];
};

const fetchUsers = async () => {
  const res = await api.get("/users?populate=role");
  return res.data || [];
};

const fetchSiswas = async () => {
  const res = await api.get("/siswas?populate=user");
  return res.data?.data || [];
};

const fetchAspirasis = async () => {
  const res = await api.get("/aspirasis?populate=*");
  const data = res.data?.data || [];
  aspirasis.value = data.sort((a, b) => {
    const aDate = new Date(a?.attributes?.createdAt ?? a?.createdAt ?? 0).getTime();
    const bDate = new Date(b?.attributes?.createdAt ?? b?.createdAt ?? 0).getTime();
    return bDate - aDate;
  });
  for (const a of aspirasis.value) {
    const id = getAspirasiId(a);
    if (!responseDrafts.value[id]) {
      responseDrafts.value[id] = {
        status: a.attributes?.status_aspirasi ?? a.status_aspirasi ?? "menunggu",
        feedback: a.attributes?.feedback ?? a.feedback ?? "",
        respondedAt: a.attributes?.respondedAt ?? a.respondedAt ?? null
      };
    } else if (!responseDrafts.value[id].respondedAt) {
      responseDrafts.value[id].respondedAt = a.attributes?.respondedAt ?? a.respondedAt ?? null;
    }
  }
};

const fetchKategoris = async () => {
  const res = await api.get("/kategoris");
  kategoris.value = res.data?.data || [];
};

const fetchAll = async () => {
  loading.value = true;
  error.value = "";
  try {
    const [usersData, siswaData] = await Promise.all([
      fetchUsers(),
      fetchSiswas()
    ]);

    const map = new Map();
    for (const s of siswaData) {
      const userId = s?.attributes?.user?.data?.id ?? s?.user?.id;
      if (userId) {
        map.set(userId, {
          id: s.documentId ?? s.id,
          nis: s.attributes?.nis ?? s?.nis ?? "",
          kelas: s.attributes?.kelas ?? s?.kelas ?? ""
        });
      }
    }
    siswaByUserId.value = map;

    users.value = usersData.map(u => {
      const siswa = map.get(u.id);
      return {
        ...u,
        nis: siswa?.nis || "",
        kelas: siswa?.kelas || "",
        siswaId: siswa?.id || null
      };
    });
  } catch (err) {
    error.value =
      err?.response?.data?.error?.message || err?.message || "Gagal memuat data";
  } finally {
    loading.value = false;
  }
};

const refreshAll = async () => {
  loading.value = true;
  error.value = "";
  try {
    await Promise.all([fetchAll(), fetchAspirasis(), fetchKategoris()]);
  } finally {
    loading.value = false;
  }
};

const handleSubmit = async () => {
  saving.value = true;
  error.value = "";
  success.value = "";

  try {
    if (editingId.value) {
      await api.put(`/users/${editingId.value}`, {
        username: form.value.username,
        email: form.value.email,
        ...(form.value.password ? { password: form.value.password } : {}),
        role: form.value.roleId
      });

      if (form.value.nis || form.value.kelas) {
        if (editingSiswaId.value) {
          await api.put(`/siswas/${editingSiswaId.value}`, {
            data: {
              nis: form.value.nis ? Number(form.value.nis) : null,
              kelas: form.value.kelas || "",
              user: editingId.value
            }
          });
        } else {
          await api.post("/siswas", {
            data: {
              nis: form.value.nis ? Number(form.value.nis) : null,
              kelas: form.value.kelas || "",
              user: editingId.value
            }
          });
        }
      }

      success.value = "Akun berhasil diperbarui.";
    } else {
      const userRes = await api.post("/users", {
        username: form.value.username,
        email: form.value.email,
        password: form.value.password,
        role: form.value.roleId
      });

      const userId = userRes.data?.id;
      if (userId && (form.value.nis || form.value.kelas)) {
        await api.post("/siswas", {
          data: {
            nis: form.value.nis ? Number(form.value.nis) : null,
            kelas: form.value.kelas || "",
            user: userId
          }
        });
      }

      success.value = "Akun berhasil dibuat.";
    }

    await fetchAll();
    resetForm();
  } catch (err) {
    error.value =
      err?.response?.data?.error?.message || err?.message || "Gagal menyimpan";
  } finally {
    saving.value = false;
  }
};

const startEdit = user => {
  activeSection.value = "users";
  editingId.value = user.id;
  editingSiswaId.value = user.siswaId || null;
  form.value = {
    username: user.username || "",
    email: user.email || "",
    password: "",
    roleId: user.role?.id || "",
    nis: user.nis || "",
    kelas: user.kelas || ""
  };
  error.value = "";
  success.value = "";
};

const removeUser = async user => {
  if (!confirm(`Hapus akun ${user.username}?`)) return;

  try {
    if (user.siswaId) {
      await api.delete(`/siswas/${user.siswaId}`);
    }
    await api.delete(`/users/${user.id}`);
    await fetchAll();
  } catch (err) {
    error.value =
      err?.response?.data?.error?.message || err?.message || "Gagal menghapus";
  }
};

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("siswa");
  showToast("Logout berhasil!", "info");
  setTimeout(() => {
    window.location.href = "/";
  }, 700);
};

const resetKategoriForm = () => {
  kategoriEditingId.value = null;
  kategoriForm.value = { ket_kategori: "" };
  kategoriError.value = "";
  kategoriSuccess.value = "";
};

const submitKategori = async () => {
  savingKategori.value = true;
  kategoriError.value = "";
  kategoriSuccess.value = "";

  try {
    if (kategoriEditingId.value) {
      await api.put(`/kategoris/${kategoriEditingId.value}`, {
        data: { ket_kategori: kategoriForm.value.ket_kategori }
      });
      kategoriSuccess.value = "Kategori berhasil diperbarui.";
    } else {
      await api.post("/kategoris", {
        data: { ket_kategori: kategoriForm.value.ket_kategori }
      });
      kategoriSuccess.value = "Kategori berhasil ditambahkan.";
    }

    await fetchKategoris();
    resetKategoriForm();
  } catch (err) {
    kategoriError.value =
      err?.response?.data?.error?.message || err?.message || "Gagal menyimpan";
  } finally {
    savingKategori.value = false;
  }
};

const editKategori = kategori => {
  activeSection.value = "kategori";
  kategoriEditingId.value = kategori.documentId ?? kategori.id;
  kategoriForm.value = {
    ket_kategori: kategori.attributes?.ket_kategori ?? kategori.ket_kategori ?? ""
  };
  kategoriError.value = "";
  kategoriSuccess.value = "";
};

const deleteKategori = async kategori => {
  const namaKategori = kategori.attributes?.ket_kategori ?? kategori.ket_kategori ?? "ini";
  if (!confirm(`Hapus kategori ${namaKategori}?`)) return;

  try {
    const kategoriId = kategori.documentId ?? kategori.id;
    await api.delete(`/kategoris/${kategoriId}`);
    await fetchKategoris();
  } catch (err) {
    kategoriError.value =
      err?.response?.data?.error?.message || err?.message || "Gagal menghapus";
  }
};

const saveResponse = async aspirasi => {
  const id = getAspirasiId(aspirasi);
  const draft = responseDrafts.value[id];
  if (!draft) return;

  savingResponses.value[id] = true;
  savedResponses.value[id] = false;

  try {
    const normalizedStatus = String(draft.status || "").toLowerCase();
    if (normalizedStatus === "selesai" && !draft.respondedAt) {
      draft.respondedAt = new Date().toISOString();
    }
    await api.put(`/aspirasis/${id}`, {
      data: {
        status_aspirasi: draft.status,
        feedback: draft.feedback || null,
        respondedAt: draft.respondedAt || null
      }
    });
    await fetchAspirasis();
    savedResponses.value[id] = true;
    showToast("Perubahan tersimpan.", "success");
    setTimeout(() => {
      savedResponses.value[id] = false;
    }, 1500);
  } catch (err) {
    error.value =
      err?.response?.data?.error?.message || err?.message || "Gagal menyimpan";
    showToast("Gagal menyimpan perubahan.", "error");
  } finally {
    savingResponses.value[id] = false;
  }
};

const deleteAspirasi = async aspirasi => {
  const id = getAspirasiId(aspirasi);
  if (!id) return;
  if (!confirm("Hapus laporan ini?")) return;

  try {
    await api.delete(`/aspirasis/${id}`);
    await fetchAspirasis();
    showToast("Laporan berhasil dihapus.", "success");
  } catch (err) {
    showToast("Gagal menghapus laporan.", "error");
  }
};

onMounted(async () => {
  await fetchRoles();
  await refreshAll();
});
</script>

<style scoped>
.admin-page {
  padding: 24px;
  display: grid;
  gap: 20px;
  background: #f6f2ea;
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #0b1020;
  color: #ffffff;
  padding: 20px 26px;
  border-radius: 18px;
  border: 1px solid #0b1020;
  box-shadow: 0 18px 45px -35px rgba(15, 23, 42, 0.6);
  gap: 20px;
  flex-wrap: wrap;
}

.nav-actions {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.nav-left {
  display: grid;
  gap: 6px;
}

.nav-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: rgba(226, 232, 240, 0.75);
  margin: 0;
}

.nav-title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
}

.nav-subtitle {
  margin: 0;
  font-size: 12px;
  color: rgba(226, 232, 240, 0.8);
  max-width: 360px;
}

.nav-chip {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 12px;
  letter-spacing: 0.02em;
}

.nav-btn {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 12px;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
}

.nav-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-1px);
}

.nav-btn.primary {
  background: #ffffff;
  color: #0b1020;
  border-color: transparent;
}

.nav-btn.primary:hover {
  background: #f8fafc;
}

.nav-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.nav-icon {
  height: 34px;
  width: 34px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.2s ease;
}

.nav-icon:hover {
  background: rgba(255, 255, 255, 0.2);
}

.header h1 {
  margin: 0 0 6px 0;
}

.subtle {
  margin: 0;
  color: #667085;
}

.card {
  background: #ffffff;
  border: 1px solid #e6e8ee;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(20, 28, 50, 0.06);
}

.card h2 {
  margin: 0 0 14px 0;
}

.user-card {
  border-left: 4px solid #0f172a;
}

.kategori-card {
  border-left: 4px solid #1d4ed8;
}

.tabs {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
}

.summary-card {
  background: #ffffff;
  border: 1px solid #e6e8ee;
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 10px 24px rgba(20, 28, 50, 0.06);
}

.summary-card p {
  margin: 0;
  color: #64748b;
  font-size: 12px;
}

.summary-card h3 {
  margin: 8px 0 0 0;
  font-size: 24px;
}

.tab {
  border: 1px solid #e6e8ee;
  background: #ffffff;
  padding: 10px 14px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 14px;
}

.tab.active {
  background: #111827;
  color: #ffffff;
  border-color: #111827;
}

.form {
  display: grid;
  gap: 14px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}

.field {
  display: grid;
  gap: 6px;
  font-size: 14px;
}

.field input,
.field select {
  height: 40px;
  border-radius: 8px;
  border: 1px solid #d0d5dd;
  padding: 0 10px;
}

.actions {
  display: flex;
  gap: 10px;
}

.btn {
  height: 38px;
  padding: 0 14px;
  border: none;
  border-radius: 999px;
  background: #111827;
  color: #ffffff;
  cursor: pointer;
  font-weight: 600;
  letter-spacing: 0.01em;
  box-shadow: 0 10px 22px -14px rgba(15, 23, 42, 0.5);
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.2s ease;
}

.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 24px -14px rgba(15, 23, 42, 0.6);
}

.btn.ghost {
  background: #ffffff;
  color: #111827;
  border: 1px solid #e5e7eb;
  box-shadow: none;
}

.btn.tiny {
  height: 28px;
  padding: 0 12px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-radius: 999px;
  box-shadow: none;
}

.save-btn {
  border-radius: 999px;
  padding: 0 14px;
  background: linear-gradient(135deg, #111827 0%, #1f2937 100%);
  box-shadow: 0 8px 16px rgba(15, 23, 42, 0.2);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.save-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 18px rgba(15, 23, 42, 0.25);
}

.btn.danger {
  background: #fff1f2;
  color: #b42318;
  border: 1px solid #fecdd3;
  box-shadow: none;
}

.btn.danger:hover {
  background: #ffe4e6;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table.compact th,
.table.compact td {
  padding: 8px;
}

.table th,
.table td {
  text-align: left;
  padding: 10px;
  border-bottom: 1px solid #eef0f5;
  font-size: 14px;
}
.date-cell {
  font-size: 12px;
  color: #475569;
}

.date-muted {
  margin-top: 4px;
  font-size: 11px;
  color: #94a3b8;
}

.cell-input {
  height: 30px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  padding: 0 8px;
  font-size: 12px;
  background: #ffffff;
}

.cell-select,
.search-select {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.cell-select-input {
  height: 30px;
  min-width: 96px;
  border-radius: 999px;
  border: 1px solid #e2e8f0;
  padding: 0 30px 0 12px;
  font-size: 12px;
  background: #ffffff;
  appearance: none;
}
.cell-select-input.status-menunggu {
  background: #fef3c7;
  border-color: #fcd34d;
  color: #92400e;
}

.cell-select-input.status-proses {
  background: #dbeafe;
  border-color: #93c5fd;
  color: #1e3a8a;
}

.cell-select-input.status-selesai {
  background: #dcfce7;
  border-color: #86efac;
  color: #166534;
}

.search-select select {
  height: 32px;
  border-radius: 999px;
  border: 1px solid #eef2f7;
  padding: 0 30px 0 12px;
  font-size: 12px;
  background: #ffffff;
  appearance: none;
}

.select-icon {
  position: absolute;
  right: 10px;
  color: #94a3b8;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.select-icon .icon {
  width: 14px;
  height: 14px;
}

.cell-textarea {
  width: 180px;
  min-height: 48px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  padding: 6px 8px;
  font-size: 12px;
  resize: none;
  overflow: auto;
  scrollbar-width: none;
}

.cell-textarea::-webkit-scrollbar {
  width: 0;
  height: 0;
}

.search input {
  height: 34px;
  border-radius: 999px;
  border: 1px solid #e2e8f0;
  padding: 0 14px;
  font-size: 12px;
  outline: none;
}

.search input:focus {
  border-color: #0f172a;
}

.search-group {
  display: flex;
  gap: 8px;
  align-items: center;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 999px;
  padding: 6px 8px;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.06);
  width: fit-content;
}

.search-group input {
  height: 32px;
  border-radius: 999px;
  border: 1px solid #eef2f7;
  padding: 0 12px;
  font-size: 12px;
  background: #ffffff;
}

.search-group input:focus,
.search-group select:focus {
  outline: none;
  border-color: #cbd5f5;
}

.row-actions {
  display: flex;
  gap: 8px;
}

.role-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}

.role-admin {
  background: rgba(15, 23, 42, 0.1);
  color: #0f172a;
  border: 1px solid rgba(15, 23, 42, 0.2);
}

.role-user {
  background: rgba(59, 130, 246, 0.1);
  color: #1d4ed8;
  border: 1px solid rgba(59, 130, 246, 0.2);
}

.empty {
  color: #667085;
  font-size: 14px;
}

.error {
  color: #b42318;
  font-size: 13px;
}

.success {
  color: #067647;
  font-size: 13px;
}

@media (max-width: 768px) {
  .nav {
    flex-direction: column;
    align-items: flex-start;
  }

  .nav-actions {
    width: 100%;
    justify-content: flex-start;
  }
}

</style>
