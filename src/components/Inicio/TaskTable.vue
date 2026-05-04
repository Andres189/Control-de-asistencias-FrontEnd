<script setup>
    import { useTareasStore } from '../../stores/tareas'
    import modalTask from './modalTask.vue';
    import { ref, reactive } from 'vue';

    const tareasStore = useTareasStore()

    tareasStore.obtenerTareas()

    const modal = reactive({
        mostrar: false,
        animar:false
    })

    const mostrarModal = (task) =>{
        modal.mostrar = true
        tareasStore.tareaSeleccionada = task
        setTimeout(() => {
            modal.animar = true
        }, 300);
    }

    const ocultarModal = () =>{
        modal.animar = false

        setTimeout(() => {
            modal.mostrar= false
        }, 300);

    }
;
</script>

<template>

    <modalTask
        v-if="modal.mostrar"
        @ocultar-modal="ocultarModal"
        :modal="modal"
    />

    <div class="overflow-y-auto max-h-[900px] rounded-md shadow">
        <table class="min-w-full bg-white shadow rounded divide-y divide-gray-200">
            <thead class="bg-blue-950 text-white sticky top-0 z-10">
                <tr>
                    <th class="py-2 px-4 text-center">Id</th>
                    <th class="py-2 px-4 text-center">Tarea</th>
                    <th class="py-2 px-4 text-center">Estado</th>
                    <th class="py-2 px-4 text-center">Fecha Inicio</th>
                    <th class="py-2 px-4 text-center">Fecha Fin</th>
                    <th class="py-2 px-4 text-center">usuario</th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="task in tareasStore.tareas"
                    :key="task.id"
                    class="border-b hover:bg-blue-100 hover:cursor-pointer"
                    @click="mostrarModal(task)"
                >
                    <td class="py-2 px-4 text-center">{{ task.id }}</td>
                    <td class="py-2 px-4 text-center">{{ task.tarea }}</td>
                    <td 
                        class="py-2 px-4" 
                    >
                        <div
                            class="p-1 text-white rounded-2xl font-bold transition-colors text-center"
                            :class="{'bg-red-500': task.estado === 'pendiente', 
                                'bg-green-500 ': task.estado === 'finalizado'}"
                        >
                            {{ task.estado }}
                        </div>
                        </td>
                    <td class="py-2 px-4 text-center">{{ task.fecha_inicio.slice(0,10) }}</td>
                    <td class="py-2 px-4 text-center">{{ task.fecha_fin === null ? '' : task.fecha_fin.slice(0,10) }}</td>
                    <td class="py-2 px-4 text-center">{{ task.usuario.usuario }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>


