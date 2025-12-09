export interface TrackModel {
    id: string;
    name: string;
    preview_url: string;
    artists: any[];
    album?: any;
    duration_ms: number;
    uri: string;
}