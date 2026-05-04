<script setup>
import { FormKit } from '@formkit/vue'
import cover_img from '/login.png'
import brand from '/UNITEC.png'

import { inject } from 'vue'
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import { Eye, EyeOff } from 'lucide-vue-next'
import AuthAPI from '../../api/AuthAPI'
import { useAuthStore } from '../../stores/auth'

const toast = inject('toast')
const router = useRouter()
const showPassword = ref(false)
const auth = useAuthStore()

const handleSubmit = async(dataForm) =>{
    try {
        const { data } = await AuthAPI.login(dataForm)
        router.push({name: 'Inicio'})
    } catch (error) {
        toast.open({
            message: error.response.data.msg,
            type: 'error'
        })
    }
}
;
</script>

<template>
  <div class="w-full h-screen flex overflow-hidden">
    <div class="relative w-1/2 h-full">
        <div
            class="w-full h-full bg-no-repeat bg-center bg-contain bg-gray-50"
            :style="`background-image: url(${cover_img})`"
        ></div>
      
    </div>

    <div class="w-1/2 h-full bg-blue-500 flex items-center justify-center">
      <div class="bg-white shadow-xl rounded-2xl p-10 w-xl max-w-xl h-2/3 ">
        <img class="w-32 mx-auto mb-6" :src="brand" alt="Logo Unitec" />

        <h2 class="text-2xl font-semibold text-center mb-6">Iniciar sesión</h2>
        
        <FormKit
            type="form"
            :actions="false"
            :incomplete-message="'Todos los campos son obligatorios'"
            :classes="{
                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
            }"
            @submit="handleSubmit"
            
        >
            <FormKit
            type="text"
            name="usuario"
            label="Usuario"
            placeholder="Ingresa tu usuario"
            validation="required|length:3"
            :validation-messages="{
                required: 'El nombre de usuario es obligatorio',
                length: 'Debe tener al menos 3 caracteres'
            }"
            :classes="{
                outer: 'mb-4',
                label: 'block text-gray-700 mb-1',
                input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl' 
            }"
            />

            <FormKit
                :type="showPassword ? 'text' : 'password'"
                name="password"
                label="Contraseña"
                placeholder="Ingresa tu contraseña"
                validation="required|length:6"
                :validation-messages="{
                    required: 'La contraseña es obligatoria',
                    length: 'Mínimo 6 caracteres'
                }"
                :classes="{
                    outer: 'mb-4',
                    wrapper: 'relative',
                    label: 'block text-gray-700 mb-1',
                    input: 'w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                    messages: 'text-white text-base mt-2 mx-3 bg-red-400 p-1 text-center font-bold rounded-xl'
                }"
            >
                <template #suffix>
                    <button
                        type="button"
                        @click="showPassword = !showPassword"
                        class=" absolute right-3 top-[38px] text-gray-500 hover:text-gray-700"
                        tabindex="-1"
                    >
                        <component 
                            :is="showPassword ? EyeOff : Eye"
                            class="w-5 h-5"
                        />
                    </button>
                </template>
            </FormKit>
      

        <div class="text-center mt-8 flex flex-col space-y-5">
            <FormKit
                type="submit"
                @submit="handleSubmit"
                :classes="{
                    input: 'w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors' 
                }"
            >
                Entrar
            </FormKit>
            
            
        </div>
        </FormKit>
        <div class="text-center mt-7">
            <RouterLink
                class="text-base text-blue-400 hover:underline transition"
                :to="{name: 'Inicio'}"
            >
                Volver al inicio
            </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
