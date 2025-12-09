import { Routes } from '@angular/router';
import { HomeComponent } from './presentation/pages/home/home.component';
import { SearchComponent } from './presentation/pages/search/search.component';
import { AlbumComponent } from './presentation/pages/album/album.component';
import { ArtistComponent } from './presentation/pages/artist/artist.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'search/:term', component: SearchComponent },
  { path: 'artist/:id', component: ArtistComponent },
  { path: 'album/:id', component: AlbumComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }
];