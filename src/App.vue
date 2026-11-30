<template>
  <header class="site-header">
    <div class="page-width">
      <span class="site-name">After School</span>
    </div>
  </header>

  <main>
    <section class="catalogue-intro" aria-labelledby="page-title">
      <div class="page-width intro-content">
        <div>
          <h1 id="page-title">Find your next class.</h1>
          <p class="intro-note">Example lessons for a coursework demo.</p>
        </div>
        <dl v-if="lessons.length" class="catalogue-totals">
          <div>
            <dt>Lessons</dt>
            <dd>{{ lessons.length }}</dd>
          </div>
          <div>
            <dt>Locations</dt>
            <dd>{{ locationCount }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="page-width catalogue" aria-label="Lessons">
      <div v-if="isLoading" class="catalogue-status">
        <p role="status">Loading lessons…</p>
        <div class="loading-tiles" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <div v-else-if="errorMessage" class="catalogue-status">
        <p role="alert">{{ errorMessage }}</p>
        <button class="retry-button" type="button" v-on:click="loadLessons">Try again</button>
      </div>
      <p v-else-if="lessons.length === 0" class="catalogue-status">No lessons are available yet.</p>
      <template v-else>
        <LessonControls v-model:sort-by="sortBy" v-model:sort-direction="sortDirection" />
        <LessonList :lessons="sortedLessons" />
      </template>
    </section>
  </main>
</template>

<script>
import { fetchLessons } from './api/lessons.js'
import LessonControls from './components/LessonControls.vue'
import LessonList from './components/LessonList.vue'

export default {
  components: { LessonControls, LessonList },
  data() {
    return {
      lessons: [],
      sortBy: 'topic',
      sortDirection: 'asc',
      isLoading: true,
      errorMessage: '',
    }
  },
  computed: {
    sortedLessons() {
      const field = this.sortBy
      const direction = this.sortDirection === 'asc' ? 1 : -1

      return [...this.lessons].sort((first, second) => {
        if (field === 'price' || field === 'space') {
          return (first[field] - second[field]) * direction
        }

        return first[field].localeCompare(second[field]) * direction
      })
    },
    locationCount() {
      const locations = this.lessons.map((lesson) => lesson.location)
      return new Set(locations).size
    },
  },
  mounted() {
    this.loadLessons()
  },
  methods: {
    async loadLessons() {
      this.isLoading = true
      this.errorMessage = ''

      try {
        this.lessons = await fetchLessons()
      } catch {
        this.errorMessage = 'Lessons could not be loaded.'
      } finally {
        this.isLoading = false
      }
    },
  },
}
</script>
