<script setup>
import salonesTable from '../../components/Salones/salonesTable.vue'
import salonesControl from '../../components/Salones/salonesControl.vue'
import { useAuthStore } from '../../stores/auth'

const auth = useAuthStore()

;
</script>


<template>
    <div class="text-3xl text-orange-500 text-center font-bold">
        <h1>Vista de Salones</h1>
    </div>
    <div class="flex w-full space-x-10">
        <div class="w-1/2 mt-10">
            <salonesTable/>
        </div>
        <div class="w-1/2" v-if="auth.usuario.rol === 'ADMIN'">
            <salonesControl/>
        </div>
    </div>
</template>