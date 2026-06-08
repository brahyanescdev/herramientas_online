<template>
  <div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-10 pointer-events-none">
    <svg width="28" height="36" viewBox="0 0 28 36">
      <filter id="shadow">
        <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.3" />
      </filter>
      <polygon
        points="14,2 26,34 2,34"
        fill="#ef4444"
        stroke="#ffffff"
        stroke-width="2"
        filter="url(#shadow)"
      />
    </svg>
  </div>
</template>
