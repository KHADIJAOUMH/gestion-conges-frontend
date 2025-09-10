import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { UsersListComponent } from './users/users-list/users-list.component';
import {CreateTypeCongeComponent} from './type-conges/create-type-conge/create-type-conge.component';
import { DemanderCongeComponent } from './conges/demander-conge/demander-conge.component';
import { ListeDemandesCongeComponent } from './conges/liste-demandes-conge/liste-demandes-conge.component';
import { DashboardUserComponent } from './users/user-details/dashboard-user/dashboard-user.component';
import { ProfileUserComponent } from './users/user-details/profile-user/profile-user.component';
import { DashboardAdminComponent } from './users/user-details/dashboard-admin/dashboard-admin.component';
import { HistoriqueCongesComponent } from './conges/historique-conges/historique-conges.component';
import { UserLeavesComponent } from './conges/user-leaves/user-leaves.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
export const routes: Routes = [
    { path: 'users', component: UsersListComponent, canActivate:[AuthGuard], data:{roles:['ADMIN']}},
    { path: 'login', component: LoginComponent },
    { path: 'typeconge' , component:CreateTypeCongeComponent, canActivate:[AuthGuard], data:{roles:['ADMIN']} },
    { path: 'demander-conge' , component:DemanderCongeComponent, canActivate:[AuthGuard], data:{roles:['EMPLOYEE']} },
    { path: 'liste-demandes-conge' , component:ListeDemandesCongeComponent , canActivate:[AuthGuard], data:{roles:['ADMIN']}},
    { path: 'dashboard-user' , component:DashboardUserComponent, canActivate:[AuthGuard], data:{roles:['EMPLOYEE']} },
    { path: 'profile' , component:ProfileUserComponent, canActivate:[AuthGuard], data:{roles:['EMPLOYEE']} },
    { path: 'dashboard-admin' , component:DashboardAdminComponent,canActivate:[AuthGuard], data:{roles:['ADMIN']} },
    { path: 'historique-conges' , component:HistoriqueCongesComponent, canActivate:[AuthGuard], data:{roles:['EMPLOYEE']}},
    { path: 'users/:id/leaves', component: UserLeavesComponent,canActivate:[AuthGuard], data:{roles:['ADMIN']} },
    { path: 'forbidden', component: ForbiddenComponent },
    
    
    { path: '', redirectTo: '/login', pathMatch: 'full' }
];
