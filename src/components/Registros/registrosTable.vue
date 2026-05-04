<script setup>
    import { useRegistrosStore } from '../../stores/registros'
    import Modal from './modal.vue'
    import { ref, computed, reactive } from 'vue'
    import { formatDay } from '../../helpers/dia'
    import { formatTime } from '../../helpers/time'
    import { toMinutes } from '../../helpers/toMinutes'
    import { BrushCleaning } from 'lucide-vue-next'

    const registrosStore = useRegistrosStore()
    const diaSeleccionado = ref(0)
    const entradaSeleccionada = ref('')
    const salidaSeleccionada = ref('')
    const materiaFiltro = ref('')
    const profesorFiltro = ref('')
    const salonFiltro = ref('')

    registrosStore.obtenerRegistros()

    const modal = reactive({
        mostrar: false,
        animar:false
    })

    const mostrarModal = (registro) =>{
        modal.mostrar = true
        registrosStore.registroSeleccionado = registro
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

    const registrosFiltrados = computed(() =>{
        return registrosStore.registros
            .filter(registro =>{
                if(diaSeleccionado.value === 0) {
                    return true
                }
                return registro.clase_programada.dia_semana === diaSeleccionado.value
                
            })
            .filter(registro =>{
                if(entradaSeleccionada.value && salidaSeleccionada.value) {
                    return toMinutes(formatTime(registro.clase_programada.horario.hora_entrada)) >= toMinutes(entradaSeleccionada.value) && toMinutes(formatTime(registro.clase_programada.horario.hora_salida)) <= toMinutes(salidaSeleccionada.value)
                }
                return true
            })
            .filter(registro =>{
                if(!materiaFiltro.value.trim()) return true
                return registro.clase_programada.materia.nombre.toLowerCase().includes(materiaFiltro.value.toLowerCase())
            })
            .filter(registro =>{
                if(!profesorFiltro.value.trim()) return true
                const nombreCompleto =`${registro.clase_programada.profesor.nombre} ${registro.clase_programada.profesor.paterno} ${registro.clase_programada.profesor.materno}`.toLowerCase()
                return nombreCompleto.includes(profesorFiltro.value.toLowerCase())
            })
            .filter(registro =>{
                if(!salonFiltro.value.trim()) return true
                return registro.clase_programada.salon.nombre.toLowerCase().includes(salonFiltro.value.toLowerCase())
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

    <div class="flex items-center mb-4 space-x-10">
        <div class="grid">
            <label class="text-orange-500 text-xl font-semibold">Selecciona un día:</label>
            <select v-model="diaSeleccionado" class="border rounded p-2">
                <option :value="0">Todo</option>
                <option :value="1">Lunes</option>
                <option :value="2">Martes</option>
                <option :value="3">Miércoles</option>
                <option :value="4">Jueves</option>
                <option :value="5">Viernes</option>
                <option :value="6">Sábado</option>
            </select>
        </div>
        <div class="text-center">
            <label class="text-orange-500 text-xl font-semibold">Selecciona Horario:</label>
            <FormKit
                type="submit"
                :actions="false"
            >
            <div class="flex space-x-4">
                <FormKit
                    type="time"
                    label="Entrada"
                    v-model="entradaSeleccionada"
                />
                <FormKit
                    type="time"
                    label="Salida"
                    v-model="salidaSeleccionada"
                />
            </div>
            </FormKit>
        </div>
        <div 
            class="flex items-center space-x-2 mt-2 bg-blue-400 rounded-md p-2 text-white hover:cursor-pointer hover:bg-blue-500 transition duration-300"
            @click="entradaSeleccionada = ''; salidaSeleccionada = ''"
        >
            <component
                :is="BrushCleaning"
                class="w-6 h-6 cursor-pointer text-white"
                
            />
            <button class="cursor-pointer">
                <p>Limpiar horario</p>
            </button>
        </div>
    </div>

    <div class="overflow-y-auto max-h-[900px] rounded-md shadow">
        <table class="min-w-full bg-white shadow rounded divide-y divide-gray-200">
            <thead class="bg-blue-950 text-white sticky top-0 z-10">
                <tr>
                    <th class="py-2 px-4 text-center">Día</th>
                    <th class="py-2 px-4 text-center">Fecha</th>
                    <th class="py-2 px-4 text-center">Horario</th>
                    <th class="py-2 px-4 text-center">
                        <div class="flex flex-col-gap-1 items-center justify-center">
                            <span>Materia</span>
                            <input
                                type="text"
                                v-model="materiaFiltro"
                                placeholder="Buscar por materia"
                                class="p-1 border border-gray-300 rounded-md w-1/2 max-w-xs ml-3"
                            />
                        </div>
                    </th>
                    <th class="py-2 px-4 text-center">
                        <div class="flex flex-col-gap-1 items-center justify-center">
                            <span>Profesor</span>
                            <input
                                type="text"
                                v-model="profesorFiltro"
                                placeholder="Buscar por profesor"
                                class="p-1 border border-gray-300 rounded-md w-1/2 max-w-xs ml-3"
                            />
                        </div>
                    </th>
                    <th class="py-2 px-4 text-center">
                        <div class="flex flex-col-gap-1 items-center justify-center">
                            <span>Salon</span>
                            <input
                                type="text"
                                v-model="salonFiltro"
                                placeholder="Buscar"
                                class="p-1 border border-gray-300 rounded-md w-20 max-w-xs ml-3"
                            />
                        </div>
                    </th>
                    <th class="py-2 px-4 text-center">Práctica</th>
                    <th class="py-2 px-4 text-center">Inscritos</th>
                    <th class="py-2 px-4 text-center">Hr Entrada</th>
                    <th class="py-2 px-4 text-center">Hr Salida</th>
                    <th class="py-2 px-4 text-center">Asistencia</th>
                </tr>
            </thead>

            <tbody>
                <tr
                    v-for="registro in registrosFiltrados"
                    :key="registro.id"
                    class="border-b hover:bg-blue-100 hover:cursor-pointer"
                    @click="mostrarModal(registro)"
                >
                    <td class="py-2 px-4 text-center">{{ formatDay(registro.clase_programada.dia_semana) }}</td>
                    <td class="py-2 px-4 text-center">{{ registro.fecha === null ? '' : registro.fecha.slice(0, 10) }}</td>
                    <td class="py-2 px-4 text-center">{{ formatTime(registro.clase_programada.horario.hora_entrada)+' - '+formatTime(registro.clase_programada.horario.hora_salida) }}</td>
                    <td class="py-2 px-4 text-center">{{ registro.clase_programada.materia.nombre }}</td>
                    <td class="py-2 px-4 text-center">{{ `${registro.clase_programada.profesor.nombre} ${registro.clase_programada.profesor.paterno} ${registro.clase_programada.profesor.materno}` }}</td>
                    <td class="py-2 px-4 text-center">{{ registro.clase_programada.salon.nombre }}</td>
                    <td class="py-2 px-4 w-80 text-center">{{ registro.actividad }}</td>
                    <td class="py-2 px-4 text-center">{{ registro.clase_programada.materia.alumnos_inscritos }}</td>
                    <td class="py-2 px-4 text-center">{{ formatTime(registro.hora_llegada) }}</td>
                    <td class="py-2 px-4 text-center">{{ formatTime(registro.hora_salida) }}</td>
                    <td class="py-2 px-4 text-center">{{ registro.asistencia }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>