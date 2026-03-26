import { Routes } from '@angular/router';
import { WebPortfolio } from './components/pages/web-portfolio/web-portfolio';
import { DesignPortfolio } from './components/pages/design-portfolio/design-portfolio';
import { Home } from './components/pages/home/home';

export const routes: Routes = [
    { path: '', component: Home },

    { path: 'web-fejlesztes', component: WebPortfolio },
    { path: 'design-munkak', component: DesignPortfolio },
    { path: '**', redirectTo: '' } // Ha rossz URL-t írnak, vigyen a főoldalra
];
