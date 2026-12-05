<template>
  <header class="site-header" v-on:keydown.esc="closeMenuOnEscape">
    <div class="page-width site-header-inner">
      <a class="site-brand" href="#/" :aria-disabled="locked" v-on:click="checkNavigation">
        <span class="brand-mark" aria-hidden="true"></span>
        After School
      </a>

      <button
        ref="menuToggle"
        class="menu-toggle"
        type="button"
        aria-label="Menu"
        aria-controls="main-navigation"
        :aria-expanded="menuOpen"
        :disabled="locked"
        v-on:click="menuOpen = !menuOpen"
      >
        <AppIcon name="menu" />
      </button>

      <nav id="main-navigation" class="site-nav" :class="{ 'is-open': menuOpen }" aria-label="Main navigation">
        <a href="#/" :aria-current="page === 'home' ? 'page' : undefined" :aria-disabled="locked" v-on:click="checkNavigation">Home</a>
        <a href="#/courses" :aria-current="page === 'courses' ? 'page' : undefined" :aria-disabled="locked" v-on:click="checkNavigation">Courses</a>
      </nav>

      <button
        class="cart-toggle"
        type="button"
        :disabled="cartCount === 0 || locked"
        :aria-label="page === 'cart' ? 'Back to lessons' : `Cart (${cartCount})`"
        :title="page === 'cart' ? 'Back to lessons' : 'Shopping cart'"
        v-on:click="toggleCart"
      >
        <AppIcon :name="page === 'cart' ? 'arrow-left' : 'bag'" />
        <span v-if="page !== 'cart'" aria-hidden="true">{{ cartCount }}</span>
      </button>
    </div>
  </header>
</template>

<script>
import AppIcon from './AppIcon.vue'

export default {
  components: { AppIcon },
  props: {
    page: { type: String, required: true },
    cartCount: { type: Number, required: true },
    locked: { type: Boolean, required: true },
  },
  emits: ['toggle-cart'],
  data() {
    return { menuOpen: false }
  },
  watch: {
    page() {
      this.menuOpen = false
    },
  },
  mounted() {
    document.addEventListener('click', this.closeMenuOnOutsideClick)
  },
  beforeUnmount() {
    document.removeEventListener('click', this.closeMenuOnOutsideClick)
  },
  methods: {
    checkNavigation(event) {
      if (this.locked) {
        event.preventDefault()
        return
      }

      this.menuOpen = false
    },
    toggleCart() {
      this.menuOpen = false
      this.$emit('toggle-cart')
    },
    closeMenuOnOutsideClick(event) {
      if (!this.$el.contains(event.target)) this.menuOpen = false
    },
    closeMenuOnEscape() {
      if (!this.menuOpen) return
      this.menuOpen = false
      this.$refs.menuToggle.focus()
    },
  },
}
</script>

<style scoped src="./SiteHeader.css"></style>
