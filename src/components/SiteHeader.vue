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

.cart-toggle,
.menu-toggle {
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

.cart-toggle svg,
.menu-toggle svg {
  width: 19px;
  height: 19px;
}

.cart-toggle:disabled,
.menu-toggle:disabled {
  color: var(--ink-muted);
  background: var(--placeholder);
  cursor: default;
}

.menu-toggle {
  display: none;
  width: 44px;
  padding: 0;
}

@media (max-width: 42rem) {
  .site-header-inner {
    grid-template-columns: minmax(0, 1fr) auto auto;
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

  .menu-toggle {
    display: inline-flex;
  }

  .site-nav {
    position: absolute;
    top: calc(100% + 8px);
    right: 16px;
    display: none;
    width: min(14rem, calc(100% - 32px));
    gap: 4px;
    padding: 8px;
    border-radius: 14px;
    background: var(--paper);
    box-shadow: 0 8px 24px rgb(18 26 48 / 14%);
  }

  .site-nav.is-open {
    display: grid;
  }

  .site-nav a {
    justify-items: start;
    border-radius: 8px;
  }
}
</style>
