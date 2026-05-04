<script setup>
    import { useApartadosStore } from '../../stores/apartados';
    import Modal from './modal.vue';
    import { formatTime } from '../../helpers/time';
    import { ref, reactive, computed } from 'vue'
    import { PlusCircle } from 'lucide-vue-next';

    const apartadosStore = useApartadosStore()
    const fehcaSeleccionada = ref('')

    const modal = reactive({
        mostrar: false,
        animar:false
    })

    const mostrarModal = (accion,registro) =>{

        if(accion === 'registrar' && registro){
            apartadosStore.apartadoSeleccionado = registro
        }else{
            apartadosStore.apartadoSeleccionado = null
        }
        modal.mostrar = true
        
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

    const apartadoFiltro = computed(()=>{
        return apartadosStore.apartados
            .filter(apartado =>{
                if(fehcaSeleccionada.value === ''){
                    return true
                }
                return apartado.fecha.slice(0,10) === fehcaSeleccionada.value
                
            })
    })

    

;
</script>

<template>

    <Modal
        v-if="modal.mostrar"
        @ocultar-modal="ocultarModal"
        :modal="modal"
    />

    <div class="mb-4 flex items-center justify-between">

        <div class="">
            <FormKit
                type="date"
                label="Seleccionar Fecha:"
                v-model="fehcaSeleccionada"
                :classes="{
                    outer: 'mb-4',
                    label: 'block text-gray-700 mb-1 text-left ml-2',
                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer bg-white'
                }"
            />
        </div>

        <div 
            class="flex bg-green-500 text-white space-x-1 rounded-md p-2 hover:cursor-pointer hover:bg-green-600 justify-end"
            @click="mostrarModal('agregar')"
        >
            <component
                :is="PlusCircle"
                :size="24"
            />
            <button class="hover:cursor-pointer">
                <span>Agregar</span>
            </button>
        </div>
    </div>

    <div class="flex items-center mb-4 space-x-10">
        <div class="overflow-y-auto max-h-[900px] rounded-md shadow w-full">
            <table class="min-w-full bg-white shadow rounded divide-y divide-gray-200" >
                <thead class="bg-blue-950 text-white sticky top-0 z-10">
                    <tr>
                        <th class="py-2 px-4 text-center" >Fecha</th>
                        <th class="py-2 px-4 text-center" >Horario</th>
                        <th class="py-2 px-4 text-center" >Materia</th>
                        <th class="py-2 px-4 text-center" >Profesor</th>
                        <th class="py-2 px-4 text-center" >Salon</th>
                        <th class="py-2 px-4 text-center" >Actividad</th>
                        <th class="py-2 px-4 text-center" >Inscritos</th>
                        <th class="py-2 px-4 text-center" >Entrada</th>
                        <th class="py-2 px-4 text-center" >Salida</th>
                        <th class="py-2 px-4 text-center" >Asistencia</th>
                    </tr>
                </thead>

                <tbody>
                    <tr
                        v-for="apartado in apartadoFiltro"
                        :key="apartado.id"
                        class="border-b hover:bg-blue-100 hover:cursor-pointer"
                        @click="mostrarModal('registrar',apartado)"
                    >
                        <td class="py-2 px-4 text-center">{{ apartado.fecha.slice(0,10) }}</td>
                        <td class="py-2 px-4 text-center">{{ formatTime(apartado.horario.hora_entrada)+' - '+formatTime(apartado.horario.hora_salida) }}</td>
                        <td class="py-2 px-4 text-center">{{ apartado.materia.nombre }}</td>
                        <td class="py-2 px-4 text-center">{{ `${apartado.profesor.nombre} ${apartado.profesor.paterno} ${apartado.profesor.materno}` }}</td>
                        <td class="py-2 px-4 text-center">{{ apartado.salon.nombre }}</td>
                        <td class="py-2 px-4 text-center">{{ apartado.actividad }}</td>
                        <td class="py-2 px-4 text-center">{{ apartado.materia.alumnos_inscritos }}</td>
                        <td class="py-2 px-4 text-center">{{ formatTime(apartado.hora_llegada) }}</td>
                        <td class="py-2 px-4 text-center">{{ formatTime(apartado.hora_salida) }}</td>
                        <td class="py-2 px-4 text-center">{{ apartado.alumno }}</td>
                    </tr>
                </tbody>

            </table>

        </div>

    </div>
</template>