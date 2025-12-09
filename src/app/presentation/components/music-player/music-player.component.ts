import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpotifyService } from '../../../infrastructure/services/spotify.service';

@Component({
  selector: 'app-music-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './music-player.component.html',
  styleUrls: ['./music-player.component.scss']
})
export class MusicPlayerComponent implements OnInit {
  currentTrack: any = null;
  isPlaying: boolean = false;
  progress: number = 0;
  
  currentTimeStr: string = '0:00';
  totalTimeStr: string = '0:00'; 
  
  @ViewChild('audioPlayer') audioPlayerRef!: ElementRef<HTMLAudioElement>;

  constructor(private spotify: SpotifyService) {}

  ngOnInit() {
    this.spotify.currentTrack$.subscribe(track => {
      if (track) {
        this.currentTrack = track;
        setTimeout(() => this.playAudio(), 100);
      }
    });
  }

  playAudio() {
    const player = this.audioPlayerRef.nativeElement;
    player.load();
    player.play().catch(() => {});
    this.isPlaying = true;
  }

  togglePlay() {
    const player = this.audioPlayerRef.nativeElement;
    if (player.paused) { player.play(); this.isPlaying = true; } 
    else { player.pause(); this.isPlaying = false; }
  }

  next() { this.spotify.nextTrack(); }
  prev() { this.spotify.prevTrack(); }

  updateProgress() {
    const player = this.audioPlayerRef.nativeElement;
    if (player.duration) {
      this.progress = (player.currentTime / player.duration) * 100;
      this.currentTimeStr = this.formatTime(player.currentTime);
      this.totalTimeStr = this.formatTime(player.duration); 
    }
    if (player.ended) this.next(); 
  }

  seek(event: any) {
    const player = this.audioPlayerRef.nativeElement;
    const duration = player.duration || 0;
    player.currentTime = (event.target.value / 100) * duration;
  }

  formatTime(seconds: number): string {
    if(isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' + secs : secs}`;
  }
}