<script setup>
    import { useSalonesStore } from '../../stores/salones'
    import { reactive, ref, watch } from 'vue'
    import { CircleX, UserPen, CirclePlus, User  } from 'lucide-vue-next'
    import { getNode } from '@formkit/core'

    const salonesStore = useSalonesStore()
    const formularioSalones = ref(null)

    const salon = reactive({
        id: null,
        nombre: ''
    })

    watch(() => salonesStore.salonSeleccionado, (nuevo)=>{
        if(nuevo){
            salon.id = nuevo.id,
            salon.nombre = nuevo.nombre
        }
    })

    const limpiarFormulario = ()=>{
        const node = getNode('formularioSalones')
        if(node) node.reset()
        Object.assign(salon,{ id:null, nombre:''})
    }

    const handleAction = async(accion) =>{
        const data = {...salon}
        switch (accion) {
            case 'buscar':
                const salonModel = await salonesStore.salonById(data.id)
                Object.assign(salon,{id: salonModel.id, nombre: salonModel.nombre})
                break;
            case 'limpiar':
                limpiarFormulario()
                break;
            case 'eliminar':
                if(confirm('¿Eliminar salón?')){
                    await salonesStore.deleteSalon(data.id)
                    limpiarFormulario()
                }
                break;
            case 'editar':
                await salonesStore.editSalon(data)
                limpiarFormulario()
                break;
            case 'agregar':
                await salonesStore.createSalon(data)
                limpiarFormulario()
                break;
        
            default:
                break;
        }
    }

;
</script>

<template>
    <div class="shadow-xl px-5 py-5 mt-5 bg-white rounded-2xl">
        <div class="text-center mt-6">
            <h2 class="text-2xl text-orange-500 font-semibold"> Control Salones</h2>
        </div>

        <FormKit
            type="form"
            id="formularioSalones"
            :actions="false"
            :incomplete-messages="'Todos los campos son obligatorios'"
            :classes="{
                messages:'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
            }"
        >

        <div class="flex space-x-5 items-center">
            <FormKit
                type="number"
                name="id"
                v-model="salon.id"
                label="Id:"
                placeholder="Ingresa id del salón"
                help="*Id autoincremental, no obligatorio para la creación"
                :classes="{
                    outer:'mb-4 w-1/2',
                    label: 'block text-gray-700 mb-1',
                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                    messages:'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',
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

        <FormKit
            type="text"
            label="Salón:"
            name="nombre"
            placeholder="Ingresa el salón"
            validation="required"
            :validation-messages="{
                required: 'El salón es obligatorio'
            }"
            v-model="salon.nombre"
            :classes="{
                outer: 'mb-4 w-1/2',
                label: 'block text-gray-700 mb-1',
                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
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
                class="w-1/3 flex bg-blue-600 rounded hover:cursor-pointer hover:bg-blue-700 py-2 items-center justify-center"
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