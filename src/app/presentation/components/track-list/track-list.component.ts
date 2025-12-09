import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpotifyService } from '../../../infrastructure/services/spotify.service';

@Component({
  selector: 'app-track-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './track-list.component.html',
  styleUrl: './track-list.component.scss'      
})
export class TrackListComponent {
  @Input() tracks: any[] = [];
  
  constructor(private spotify: SpotifyService) {}

  playList(index: number) {
    this.spotify.setPlaylist(this.tracks, index);
  }
}