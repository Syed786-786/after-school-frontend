<template>
  <dialog
    ref="dialog"
    class="order-confirmation"
    aria-labelledby="order-confirmation-title"
    aria-describedby="order-confirmation-message"
    v-on:close="$emit('close')"
  >
    <span class="order-confirmation-mark"><AppIcon name="check" /></span>
    <h2 id="order-confirmation-title">Order confirmed</h2>
    <p id="order-confirmation-message">Your places are booked.</p>

    <dl class="order-reference">
      <dt>Order reference</dt>
      <dd>{{ orderId }}</dd>
    </dl>

    <form method="dialog">
      <button class="action-button" type="submit" autofocus>Continue to courses</button>
    </form>
  </dialog>
</template>

<script>
import AppIcon from './AppIcon.vue'

export default {
  components: { AppIcon },
  props: {
    orderId: { type: String, required: true },
  },
  emits: ['close'],
  mounted() {
    this.$refs.dialog.showModal()
  },
}
</script>

<style scoped src="./OrderConfirmation.css"></style>
