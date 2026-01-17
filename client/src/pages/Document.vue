<script setup lang="ts">
import { useRoute } from 'vue-router'
import { getOrCreateUser } from '@/utils/user'

const route = useRoute()
const user = getOrCreateUser()
const docId = route.params.id
</script>

<template>
  <div class="p-6">
    <p class="text-sm mb-2">
      Document: {{ docId }}
    </p>
    <p class="text-sm">
      You: <span :style="{ color: user.color }">{{ user.name }}</span>
    </p>
  </div>
</template>
