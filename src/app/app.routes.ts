import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Services } from './pages/services/services';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'مدار | الرئيسية' },
  { path: 'about', component: About, title: 'مدار | من نحن' },
  { path: 'services', component: Services, title: 'مدار | خدماتنا' },
  { path: 'contact', component: Contact, title: 'مدار | تواصل معنا' },
  { path: '**', redirectTo: '' }
];