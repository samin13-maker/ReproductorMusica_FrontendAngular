import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { SpotifyService } from '../../../infrastructure/services/spotify.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent implements OnInit {
  
  artistas: any[] = [];
  albumes: any[] = [];
  loading: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private spotify: SpotifyService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const termino = params['term'];
      if(termino) {
        this.buscarData(termino);
      }
    });
  }

  buscarData(termino: string) {
    this.loading = true;
    this.spotify.searchData(termino).subscribe((data: any) => {
      this.artistas = data.artists.items;
      this.albumes = data.albums.items;
      this.loading = false;
    });
  }

  verArtista(item: any) {
    this.router.navigate(['/artist', item.id]);
  }

  verAlbum(item: any) {
    this.router.navigate(['/album', item.id]); 
  }
}