<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 flex flex-col">
    <div class="flex flex-1 gap-4 px-2 py-4 max-w-screen-2xl mx-auto w-full">
      <aside class="hidden lg:flex flex-col pt-16">
        <RuletaAdBanner class="w-36 xl:w-48 h-[600px] sticky top-4" />
      </aside>
      <main class="flex-1 min-w-0 flex flex-col gap-6">
        <slot />
      </main>
      <aside class="hidden lg:flex flex-col pt-16">
        <RuletaAdBanner class="w-36 xl:w-48 h-[600px] sticky top-4" />
      </aside>
    </div>
    <div class="lg:hidden px-4 pb-4">
      <RuletaAdBanner class="h-20 w-full" />
    </div>
  </div>
</template>
