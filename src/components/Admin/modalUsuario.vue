<script setup>
    import { X, Save } from 'lucide-vue-next'
    import { reactive,inject } from 'vue';
    import { useUsuariosStore } from '../../stores/usuarios';

    const emit = defineEmits(['ocultar-modal'])
    const props = defineProps({
        modal: {
            type: Object
        }
    })
    const toast = inject('toast')
    const usuariosStore = useUsuariosStore()

    const usuarioModel = reactive({
        usuario: '',
        password: '',
        password_confirm:'',
        rol: ''
    })

    const handleAction = async(usuario)=>{
        
        if(usuario.usuario.trim() === '' ||usuario.password.trim() === ''|| usuario.rol.trim() === ''){
            return toast.open({
                message: 'Todos los campos son obligatorios',
                type: 'error'
            })
        }

        if(usuario.password !== usuario.password_confirm){
            return toast.open({
                message: 'Las contraseñas no coinciden',
                type: 'error'
            })
        }

        await usuariosStore.crearUsuario(usuario)
        emit('ocultar-modal')
    }
    
;
</script>

<template>
    <div class="fixed inset-0 bg-black/90 z-50">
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
                    Crear Usuario
                </legend>

                <div class="bg-gray-50 rounded-xl shadow-inner p-6 mmb-6 w-full">
                    <FormKit
                        type="submit"
                        :actions="false"
                        :classes="{
                            input: 'w-full'
                        }"
                    >
                        <FormKit
                            type="text"
                            label="Usuario:"
                            v-model="usuarioModel.usuario"
                            placeholder="Nombre del usuario"
                            :classes="{
                                outer: 'mb-4 w-full',
                                label: 'block text-gray-700 mb-1 text-left',
                                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                            }"
                        />

                        <FormKit
                            type="password"
                            v-model="usuarioModel.password"
                            label="Contraseña:"
                            placeholder="Contraseña del usuario"
                            validation="required|length:3"
                            :classes="{
                                outer: 'mb-4 w-full',
                                label: 'block text-gray-700 mb-1 text-left',
                                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                            }"
                            :validation-messages="{
                                required:'El password es obligatorio',
                                length: 'El password es muy corto'
                            }"
                        />

                        <FormKit
                            type="password"
                            v-model="usuarioModel.password_confirm"
                            label="Confirmar Contraseña:"
                            placeholder="Confirmar contraseña"
                            :classes="{
                                outer: 'mb-4 w-full',
                                label: 'block text-gray-700 mb-1 text-left',
                                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                            }"
                            :validation-messages="{
                                required:'El password es obligatorio',
                                confirm: 'Los passwords no son iguales'
                            }"
                        />

                        <div class="">
                            <FormKit
                                type="select"
                                label="Rol:"
                                v-model="usuarioModel.rol"
                                :classes="{
                                    outer: 'mb-4',
                                    label: 'block text-gray-700 mb-1 text-left',
                                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 justify-left'
                                }"
                                :options="[
                                    { value: '', label: '--Selecciona Rol--', attrs:{disabled:true} },
                                    { value: 'ADMIN', label: 'Administrador' },
                                    { value: 'USUARIO', label: 'Usuario' }
                                    
                                ]"
                            />
                            
                        </div>
                        <div class="flex justify-end mt-5">
                            <button 
                                class="flex bg-green-500 p-2 rounded-xl space-x-2 text-white hover:bg-green-600 hover:cursor-pointer transition-colors duration-300"
                                @click="handleAction(usuarioModel)"
                            >
                                <component
                                    :is="Save"
                                />
                                <span>Guardar</span>
                            </button>
                        </div>

                    </FormKit>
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

