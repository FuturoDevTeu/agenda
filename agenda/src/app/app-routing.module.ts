import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './page/home/home.component';
import { CommitmentsComponent } from './page/commitments/commitments.component';

const routes: Routes = [
  {path: "", component: HomeComponent},
  {path: "compromisso/:id", component: CommitmentsComponent}
]

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
