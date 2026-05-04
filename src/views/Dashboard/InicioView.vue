<script setup>
    import TaskTable from '../../components/Inicio/TaskTable.vue';
    import TaskControl from '../../components/Inicio/TaskControl.vue';

</script>


<template>
    <div class="text-center">
        <div class="text-2xl text-orange-500">Tareas</div>
    </div>

    <div class="w-full flex space-x-10">
        <div class="w-1/2 mt-5">
            <TaskTable/>
        </div>
        <div class="w-1/2 mt-5"> 
            <TaskControl/>
        </div>
    </div>
</template>