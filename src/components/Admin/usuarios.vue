<script setup>
    import { User, ArchiveRestore } from 'lucide-vue-next';
    import { ref, reactive, inject } from 'vue'
    import { BreedingRhombusSpinner } from 'epic-spinners'
    import modalUsuario from './modalUsuario.vue';
    import { useHistoricoStore } from '../../stores/historico'
    

    const mostrarSpiner=ref(false)
    const historicoStore = useHistoricoStore()
    const toast = inject('toast')

    const modal = reactive({
        mostrar: false,
        animar:false
    })

    const mostrarModal = () =>{
        modal.mostrar = true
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

    const handleArchivar = async() =>{
        if(confirm('¿Estás seguro de que deseas archivar los registros?\n Recuerda recargar la pagina despues de realizar esta acción')){
            mostrarSpiner.value = !mostrarSpiner.value
            await historicoStore.archivarRegistros()
            setTimeout(() =>{
                mostrarSpiner.value = !mostrarSpiner.value
            },1000)
             toast.open({
                message: 'Registros Archivados',
                type: 'success'
            })
        }
       
        
    }


;
</script>

<template>
    <modalUsuario
        v-if="modal.mostrar"
        @ocultar-modal="ocultarModal"
        :modal="modal"
    />

    <div class="shadow bg-white rounded-xl p-3 mb-5 w-full flex space-x-5">
        <div class="flex-col">
            <div class="mb-3 ml-2">
                <span class="text-gray-500">Usuarios</span>
            </div>
            <div class="text-white">
                <button 
                    class="flex items-center space-x-2 bg-green-400 rounded-md p-2 text-white hover:cursor-pointer hover:bg-green-500 transition duration-300 h-10"
                    @click="mostrarModal"
                >
                    <component
                        :is="User"
                    />
                    <span>Crear usuario</span>
                </button>
            </div>
        </div>
            
        <div>
            <div class="mb-3 ml-1">
                <span class="text-gray-500">Archivar Registros</span>
            </div>
            <div class="text-white flex space-x-5">
                <button 
                    class="flex items-center space-x-2 bg-blue-400 rounded-md p-2 text-white hover:cursor-pointer hover:bg-blue-500 transition duration-300 h-10"
                    @click="handleArchivar"
                >
                    <component
                        :is="ArchiveRestore"
                    />
                    <span>Archivar</span>
                </button>
                <div class="flex" v-if="mostrarSpiner">
                    <BreedingRhombusSpinner
                        
                        :animation-duration="2000"
                        :size="30"
                        color="#ff1d5e"
    
                    />
                    <span class="text-[#ff1d5e] ml-3">Archivando...</span>
                </div>
            </div>
        </div>
    </div>
</template>