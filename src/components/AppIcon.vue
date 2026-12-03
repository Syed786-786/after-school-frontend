<template>
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path v-if="name === 'bag'" d="M5 8h14l1 13H4L5 8Zm4 1V6a3 3 0 0 1 6 0v3" />
    <path v-else-if="name === 'menu'" d="M4 6h16M4 12h16M4 18h16" />
    <path v-else-if="name === 'arrow-right'" d="M4 12h15m-6-6 6 6-6 6" />
    <path v-else-if="name === 'arrow-left'" d="M20 12H5m6-6-6 6 6 6" />
    <path v-else-if="name === 'arrow-up-right'" d="M6 18 18 6M8 6h10v10" />
    <path v-else-if="name === 'plus'" d="M12 5v14M5 12h14" />
    <path v-else-if="name === 'minus'" d="M5 12h14" />
    <path v-else-if="name === 'check'" d="m5 12 4 4L19 6" />
    <g v-else-if="name === 'search'">
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="m15 15 4 4" />
    </g>
    <g v-else-if="name === 'pin'">
      <path d="M19 10c0 5-7 10.5-7 10.5S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.4" />
    </g>
  </svg>
</template>

<script>
export default {
  props: {
    name: { type: String, required: true },
  },
}
</script>
