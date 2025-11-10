import { Routes } from '@angular/router';
import { Ecommerce } from './ecommerce/ecommerce';

export const routes: Routes = [
    { path: "ecommerce", component: Ecommerce},
    { path: "", redirectTo: "ecommerce", pathMatch: "full" },
];
