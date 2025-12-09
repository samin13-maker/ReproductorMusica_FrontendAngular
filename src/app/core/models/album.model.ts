import { Artist, SpotifyImage } from './artist.model';

export interface Album {
    id: string;
    name: string;
    images: SpotifyImage[];
    release_date: string;
    total_tracks: number;
    artists: Artist[];
    uri: string;
}