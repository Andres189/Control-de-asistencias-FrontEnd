<script setup>
import { useProfesoresStore } from '../../stores/profesores'
import { ref, watch, reactive, inject } from 'vue';
import { CircleX, UserPen, CirclePlus  } from 'lucide-vue-next'
import { getNode } from '@formkit/core'

const profesor = useProfesoresStore()
const toast = inject('toast')
const formularioProfesor = ref(null)

const profesorControl = reactive({
    id: null,
    nombre: '',
    paterno: '',
    materno: ''
})

watch( () => profesor.profesorSeleccionado,(nuevo) =>{
    if(nuevo){
        profesorControl.id = nuevo.id,
        profesorControl.nombre = nuevo.nombre,
        profesorControl.paterno = nuevo.paterno
        profesorControl.materno = nuevo.materno
    }
},
    { immediate: true}
)

const limpiarFormulario = ()=> {
    const node = getNode('formularioProfesor')
    if(node) node.reset()
    Object.assign(profesorControl,{id:null, nombre:'',paterno:'',materno:''})
}

const handleAction = async(accion) =>{
    const data = {... profesorControl}
    switch (accion) {
        case 'buscar':
            try {
                if(!data.id){
                    toast.open({
                        message: 'Ingresa un ID válido',
                        type: 'error'
                    })
                    return
                }
                const profesorModel = await profesor.profesorById(data.id)

                Object.assign(profesorControl,{
                    nombre: profesorModel.nombre,
                    paterno: profesorModel.paterno,
                    materno: profesorModel.materno
                })
            } catch (error) {
                console.log(error)
                toast.open({
                    message: error.response.data?.msg || 'Error al buscar profesor',
                    type: 'error'
                })
            }
            break;
        case 'limpiar':

            limpiarFormulario()
            
            break;
        case 'eliminar':
            if(confirm('¿Eliminar profesor?')){
                data.id = parseInt(data.id,10)
                await profesor.deleteProfesor(data.id)
                limpiarFormulario()
            }
            break;
        case 'editar':
            await profesor.editarProfesor(data)
            limpiarFormulario()
            break;
        case 'agregar':
            await profesor.createProfesor(data)
            limpiarFormulario()
            break;
        default:
            break;
    }
}
;
</script>

<template>
    <div class=" shadow-xl px-5 py-5 mt-5 bg-white rounded-2xl">
        <div class="mt-6 text-center">
            <h2 class="text-2xl text-orange-500 font-semibold">Control Profesores</h2>
        </div>

        <div>
            <FormKit
                type="form"
                id="formularioProfesor"
                :actions="false"
                :incomplete-message="'Todos los campos son obligatorios'"
                :classes="{
                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                }"
            >
                <div class="flex space-x-5 items-center">
                    <FormKit
                        type="number"
                        v-model="profesorControl.id"
                        name="id"
                        label="Id:"
                        placeholder="Ingresa id del profesor"
                        validation="required"
                        :validation-messages="{
                            required: 'El id es obligatorio'
                        }"
                        :classes="{
                            outer: 'mb-4 w-1/2',
                            label: 'block text-gray-700 mb-1',
                            input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                            messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                        }"
                    />
                    <div class="flex space-x-5">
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

                <FormKit
                    type="text"
                    v-model="profesorControl.nombre"
                    name="nombre"
                    label="Nombre:"
                    placeholder="Ingresa el nombre del profesor"
                    validation="required|length:1"
                    :validation-messages="{
                        required: 'El nombre del profesor es obligatorio',
                        length: 'Debe tener al menos 3 caracteres'
                    }"
                    :classes="{
                        outer: 'mb-4 w-2/3',
                        label: 'block text-gray-700 mb-1',
                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',
                         
                    }"
                />

                <FormKit
                    type="text"
                    v-model="profesorControl.paterno"
                    name="paterno"
                    label="Apellido paterno:"
                    placeholder="Ingresa el apellido paterno del profesor"
                    validation="required|length:1"
                    :validation-messages="{
                        required: 'El nombre del profesor es obligatorio',
                        length: 'Debe tener al menos 3 caracteres'
                    }"
                    :classes="{
                        outer: 'mb-4 w-2/3',
                        label: 'block text-gray-700 mb-1',
                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',
                         
                    }"
                />

                <FormKit
                    type="text"
                    v-model="profesorControl.materno"
                    name="materno"
                    label="Apellido materno:"
                    placeholder="Ingresa el apellido materno del profesor"
                    validation="required|length:1"
                    :validation-messages="{
                        required: 'El nombre del profesor es obligatorio',
                        length: 'Debe tener al menos 3 caracteres'
                    }"
                    :classes="{
                        outer: 'mb-4 w-2/3',
                        label: 'block text-gray-700 mb-1',
                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',
                         
                    }"
                />
                <div class=" flex mt-10 text-white text-xl space-x-10">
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
        
    </div>
</template>
