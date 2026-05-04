<script setup>
    import { useClasesStore } from '../../stores/clases'
    import {useAuthStore } from '../../stores/auth'
    import { formatTime } from '../../helpers/time'
    import { formatDay } from '../../helpers/dia'
    import { ref, computed,reactive } from 'vue';
    import { CirclePlus } from 'lucide-vue-next';
    import Modal from './modal.vue';

    const clasesStore = useClasesStore()
    const authStore = useAuthStore()
    const diaSeleccionado = ref(0)
    const busquedaProfesor = ref('')
    const busquedaMateria = ref('')
    const busquedaHorario = ref('')

    const modal = reactive({
        mostrar: false,
        animar:false
    })

    const mostarModal = (accion, clase) =>{  
        if(accion === 'editar' && clase){
            clasesStore.claseSeleccionada = clase
        } else {
            clasesStore.claseSeleccionada = null
        }

        modal.mostrar= true

        setTimeout(() => {
            modal.animar = true
        }, 300);

    }
    
    const ocultarModal = () =>{
        modal.animar = false

        setTimeout(() => {
            modal.mostrar= false
        }, 300);

    }

    const clasesFiltradas = computed(() => {
        return clasesStore.clases
            .filter(clase => {
                if (diaSeleccionado.value === 0) {
                    return true
                }
                return clase.dia_semana === diaSeleccionado.value
            })
            .filter(clase => {
                if(!busquedaProfesor.value.trim()) return true
                const nombreCompleto = `${clase.profesor.nombre} ${clase.profesor.paterno} ${clase.profesor.materno}` .toLowerCase()
                return nombreCompleto.includes(busquedaProfesor.value.toLowerCase())
            })
            .filter(clase => {
                if(!busquedaMateria.value.trim()) return true
                return clase.materia.nombre.toLowerCase().includes(busquedaMateria.value.toLowerCase())
            })
            .filter(clase => {
                if(!busquedaHorario.value.trim()) return true
                const horario = `${formatTime(clase.horario.hora_entrada)}-${formatTime(clase.horario.hora_salida)}`
                return horario.includes(busquedaHorario.value)
            })
            
    })
;
</script>

<template>
    <Modal
        v-if="modal.mostrar"
        @ocultar-modal="ocultarModal"
        :modal="modal"
    />
    <div class="flex justify-between">
        <div class="grid mb-4">
            <label class="text-orange-500 text-xl font-semibold"> Selecciona día:</label>
            <select 
                class="border border-gray-300 rounded-md p-2"
                v-model="diaSeleccionado"
            >
                <option :value="0">Todo</option>
                <option :value="1">Lunes</option>
                <option :value="2">Martes</option>
                <option :value="3">Miércoles</option>
                <option :value="4">Jueves</option>
                <option :value="5">Viernes</option>
                <option :value="6">Sábado</option>
            </select>
        </div>

        <div class="flex justify-end mb-4 items-center" v-if="authStore.usuario.rol === 'ADMIN'">
            <button 
                class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center hover:cursor-pointer"
                @click="mostarModal('agregar')"
            >
                <component
                    :is="CirclePlus"
                    :size="20"
                    @click="mostarModal"
                />
                <span class="ml-2">Agregar Clase</span>
            </button>
        </div>
    </div>
    <div class="overflow-y-auto max-h-[900px] rounded-md shadow">
        <table class="min-w-full bg-white shadow rounded divide-y divide-gray-200">
            <thead class="bg-blue-950 text-white sticky top-0 z-10">
                <tr>
                    <th class="py-2 px-4 text-left">Día</th>
                    <th class="py-2 px-4 text-left">
                        <div class="flex flex-col-gap-1 items-center">
                            <span>Profesor</span>
                            <input
                                type="text"
                                v-model="busquedaProfesor"
                                placeholder="Buscar por profesor"
                                class="p-1 border border-gray-300 rounded-md w-full max-w-xs ml-3"
                            />
                        </div>
                    </th>
                    <th class="py-2 px-4 text-left">
                        <div class="flex flex-col-gap-1 items-center">
                            <span>Materia</span>
                            <input
                                type="text"
                                v-model="busquedaMateria"
                                placeholder="Buscar por materia"
                                class="p-1 border border-gray-300 rounded-md w-full max-w-xs ml-3"
                            />
                        </div>
                    </th>
                    <th class="py-2 px-4 text-left">Inscritos</th>
                    <th class="py-2 px-4 text-left">Modalidad</th>
                    <th class="py-2 text-left">
                        <div class="flex flex-col-gap-1 items-center">
                            <span>Horario</span>
                            <input
                                type="text"
                                v-model="busquedaHorario"
                                placeholder="Buscar por horario"
                                class="p-1 border border-gray-300 rounded-md w-40 max-w-xs ml-3"
                            />
                        </div>
                    </th>
                    <th class="py-2 px-4 text-left">Salon</th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="clase in clasesFiltradas"
                    :key="clase.id"
                    class="border-b hover:bg-blue-100 hover:cursor-pointer"
                    @click="mostarModal('editar', clase)"
                >
                    <td class="py-2 px-4">{{ formatDay(clase.dia_semana) }}</td>
                    <td class="py-2 px-4">{{ clase.profesor.nombre + ' ' + clase.profesor.paterno + ' ' + clase.profesor.materno }}</td>
                    <td class="py-2 px-4">{{ clase.materia.nombre }}</td>
                    <td class="py-2 px-4">{{ clase.materia.alumnos_inscritos }}</td>
                    <td class="py-2 px-4">{{ clase.materia.modalidad }}</td>
                    <td class="py-2 px-4">{{ formatTime(clase.horario.hora_entrada) + '-' + formatTime(clase.horario.hora_salida)}}</td>
                    <td class="py-2 px-4">{{ clase.salon.nombre }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    
</template>
