<template>
  <Teleport to="body">
    <div
      v-if="winner"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      @click="$emit('close')"
    >
      <div
        class="bg-white rounded-3xl shadow-2xl p-10 mx-4 max-w-sm w-full text-center"
        style="animation: scaleIn 0.35s cubic-bezier(0.34,1.56,0.64,1) both"
        @click.stop
      >
        <div class="text-6xl mb-4">🎉</div>
        <h2 class="text-xl font-bold text-gray-500 mb-2 uppercase tracking-widest">
          {{ t('winner') }}
        </h2>
        <p class="text-3xl font-extrabold text-gray-900 mb-8 break-words">
          {{ winner.label }}
        </p>
        <button
          class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl text-lg transition-colors"
          @click="$emit('close')"
        >
          {{ t('spinAgain') }}
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { useConfetti } from '~/composables/ruleta/useConfetti'

const props = defineProps({ winner: Object, t: Function })
defineEmits(['close'])

const { fire } = useConfetti()
watch(() => props.winner, (w) => { if (w) fire() })
</script>
