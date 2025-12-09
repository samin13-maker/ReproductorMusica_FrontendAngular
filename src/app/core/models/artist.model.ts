export interface Artist {
    id: string;
    name: string;
    images: SpotifyImage[];
    genres?: string[];
    popularity?: number;
    uri: string;
}

export interface SpotifyImage {
    url: string;
    height: number;
    width: number;
}