<script setup lang="ts">
defineProps<{ command: string }>();
</script>

<template>
  <div class="command">
    <div class="command-label">
      <span>Server terminal</span>
      <button data-copy hidden aria-live="polite">Copy</button>
    </div>
    <pre><code>{{ command }}</code></pre>
  </div>
</template>
