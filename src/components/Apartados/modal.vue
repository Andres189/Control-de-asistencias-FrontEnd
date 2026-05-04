<script setup>
    import { ref, reactive, computed } from 'vue'
    import { X, Save, CalendarOff, Trash2 } from 'lucide-vue-next';
    import { useApartadosStore } from '../../stores/apartados';
    import { useAuthStore } from '../../stores/auth';
    import { useProfesoresStore } from '../../stores/profesores'
    import { useMateriasStore } from '../../stores/materias';
    import { useSalonesStore } from '../../stores/salones';
    import { useHorariosStore } from '../../stores/horarios';
    import { formatTime } from '../../helpers/time';

    const apartadosStore = useApartadosStore()
    const authStore = useAuthStore()
    const profesoresStore = useProfesoresStore()
    const materiasStore = useMateriasStore()
    const salonesStore = useSalonesStore()
    const horariosStore = useHorariosStore()


    const emit = defineEmits(['ocultar-modal'])
    const props = defineProps({
        modal: {
            type: Object
        }
    })

    let horarioApartado = ''
    let profesorApartado = ''

    if(apartadosStore.apartadoSeleccionado){
        horarioApartado = `${formatTime(apartadosStore.apartadoSeleccionado.horario.hora_entrada)} - ${formatTime(apartadosStore.apartadoSeleccionado.horario.hora_salida)}`

        profesorApartado = `${apartadosStore.apartadoSeleccionado?.profesor?.nombre} ${apartadosStore.apartadoSeleccionado?.profesor?.paterno} ${apartadosStore.apartadoSeleccionado?.profesor?.materno}`
    }

    

    const apartadoModel = reactive({
        id: apartadosStore.apartadoSeleccionado?.id || null,
        fecha: apartadosStore.apartadoSeleccionado?.fecha===null ? '' : apartadosStore.apartadoSeleccionado?.fecha.slice(0,10),
        horario: apartadosStore.apartadoSeleccionado?.horario === null ? '' : horarioApartado,
        materia: apartadosStore.apartadoSeleccionado?.materia?.nombre || '',
        profesor: profesorApartado || '',
        salon: apartadosStore.apartadoSeleccionado?.salon?.nombre || '',
        actividad: apartadosStore.apartadoSeleccionado?.actividad,
        inscritos: apartadosStore.apartadoSeleccionado?.materia.alumnos_inscritos,
        hora_llegada: apartadosStore.apartadoSeleccionado?.hora_llegada === null ? '' : formatTime(apartadosStore.apartadoSeleccionado?.hora_llegada),
        hora_salida: apartadosStore.apartadoSeleccionado?.hora_salida === null ? '' : formatTime(apartadosStore.apartadoSeleccionado?.hora_salida),
        alumno: apartadosStore.apartadoSeleccionado?.alumno || null
    })

    const aprtadoNuevo = reactive({
        materia_id: -1,
        profesor_id: -1,
        salon_id: -1,
        horario_id: -1,
        fecha: ''
    })

    const limpiarModel = () => {

        setTimeout(() => {
            Object.assign(apartadoModel, {
                id: null,
                fecha: '',
                horario: '',
                materia: '',
                profesor: '',
                salon: '',
                actividad: '',
                inscritos: null,
                hora_llegada: null,
                hora_salida: null,
                asistencia: null
            })
            
            Object.assign(aprtadoNuevo,{
                materia_id: -1,
                profesor_id: -1,
                salon_id: -1,
                horario_id: -1,
                fecha: ''
            })
        }, 300);

    }

    const opcionesProfesores = computed(() =>[
        {label: '--Selecciona Profesor--', value:-1, attrs: {disabled:true}},
        ...profesoresStore.profesores.map(p=>({
            label :`${p.nombre} ${p.paterno} ${p.materno} - ${p.id}`,
            value: p.id
        }))
    ])

    const opcionesMaterias = computed(() =>[
        {label: '--Selecciona Materia--', value:-1, attrs: {disabled:true}},
        ...materiasStore.materias.map(m=>({
            label :`${m.nombre} - ${m.id}`,
            value: m.id
        }))
    ])

    const opcionesSalones = computed(() =>[
        {label: '--Selecciona Salon--', value:-1, attrs: {disabled:true}},
        ...salonesStore.salones.map(s=>({
            label :`${s.nombre}`,
            value: s.id
        }))
    ])

    const opcionesHorarios = computed(() =>[
        {label: '--Selecciona Horario--', value:-1, attrs: {disabled:true}},
        ...horariosStore.horarios.map(h=>({
            label :`${formatTime(h.hora_entrada)} - ${formatTime(h.hora_salida)}`,
            value: h.id
        }))
    ])

    const eventoEntrada = ()=>{
        const fecha = new Date()
        const horaFormateada = fecha.toLocaleTimeString('es-MX', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        })
        apartadoModel.hora_llegada = horaFormateada
    }

    const eventoSalida = ()=>{
        const fecha = new Date()
        const horaFormateada = fecha.toLocaleTimeString('es-MX', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        })
        apartadoModel.hora_salida = horaFormateada
    }

    const handleAction = async(accion,data) =>{
        switch (accion) {
            case 'nuevo':
                await apartadosStore.crearApartado(data)
                break;
            case 'eliminar':
                if(confirm(`¿Eliminar apartado:${data.materia} del profesor: ${data.profesor}?`)){
                    await apartadosStore.eliminarApartado(data.id)
                }
                break;
            case 'noAsistencia':
                await apartadosStore.insertNoAsistencia(data)
                break;
            case 'registro':
                const { id, fecha, horario, inscritos, materia, profesor, salon, ...registro } = data
                registro.alumno = parseInt(registro.alumno,10)
                await apartadosStore.registrarApartado(id,registro)
                break;
        
            default:
                break;
        }
        emit('ocultar-modal')
        limpiarModel()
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
            class="flex justify-center transition-all duration-300 transition-timing-function ease-in-out"
            :class="[modal.animar ? 'opacity-100' : 'opacity-0']"
        >

            <div class="shadow-xl px-5 py-5 bg-white rounded-2xl w-1/3 flex flex-col mt-30">
                <legend class="text-2xl font-bold text-center mb-4 text-orange-500">
                    {{ apartadosStore.apartadoSeleccionado ? 'Registro Apartados' : 'Crear Apartado' }}
                </legend>

                <div class="bg-gray-50 rounded-xl shadow-inner p-6 mb-6 w-full">
                    <FormKit
                        type="submit"
                        :actions="false"
                    >
                    <div v-if="apartadosStore.apartadoSeleccionado">
                        <div class="flex gap-4 mb-4 w-full">
                            <div class="flex gap-2">
                                <label class="font-semibold">Materia:</label>
                                <p>{{ apartadoModel.materia }}</p>
                            </div>
                            <div class="flex gap-2">
                                <label class="font-semibold">Horario:</label>
                                <p>{{ apartadoModel.horario }}</p>
                            </div>
                            <div class="flex gap-2">
                                <label class="font-semibold">Salón:</label>
                                <p>{{ apartadoModel.salon }}</p>
                            </div>       
                        </div>
    
                        <div class="flex gap-4 mb-4 w-full">
                            <div class="flex gap-2">
                                <label class="font-semibold">Profesor:</label>
                                <p>{{ apartadoModel.profesor }}</p>
                            </div>
                            <div class="flex gap-2">
                                <label class="font-semibold">Fecha:</label>
                                <p>{{ apartadoModel.fecha }}</p>
                            </div>
                        </div>

                        <div class="flex gap-4 mb-4">
                            <FormKit
                                type="text"
                                label="Actividad:"
                                placeholder="Descripción de la actividad"
                                v-model="apartadoModel.actividad"
                                @keydown="eventoEntrada"
                                :classes="{
                                    outer: 'mb-4 w-2/3',
                                    label: 'block text-gray-700 mb-1 text-left',
                                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                                }"
                            />

                            <FormKit
                                type="time"
                                label="Hora Entrada:"
                                name="hora_llegada"
                                v-model="apartadoModel.hora_llegada"
                                :classes="{
                                    outer: 'mb-4 w-1/3',
                                    label: 'block text-gray-700 mb-1 text-left',
                                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                                }"
                            />
                        </div>

                        <div class="flex gap-4 mb-4">
                            <FormKit
                                type="number"
                                label="Asistencia:"
                                placeholder="Número de alumnos presentes"
                                @keydown="eventoSalida"
                                v-model="apartadoModel.alumno"
                                :classes="{
                                    outer: 'mb-4 w-2/3',
                                    label: 'block text-gray-700 mb-1 text-left',
                                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                                }"
                            />

                            <FormKit
                                type="time"
                                label="Hora Salida:"
                                v-model="apartadoModel.hora_salida"
                                :classes="{
                                    outer: 'mb-4 w-1/3',
                                    label: 'block text-gray-700 mb-1 text-left',
                                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                                }"
                            />
                        </div>

                    </div>

                    <div v-else>
                        <div>
                            <div class="flex gap-4 mb-4 w-full">
                                <FormKit
                                    type="select"
                                    label="Materia:"
                                    v-model="aprtadoNuevo.materia_id"
                                    :classes="{
                                        outer: 'mb-4 w-full',
                                        label: 'block text-gray-700 mb-1 text-left',
                                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                                    }"
                                    :options="opcionesMaterias"
                                />

                                
                            </div>
                            <div class="flex gap-4 mb-4 w-full">
                                <FormKit
                                    type="select"
                                    label="Profesor:"
                                    v-model="aprtadoNuevo.profesor_id"
                                    :classes="{
                                        outer: 'mb-4 w-full',
                                        label: 'block text-gray-700 mb-1 text-left',
                                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                                    }"
                                    :options="opcionesProfesores"
                                />
                            </div>

                            <div class="flex gap-4 mb-4 w-full">
                                <FormKit
                                    type="select"
                                    label="Salon:"
                                    v-model="aprtadoNuevo.salon_id"
                                    :classes="{
                                        outer: 'mb-4 w-1/2',
                                        label: 'block text-gray-700 mb-1 text-left',
                                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                                    }"
                                    :options="opcionesSalones"
                                />

                                <FormKit
                                    type="select"
                                    label="Horario:"
                                    v-model="aprtadoNuevo.horario_id"
                                    :classes="{
                                        outer: 'mb-4 w-1/2',
                                        label: 'block text-gray-700 mb-1 text-left',
                                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                                    }"
                                    :options="opcionesHorarios"
                                />

                            </div>

                            <div class="flex gap-4 mb-4 w-full">
                                <FormKit
                                    type="date"
                                    label="Fecha:"
                                    v-model="aprtadoNuevo.fecha"
                                    help="*Formato: DD/MM/AAAA"
                                    :classes="{
                                        outer: 'mb-4 w-1/2',
                                        label: 'block text-gray-700 mb-1 text-left',
                                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' ,
                                        help: 'text-blue-500 text-sm mt-1 text-left pl-5'
                                    }"
                                />

                            </div>

                        </div>
                    </div>

                    </FormKit>        
                </div>
                <div class="flex justify-end space-x-3">

                    <button
                        class="flex items-center bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 hover:cursor-pointer"
                        type="submit"
                        form="formularioClase"
                        @click.prevent="handleAction('eliminar',apartadoModel)"
                        v-if="authStore.usuario.rol === 'ADMIN' && apartadosStore.apartadoSeleccionado"

                    >
                        <component :is="Trash2" :size="20" />
                        <span class="ml-2">Eliminar</span>
                    </button>

                    <button
                        class="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 hover:cursor-pointer"
                        type="submit"
                        form="formularioClase"
                        @click="handleAction('noAsistencia',apartadoModel.id)"
                        v-if="apartadosStore.apartadoSeleccionado"

                    >
                        <component :is="CalendarOff" :size="20" />
                        <span class="ml-2">Sin Asistencia</span>
                    </button>

                    <button
                        class="flex items-center bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 hover:cursor-pointer"
                        type="submit"
                        form="formularioClase"
                        @click.prevent="handleAction(apartadosStore.apartadoSeleccionado ? 'registro' : 'nuevo' , apartadosStore.apartadoSeleccionado ? apartadoModel : aprtadoNuevo)"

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
