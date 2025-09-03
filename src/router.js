import { createRouter, createWebHistory, createWebHashHistory } from "vue-router";
import DefaultLayout from "./components/Layout/DefaultLayout.vue";
import Dashboard from "./components/Admin/Dashboard.vue";
import Appointments from "./components/Admin/Appointments.vue";
import Medicines from "./components/Admin/Medicines.vue";
import Equipments from "./components/Admin/Equipments.vue";
import Reports from "./components/Admin/Reports.vue";
import POS from "./components/POS/POS.vue";
import Survey from "./components/Pages/Survey.vue";
import Login from "./components/Pages/Login.vue";
import NotFound from "./components/Pages/NotFound.vue";

const routes = [
    {
        path: "/",
        component: DefaultLayout,
        children:[
            {
                path:"/",
                name: "Dashboard",
                component: Dashboard
            },
            {
                path:"/appoinment",
                name: "Appointments",
                component: Appointments
            },
            {
                path:"/medicines",
                name: "Medicines",
                component: Medicines
            },
            {
                path:"/equipment",
                name: "Equipments",
                component: Equipments
            },
            {
                path:"/report",
                name: "Report",
                component: Reports
            },
            {
                path:"/pos",
                name: "POS",
                component: POS
            },
        ]
    },
    {
        path: "/survey",
        name: "Survey",
        component: Survey
    },
    {
        path: "/login",
        name: "Login",
        component: Login
    },
    {
        path: "/:pathMatch(.*)*", 
        name:"not-found", 
        component: NotFound
    },
];

const router = createRouter({
    history: createWebHashHistory(),
    routes
});

export default router;