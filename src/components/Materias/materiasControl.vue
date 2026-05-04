<script setup>
    import { CircleX, UserPen, CirclePlus  } from 'lucide-vue-next'
    import { reactive, ref, watch } from 'vue'
    import { getNode } from '@formkit/core'
    import { useMateriasStore } from '../../stores/materias'

    const materia = useMateriasStore()
    const formularioMateria = ref(null)

    const materiaControl = reactive({
        id: '',
        nombre: '',
        inscritos: null,
        modalidad:''
    })

    watch(() => materia.materiaSeleccionada,(nuevo) =>{
        if(nuevo){
            materiaControl.id = nuevo.id,
            materiaControl.nombre = nuevo.nombre,
            materiaControl.inscritos = nuevo.alumnos_inscritos,
            materiaControl.modalidad = nuevo.modalidad
        }
    })

    const limpiarFormulario = () =>{
        const node = getNode('formularioMateria')
        if(node) node.reset()
        Object.assign(materiaControl,{id: '', nombre: '', inscritos: null, modalidad: ''})
    }

    const handleAction= async(accion) =>{
        const data = {...materiaControl}

        try {
            
            switch(accion){
                case 'buscar':
    
                    const materiaModel = await materia.materiaById(data.id)
                    Object.assign(materiaControl,{
                        id: materiaModel.id,
                        nombre: materiaModel.nombre,
                        inscritos: materiaModel.alumnos_inscritos,
                        modalidad: materiaModel.modalidad
                    })
    
                    break;
                case 'limpiar':
    
                    limpiarFormulario()
                    break;
    
                case 'agregar':
                    
                    await materia.createMateria(data)
                    limpiarFormulario()
                    break;
    
                case 'eliminar':
                    if(confirm('¿Eliminar materia?')){
                        await materia.deleteMateria(data.id)
                        limpiarFormulario()
                    }
                    break;
    
                case 'editar':
                    
                    await materia.editMateria(data)
                    limpiarFormulario()
                    break;
            }
        } catch (error) {
            console.log(error)
            toast.open({
                message: 'Error del sistema',
                type: 'error'
            })
        }
    }

;
</script>

<template>
    <div class=" shadow-xl px-5 py-5 mt-5 bg-white rounded-2xl">
        <div class="mt-6 text-center">
            <h2 class="text-2xl text-orange-500 font-semibold">Control Materias</h2>
        </div>

        <FormKit
            type="form"
            id="formularioMateria"
            :actions="false"
            :incomplete-message="'Todos los campos son obligatorios'"
            :classes="{
                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
            }"
        >

        <div class="flex space-x-5 items-center">
            <FormKit
                type="text"
                name="id"
                label="Id:"
                placeholder="Ingresa el id de la materia"
                v-model="materiaControl.id"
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

        <FormKit
            type="text"
            label="Materia:"
            name="nombre"
            placeholder="Ingresa la materia"
            v-model="materiaControl.nombre"
            validation="required"
            :validation-messages="{
                required:'Campo materia no puede estar vacio'
            }"
            :classes="{
                outer: 'mb-4 w-2/3',
                label: 'block text-gray-700 mb-1',
                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',             
            }"
        />

        <FormKit
            type="number"
            name="alumnos_inscritos"
            label="Alumnos:"
            placeholder="Ingresa el numero de alumnos inscritos"
            v-model="materiaControl.inscritos"
            validation="required"
            :validation-messages="{
                required: 'El campo alumnos inscritos es obligatorio'
            }"
            :classes="{
                outer: 'mb-4 w-2/3',
                label: 'block text-gray-700 mb-1',
                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',             
            }"
        />

        <FormKit
            type="select"
            label="Modalidad"
            name="modalidad"
            v-model="materiaControl.modalidad"
            validation="required"
            :validation-messages="{
                required:'El campo modalidad es obligatorio'
            }"
            :options="[
                { label: '--Selecciona modalidad--', value: '', attrs: { disabled: true} },
                { label: 'Clasica', value: 'CLASICA' },
                { label: 'UNAM', value: 'unam' }
            ]"
            :classes="{
                outer: 'mb-4 w-2/3',
                label: 'block text-gray-700 mb-1',
                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',             
            }"
        />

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