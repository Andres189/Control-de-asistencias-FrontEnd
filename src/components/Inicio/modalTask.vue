<script setup>
    import { X, ArrowLeftRight } from 'lucide-vue-next';
    import { useTareasStore } from '../../stores/tareas';
    import { useAuthStore } from '../../stores/auth';
    import { ref, inject } from 'vue';

    const tareaStore = useTareasStore()
    const authStore = useAuthStore()

    const fechaFin = ref('')

    const emit = defineEmits(['ocultar-modal'])
    
    const props = defineProps({
        modal: {
            type: Object
        }
    })

    const handleAction= async() =>{
        const nuevoEstado = tareaStore.tareaSeleccionada.estado === 'pendiente' ? 'finalizado' : 'pendiente'
        await tareaStore.cambiarEstadoTarea(tareaStore.tareaSeleccionada.id, {
            estado: nuevoEstado, 
            fecha_fin:tareaStore.tareaSeleccionada.estado === 'pendiente' 
                ? fechaFin.value
                : null
        })

        emit('ocultar-modal')
    }
;
</script>

<template>
    <div class="fixed inset-0 bg-black/90 z-50">
        <div class="cerrar-modal">
            <component
                class="bg-white rounded-xl text-red-500 hover:cursor-pointer"
                :is="X"
                :size="40"
                @click="$emit('ocultar-modal')"    
            />
        </div>

        <div
            class="flex justify-center transition-all duration-300 ease-in-out"
            :class="[modal.animar ? 'opacity-100' : 'opacity-0']"
        >

            <div
                class="shadow-xl px-5 py-5 bg-white rounded-2xl w-1/3 flex flex-col mt-30"
            >
                <legend class="text-2xl font-bold text-center mb-4 text-orange-500">
                    Detalles de la tarea
                </legend>

                <div class="bg-greay-50 rounded-xl shadow-inner p-6 mb-6 w-full">

                    <div class="flex gap-4 mb-4 w-full">

                        <div class="flex gap-2">
                            <label class="font-semibold">Tarea:</label>
                            <p>{{ tareaStore.tareaSeleccionada.tarea }}</p>
                        </div>

                        <div class="flex gap-2">
                            <label class="font-semibold">Estado:</label>
                            <p>{{ tareaStore.tareaSeleccionada.estado }}</p>
                        </div>

                    </div>

                    <div class="flex gap-4 mb-4 w-full">

                        <div class="flex gap-2">
                            <label class="font-semibold">Fecha asignación:</label>
                            <p>{{ tareaStore.tareaSeleccionada.fecha_inicio.slice(0,10) }}</p>
                        </div>

                        <div class="flex gap-2">
                            <label class="font-semibold">Fecha finalizado:</label>
                            <p>{{ tareaStore.tareaSeleccionada.fecha_fin === null ? 'PENDIENTE' : tareaStore.tareaSeleccionada.fecha_fin.slice(0,10) }}</p>
                        </div>

                    </div>
                    
                    <div class="flex flex-col gap-2 mb-10">
                        <label class="font-semibold">Descripción:</label>
                        <p>{{ tareaStore.tareaSeleccionada.descripcion }}</p>
                    </div>

                    <FormKit
                        type="date"
                        label="Fecha de finalizado:"
                        v-model="fechaFin"
                        v-if="tareaStore.tareaSeleccionada.estado === 'pendiente'"
                        :classes="{
                            outer: 'mb-4 w-2/3',
                            label: 'block text-gray-700 mb-1',
                            input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-text',
                            messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                        }"
                    />

                    <div 
                        class="flex justify-end space-x-3"
                        v-if="tareaStore.tareaSeleccionada.estado === 'pendiente' || authStore.usuario.rol === 'ADMIN' "
                    >
                        <button
                            class="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 hover:cursor-pointer"
                            @click.prevent="handleAction('noAsistencia', registroModal)"
                        >
                            <component :is="ArrowLeftRight" :size="20" />
                            <span class="ml-2">Cambiar estado</span>
                        </button>
                    </div>

                </div>

            </div>

        </div>
    </div>
</template>

<style scoped> 

    .cerrar-modal{
        position: absolute;
        right: 3rem;
        top: 3rem;
    }
</style>

