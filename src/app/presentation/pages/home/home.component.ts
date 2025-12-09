import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  artistasPopulares: any[] = [];
  loading: boolean = false; 

  constructor(private router: Router) {}

  ngOnInit() {
    this.artistasPopulares = [
      { 
        id: '06HL4z0CvFAsei5YN250Rl', 
        name: 'Taylor Swift', 
        images: [{url: 'https://i.scdn.co/image/ab6761610000e5eb5a00969a4698ac9a34071606'}] 
      },
      { 
        id: '1Xyo4u8uXC1ZmMpatF05PJ', 
        name: 'The Weeknd', 
        images: [{url: 'https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb'}] 
      },
      { 
        id: '4q3ewBCX7sLwd24euuV69X', 
        name: 'Bad Bunny', 
        images: [{url: 'https://i.scdn.co/image/ab6761610000e5eb49d694203245f241a1bcaa72'}] 
      },
      { 
        id: '3TVXtAsR1Inumwj472S9r4', 
        name: 'Drake', 
        images: [{url: 'https://i.scdn.co/image/ab6761610000e5eb4293385d324db8558179afd9'}] 
      },
      { 
        id: '6eUKZXaKkcviH0Ku9w2n3V', 
        name: 'Ed Sheeran', 
        images: [{url: 'https://i.scdn.co/image/ab6761610000e5eb12a2ef08d00dd7451a6db19d'}] 
      },
      { 
        id: '1uNFoZAHBGtllmzznpCI3s', 
        name: 'Justin Bieber', 
        images: [{url: 'https://i.scdn.co/image/ab6761610000e5eb8ae7f2aaa9817a704a8bddd9'}] 
      },
      { 
        id: '0du5cEVh5yTK9QJze8zA0C', 
        name: 'Bruno Mars', 
        images: [{url: 'https://i.scdn.co/image/ab6761610000e5eb73b063d81b191c9441235677'}] 
      },
      { 
        id: '7dGJo4pcD2V6oG8kP0tJRR', 
        name: 'Eminem', 
        images: [{url: 'https://i.scdn.co/image/ab6761610000e5eba00b11c129b27a88fc72f36b'}] 
      }
    ];
  }

  verArtista(item: any) {
    this.router.navigate(['/artist', item.id]);
  }
}