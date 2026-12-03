<template>
  <form class="course-filters" v-on:submit.prevent="submit">
    <div class="filter-field">
      <label for="course-search">Search courses</label>
      <div class="filter-actions">
        <input id="course-search" v-model="query" type="search" placeholder="Subject, location, price or spaces">
        <button class="action-button" type="submit">
          <AppIcon name="search" />
          Search
        </button>
      </div>
    </div>

    <div class="filter-field">
      <label for="course-teacher">Teacher</label>
      <div class="filter-actions">
        <select
          id="course-teacher"
          :value="filters.teacherId"
          :disabled="teachers.length === 0"
          v-on:change="apply($event.target.value)"
        >
          <option value="">All teachers</option>
          <option v-for="teacher in teachers" :key="teacher._id" :value="teacher._id">
            {{ teacher.firstName }} {{ teacher.lastName }}
          </option>
        </select>
        <button
          class="clear-button"
          type="button"
          :disabled="!query && !filters.search && !filters.teacherId"
          v-on:click="clear"
        >
          Clear filters
        </button>
      </div>
    </div>
  </form>
</template>

<script>
import AppIcon from './AppIcon.vue'

export default {
  components: { AppIcon },
  props: {
    filters: { type: Object, required: true },
    teachers: { type: Array, required: true },
  },
  emits: ['filter'],
  data() {
    return { query: this.filters.search }
  },
  watch: {
    'filters.search'(search) {
      this.query = search
    },
  },
  methods: {
    submit() {
      this.apply(this.filters.teacherId)
    },
    apply(teacherId) {
      this.query = this.query.trim()
      this.$emit('filter', { search: this.query, teacherId })
    },
    clear() {
      this.query = ''
      this.apply('')
    },
  },
}
</script>

<style scoped>
.course-filters {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: 18px;
  margin-bottom: 22px;
  padding: 16px 18px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--paper);
}

.filter-field {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  gap: 4px;
}

.filter-field label {
  color: var(--ink-muted);
  font-size: 0.875rem;
  font-weight: 650;
}

.filter-actions {
  display: flex;
  gap: 8px;
}

.filter-actions input,
.filter-actions select {
  flex: 1;
  min-width: 0;
  min-height: 44px;
  padding: 7px 12px;
  border: 1px solid var(--register-line);
  border-radius: 8px;
  color: var(--ink);
  background: var(--paper);
  font: inherit;
}

.filter-actions input:focus-visible,
.filter-actions select:focus-visible {
  outline: 2px solid var(--register);
  outline-offset: 2px;
}

.filter-actions select:disabled {
  color: var(--ink-muted);
  background: var(--ground);
}

.clear-button {
  padding-inline: 7px;
  border: 0;
  border-radius: 8px;
  color: var(--register);
  background: transparent;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 650;
  white-space: nowrap;
  cursor: pointer;
}

.clear-button:not(:disabled):hover {
  background: var(--accent-soft);
}

.clear-button:disabled {
  color: var(--ink-muted);
  cursor: default;
}

@media (max-width: 42rem) {
  .course-filters {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    padding: 13px;
  }
}
</style>
