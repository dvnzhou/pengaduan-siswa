<template>
  <router-view />
  <div v-if="toastMessage" class="app-toast" :class="`toast-${toastType}`">
    {{ toastMessage }}
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { consumeQueuedToast } from "@/utils/toast";

const toastMessage = ref("");
const toastType = ref("info");
let toastTimer = null;

const show = detail => {
  if (!detail?.message) return;
  toastMessage.value = detail.message;
  toastType.value = detail.type || "info";
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastMessage.value = "";
  }, detail.duration || 2500);
};

const onToast = event => {
  show(event.detail);
};

onMounted(() => {
  window.addEventListener("app-toast", onToast);
  const queued = consumeQueuedToast();
  if (queued) show(queued);
});

onBeforeUnmount(() => {
  window.removeEventListener("app-toast", onToast);
  if (toastTimer) clearTimeout(toastTimer);
});
</script>

<style scoped>
.app-toast {
  position: fixed;
  right: 24px;
  bottom: 24px;
  padding: 12px 16px;
  border-radius: 14px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.01em;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.18);
  z-index: 9999;
  animation: toast-in 0.25s ease;
}

.toast-success {
  background: #dcfce7;
  color: #166534;
  border: 1px solid #86efac;
}

.toast-error {
  background: #fee2e2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.toast-info {
  background: #e0e7ff;
  color: #3730a3;
  border: 1px solid #c7d2fe;
}

@keyframes toast-in {
  from {
    transform: translateY(10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
