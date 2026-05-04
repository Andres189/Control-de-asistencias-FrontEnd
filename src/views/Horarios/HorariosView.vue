<script setup>
    import { useAuthStore } from '../../stores/auth'
    import horarioTable from '../../components/Horarios/horariosTable.vue'
    import control from '../../components/Horarios/horariosControl.vue'

    const auth = useAuthStore()

;
</script>


<template>
    <div class="text-3xl text-orange-500 text-center font-bold">
        <h1>Horarios</h1>
    </div>
    <div class="w-full flex space-x-10">
        <div class="mt-5 w-1/2">
            <horarioTable/>
        </div>
        <div class=" w-1/2 " v-if="auth.usuario.rol==='ADMIN'">
            <control/>
        </div>
    </div>
</template>