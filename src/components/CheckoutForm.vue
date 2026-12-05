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

<style scoped src="./CheckoutForm.css"></style>
