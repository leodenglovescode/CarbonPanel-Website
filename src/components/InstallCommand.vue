<script setup lang="ts">
defineProps<{ command: string }>();
</script>

<template>
  <div class="command">
    <div class="command-label">
      <span>RUN ON YOUR SERVER</span>
      <button data-copy hidden aria-live="polite">Copy</button>
    </div>
    <pre><code>{{ command }}</code></pre>
  </div>
</template>
