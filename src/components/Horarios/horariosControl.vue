<script setup>
    import { ref, reactive, watch } from 'vue'
    import { useHorariosStore } from '../../stores/horarios'
    import { formatTime } from '../../helpers/time'
    import { getNode } from '@formkit/core'
    import { CircleX, UserPen, CirclePlus  } from 'lucide-vue-next'

    const horariosStore = useHorariosStore()
    const forularioHorario = ref(null)

    const horario = reactive({
        id: null,
        hora_entrada: '',
        hora_salida: ''
    })

    watch(() => horariosStore.horarioSeleccionado, (nuevo)=>{
        if(nuevo){
            horario.id = nuevo.id
            horario.hora_entrada = formatTime(nuevo.hora_entrada),
            horario.hora_salida = formatTime(nuevo.hora_salida)
        }
    })

    const limpiarFormulario = () =>{
        const node = getNode('formularioHorario')
        if(node) node.reset()
        Object.assign(horario,{ id: null, hora_entrada:'', hora_salida:''})
    }

    const handleAction = async(accion) =>{
        const data = {...horario}
        switch(accion){
            case 'buscar':
                const findById = await horariosStore.horarioById(data.id)
                Object.assign(horario,{id: findById.id, hora_entrada: formatTime(findById.hora_entrada), hora_salida: formatTime(findById.hora_salida)})
                break;
            case 'editar':
                await horariosStore.editHorario(data)
                limpiarFormulario()
                break;
            case 'limpiar':
                limpiarFormulario()
                break;
            case 'agregar':
                await horariosStore.createHorario(data)
                limpiarFormulario()
                break;
            case 'eliminar':
                if(confirm('¿Eliminar horario?')){
                    await horariosStore.deleteHorario(data.id)
                    limpiarFormulario()
                }
                break;     
        }
    }


;
</script>

<template>
    <div class="shadow-xl px-5 py-5 mt-5 bg-white rounded-2xl">
        <div class="text-center mt-6">
            <h2 class="text-2xl text-orange-500 font-semibold">Control Horarios</h2>
        </div>

        <FormKit
            type="form"
            id="formularioHorario"
            :actions="false"
            :incomplete-message="'Todos los campos son obligatorios'"
            :classes="{
                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
            }"
        >

        <div class="flex space-x-5 items-center">
            <FormKit
                type="number"
                name="id"
                v-model="horario.id"
                label="Id:"
                placeholder="Ingresa el id de la materia"
                help="*Id autoincremental, no boligatorio para la creación"
                :classes="{
                    outer: 'mb-4 w-1/2',
                    label: 'block text-gray-700 mb-1',
                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',
                    help: 'text-blue-500 ml-4' 
                }"
            />
            
            <div class="space-x-5">
                <button 
                    class="w-30 bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white font-semibold rounded-lg transition-colors h-10"
                    @click.prevent="handleAction('buscar')"
                >
                    Buscar
                </button>
                <button
                    class="w-30 bg-gray-500 hover:bg-gray-600 hover:cursor-pointer text-white font-semibold rounded-lg transition-colors h-10"
                    @click.prevent="handleAction('limpiar')"
                >
                    Limpiar
                </button>
            </div>
        </div>

        <div class="flex items-center space-x-5">
            <FormKit
                type="time"
                label="Hora Entrada:"
                name="hora_entrada"
                v-model="horario.hora_entrada"
                min="07:00"
                max="21:30"
                :classes="{
                    outer: 'mb-4 w-1/2',
                    label: 'block text-gray-700 mb-1',
                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                }"
            />
        </div>
        <div class="flex items-center space-x-5">
            <FormKit
                type="time"
                label="Hora Salida:"
                name="hora_salida"
                v-model="horario.hora_salida"
                min="07:30"
                max="22:00"
                :classes="{
                    outer: 'mb-4 w-1/2',
                    label: 'block text-gray-700 mb-1',
                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-pointer',
                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                }"
            />
        </div>
        <div class="flex mt-10 text-white text-xl space-x-10">
            <button 
                class="w-1/3 flex bg-red-500 rounded hover:cursor-pointer hover:bg-red-600 py-2 items-center justify-center"
                @click.prevent="handleAction('eliminar')"
            >
                Eliminar
                <component
                    :is="CircleX"
                    :size="30"
                    class="ml-1"
                />
            </button>
            <button 
                class="w-1/3 flex bg-blue-600 hover:bg-blue-700 hover:cursor-pointer rounded hover:cursor-pointe py-2 items-center justify-center"
                @click.prevent="handleAction('editar')"
            >
                Editar
                <component
                    :is="UserPen"
                    :size="30"
                    class="ml-1"
                />
            </button>
            <button 
                class="w-1/3 flex bg-green-500 rounded hover:cursor-pointer hover:bg-green-600 py-2 items-center justify-center"
                @click.prevent="handleAction('agregar')"
            >
                Agregar
                <component
                    :is="CirclePlus"
                    :size="30"
                    class="ml-1"
                />
            </button>
        </div>

        </FormKit>
    </div>
</template>