<template>
  <form class="checkout-form" v-on:submit.prevent="submit">
    <h2>Checkout</h2>

    <div class="checkout-field">
      <label for="checkout-name">Name</label>
      <input
        id="checkout-name"
        v-model="name"
        type="text"
        autocomplete="given-name"
        aria-describedby="name-hint"
        :aria-invalid="name.length > 0 && !validName"
        :disabled="locked"
      >
      <p id="name-hint">Letters only</p>
    </div>

    <div class="checkout-field">
      <label for="checkout-phone">Phone</label>
      <input
        id="checkout-phone"
        v-model="phone"
        type="tel"
        inputmode="numeric"
        autocomplete="tel"
        aria-describedby="phone-hint"
        :aria-invalid="phone.length > 0 && !validPhone"
        :disabled="locked"
      >
      <p id="phone-hint">Digits only</p>
    </div>

    <p v-if="errorMessage" class="checkout-error" role="alert">{{ errorMessage }}</p>

    <button class="action-button" type="submit" :disabled="busy || !validName || !validPhone">
      {{ busy ? 'Submitting…' : 'Checkout' }}
    </button>
  </form>
</template>

<script>
export default {
  props: {
    busy: { type: Boolean, required: true },
    locked: { type: Boolean, required: true },
    errorMessage: { type: String, required: true },
  },
  emits: ['checkout'],
  data() {
    return { name: '', phone: '' }
  },
  computed: {
    validName() {
      return /^\p{L}+$/u.test(this.name)
    },
    validPhone() {
      return /^[0-9]+$/.test(this.phone)
    },
  },
  methods: {
    submit() {
      if (!this.busy && this.validName && this.validPhone) {
        this.$emit('checkout', { name: this.name, phone: this.phone })
      }
    },
  },
}
</script>

<style scoped>
.checkout-form {
  display: grid;
  gap: 18px;
  align-content: start;
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--paper);
}

.checkout-form h2 {
  margin: 0;
  font-size: 1.45rem;
  line-height: 1.15;
}

.checkout-field {
  display: grid;
  gap: 4px;
}

.checkout-field label {
  font-weight: 650;
}

.checkout-field input {
  width: 100%;
  min-height: 44px;
  padding: 7px 12px;
  border: 1px solid var(--register-line);
  border-radius: 8px;
  color: var(--ink);
  background: var(--paper);
  font: inherit;
}

.checkout-field input:focus-visible {
  outline: 2px solid var(--register);
  outline-offset: 2px;
}

.checkout-field input:disabled {
  background: var(--ground);
}

.checkout-field input[aria-invalid='true'] {
  border-color: var(--error-ink);
}

.checkout-field p,
.checkout-error {
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.875rem;
}

.checkout-field input[aria-invalid='true'] + p,
.checkout-error {
  color: var(--error-ink);
}

@media (max-width: 42rem) {
  .checkout-form {
    padding: 16px;
  }
}
</style>
