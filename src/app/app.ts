import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './presentation/components/shared/navbar/navbar.component';
import { MusicPlayerComponent } from './presentation/components/music-player/music-player.component';
import { TrackListComponent } from './presentation/components/track-list/track-list.component';
import { SpotifyService } from './infrastructure/services/spotify.service';
import { forkJoin, catchError, of } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, MusicPlayerComponent, TrackListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit {
  globalTracks: any[] = [];

  constructor(private spotify: SpotifyService) {}

  ngOnInit() {
    this.spotify.playlist$.subscribe(tracks => {
      if (tracks && tracks.length > 0) {
        this.globalTracks = tracks;
      }
    });

    this.cargarSidebar();
  }

  cargarSidebar() {
    this.spotify.getNewReleases().pipe(
      catchError(err => {
        console.error("Fallo Spotify (Sidebar), usando respaldo local");
        this.usarRespaldo(); 
        return of([]);
      })
    ).subscribe((albums: any) => {
      if (albums && albums.length >= 2) {
        forkJoin([
          this.spotify.getAlbumTracks(albums[0].id),
          this.spotify.getAlbumTracks(albums[1].id)
        ]).subscribe({
          next: (resp: any[]) => {
            const lista1 = resp[0].map((t:any) => ({...t, album: albums[0]}));
            const lista2 = resp[1].map((t:any) => ({...t, album: albums[1]}));
            const listaFinal = [...lista1, ...lista2];
            
            this.spotify.setPlaylist(listaFinal, 0); 
          },
          error: () => this.usarRespaldo()
        });
      } else {
        this.usarRespaldo();
      }
    });
  }

  usarRespaldo() {
    const backup = [
      { name: 'Blinding Lights', artists: [{name: 'The Weeknd'}], album: {images: [{url: 'https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36'}]} },
      { name: 'Shape of You', artists: [{name: 'Ed Sheeran'}], album: {images: [{url: 'https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96'}]} },
      { name: 'Levitating', artists: [{name: 'Dua Lipa'}], album: {images: [{url: 'https://i.scdn.co/image/ab67616d0000b273bd26ede1ae69327010d49946'}]} },
      { name: 'Peaches', artists: [{name: 'Justin Bieber'}], album: {images: [{url: 'https://i.scdn.co/image/ab67616d0000b273e6f407c7f3a0ec98845e4431'}]} },
      { name: 'Montero', artists: [{name: 'Lil Nas X'}], album: {images: [{url: 'https://i.scdn.co/image/ab67616d0000b273be82673b5f79d9658adf0d93'}]} },
      { name: 'Stay', artists: [{name: 'Kid Laroi'}], album: {images: [{url: 'https://i.scdn.co/image/ab67616d0000b27341e31d6ea1d493dd77933ee5'}]} },
      { name: 'Good 4 u', artists: [{name: 'Olivia Rodrigo'}], album: {images: [{url: 'https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bf89a259bc'}]} },
      { name: 'Kiss Me More', artists: [{name: 'Doja Cat'}], album: {images: [{url: 'https://i.scdn.co/image/ab67616d0000b27372674e2d27f8723c72b260d0'}]} },
    ];
    this.globalTracks = backup;
  
  }
}