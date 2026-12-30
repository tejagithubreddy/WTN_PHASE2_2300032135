import {bootstrapApplication} from '@angular/platform-browser'
import {provideAnimations} from '@angular/platform-browser/animations'
import {provideHttpClient} from '@angular/common/http'
import {provideRouter} from '@angular/router'
import {AppComponent,routes} from './app/app.component'

bootstrapApplication(AppComponent,{providers:[provideAnimations(),provideHttpClient(),provideRouter(routes)]}).catch(console.error)
