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

<style scoped src="./CourseFilters.css"></style>
