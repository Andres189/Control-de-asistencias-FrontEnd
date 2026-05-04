<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { ArrowLeft, SquareMenu, School, Users, Book, AlarmClock, DoorClosed, BookOpen, NotebookPen, Package, Archive, LogOut, UserCircle, FolderCog } from 'lucide-vue-next'
import { ref } from 'vue'

const showSidebar = ref(false)

const auth = useAuthStore()

const sidebarLinks = [
  {name: 'Inicio',icon: School,route: 'Inicio'},
  {name: 'Profesores',icon: Users,route: 'profesor'},
  {name: 'Materia',icon: Book,route: 'materia'},
  {name: 'Horarios',icon: AlarmClock,route: 'horario'},
  {name: 'Salones',icon: DoorClosed,route: 'salon'},
  {name: 'Clases',icon: BookOpen,route: 'clase'},
  {name: 'Registro',icon: NotebookPen,route: 'registro'},
  {name: 'Prestamos',icon: Package,route: 'apartado'},
  {name: 'Historico',icon: Archive,route: 'historico'},
  ]

;
</script>


<template>
  <div class="flex min-h-screen bg-gray-100">
    <aside 
      :class="showSidebar ? 'w-64' : 'w-25'"
      class="bg-blue-950 shadow-md p-5 pt-8 relative duration-300"
    >
      <component
        :is="ArrowLeft"
        :size="35"
        @click="showSidebar = !showSidebar"
        class="bg-white text-blue-950 rounded-full absolute -right-4 top-9 border border-blue-950 hover:cursor-pointer"
        :class="showSidebar ? 'rotate-0 duration-700' : 'rotate-180 duration-700'"
      />

      <div 
        class="flex items-center h-12 border-b text-white px-2"
      >
        <div 
          class="p-2 rounded flex items-center justify-center"
          v-if="!showSidebar"
        >
          <component
            :is="SquareMenu"
            :size="24"
            class="text-white"
          />
        </div>

          <div
            class="ml-2 font-bold text-lg" 
            v-else
          >
            Opciones
          </div>
      </div>

      <nav
        class="mt-4 space-y2 text-white"
      >

      <div
        v-for="link in sidebarLinks"
        :key="link.name"
        class="flex items-center h-12 px-2"
      >

      <RouterLink
        class="bg-amber-500 hover:bg-amber-600 transition rounded p-2 flex items-center justify-center"
        v-if="!showSidebar"
        :to="{ name: link.route }"
        :title="link.name"
      >
        <component
          :is="link.icon"
          :size="24"
          class="text-white"
        />
      </RouterLink>

      <RouterLink
        class="block py-2 px-1 rounded hover:bg-amber-600 transition w-full"
        v-else
        :to="{name: link.route}"
      >
        {{ link.name }}
      </RouterLink>
      </div>

      <div 
        class="flex items-center h-12 px-2"
        v-if="auth.usuario.rol === 'ADMIN'"
      >

        <RouterLink
          class="bg-amber-500 hover:bg-amber-600 transition rounded p-2 flex items-center justify-center"
          :to="{name: 'admin'}"
          v-if="!showSidebar"
        >
          <component
            :is="FolderCog"
            :size="24"
            class="text-white"
          />
        </RouterLink>

        <RouterLink
          class="block py-2 px-1 rounded hover:bg-amber-600 transition w-full"
          :to="{name: 'admin'}"
          v-else
        >
          Administración
        </RouterLink>

      </div>

      <div class="flex items-center h-12 px-2 my-5">
          <button 
            class="bg-red-500 hover:cursor-pointer hover:bg-red-600 transition rounded p-2 flex items-center justify-center"
            v-show="!showSidebar"
            @click="auth.logout"
          >
            <component
              :is="LogOut"
              :size="24"
              class="text-white"
            />
          </button>

          <button
            class="block py-2 px-1 rounded bg-red-500 hover:cursor-pointer hover:bg-red-600 w-full text-left" 
            v-show="showSidebar"
            @click="auth.logout"
          >
            Cerrar Sesión
          </button>
      </div>

      </nav> 
    </aside>

    <div class="flex-1 flex flex-col">
      <header class="h-16 bg-white shadow flex items-center justify-between px-6">
        <h1 class="text-xl font-semibold">Panel</h1>
        <div class="flex space-x-5">

          <div class="flex items-center space-x-3">
            <component :is="UserCircle" class="text-blue-950" :size="24" />

            <div class="flex flex-col leading-tight">
              <strong class="text-base text-blue-950">{{ auth.usuario.usuario }}</strong>
              <span class="text-sm text-gray-600 lowercase">{{ auth.usuario.rol }}</span>
            </div>
          </div>
          

          <button 
            class="bg-red-500 text-white rounded px-3 py-1 hover:bg-red-600 hover:cursor-pointer flex items-center space-x-1" 
            @click="auth.logout"
          >
            <component :is="LogOut" :size="18" />
            <span class="text-sm">Salir</span>
          </button>

        </div>
      </header>

      <main class="p-6 flex-1 overflow-auto min-h-screen w-full bg-gradient-to-br from-blue-100 via-white to-amber-100">
        <RouterView />
      </main>
    </div>
  </div>
</template>