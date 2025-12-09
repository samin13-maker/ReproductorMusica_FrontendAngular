import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, map, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {
  private clientId = '92687d4c29d24745abfd9ecb361ea67b';
  private clientSecret = '74313af9193f4386815ae393d0563b8a';
  
  private authUrl = 'https://accounts.spotify.com/api/token';
  private apiUrl = 'https://api.spotify.com/v1';

  
  private currentTrackSubject = new BehaviorSubject<any>(null);
  currentTrack$ = this.currentTrackSubject.asObservable();

  private playlistSubject = new BehaviorSubject<any[]>([]);
  playlist$ = this.playlistSubject.asObservable();

  public currentIndex: number = 0;

  constructor(private http: HttpClient) {}

  private getToken(): Observable<string> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'Basic ' + btoa(this.clientId + ':' + this.clientSecret)
    });
    const body = new URLSearchParams();
    body.set('grant_type', 'client_credentials');
    return this.http.post<any>(this.authUrl, body.toString(), { headers }).pipe(map(d => d.access_token));
  }

  getQuery(query: string): Observable<any> {
    return this.getToken().pipe(
      switchMap(token => {
        const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });
        return this.http.get(`${this.apiUrl}/${query}`, { headers });
      })
    );
  }

  searchData(term: string) { return this.getQuery(`search?q=${term}&type=track,album,artist&limit=6`); }
  getArtist(id: string) { return this.getQuery(`artists/${id}`); }
  getArtistAlbums(id: string) { return this.getQuery(`artists/${id}/albums?include_groups=album,single`).pipe(map((d:any)=>d.items)); }
  getAlbum(id: string) { return this.getQuery(`albums/${id}`); }
  getAlbumTracks(id: string) { return this.getQuery(`albums/${id}/tracks`).pipe(map((d:any)=>d.items)); }
  getNewReleases() { return this.getQuery('browse/new-releases?limit=5').pipe(map((d:any)=>d.albums.items)); }

  setPlaylist(tracks: any[], startIndex: number = 0) {
    this.playlistSubject.next(tracks);
  
    this.currentIndex = startIndex;
    this.playCurrent();
  }

  playCurrent() {
    const list = this.playlistSubject.value;
    if (list.length === 0) return;

    const track = list[this.currentIndex];
    if (!track.preview_url) {
       track.preview_url = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'; 
    }
    this.currentTrackSubject.next(track);
  }

  nextTrack() {
    const list = this.playlistSubject.value;
    if (list.length > 0) {
      this.currentIndex = (this.currentIndex + 1) % list.length;
      this.playCurrent();
    }
  }

  prevTrack() {
    const list = this.playlistSubject.value;
    if (list.length > 0) {
      this.currentIndex = (this.currentIndex - 1 + list.length) % list.length;
      this.playCurrent();
    }
  }

  getTopArtists() {
    return this.getQuery(`search?q=genre:pop&type=artist&limit=12`)
      .pipe(map((data: any) => data.artists.items));
  }
}