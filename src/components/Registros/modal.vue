<script setup>
    import { X, Save, Trash2, CalendarOff } from 'lucide-vue-next'
    import { ref, reactive } from 'vue'
    import { useRegistrosStore } from '../../stores/registros'
    import { useAuthStore } from '../../stores/auth'
    import { formatTime } from '../../helpers/time'
    import { formatFecha } from '../../helpers/formatFecha'

    const registrosStore = useRegistrosStore()
    const authStore = useAuthStore()

    const emit = defineEmits(['ocultar-modal'])
    
    const props = defineProps({
        modal: {
            type: Object
        }
    })

    const nombreProfesor = `${registrosStore.registroSeleccionado?.clase_programada?.profesor?.nombre} ${registrosStore.registroSeleccionado?.clase_programada?.profesor?.paterno} ${registrosStore.registroSeleccionado?.clase_programada?.profesor?.materno}`
    
    const horarioRegistro = `${formatTime(registrosStore.registroSeleccionado?.clase_programada?.horario?.hora_entrada)} - ${formatTime(registrosStore.registroSeleccionado?.clase_programada?.horario?.hora_salida)}`

    const registroModal = reactive({
        id: registrosStore.registroSeleccionado?.id || null,
        materia: registrosStore.registroSeleccionado?.clase_programada?.materia?.nombre || '',
        profesor: nombreProfesor || '',
        salon: registrosStore.registroSeleccionado?.clase_programada?.salon?.nombre || '',
        horario: horarioRegistro || '',
        hora_llegada: registrosStore.registroSeleccionado?.hora_llegada === null ? '' : formatTime(registrosStore.registroSeleccionado?.hora_llegada),
        hora_salida: registrosStore.registroSeleccionado?.hora_salida === null ? '' : formatTime(registrosStore.registroSeleccionado?.hora_salida),
        actividad: registrosStore.registroSeleccionado?.actividad || '',
        asistencia: registrosStore.registroSeleccionado?.asistencia || null,
        fecha: registrosStore.registroSeleccionado?.fecha=== null ? '' : registrosStore.registroSeleccionado?.fecha.slice(0, 10)
    })

    const eventoEntrada = ()=>{
        let fecha = new Date()
        const fechaFormateada = formatFecha(fecha)

        const horaFormateada = fecha.toLocaleTimeString('es-MX', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        })
        registroModal.fecha = fechaFormateada
        registroModal.hora_llegada = horaFormateada
    }

    const eventoSalida = ()=>{
        let fecha = new Date()
        const horaFormateada = fecha.toLocaleTimeString('es-MX', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        })
        registroModal.hora_salida = horaFormateada
    }

    const handleAction = async (action, claseModel) => {
        const {id, horario, materia, profesor, salon, ...registro} = claseModel
        switch (action) {
            case 'eliminar':
                if(confirm('¿Estás seguro de que deseas eliminar este registro?')) {
                    await registrosStore.eliminarRegistro(id)
                    emit('ocultar-modal')
                }
                break;
            case 'guardar':
                await registrosStore.guardarRegistro(id, registro)
                emit('ocultar-modal')
                break;
            case 'noAsistencia':
                const fechaActual = new Date()
                registro.fecha = formatFecha(fechaActual)
                await registrosStore.insertNoAsistencia(id,registro)
                emit('ocultar-modal')
                return

            default:
                break;
        }
    }

;
</script>

