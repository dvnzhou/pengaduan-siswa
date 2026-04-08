<template>
  <div class="min-h-screen bg-[#f6f2ea]">
    <div class="mx-auto min-h-screen max-w-4xl px-6 py-10">
      <nav class="overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 shadow-[0_18px_45px_-35px_rgba(15,23,42,0.3)] backdrop-blur">
        <div class="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <p class="text-[11px] uppercase tracking-[0.35em] text-slate-500">User Panel</p>
            <h2 class="text-xl font-semibold tracking-tight text-slate-900">Dashboard Pengaduan</h2>
            <p class="mt-1 text-xs text-slate-500">
              {{ userName ? `Halo, ${userName}` : "Ringkas, cepat, dan terstruktur." }}
            </p>
          </div>
          <div class="flex w-full flex-wrap items-center gap-2 text-xs text-slate-600 sm:w-auto sm:justify-end">
            <span class="rounded-full bg-slate-100 px-3 py-1">Pengaduan Sekolah</span>
            <span v-if="nisDisplay" class="rounded-full bg-slate-100 px-3 py-1">NIS: {{ nisDisplay }}</span>
            <button
              class="rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
              type="button"
              @click="handleLogout"
            >
              Logout
            </button>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2 border-t border-slate-200/70 bg-slate-50/80 px-6 py-3 text-xs text-slate-500">
          <span class="rounded-full bg-white px-3 py-1">Form Pengaduan</span>
        </div>
      </nav>

      <div class="mt-8 flex flex-wrap gap-2">
        <button
          class="rounded-full border px-4 py-2 text-xs font-semibold transition hover:border-slate-900 hover:text-slate-900"
          :class="activeTab === 'lapor'
            ? 'bg-slate-900 text-white border-slate-900'
            : 'bg-white text-slate-700 border-slate-200'"
          type="button"
          @click="activeTab = 'lapor'"
        >
          Lapor
        </button>
        <button
          class="rounded-full border px-4 py-2 text-xs font-semibold transition hover:border-slate-900 hover:text-slate-900"
          :class="activeTab === 'daftar'
            ? 'bg-slate-900 text-white border-slate-900'
            : 'bg-white text-slate-700 border-slate-200'"
          type="button"
          @click="activeTab = 'daftar'"
        >
          Daftar Laporan
        </button>
        <button
          class="rounded-full border px-4 py-2 text-xs font-semibold transition hover:border-slate-900 hover:text-slate-900"
          :class="activeTab === 'profil'
            ? 'bg-slate-900 text-white border-slate-900'
            : 'bg-white text-slate-700 border-slate-200'"
          type="button"
          @click="activeTab = 'profil'"
        >
          Profile
        </button>
      </div>

      <section v-if="activeTab === 'profil'" class="mt-6">
        <div class="rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-[0_18px_40px_-35px_rgba(15,23,42,0.35)]">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-[11px] uppercase tracking-[0.35em] text-slate-500">Profil</p>
              <h3 class="mt-1 text-lg font-semibold text-slate-900">Data Siswa</h3>
            </div>
            <span class="rounded-full bg-slate-100 px-3 py-1 text-[11px] uppercase tracking-wider text-slate-600">
              Aktif
            </span>
          </div>
          <div class="mt-4 grid gap-3 text-sm text-slate-700">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2">
              <span class="text-xs uppercase tracking-wider text-slate-400">Nama</span>
              <span class="font-semibold text-slate-900">{{ userName || "-" }}</span>
            </div>
            <div class="flex items-center justify-between border-b border-slate-100 pb-2">
              <span class="text-xs uppercase tracking-wider text-slate-400">Email</span>
              <span>{{ userEmail || "-" }}</span>
            </div>
            <div class="flex items-center justify-between border-b border-slate-100 pb-2">
              <span class="text-xs uppercase tracking-wider text-slate-400">NIS</span>
              <span class="font-semibold text-slate-900">{{ nisDisplay || "-" }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-xs uppercase tracking-wider text-slate-400">Kelas</span>
              <span>{{ kelasDisplay || "-" }}</span>
            </div>
          </div>
        </div>
      </section>

      <section v-if="activeTab === 'profil'" class="mt-6">
        <div class="rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-[0_18px_40px_-35px_rgba(15,23,42,0.35)]">
          <p class="text-[11px] uppercase tracking-[0.35em] text-slate-500">Status</p>
          <h3 class="mt-1 text-lg font-semibold text-slate-900">Ringkasan</h3>
          <div class="mt-4 grid gap-3">
            <div class="rounded-2xl border border-slate-100 bg-white px-4 py-3">
              <p class="text-xs text-slate-500">Menunggu</p>
              <p class="mt-1 text-xl font-semibold text-slate-900">{{ totalMenunggu }}</p>
            </div>
            <div class="rounded-2xl border border-slate-100 bg-white px-4 py-3">
              <p class="text-xs text-slate-500">Proses</p>
              <p class="mt-1 text-xl font-semibold text-slate-900">{{ totalProses }}</p>
            </div>
            <div class="rounded-2xl border border-slate-100 bg-white px-4 py-3">
              <p class="text-xs text-slate-500">Selesai</p>
              <p class="mt-1 text-xl font-semibold text-slate-900">{{ totalSelesai }}</p>
            </div>
          </div>
        </div>
      </section>

      <div v-if="activeTab === 'lapor'" class="mt-8 flex items-start justify-center">
        <div class="w-full max-w-xl">
          <div class="rounded-3xl border border-slate-200/70 bg-white/90 p-8 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.35)]">
            <div>
              <p class="text-[11px] uppercase tracking-[0.35em] text-slate-500">Portal</p>
              <h1 class="text-2xl font-semibold tracking-tight text-slate-900">Form Pengaduan</h1>
            </div>

            <p class="mt-4 text-sm text-slate-600">
              Isi data pengaduan dengan jelas agar mudah ditindaklanjuti.
            </p>

            <form class="mt-7 space-y-4" @submit.prevent="kirim">
              <label class="block">
                <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">NIS</span>
                <input
                  v-model="nisDisplay"
                  class="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                  readonly
                />
              </label>

              <label class="block">
                <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">Lokasi</span>
                <input
                  v-model="lokasi"
                  placeholder="contoh: ruang kelas 10A"
                  class="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
                  required
                />
              </label>

              <label class="block">
                <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">Keterangan</span>
                <textarea
                  v-model="keterangan"
                  placeholder="jelaskan pengaduan kamu"
                  rows="4"
                  class="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
                  required
                ></textarea>
              </label>

              <label class="block">
                <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">Kategori</span>
                <div class="relative mt-2">
                  <select
                    v-model="kategori"
                    class="w-full appearance-none rounded-full border border-slate-200 bg-white/80 px-4 py-3 pr-10 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white"
                    required
                  >
                    <option disabled value="">Pilih kategori</option>
                    <option
                      v-for="k in kategoris"
                      :key="k.documentId ?? k.id"
                      :value="k.documentId ?? k.id"
                    >
                      {{ k.attributes?.ket_kategori ?? k.ket_kategori ?? "-" }}
                    </option>
                  </select>
                  <span class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <svg viewBox="0 0 20 20" fill="currentColor" class="h-4 w-4">
                      <path
                        fill-rule="evenodd"
                        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.25a.75.75 0 0 1-1.06 0L5.25 8.29a.75.75 0 0 1-.02-1.08Z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </span>
                </div>
              </label>

              <label v-if="isOtherCategory" class="block">
                <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">Note</span>
                <textarea
                  v-model="note"
                  placeholder="tulis detail kategori lainnya"
                  rows="3"
                  class="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
                  required
                ></textarea>
              </label>

              <p
                v-if="!loading && kategoris.length === 0"
                class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800"
              >
                Kategori belum ada. Tambahkan kategori di Strapi.
              </p>

              <p
                v-if="!loading && !siswaId"
                class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800"
              >
                Data siswa tidak ditemukan. Hubungi admin.
              </p>

              <button
                class="w-full rounded-2xl bg-[#0f172a] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-18px_rgba(15,23,42,0.9)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                type="submit"
                :disabled="sending || !siswaId"
              >
                {{ sending ? "Mengirim..." : "Kirim Pengaduan" }}
              </button>

              <p v-if="error" class="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                {{ error }}
              </p>

              <p v-if="success" class="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
                {{ success }}
              </p>
            </form>

            <div class="mt-6 flex items-center justify-between text-xs text-slate-500">
              <span>Pastikan data sudah benar sebelum dikirim.</span>
              <span class="rounded-full bg-slate-100 px-3 py-1">v1.1</span>
            </div>
          </div>
        </div>
      </div>

      <section v-if="activeTab === 'daftar'" class="mt-8 rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-[0_18px_45px_-35px_rgba(15,23,42,0.35)]">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p class="text-[11px] uppercase tracking-[0.35em] text-slate-500">Riwayat</p>
            <h3 class="text-lg font-semibold text-slate-900">Daftar Laporan</h3>
          </div>
          <div class="flex items-center gap-2">
            <input
              v-model.trim="publicSearch"
              type="text"
              placeholder="Cari lokasi / keterangan / kategori..."
              class="h-9 w-64 rounded-full border border-slate-200 bg-white px-4 text-xs text-slate-700 outline-none transition focus:border-slate-900"
            />
            <span class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
              Total: {{ totalPublic }}
            </span>
          </div>
        </div>

        <div v-if="filteredPublicAspirasis.length === 0" class="mt-4 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Belum ada laporan.
        </div>

        <div v-else class="mt-4 grid gap-3">
          <article
            v-for="a in filteredPublicAspirasis"
            :key="a.documentId ?? a.id"
            class="rounded-2xl border border-slate-100 bg-white px-4 py-4"
          >
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="text-xs uppercase tracking-wider text-slate-400">Lokasi</p>
                <p class="text-sm font-semibold text-slate-900">
                  {{ a.attributes?.lokasi ?? a.lokasi ?? "-" }}
                </p>
              </div>
              <span
                class="rounded-full px-3 py-1 text-xs font-semibold"
                :class="getStatusBadgeClass(a)"
              >
                {{ getStatusLabel(a) }}
              </span>
            </div>
            <div class="mt-3 grid gap-2 text-sm text-slate-700">
              <p>
                <span class="text-xs uppercase tracking-wider text-slate-400">Kategori</span>
                <span class="ml-2 font-semibold text-slate-900">{{ getKategoriName(a) }}</span>
              </p>
              <p>
                <span class="text-xs uppercase tracking-wider text-slate-400">Keterangan</span>
                <span class="ml-2">{{ a.attributes?.keterangan ?? a.keterangan ?? "-" }}</span>
              </p>
              <p v-if="a.attributes?.feedback || a.feedback">
                <span class="text-xs uppercase tracking-wider text-slate-400">Feedback</span>
                <span class="ml-2">{{ a.attributes?.feedback ?? a.feedback }}</span>
              </p>
            </div>
            <div class="mt-3 grid gap-1 text-xs text-slate-400">
              <span>
                Dilaporkan: {{ formatDateTime(a.attributes?.createdAt ?? a.createdAt) }}
              </span>
              <span v-if="a.attributes?.respondedAt ?? a.respondedAt">
                Selesai: {{ formatDateTime(a.attributes?.respondedAt ?? a.respondedAt) }}
              </span>
            </div>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import api from "@/services/api";
import { showToast } from "@/utils/toast";

export default {
  data() {
    return {
      lokasi: "",
      keterangan: "",
      kategori: "",
      kategoris: [],
      aspirasis: [],
      siswaId: null,
      siswaDocumentId: "",
      userId: null,
      userName: "",
      userEmail: "",
      nisDisplay: "",
      kelasDisplay: "",
      note: "",
      publicSearch: "",
      activeTab: "lapor",
      loading: false,
      sending: false,
      error: "",
      success: ""
    };
  },

  computed: {
    isOtherCategory() {
      const selected = this.kategoris.find(
        k => (k.documentId ?? k.id) === this.kategori
      );
      const label =
        selected?.attributes?.ket_kategori ??
        selected?.ket_kategori ??
        "";
      return label.trim().toLowerCase() === "lainnya";
    },
    userAspirasis() {
      const targetIds = this.currentSiswaIds;
      const targetNis = this.currentNis;
      if (targetIds.length === 0) return [];
      return this.aspirasis.filter(a => {
        const relIds = this.getSiswaIds(a);
        if (relIds.some(id => targetIds.includes(id))) return true;
        const relNis = this.getSiswaNis(a);
        return Boolean(targetNis && relNis && relNis === targetNis);
      });
    },
    publicAspirasis() {
      return this.aspirasis;
    },
    filteredPublicAspirasis() {
      const q = this.publicSearch.trim().toLowerCase();
      if (!q) return this.publicAspirasis;
      return this.publicAspirasis.filter(a => {
        const lokasi = (a.attributes?.lokasi ?? a.lokasi ?? "").toLowerCase();
        const ket = (a.attributes?.keterangan ?? a.keterangan ?? "").toLowerCase();
        const kategori = this.getKategoriName(a).toLowerCase();
        return lokasi.includes(q) || ket.includes(q) || kategori.includes(q);
      });
    },
    currentSiswaIds() {
      const ids = [];
      if (this.siswaId) ids.push(String(this.siswaId));
      if (this.siswaDocumentId) ids.push(String(this.siswaDocumentId));
      return ids;
    },
    currentNis() {
      return this.nisDisplay ? String(this.nisDisplay) : "";
    },
    totalTiket() {
      return this.userAspirasis.length;
    },
    totalPublic() {
      return this.publicAspirasis.length;
    },
    totalDirespon() {
      return this.userAspirasis.filter(a => {
        const status =
          a?.attributes?.status_aspirasi ??
          a?.status_aspirasi ??
          "";
        const feedback =
          a?.attributes?.feedback ??
          a?.feedback ??
          "";
        return String(status).toLowerCase() !== "menunggu" || Boolean(feedback);
      }).length;
    },
    totalMenunggu() {
      return this.userAspirasis.filter(a =>
        this.getStatusLabel(a) === "menunggu"
      ).length;
    },
    totalProses() {
      return this.userAspirasis.filter(a =>
        this.getStatusLabel(a) === "proses"
      ).length;
    },
    totalSelesai() {
      return this.userAspirasis.filter(a =>
        this.getStatusLabel(a) === "selesai"
      ).length;
    }
  },

  watch: {
    kategori() {
      if (!this.isOtherCategory) {
        this.note = "";
      }
    }
  },

  async mounted() {
    this.loading = true;
    try {
      const [kategoriRes, siswaRes] = await Promise.all([
        api.get("/kategoris"),
        api.get("/siswas?populate=user")
      ]);

      this.kategoris = kategoriRes.data.data || [];

      const storedUser = localStorage.getItem("user");
      const storedSiswa = localStorage.getItem("siswa");
      const userObj = storedUser ? JSON.parse(storedUser) : null;
      const siswaObj = storedSiswa ? JSON.parse(storedSiswa) : null;

      this.userName = userObj?.username || userObj?.email || "";
      this.userEmail = userObj?.email || "";
      this.userId = userObj?.id ?? null;

      if (siswaObj) {
        this.siswaId = siswaObj.id ?? null;
        this.siswaDocumentId = siswaObj.documentId ?? "";
        this.nisDisplay = String(siswaObj.nis || "");
        this.kelasDisplay = String(siswaObj.kelas || "");
      }

      if ((!this.siswaDocumentId || !this.siswaId) && userObj?.id) {
        const siswaData = siswaRes.data.data || [];
        const match = siswaData.find(
          s => (s?.user?.id ?? s?.attributes?.user?.data?.id) === userObj.id
        );
        this.siswaId = match?.id ?? this.siswaId ?? null;
        this.siswaDocumentId = match?.documentId ?? this.siswaDocumentId ?? "";
        this.nisDisplay = String(match?.attributes?.nis ?? match?.nis ?? this.nisDisplay ?? "");
        this.kelasDisplay = String(
          match?.attributes?.kelas ?? match?.kelas ?? this.kelasDisplay ?? ""
        );

        if (match) {
          localStorage.setItem(
            "siswa",
            JSON.stringify({
              id: this.siswaId,
              documentId: this.siswaDocumentId,
              nis: this.nisDisplay,
              kelas: this.kelasDisplay
            })
          );
        }
      }
      await this.ensureSiswaIdentity();
      await this.fetchAspirasis();
    } finally {
      this.loading = false;
    }
  },

  methods: {
    async ensureSiswaIdentity() {
      if (this.siswaDocumentId || !this.userId) return this.siswaDocumentId || "";
      try {
        const res = await api.get(`/siswas?filters[user][id]=${this.userId}`);
        const match = res.data?.data?.[0];
        if (!match) return "";
        this.siswaId = match?.id ?? this.siswaId ?? null;
        this.siswaDocumentId = match?.documentId ?? this.siswaDocumentId ?? "";
        this.nisDisplay = String(match?.attributes?.nis ?? match?.nis ?? this.nisDisplay ?? "");
        this.kelasDisplay = String(
          match?.attributes?.kelas ?? match?.kelas ?? this.kelasDisplay ?? ""
        );
        localStorage.setItem(
          "siswa",
          JSON.stringify({
            id: this.siswaId,
            documentId: this.siswaDocumentId,
            nis: this.nisDisplay,
            kelas: this.kelasDisplay
          })
        );
        return this.siswaDocumentId || "";
      } catch {
        return "";
      }
    },
    handleLogout() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("siswa");
      showToast("Logout berhasil!", "info");
      setTimeout(() => {
        window.location.href = "/";
      }, 700);
    },
    normalizeId(value) {
      if (value === undefined || value === null) return "";
      return String(value);
    },
    getSiswaIds(a) {
      const ids = [];
      const pushId = v => {
        const normalized = this.normalizeId(v);
        if (normalized && !ids.includes(normalized)) ids.push(normalized);
      };

      const rels =
        a?.attributes?.siswas?.data ??
        a?.attributes?.siswas ??
        a?.siswas?.data ??
        a?.siswas ??
        a?.attributes?.siswa?.data ??
        a?.attributes?.siswa ??
        a?.siswa?.data ??
        a?.siswa ??
        [];

      if (Array.isArray(rels)) {
        rels.forEach(rel => {
          pushId(rel?.documentId ?? rel?.id);
        });
      } else if (rels && typeof rels === "object") {
        pushId(rels?.documentId ?? rels?.id);
      }

      return ids;
    },
    getSiswaNis(a) {
      const rels =
        a?.siswas ??
        a?.attributes?.siswas ??
        a?.siswas?.data ??
        a?.attributes?.siswas?.data ??
        a?.attributes?.siswa?.data ??
        a?.siswa?.data ??
        a?.siswa ??
        [];

      if (Array.isArray(rels)) {
        const first = rels[0];
        return String(first?.nis ?? first?.attributes?.nis ?? "");
      }

      if (rels && typeof rels === "object") {
        return String(rels?.nis ?? rels?.attributes?.nis ?? "");
      }

      return "";
    },
    getKategoriName(a) {
      const rel =
        a?.attributes?.kategorises?.data ??
        a?.kategorises?.data ??
        a?.attributes?.kategorises ??
        a?.kategorises ??
        null;

      if (Array.isArray(rel)) {
        const first = rel[0];
        return (
          first?.attributes?.ket_kategori ??
          first?.ket_kategori ??
          "-"
        );
      }

      if (rel && typeof rel === "object") {
        return rel?.attributes?.ket_kategori ?? rel?.ket_kategori ?? "-";
      }

      return "-";
    },
    getStatusLabel(a) {
      const status =
        a?.attributes?.status_aspirasi ??
        a?.status_aspirasi ??
        "menunggu";
      return String(status).toLowerCase();
    },
    getStatusBadgeClass(a) {
      const status = this.getStatusLabel(a);
      if (status === "selesai") {
        return "bg-emerald-100 text-emerald-700";
      }
      if (status === "proses") {
        return "bg-blue-100 text-blue-700";
      }
      return "bg-amber-100 text-amber-700";
    },
    formatDate(value) {
      if (!value) return "-";
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return "-";
      return date.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
    },
    formatDateTime(value) {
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
    },
    async fetchAspirasis() {
      const res = await api.get("/aspirasis?populate=*");
      const data = res.data?.data || [];
      this.aspirasis = data.sort((a, b) => {
        const aDate = new Date(a?.attributes?.createdAt ?? a?.createdAt ?? 0).getTime();
        const bDate = new Date(b?.attributes?.createdAt ?? b?.createdAt ?? 0).getTime();
        return bDate - aDate;
      });
    },
    async kirim() {
      this.error = "";
      this.success = "";
      this.sending = true;

      try {
        await this.ensureSiswaIdentity();
        const keteranganFinal =
          this.isOtherCategory && this.note
            ? `${this.keterangan}\n\nCatatan lainnya: ${this.note}`
            : this.keterangan;

        const siswaLink =
          this.siswaDocumentId || this.siswaId || null;
        const kategoriLink = this.kategori || null;

        const payload = {
          lokasi: this.lokasi,
          keterangan: keteranganFinal,
          status_aspirasi: "menunggu",
          ...(siswaLink ? { siswas: { connect: [siswaLink] } } : {}),
          ...(kategoriLink ? { kategorises: { connect: [kategoriLink] } } : {})
        };

        // users_permissions_user causes 400 in Strapi v5 content API,
        // rely on relasi siswa for now.

        await api.post("/aspirasis", { data: payload });

        this.success = "Pengaduan terkirim!";
        showToast("Pengaduan terkirim!", "success");
        this.lokasi = "";
        this.keterangan = "";
        this.kategori = "";
        this.note = "";
        await this.fetchAspirasis();
      } catch (err) {
        this.error =
          err?.response?.data?.error?.message ||
          err?.message ||
          "Gagal mengirim pengaduan.";
        showToast(this.error, "error");
      } finally {
        this.sending = false;
      }
    }
  }
};
</script>
