<template>
  <div>
    <!-- Tab bar -->
    <div class="d-flex align-center gap-1 mb-1 overflow-x-auto tab-scroll-container">
      <v-tabs
        :model-value="store.activeTabId"
        color="primary"
        density="compact"
        class="flex-grow-1"
        show-arrows
        @update:model-value="(v) => v && store.setActiveTab(String(v))"
      >
        <v-tab
          v-for="tab in store.tabs"
          :key="tab.id"
          :value="tab.id"
          class="tab-item pr-1"
        >
          <span class="tab-name" @dblclick.stop="openRename(tab.id, tab.name)">
            {{ tab.name }}
          </span>
          <v-btn
            v-if="store.tabs.length > 1"
            icon="mdi-close"
            size="x-small"
            variant="text"
            class="ml-1"
            @click.stop="confirmClose(tab.id)"
          />
        </v-tab>
      </v-tabs>

      <v-btn
        icon="mdi-plus"
        size="small"
        variant="tonal"
        color="primary"
        :title="$t('tabs.addTab')"
        class="ml-1 flex-shrink-0"
        @click="addTab"
      />
    </div>

    <!-- Tab windows -->
    <v-window :model-value="store.activeTabId" class="tab-window">
      <v-window-item
        v-for="tab in store.tabs"
        :key="tab.id"
        :value="tab.id"
      >
        <SimuladorSimulatorForm :simulation-id="tab.id" />
        <SimuladorSimulatorResults :simulation-id="tab.id" />
        <SimuladorPaymentChart :simulation-id="tab.id" />
        <SimuladorAmortizationTable :simulation-id="tab.id" />
      </v-window-item>
    </v-window>

    <!-- Rename dialog -->
    <v-dialog v-model="renameDialog.open" max-width="400">
      <v-card>
        <v-card-title class="text-subtitle-1 font-weight-bold">{{ $t('tabs.renameTitle') }}</v-card-title>
        <v-card-text>
          <v-text-field
            v-model="renameDialog.name"
            :label="$t('tabs.renameLabel')"
            autofocus
            variant="outlined"
            density="comfortable"
            @keyup.enter="saveRename"
          />
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="renameDialog.open = false">{{ $t('tabs.renameCancel') }}</v-btn>
          <v-btn color="primary" @click="saveRename">{{ $t('tabs.renameSave') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Close confirm dialog -->
    <v-dialog v-model="closeDialog.open" max-width="340">
      <v-card>
        <v-card-title class="text-subtitle-1 font-weight-bold">{{ $t('tabs.closeConfirm') }}</v-card-title>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="closeDialog.open = false">{{ $t('tabs.closeNo') }}</v-btn>
          <v-btn color="error" @click="doClose">{{ $t('tabs.closeYes') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const store = useSimulationsStore()

const renameDialog = reactive({ open: false, id: '', name: '' })
const closeDialog = reactive({ open: false, id: '' })

function addTab() {
  const n = store.tabs.length + 1
  store.addTab(`${t('tabs.defaultName')} ${n}`)
}

function openRename(id: string, name: string) {
  renameDialog.id = id
  renameDialog.name = name
  renameDialog.open = true
}

function saveRename() {
  store.renameTab(renameDialog.id, renameDialog.name)
  renameDialog.open = false
}

function confirmClose(id: string) {
  closeDialog.id = id
  closeDialog.open = true
}

function doClose() {
  store.removeTab(closeDialog.id)
  closeDialog.open = false
}

onMounted(() => {
  store.init(`${t('tabs.defaultName')} 1`)
})
</script>

<style scoped>
.tab-scroll-container {
  scrollbar-width: none;
}
.tab-scroll-container::-webkit-scrollbar {
  display: none;
}
.tab-item .tab-name {
  cursor: pointer;
  user-select: none;
}
.tab-window {
  overflow: visible;
}
</style>
