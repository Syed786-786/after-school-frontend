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
    </div>
    <div class="lesson-details">
      <div class="lesson-heading">
        <div>
          <h2>{{ lesson.topic }}</h2>
          <p class="lesson-location">{{ lesson.location }}</p>
        </div>
        <p class="lesson-price">{{ price }}</p>
      </div>
      <div class="lesson-availability">
        <p aria-live="polite">{{ availability }}</p>
        <span v-if="lesson.space <= 5" class="space-marks" aria-hidden="true">
          <span v-for="place in 5" :key="place" :class="{ 'space-open': place <= lesson.space }"></span>
        </span>
      </div>
      <button
        class="action-button lesson-action"
        type="button"
        :aria-label="`Add to Cart for ${lesson.topic}`"
        :disabled="lesson.space <= 0"
        v-on:click="$emit('add-to-cart', lesson._id)"
      >
        Add to Cart
      </button>
    </div>
  </article>
</template>

<script>
import { lessonImageUrl } from '../api/lessons.js'
import { formatPrice } from '../utils/formatPrice.js'

export default {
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

<style scoped>
.lesson-card {
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--paper);
}

.lesson-photo {
  aspect-ratio: 19 / 11;
  background: var(--placeholder);
}

.lesson-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lesson-details {
  padding: 18px 20px 15px;
}

.lesson-heading,
.lesson-availability {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.lesson-heading h2 {
  margin: 0;
  font-size: 1.45rem;
  line-height: 1.15;
  letter-spacing: -0.025em;
}

.lesson-location {
  margin: 5px 0 0;
  color: var(--ink-muted);
}

.lesson-price {
  margin: 0;
  font-size: 1.24rem;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.lesson-availability {
  align-items: center;
  margin-top: 15px;
  padding-top: 13px;
  border-top: 1px solid var(--line);
  color: var(--availability-ink);
  font-size: 0.875rem;
  font-weight: 650;
}

.lesson-availability p {
  margin: 0;
}

.space-marks {
  display: flex;
  gap: 4px;
}

.space-marks span {
  width: 12px;
  height: 8px;
  border-radius: 2px;
  background: var(--line);
}

.space-marks .space-open {
  background: var(--availability-mark);
}

.lesson-action {
  width: 100%;
  margin-top: 14px;
}
</style>
