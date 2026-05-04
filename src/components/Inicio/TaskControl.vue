<script setup>
    import { reactive, computed, ref } from 'vue'
    import { useAuthStore } from '../../stores/auth';
    import { useTareasStore } from '../../stores/tareas';
    import { getNode } from '@formkit/core'
    import { CirclePlus, CircleX, UserPen } from 'lucide-vue-next';
    import { formatFecha } from '../../helpers/formatFecha'
    

    const authStore = useAuthStore()
    const tareaStore = useTareasStore()

    const formularioTarea = ref(null)

    authStore.getUsuarios()

    const tareaModel = reactive({
        id:null,
        tarea:'',
        estado:'',
        usuario_id:-1,
        fecha_fin:'',
        fecha_inicio:'',
        descripcion:''
    })

    const limpiarFormulario =() =>{
        const node = getNode('formularioTarea')
        if(node) node.reset()
        Object.assign(tareaModel,{id:null,tarea:'',estado:'',usuario_id:-1,fecha_fin:'',fecha_inicio:'',descripcion:''})

    }

    const opcionesUsuarios = computed(() =>[
        {label: '--Selecciona Usuario--', value:-1, attrs: {disabled:true}},
        ...authStore.usuarios.map(u=>({
            label :`${u.usuario}`,
            value: u.id
        }))
    ])

    const handleAction=async(action) =>{

        const task={
            tarea:tareaModel.tarea,
            fecha:tareaModel.fecha_inicio,
            usuario:tareaModel.usuario_id,
            descripcion:tareaModel.descripcion
        }

        switch (action) {
            case 'agregar':
                await tareaStore.crearTarea(task)
                limpiarFormulario()
                break;
            case 'editar':
                await tareaStore.editarTarea(tareaModel.id,task)
                limpiarFormulario()
                break;
            case 'eliminar':
            if(confirm('¿Estás seguro de eliminar la tarea?')){
                await tareaStore.eliminarTarea(tareaModel.id)
                limpiarFormulario()
            }
                
                break;
            case 'buscar':
                const taskControl = await tareaStore.obtieneTareaPorId(tareaModel.id)
                const fechaInicio = taskControl.fecha_inicio.slice(0,10)
                Object.assign(tareaModel,{
                    id: taskControl.id,
                    tarea: taskControl.tarea,
                    estado: taskControl.estado,
                    usuario_id: taskControl.usuario.id,
                    fecha_fin: taskControl.fecha_fin,
                    fecha_inicio:taskControl.fecha_inicio.slice(0,10),
                    descripcion: taskControl.descripcion
                })
                break;
            
        }
    }
;
</script>

<template>
    <div class="shadow-xl p-5 mt-5 bg-white rounded-2xl">
        <div class="text-center mt-6">
            <h2 class="text-2xl text-orange-500 font-semibold">
                Tareas Control
            </h2>
        </div>

        <FormKit
            type="form"
            id="formularioTarea"
            :actions="false"
            :classes="{
                message: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
            }"
        >

            <div class="flex space-x-5 items-center">
                <FormKit
                    type="number"
                    name="id"
                    v-model="tareaModel.id"
                    label="Id:"
                    placeholder="Ingresa id de la tarea"
                    help="*Id autoincremental, no obligatio para la creación"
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
                        @click.prevent="limpiarFormulario()"
                    >
                        Limpiar
                    </button>
                </div>
            </div>
            <div>
                <FormKit
                    type="text"
                    label="Tarea:"
                    name="tarea"
                    v-model="tareaModel.tarea"
                    :classes="{
                        outer: 'mb-4 w-2/3',
                        label: 'block text-gray-700 mb-1',
                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-text',
                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                    }"
                />
                
                <FormKit
                    type="date"
                    label="Fecha:"
                    name="fecha"
                    v-model="tareaModel.fecha_inicio"
                    :classes="{
                        outer: 'mb-4 w-2/3',
                        label: 'block text-gray-700 mb-1',
                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:cursor-text',
                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
                    }"
                />

                <FormKit
                    type="select"
                    label="Usuario:"
                    name="Usuario"
                    v-model="tareaModel.usuario_id"
                    :options="opcionesUsuarios"
                    :classes="{
                        outer: 'mb-4 w-2/3',
                        label: 'block text-gray-700 mb-1',
                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',             
                    }"
                />

                <FormKit
                    type="textarea"
                    v-model="tareaModel.descripcion"
                    label="Descripción de la actividad:"
                    placeholder="Ingresa la descripción"
                    :classes="{
                        outer: 'mb-4 w-2/3',
                        label: 'block text-gray-700 mb-1',
                        input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                        messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl',             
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