<template>
    <div class="fixed inset-0 bg-black/90 z-50 modal">
        <div class="cerrar-modal">
            <component
                class="bg-white rounded-xl text-red-500 hover:cursor-pointer"
                :is="X"
                :size="40"
                @click="$emit('ocultar-modal')"
            />
        </div>
        <div
            class=" flex justify-center transition-all duration-300 transition-timing-function ease-in-out"
            :class="[modal.animar ? 'opacity-100' : 'opacity-0']"
        >
            <div class="shadow-xl px-5 py-5 bg-white rounded-2xl w-1/3 flex flex-col mt-30">
                <legend class="text-2xl font-bold text-center mb-4 text-orange-500">
                    Registro de Clase
                </legend>

                <div class="bg-gray-50 rounded-xl shadow-inner p-6 mb-6 w-full">
                    <FormKit
                        type="submit"
                        :actions="false"
                    >
    
                    <div class="flex gap-4 mb-4 w-full">
                        <div class="flex gap-2">
                            <label class="font-semibold">Materia:</label>
                            <p>{{ registroModal.materia }}</p>
                        </div>
                        <div class="flex gap-2">
                            <label class="font-semibold">Horario:</label>
                            <p>{{ registroModal.horario }}</p>
                        </div>
                        <div class="flex gap-2">
                            <label class="font-semibold">Salón:</label>
                            <p>{{ registroModal.salon }}</p>
                        </div>       
                    </div>

                    <div class="flex gap-2 mb-4">
                        <label class="font-semibold">Profesor:</label>
                        <p>{{ registroModal.profesor }}</p>
                    </div>

                    <div>
                        <FormKit
                            type="text"
                            label="Actividad:"
                            placeholder="Descripción de la actividad"
                            v-model="registroModal.actividad"
                            @keydown="eventoEntrada"
                            :classes="{
                                outer: 'mb-4 w-full',
                                label: 'block text-gray-700 mb-1 text-left',
                                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                            }"
                        />
                        
                        <div class="flex gap-4 mb-4">
                            <FormKit
                                type="time"
                                label="Hora Entrada:"
                                name="hora_llegada"
                                v-model="registroModal.hora_llegada"
                                :classes="{
                                    outer: 'mb-4 w-1/2',
                                    label: 'block text-gray-700 mb-1 text-left',
                                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                                }"
                            />

                            <FormKit
                                type="date"
                                label="Fecha:"
                                help="*Formato: DD/MM/AAAA"
                                v-model="registroModal.fecha"
                                :classes="{
                                    outer: 'mb-4 w-1/2',
                                    label: 'block text-gray-700 mb-1 text-left',
                                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' ,
                                    help: 'text-blue-500 text-sm mt-1 text-left pl-5'
                                }"
                            />

                        </div>

                        <div class="flex gap-4 mb-4">
                            <FormKit
                                type="number"
                                label="Asistencia:"
                                placeholder="Número de alumnos presentes"
                                v-model="registroModal.asistencia"
                                @keydown="eventoSalida"
                                :classes="{
                                    outer: 'mb-4 w-full',
                                    label: 'block text-gray-700 mb-1 text-left',
                                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                                }"
                            />
    
                            <FormKit
                                type="time"
                                label="Hora Salida:"
                                name="hora_salida"
                                v-model="registroModal.hora_salida"
                                :classes="{
                                    outer: 'mb-4 w-1/2',
                                    label: 'block text-gray-700 mb-1 text-left',
                                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                                }"
                            />
                        </div>
                    </div> 
                    </FormKit>
                </div>
                <div class="flex justify-end space-x-3">

                    <button
                        class="flex items-center bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 hover:cursor-pointer"
                        type="submit"
                        form="formularioClase"
                        @click.prevent="handleAction('eliminar', registroModal)"
                        v-if="authStore.usuario.rol === 'ADMIN'"

                    >
                        <component :is="Trash2" :size="20" />
                        <span class="ml-2">Eliminar</span>
                    </button>

                    <button
                        class="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 hover:cursor-pointer"
                        type="submit"
                        form="formularioClase"
                        @click.prevent="handleAction('noAsistencia', registroModal)"

                    >
                        <component :is="CalendarOff" :size="20" />
                        <span class="ml-2">Sin Asistencia</span>
                    </button>

                    <button
                        class="flex items-center bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 hover:cursor-pointer"
                        type="submit"
                        form="formularioClase"
                        @click.prevent="handleAction('guardar', registroModal)"

                    >
                        <component :is="Save" :size="20" />
                        <span class="ml-2">Guardar</span>
                    </button>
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