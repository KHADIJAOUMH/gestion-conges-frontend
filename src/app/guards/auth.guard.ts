import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expectedRoles = route.data['roles'] as string[]; // rôles attendus pour la route

    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }

    const userRoles = this.authService.getUserRoles(); // roles depuis le token
    // Adapter la comparaison : on ajoute "ROLE_" aux rôles attendus
    const hasRole = expectedRoles.some(role => userRoles.includes('ROLE_' + role));

    if (!hasRole) {
      this.router.navigate(['/forbidden']);
      return false;
    }

    return true;
  }
}

