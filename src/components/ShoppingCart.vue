<template>
  <main>
    <section class="catalogue-intro" aria-labelledby="cart-title">
      <div class="page-width intro-content">
        <h1 id="cart-title" tabindex="-1">Shopping cart</h1>
      </div>
    </section>

    <section class="page-width catalogue cart-layout" aria-label="Selected lessons and checkout">
      <div class="cart-panel">
        <ul class="cart-list" role="list">
          <li v-for="item in items" :key="item._id" class="cart-item">
            <div>
              <h2>{{ item.topic }}</h2>
              <p class="cart-location">{{ item.location }} · {{ formatPrice(item.price) }} per place</p>
            </div>
            <div class="cart-quantity">
              <strong>{{ formatPrice(item.price * item.quantity) }}</strong>
              <p>{{ item.quantity }} {{ item.quantity === 1 ? 'place' : 'places' }}</p>
            </div>
            <button
              class="action-button remove-button"
              type="button"
              :aria-label="`Remove one place from ${item.topic}`"
              :disabled="checkoutLocked"
              v-on:click="$emit('remove-one', item._id)"
            >
              <AppIcon name="minus" />
              Remove one place
            </button>
          </li>
        </ul>

        <div class="cart-total">
          <span>Total</span>
          <strong>{{ formatPrice(total) }}</strong>
        </div>
      </div>

      <CheckoutForm
        :busy="checkoutBusy"
        :locked="checkoutLocked"
        :error-message="checkoutError"
        v-on:checkout="$emit('checkout', $event)"
      />
    </section>
  </main>
</template>

<script>
import { formatPrice } from '../utils/formatPrice.js'
import AppIcon from './AppIcon.vue'
import CheckoutForm from './CheckoutForm.vue'

export default {
  components: { AppIcon, CheckoutForm },
  props: {
    items: { type: Array, required: true },
    checkoutBusy: { type: Boolean, required: true },
    checkoutLocked: { type: Boolean, required: true },
    checkoutError: { type: String, required: true },
  },
  emits: ['remove-one', 'checkout'],
  computed: {
    total() {
      return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    },
  },
  methods: { formatPrice },
}
</script>

<style scoped src="./ShoppingCart.css"></style>
