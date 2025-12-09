import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { SpotifyService } from '../../../infrastructure/services/spotify.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-album',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './album.component.html',
  styleUrls: ['./album.component.scss']
})
export class AlbumComponent implements OnInit {
  album: any = null;
  tracks: any[] = [];
  loading: boolean = true;
  error: boolean = false;

  constructor(
    private route: ActivatedRoute, 
    private spotify: SpotifyService,
    private cd: ChangeDetectorRef 
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.loading = true;
      this.error = false;
      this.cd.detectChanges(); 

      forkJoin({
        albumData: this.spotify.getAlbum(id),
        tracksData: this.spotify.getAlbumTracks(id)
      }).subscribe({
        next: (resp: any) => {
          this.album = resp.albumData;
          this.tracks = resp.tracksData;
          this.loading = false;
          
          console.log('¡Datos listos para mostrar!'); 
          this.cd.detectChanges(); 
        },
        error: (err) => {
          console.error('Error:', err);
          this.loading = false;
          this.error = true;
          this.cd.detectChanges();
        }
      });
    });
  }

  playSong(track: any, index: number) {
    const tracksWithImages = this.tracks.map(t => ({...t, album: this.album}));
    this.spotify.setPlaylist(tracksWithImages, index);
  }

  playAlbum() {
    if(this.tracks.length > 0) {
       this.playSong(this.tracks[0], 0);
    }
  }


}