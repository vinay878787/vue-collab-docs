<script setup lang="ts">
import { useRouter } from 'vue-router'
// import { getOrCreateUser } from '@/utils/user'

const router = useRouter()

const handleAccountLogin = () => {
    //   const user = getOrCreateUser()
    const docId = crypto.randomUUID()
    router.push(`/doc/${docId}`)
}
</script>

<template>
    <div class="w-dvw h-dvh bg-black text-white">
        <h1 class="text-center text-2xl pt-8 underline">WELCOME TO REAL COLLAB EDITOR</h1>
        <div class="h-[90%] flex justify-center items-center text-black">
            <button @click="handleAccountLogin" class="bg-white px-6 py-3 rounded text-lg cursor-pointer">Login with
                Fake ID</button>
        </div>
    </div>
</template>