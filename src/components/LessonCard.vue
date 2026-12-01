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

<style scoped>
.lesson-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--paper);
}

.lesson-photo {
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.8;
  background: var(--placeholder);
}

.lesson-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 230ms var(--ease-out);
}

.lesson-details {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 17px 18px 18px;
}

.lesson-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 18px;
}

.lesson-details h2 {
  margin: 0;
  font-size: 1.45rem;
  line-height: 1.15;
  letter-spacing: -0.025em;
}

.lesson-location {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 6px 0 0;
  color: var(--ink-muted);
}

.lesson-location svg {
  width: 16px;
  height: 16px;
  color: var(--register);
}

.lesson-price {
  margin: 0;
  font-size: 1.24rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1.12;
}

.lesson-price span {
  display: block;
  margin-top: 3px;
  color: var(--ink-muted);
  font-size: 0.875rem;
  font-weight: 500;
}

.lesson-availability {
  position: absolute;
  top: 11px;
  right: 11px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 999px;
  color: var(--availability-ink);
  background: var(--availability-ground);
  font-size: 0.875rem;
  font-weight: 750;
}

.lesson-availability p {
  margin: 0;
}

.availability-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--availability-mark);
}

.sold-out {
  color: var(--ink-muted);
  background: var(--ground);
}

.sold-out .availability-dot {
  background: var(--ink-muted);
}

.lesson-action {
  padding-inline: 14px;
  white-space: nowrap;
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .lesson-card:hover img {
    transform: scale(1.045);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lesson-photo img {
    transition: none;
  }
}
</style>
