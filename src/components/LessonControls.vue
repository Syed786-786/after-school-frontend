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

<style scoped src="./LessonControls.css"></style>
