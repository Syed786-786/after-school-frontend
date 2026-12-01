<template>
  <ul class="lesson-list" role="list">
    <li v-for="lesson in lessons" :id="`course-${lesson._id}`" :key="lesson._id" tabindex="-1">
      <LessonCard :lesson="lesson" v-on:add-to-cart="$emit('add-to-cart', $event)" />
    </li>
  </ul>
</template>

<script>
import LessonCard from './LessonCard.vue'

export default {
  components: { LessonCard },
  props: {
    lessons: {
      type: Array,
      required: true,
    },
  },
  emits: ['add-to-cart'],
}
</script>
