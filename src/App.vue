<template>
  <SiteHeader
    :page="page"
    :cart-count="cartCount"
    :locked="checkoutLocked"
    v-on:toggle-cart="toggleCart"
  />

  <Transition name="screen">
    <HomePage v-if="page === 'home'" />

    <ShoppingCart
      v-else-if="page === 'cart'"
      :items="cartItems"
      :checkout-busy="checkoutBusy"
      :checkout-locked="checkoutLocked"
      :checkout-error="checkoutError"
      v-on:remove-one="removeFromCart"
      v-on:checkout="checkout"
    />

    <main v-else>
      <section class="catalogue-intro" aria-labelledby="page-title">
        <div class="page-width intro-content">
          <div>
            <h1 id="page-title" tabindex="-1">Explore courses</h1>
            <p class="intro-note">Example courses for the CST3144 coursework demo.</p>
          </div>
        </div>
      </section>

      <section class="page-width catalogue" aria-label="Lessons">
        <div v-if="confirmedOrderId" class="catalogue-notice" role="status">
          <p class="confirmation-title"><AppIcon name="check" /><strong>Order submitted.</strong></p>
          <p>Order reference {{ confirmedOrderId }}</p>
        </div>
        <p v-if="availabilityMessage" class="catalogue-notice" role="alert">{{ availabilityMessage }}</p>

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
          <button class="action-button" type="button" v-on:click="loadLessons">Try again</button>
        </div>
        <p v-else-if="lessons.length === 0" class="catalogue-status">No lessons are available yet.</p>
        <template v-else>
          <div class="catalogue-toolbar">
            <p>{{ lessons.length }} courses · {{ locationCount }} locations</p>
            <LessonControls v-model:sort-by="sortBy" v-model:sort-direction="sortDirection" />
          </div>
          <LessonList :lessons="sortedLessons" v-on:add-to-cart="addToCart" />
        </template>
      </section>
    </main>
  </Transition>
</template>

<script>
import { fetchLessons } from './api/lessons.js'
import { saveOrder, updateAvailability } from './api/orders.js'
import AppIcon from './components/AppIcon.vue'
import HomePage from './components/HomePage.vue'
import LessonControls from './components/LessonControls.vue'
import LessonList from './components/LessonList.vue'
import ShoppingCart from './components/ShoppingCart.vue'
import SiteHeader from './components/SiteHeader.vue'

// Hash links work when GitHub Pages serves the app from a repository subfolder.
function pageFromHash() {
  const route = window.location.hash.slice(2).split('/')[0]
  return route === 'courses' || route === 'cart' ? route : 'home'
}

