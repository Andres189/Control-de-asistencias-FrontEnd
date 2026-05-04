import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import AuthLayout from '../layouts/AuthLayout.vue'

import { useAuthStore } from '../stores/auth'
import AuthAPI from '../api/AuthAPI'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      meta: { requiresAuth: true},
      children:[
        {
          path: '',
          name: 'Inicio',
          component: () => import('../views/Dashboard/InicioView.vue')
        },
        {
          path: '/profesor',
          name : 'profesor',
          component: () => import('../views/Profesores/profesoresView.vue')
        },
        {
          path: '/materia',
          name: 'materia',
          component: () => import('../views/Materias/MateriasView.vue')
        },
        {
          path: '/horario',
          name: 'horario',
          component: () => import('../views/Horarios/HorariosView.vue')
        },
        {
          path: '/salon',
          name: 'salon',
          component: () => import('../views/Salones/SalonesView.vue')
        },
        {
          path: '/clase',
          name: 'clase',
          component: () => import('../views/Clases/ClasesView.vue')
        },
        {
          path: '/registro',
          name: 'registro',
          component: () => import('../views/Registros/RegistrosView.vue')
        },
        {
          path: '/apartado',
          name: 'apartado',
          component: () => import('../views/Apartados/apartadosView.vue')
        },
        {
          path: '/historico',
          name: 'historico',
          component: () => import('../views/Historico/historicoView.vue')
        },
        {
          path: '/administracion',
          name: 'admin',
          component: () => import('../views/Admin/administracionView.vue')
        }
      ]
    },
    {
      path: '/login',
      component: AuthLayout,
      children:[
        {
          path:'',
          name: 'login',
          component: () => import('../views/Auth/LoginView.vue')
        }
      ]
    }
  ],
})

router.beforeEach(async (to, from, next) =>{
  const auth = useAuthStore()

  //Si ya esta autenticado
  if(auth.isAuth()){
    return next()
  }
  //Si la ruta no require autenticación
  if(!to.meta.requiresAuth){
    return next()
  }

  //Obtiene el usario desde el backend
  try {
    const { data } = await AuthAPI.getUsuario()
    auth.setUsuario(data)
    next()
  } catch (error) {
    next({name: 'login'})
  }


})

export default router
