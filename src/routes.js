import {createWebHistory,createRouter} from "vue-router"
import Home from "./pages/Home.vue"
import Contact from "./pages/Contact.vue"
import Shop from "./pages/Shop.vue"
import Login from "./pages/Login.vue"




const routes = [
    {path:'/',component: Home},
    {path:'/contact',component: Contact},
    {path:'/shop',component: Shop},
    {path:'/login',component: Login},
  
   
]

export const router = createRouter(
    {history:createWebHistory(),
        routes,
    }
)