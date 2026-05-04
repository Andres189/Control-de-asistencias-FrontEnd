<script setup>
    import materiasTable from '../../components/Materias/materiasTable.vue'
    import materiasControl from '../../components/Materias/materiasControl.vue'
    import { useAuthStore } from '../../stores/auth'

    const auth = useAuthStore()

;
</script>

<template>
    <div class="text-3xl text-orange-500 text-center font-bold">
        <h1>Materias</h1>
    </div>
    <div class="w-full flex space-x-10">
        <div class="mt-5 w-1/2">
            <materiasTable/>
        </div>
        <div class=" w-1/2 " v-if="auth.usuario.rol==='ADMIN'">
            <materiasControl/>
        </div>
    </div>
</template>