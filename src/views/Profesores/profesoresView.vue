<script setup>
    import profesorItem from '../../components/Profesores/profesoresTable.vue'
    import profesoresControl from '../../components/Profesores/profesoresControl.vue'
    import { useAuthStore } from '../../stores/auth'

    const auth = useAuthStore()
;
</script>

<template>
    <div class="text-3xl text-orange-500 text-center font-bold">
        <h1>Profesores</h1>
    </div>
    <div class="w-full flex space-x-10">
        <div class="mt-5 w-1/2">
            <profesorItem/>
        </div>
        <div class="w-1/2" v-if="auth.usuario.rol === 'ADMIN'">
            <profesoresControl/>
        </div>
    </div>
</template>
