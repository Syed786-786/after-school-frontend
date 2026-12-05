<template>
  <article class="lesson-card">
    <div class="lesson-photo">
      <img
        v-if="!imageFailed"
        :src="imageUrl"
        alt=""
        width="760"
        height="440"
        loading="lazy"
        v-on:error="imageFailed = true"
      >
      <div class="lesson-availability" :class="{ 'sold-out': lesson.space === 0 }">
        <span class="availability-dot" aria-hidden="true"></span>
        <p aria-live="polite">{{ availability }}</p>
      </div>
    </div>
    <div class="lesson-details">
      <h2>{{ lesson.topic }}</h2>
      <p class="lesson-location"><AppIcon name="pin" />{{ lesson.location }}</p>
      <div class="lesson-footer">
        <p class="lesson-price">{{ price }}<span>per place</span></p>
        <button
          class="action-button lesson-action"
          type="button"
          :aria-label="`Add to Cart for ${lesson.topic}`"
          :disabled="lesson.space <= 0"
          v-on:click="$emit('add-to-cart', lesson._id)"
        >
          <AppIcon name="plus" />
          Add to Cart
        </button>
      </div>
    </div>
  </article>
</template>

<script>
import { lessonImageUrl } from '../api/lessons.js'
import { formatPrice } from '../utils/formatPrice.js'
import AppIcon from './AppIcon.vue'

export default {
  components: { AppIcon },
  props: {
    lesson: {
      type: Object,
      required: true,
    },
  },
  emits: ['add-to-cart'],
  data() {
    return { imageFailed: false }
  },
  computed: {
    imageUrl() {
      return lessonImageUrl(this.lesson.image)
    },
    price() {
      return formatPrice(this.lesson.price)
    },
    availability() {
      const spaces = this.lesson.space
      if (spaces === 0) return 'No spaces left'
      if (spaces === 1) return '1 space left'
      return `${spaces} spaces left`
    },
  },
}
</script>

<style scoped src="./LessonCard.css"></style>
