import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { ListaCitas } from './app/lista-citas/lista-citas';
import { FormularioVisitas } from './app/formulario-visitas/formulario-visitas';

const routes = [
   { path: '', redirectTo: 'formulario', pathMatch: 'full' as const }, 
  { path: 'formulario', component: FormularioVisitas },
  { path: 'citas', component: ListaCitas }
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
});