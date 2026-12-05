<script setup lang="ts">
defineProps<{ command: string; compact?: boolean }>();
</script>

<template>
  <div class="command" :class="{ 'command-compact': compact }" aria-label="Server installation command">
    <div class="command-label">
      <span v-if="!compact">Server terminal</span>
      <button data-copy hidden aria-live="polite">Copy</button>
    </div>
    <pre><code>{{ command }}</code></pre>
  </div>
</template>
