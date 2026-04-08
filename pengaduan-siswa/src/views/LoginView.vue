<template>
  <div class="min-h-screen bg-[#f6f2ea]">
    <div class="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6">
      <div class="w-full max-w-md">
        <div class="rounded-3xl border border-slate-200/70 bg-white/90 p-8 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.35)]">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-2xl font-semibold tracking-tight text-slate-900">
                Login Siswa
              </h1>
            </div>
          </div>

          <p class="mt-4 text-sm text-slate-600">
            Masuk dengan NIS dan password yang terdaftar.
          </p>

          <form class="mt-7 space-y-4" @submit.prevent="handleLogin">
            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">NIS</span>
              <input
                v-model.trim="nis"
                type="text"
                inputmode="numeric"
                autocomplete="username"
                placeholder="masukkan NIS"
                required
                class="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
              />
            </label>

            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">Password</span>
              <input
                v-model="password"
                type="password"
                autocomplete="current-password"
                placeholder="masukkan password"
                required
                class="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
              />
            </label>

            <button
              class="w-full rounded-2xl bg-[#0f172a] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-18px_rgba(15,23,42,0.9)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              type="submit"
              :disabled="loading"
            >
              {{ loading ? "Memproses..." : "Login" }}
            </button>

            <p v-if="error" class="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
              {{ error }}
            </p>
          </form>

          <div class="mt-6 flex items-center justify-between text-xs text-slate-500">
            <span>Butuh bantuan? Hubungi admin sekolah.</span>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "@/services/api";
import { showToast } from "@/utils/toast";

const router = useRouter();
const nis = ref("");
const password = ref("");
const loading = ref(false);
const error = ref("");

const handleLogin = async () => {
  error.value = "";
  loading.value = true;

  try {
    const response = await api.post("/auth/nis", {
      nis: nis.value,
      password: password.value
    });

    const { jwt, user, siswa } = response.data || {};
    if (!jwt) {
      throw new Error("Token tidak ditemukan. Cek konfigurasi backend.");
    }

    localStorage.setItem("token", jwt);
    localStorage.setItem("user", JSON.stringify(user || {}));
    localStorage.setItem("siswa", JSON.stringify(siswa || {}));

    const roleName = user?.role?.name?.toLowerCase() || "";
    const isAdmin = roleName === "admin";

    showToast("Login berhasil!", "success");
    setTimeout(() => {
      router.push(isAdmin ? "/admin" : "/user");
    }, 700);
  } catch (err) {
    const message =
      err?.response?.data?.error?.message ||
      err?.message ||
      "Login gagal. Cek NIS dan password.";
    error.value = message;
    showToast(message, "error");
  } finally {
    loading.value = false;
  }
};
</script>
