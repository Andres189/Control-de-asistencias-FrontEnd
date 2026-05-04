<script setup>
    import reportes from '../../components/Admin/reportes.vue';
    import usuarios from '../../components/Admin/usuarios.vue';
    import tabla from '../../components/Admin/tabla.vue';
</script>

<template>
    <div>
        <h1 class="text-3xl font-bold text-orange-500 text-center">Administración</h1>
    </div>
    <div class="w-full mt-5">
        <usuarios/>
        <reportes/>
        <tabla/>
    </div>
</template>



