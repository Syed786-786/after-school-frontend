<template>
  <header class="site-header">
    <div class="page-width site-header-inner">
      <a class="site-brand" href="#/" :aria-disabled="locked" v-on:click="checkNavigation">
        <span class="brand-mark" aria-hidden="true"></span>
        After School
      </a>

      <nav class="site-nav" aria-label="Main navigation">
        <a href="#/" :aria-current="page === 'home' ? 'page' : undefined" :aria-disabled="locked" v-on:click="checkNavigation">Home</a>
        <a href="#/courses" :aria-current="page === 'courses' ? 'page' : undefined" :aria-disabled="locked" v-on:click="checkNavigation">Courses</a>
      </nav>

      <button
        class="cart-toggle"
        type="button"
        :disabled="cartCount === 0 || locked"
        :aria-label="page === 'cart' ? 'Back to lessons' : `Cart (${cartCount})`"
        :title="page === 'cart' ? 'Back to lessons' : 'Shopping cart'"
        v-on:click="$emit('toggle-cart')"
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
  methods: {
    checkNavigation(event) {
      if (this.locked) event.preventDefault()
    },
  },
}
</script>

<style scoped>
.site-header {
  position: sticky;
  z-index: 2;
  top: 0;
  background: var(--paper);
}

.site-header-inner {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 18px;
  min-height: 74px;
}

.site-brand {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 9px;
  color: var(--ink);
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  text-decoration: none;
  white-space: nowrap;
}

.brand-mark {
  width: 21px;
  height: 21px;
  border: 6px solid var(--register);
  border-radius: 50%;
}

.site-nav {
  display: flex;
  gap: 6px;
}

.site-nav a {
  display: grid;
  min-height: 44px;
  place-items: center;
  padding: 0 14px;
  border-radius: 999px;
  color: var(--ink-muted);
  font-weight: 650;
  text-decoration: none;
}

.site-nav a:hover,
.site-nav a[aria-current='page'] {
  color: var(--register);
  background: var(--accent-soft);
}

.site-nav a[aria-disabled='true'],
.site-brand[aria-disabled='true'] {
  cursor: default;
}

.cart-toggle {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  justify-self: end;
  gap: 6px;
  padding: 7px 12px;
  border: 0;
  border-radius: 999px;
  color: var(--register);
  background: var(--accent-soft);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 750;
  cursor: pointer;
}

.cart-toggle svg {
  width: 19px;
  height: 19px;
}

.cart-toggle:disabled {
  color: var(--ink-muted);
  background: var(--placeholder);
  cursor: default;
}

@media (max-width: 42rem) {
  .site-header-inner {
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 8px;
    min-height: 63px;
  }

  .site-brand {
    gap: 6px;
    font-size: 1rem;
  }

  .brand-mark {
    width: 17px;
    height: 17px;
    border-width: 5px;
  }

  .site-nav {
    justify-content: center;
    gap: 0;
  }

  .site-nav a {
    padding-inline: 8px;
    font-size: 0.875rem;
  }
}

@media (max-width: 22rem) {
  .site-nav a:first-child {
    display: none;
  }
}
</style>
