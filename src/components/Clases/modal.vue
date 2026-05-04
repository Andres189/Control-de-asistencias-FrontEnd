<script setup>
    import { X, CirclePlus, UserPen, CircleX } from 'lucide-vue-next'

    import { useProfesoresStore } from '../../stores/profesores'
    import { useMateriasStore } from '../../stores/materias'
    import { useHorariosStore } from '../../stores/horarios'
    import { useSalonesStore } from '../../stores/salones'
    import { useClasesStore } from '../../stores/clases'
    import { formatTime } from '../../helpers/time'

    import { computed, reactive, inject } from 'vue';

    const emit = defineEmits(['ocultar-modal'])
    const props = defineProps({
        modal: {
            type: Object
        }
    })

    const profesores = useProfesoresStore()
    const materias = useMateriasStore()
    const horarios = useHorariosStore()
    const salones = useSalonesStore()
    const clases = useClasesStore()

    const toast = inject('toast')

    const claseModel = reactive({
        id: clases.claseSeleccionada ? clases.claseSeleccionada.id : null,
        dia_semana: clases.claseSeleccionada ? clases.claseSeleccionada.dia_semana : '',
        profesor_id: clases.claseSeleccionada ? clases.claseSeleccionada.profesor.id : -1,
        materia_id: clases.claseSeleccionada ? clases.claseSeleccionada.materia.id : -1,
        horario_id: clases.claseSeleccionada ? clases.claseSeleccionada.horario.id : -1,
        salon_id: clases.claseSeleccionada ? clases.claseSeleccionada.salon.id : -1
    })

    const limpiarModel = () => {

        setTimeout(() => {
            Object.assign(claseModel, {
                id: null,
                dia_semana: '',
                profesor_id: -1,
                materia_id: -1,
                horario_id: -1,
                salon_id: -1
            })
        }, 300);

    }

    const opcionesProfesores = computed(() =>[
        {label: '--Selecciona Profesor--', value:-1, attrs: {disabled:true}},
        ...profesores.profesores.map(p=>({
            label :`${p.nombre} ${p.paterno} ${p.materno}`,
            value: p.id
        }))
    ])

    const opcionesMaterias = computed(() =>[
        {label: '--Selecciona Materia--', value:-1, attrs: {disabled:true}},
        ...materias.materias.map(m=>({
            label :`${m.nombre} - ${m.id}`,
            value: m.id
        }))
    ])

    const opcionesHorarios = computed(() =>[
        {label: '--Selecciona Horario--', value:-1, attrs: {disabled:true}},
        ...horarios.horarios.map(h=>({
            label :`${formatTime(h.hora_entrada)} - ${formatTime(h.hora_salida)}`,
            value: h.id
        }))
    ])

    const opcionesSalones = computed(() =>[
        {label: '--Selecciona Salon--', value:-1, attrs: {disabled:true}},
        ...salones.salones.map(s=>({
            label :`${s.nombre}`,
            value: s.id
        }))
    ])

    const handleAction = async(accion, data) =>{
        const { id, ...clase } = data
        switch(accion){
            case 'agregar':
                await clases.agregarClase(clase)
                break
            case 'editar':
                await clases.editarClase(id, clase)
                break
            case 'eliminar':
                if(confirm('¿Estas seguro de eliminar esta clase?')){
                    await clases.eliminarClase(id)
                }
                break
            default:
                toast.open({
                    message: 'Acción no válida',
                    type: 'error'
                })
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
                @click="$emit('ocultar-modal'), limpiarModel()"
            />
        </div>
        <div 
            class=" flex justify-center transition-all duration-300 transition-timing-function ease-in-out"
            :class="[modal.animar ? 'opacity-100' : 'opacity-0']"
        >
            <div class="shadow-xl px-5 py-5 bg-white rounded-2xl w-1/3 flex flex-col mt-30">

                <legend class="text-2xl font-bold text-center mb-4 text-orange-500">
                    {{ clases.claseSeleccionada ? 'Control Clase' : 'Agregar Clase' }}
                </legend>
                <div class="bg-gray-50 rounded-xl shadow-inner p-6 mb-6 w-full">
                    <FormKit
                        type="submit" 
                        id="formularioClase"
                        :actions="false"
                    >
                    
                        <FormKit
                            type="select"
                            v-model="claseModel.dia_semana"
                            name="dia_semana"
                            label="Dia de la semana:"
                            validation="required"
                            :options="[
                                { label: '--Selecciona Día--', value: '', attrs: { disabled: true} },
                                { label: 'Lunes', value: 1 },
                                { label: 'Martes', value: 2 },
                                { label: 'Miercoles', value: 3 },
                                { label: 'Jueves', value: 4 },
                                { label: 'Viernes', value: 5 },
                                { label: 'Sabado', value: 6 },
                            ]"
                            :classes="{
                                outer: 'mb-4 w-full',
                                label: 'block text-gray-700 mb-1 text-left',
                                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',
                                help: 'text-blue-500 ml-4' 
                            }"
                        />
    
                        <FormKit
                            type="select"
                            v-model="claseModel.profesor_id"
                            name="profesor"
                            label="Profesor:"
                            :value="-1"
                            validation="required"
                            :classes="{
                                outer: 'mb-4 w-full',
                                label: 'block text-gray-700 mb-1 text-left',
                                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                            }"
                            :options=opcionesProfesores
                        />
    
                        <FormKit
                            type="select"
                            name="materia"
                            v-model="claseModel.materia_id"
                            label="Materia:"
                            :value="-1"
                            validation="required"
                            :classes="{
                                outer: 'mb-4 w-full',
                                label: 'block text-gray-700 mb-1 text-left',
                                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                            }"
                            :options="opcionesMaterias"
                        />
    
                        <FormKit
                            type="select"
                            v-model="claseModel.horario_id"
                            name="horario"
                            label="Horario:"
                            :value="-1"
                            validation="required"
                            :classes="{
                                outer: 'mb-4 w-full',
                                label: 'block text-gray-700 mb-1 text-left',
                                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                            }"
                            :options="opcionesHorarios"
                        />
    
                        <FormKit
                            type="select"
                            v-model="claseModel.salon_id"
                            name="salon"
                            label="Salon:"
                            :value="-1"
                            validation="required"
                            :classes="{
                                outer: 'mb-4 w-full',
                                label: 'block text-gray-700 mb-1 text-left',
                                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                            }"
                            :options="opcionesSalones"
                        />
                    </FormKit>

                </div>
                <div class="flex justify-end mt-4">
                    <button
                    class="flex items-center bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 hover:cursor-pointer"
                    type="submit"
                    v-if="!clases.claseSeleccionada"
                    form="formularioClase"
                    @click.prevent="handleAction('agregar', claseModel)"
                    >
                        <component :is="CirclePlus" :size="20" />
                        <span class="ml-2">Agregar</span>
                    </button>
                    <div
                        v-else
                        class="flex items-center gap-2"
                    >
                        <button
                            class="flex items-center bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 hover:cursor-pointer"
                            type="submit"
                            form="formularioClase"
                            @click.prevent="handleAction('eliminar', claseModel)"
    
                        >
                            <component :is="CircleX" :size="20" />
                            <span class="ml-2">Eliminar</span>
                        </button>

                        <button
                            class="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 hover:cursor-pointer"
                            type="submit"
                            form="formularioClase"
                            @click.prevent="handleAction('editar', claseModel)"
                        >
                            <component :is="UserPen" :size="20" />
                            <span class="ml-2">Editar</span>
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


