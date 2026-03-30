import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Products } from './components/products/products';
import { Courses } from './components/courses/courses';
import { Orders } from './components/orders/orders';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
    {path:'',redirectTo: 'home',pathMatch:'full'},
    {path:'home',component: Home},
    {path:'products',component:Products},
    {path:'courses',component:Courses},
    {path:'orders',component:Orders},
    {path:'**',component:NotFound}


];
