import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnlacesComponent } from './enlaces/enlaces.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { MenuComponent } from './menu/menu.component';
import { TablaComponent } from './tabla/tabla.component';



@NgModule({
  declarations: [
    EnlacesComponent,
    FooterComponent,
    HeaderComponent,
    MenuComponent,
    TablaComponent
  ],
  imports: [
    CommonModule
  ],
  exports:[
    HeaderComponent,
    FooterComponent,
    MenuComponent,
    TablaComponent,
    EnlacesComponent
  ],
})
export class ComponentsModule { }
