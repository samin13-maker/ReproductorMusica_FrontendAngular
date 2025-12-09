import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router'; 
import { SpotifyService } from '../../../infrastructure/services/spotify.service';

@Component({
  selector: 'app-artist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './artist.component.html',
  styleUrls: ['./artist.component.scss']
})
export class ArtistComponent implements OnInit {
  artista: any = {};
  albums: any[] = [];
  loading: boolean = true;

  constructor(
    private router: Router, 
    private route: ActivatedRoute, 
    private spotify: SpotifyService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.loading = true;
      
      this.spotify.getArtist(id).subscribe(artist => this.artista = artist);

      this.spotify.getArtistAlbums(id).subscribe((albums: any) => {
        this.albums = albums;
        this.loading = false;
      });
    });
  }

  irAlAlbum(album: any) {
    this.router.navigate(['/album', album.id]);
  }
}