export default {
  components: { AppIcon, HomePage, LessonControls, LessonList, ShoppingCart, SiteHeader },
  data() {
    return {
      lessons: [],
      sortBy: 'topic',
      sortDirection: 'asc',
      cartQuantities: {},
      page: pageFromHash(),
      pendingOrder: null,
      checkoutBusy: false,
      checkoutError: '',
      confirmedOrderId: '',
      availabilityMessage: '',
      isLoading: true,
      errorMessage: '',
    }
  },
  computed: {
    sortedLessons() {
      const field = this.sortBy
      const direction = this.sortDirection === 'asc' ? 1 : -1

      const availableLessons = this.lessons.map((lesson) => {
        const quantity = this.cartQuantities[lesson._id] || 0
        return { ...lesson, space: lesson.space - quantity }
      })

      return availableLessons.sort((first, second) => {
        if (field === 'price' || field === 'space') {
          return (first[field] - second[field]) * direction
        }

        return first[field].localeCompare(second[field]) * direction
      })
    },
    cartItems() {
      const items = []

      for (const lesson of this.lessons) {
        const quantity = this.cartQuantities[lesson._id] || 0
        if (quantity > 0) {
          items.push({ ...lesson, quantity })
        }
      }

      return items
    },
    cartCount() {
      return this.cartItems.reduce((count, item) => count + item.quantity, 0)
    },
    checkoutLocked() {
      return this.pendingOrder !== null
    },
    locationCount() {
      const locations = this.lessons.map((lesson) => lesson.location)
      return new Set(locations).size
    },
  },
  mounted() {
    window.addEventListener('hashchange', this.syncPage)
    this.syncPage(false)
    this.loadLessons()
  },
  beforeUnmount() {
    window.removeEventListener('hashchange', this.syncPage)
  },
  methods: {
    syncPage(moveFocus = true) {
      const page = pageFromHash()

      if (this.page === 'cart' && this.checkoutLocked && page !== 'cart') {
        window.history.replaceState(null, '', '#/cart')
        return
      }

      if (page === 'cart' && this.cartCount === 0) {
        window.history.replaceState(null, '', '#/courses')
        this.page = 'courses'
      } else {
        this.page = page
      }

      if (moveFocus) {
        window.scrollTo(0, 0)
        this.$nextTick(this.focusPage)
      }
    },
    focusPage() {
      const courseId = window.location.hash.split('/')[2]
      const course = this.page === 'courses' && courseId
        ? document.getElementById(`course-${courseId}`)
        : null

      if (course) {
        course.focus({ preventScroll: true })
        course.scrollIntoView({ block: 'start' })
      } else {
        document.querySelector('main h1')?.focus({ preventScroll: true })
      }
    },
    toggleCart() {
      window.location.hash = this.page === 'cart' ? '/courses' : '/cart'
    },
    addToCart(lessonId) {
      const lesson = this.lessons.find((lesson) => lesson._id === lessonId)
      const quantity = this.cartQuantities[lessonId] || 0

      if (lesson && quantity < lesson.space) {
        this.confirmedOrderId = ''
        this.availabilityMessage = ''
        this.cartQuantities[lessonId] = quantity + 1
      }
    },
    removeFromCart(lessonId) {
      const quantity = this.cartQuantities[lessonId] || 0

      if (quantity > 1) {
        this.cartQuantities[lessonId] = quantity - 1
      } else {
        delete this.cartQuantities[lessonId]
      }

      if (this.cartCount === 0) {
        this.showCatalogue()
      }
    },
    showCatalogue() {
      window.location.hash = '/courses'
    },
    async checkout(customer) {
      if (this.checkoutBusy || this.cartCount === 0) return

      if (!this.pendingOrder) {
        this.pendingOrder = {
          orderId: crypto.randomUUID(),
          name: customer.name,
          phone: customer.phone,
          items: this.cartItems.map((item) => ({ lessonId: item._id, quantity: item.quantity })),
        }
      }

      this.checkoutBusy = true
      this.checkoutError = ''

      try {
        await saveOrder(this.pendingOrder)
        await updateAvailability(this.pendingOrder.orderId)
        this.confirmedOrderId = this.pendingOrder.orderId
        this.pendingOrder = null
        this.cartQuantities = {}
        this.showCatalogue()
        await this.loadLessons()
      } catch (error) {
        if (error.status === 409) {
          this.pendingOrder = null
          this.cartQuantities = {}
          this.availabilityMessage = error.message
          this.showCatalogue()
          await this.loadLessons()
        } else {
          if (error.status === 400) this.pendingOrder = null
          this.checkoutError = error.status
            ? error.message
            : 'Could not check the order. Try checkout again to reuse the same order.'
        }
      } finally {
        this.checkoutBusy = false
      }
    },
    async loadLessons() {
      this.isLoading = true
      this.errorMessage = ''

      try {
        this.lessons = await fetchLessons()
      } catch {
        this.errorMessage = 'Lessons could not be loaded.'
      } finally {
        this.isLoading = false
        if (this.page === 'courses' && window.location.hash.startsWith('#/courses/')) {
          this.$nextTick(this.focusPage)
        }
      }
    },
  },
}
</script>
