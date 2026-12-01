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

<style scoped>
.cart-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
  align-items: start;
  gap: 22px;
}

.cart-panel {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--paper);
}

@media (max-width: 58rem) {
  .cart-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}

.cart-list {
  padding: 0;
  margin: 0;
  list-style: none;
}

.cart-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 18px;
  padding: 18px 22px;
  border-bottom: 1px solid var(--line);
}

.cart-item h2 {
  margin: 0;
  font-size: 1.24rem;
  line-height: 1.15;
}

.cart-location,
.cart-quantity p {
  margin: 4px 0 0;
  color: var(--ink-muted);
}

.cart-quantity {
  min-width: 5rem;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.remove-button {
  justify-self: start;
  border-color: var(--register-line);
  color: var(--register);
  background: var(--paper);
}

.remove-button:not(:disabled):hover {
  background: var(--ground);
}

.cart-total {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 15px 22px;
  background: var(--ground);
  font-size: 1.24rem;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 42rem) {
  .cart-item {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px;
    padding: 16px;
  }

  .remove-button {
    grid-column: 1 / -1;
  }

  .cart-total {
    padding-inline: 16px;
  }
}
</style>
