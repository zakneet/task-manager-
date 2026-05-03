import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { HighlightDirective } from './directives/highlight.directive';

@NgModule({
  declarations: [
    LayoutComponent,
    NotFoundComponent,
    HighlightDirective
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    LayoutComponent,
    NotFoundComponent,
    HighlightDirective
  ]
})
export class SharedModule {}
