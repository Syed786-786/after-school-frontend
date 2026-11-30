<template>
  <div class="lesson-controls">
    <label>
      Sort by
      <select :value="sortBy" v-on:change="$emit('update:sortBy', $event.target.value)">
        <option value="topic">Subject</option>
        <option value="location">Location</option>
        <option value="price">Price</option>
        <option value="space">Spaces</option>
      </select>
    </label>

    <label>
      Order
      <select :value="sortDirection" v-on:change="$emit('update:sortDirection', $event.target.value)">
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>
    </label>
  </div>
</template>

<script>
export default {
  props: {
    sortBy: { type: String, required: true },
    sortDirection: { type: String, required: true },
  },
  emits: ['update:sortBy', 'update:sortDirection'],
}
</script>

<style scoped>
.lesson-controls {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-bottom: 22px;
}

.lesson-controls label {
  display: grid;
  gap: 4px;
  min-width: 10rem;
  color: var(--ink-muted);
  font-size: 0.875rem;
  font-weight: 650;
}

.lesson-controls select {
  width: 100%;
  min-height: 44px;
  padding: 7px 12px;
  border: 1px solid var(--register-line);
  border-radius: 8px;
  color: var(--ink);
  background: var(--paper);
  font: inherit;
}

.lesson-controls select:focus-visible {
  outline: 2px solid var(--register);
  outline-offset: 2px;
}

@media (max-width: 42rem) {
  .lesson-controls {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 16px;
  }

  .lesson-controls label {
    min-width: 0;
  }
}
</style>
