import { Component, inject } from '@angular/core';
import { MemberService } from '../../../core/services/member-service';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { Photo } from '../../../types/member';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-member-photo',
  imports: [AsyncPipe],
  templateUrl: './member-photo.html',
  styleUrl: './member-photo.css',
})
export class MemberPhoto {
  private memberService = inject(MemberService);
  private route = inject(ActivatedRoute);
  protected photos$ = this.getPhotos();

  private getPhotos(): Observable<Photo[]> | undefined {
    const memberId = this.route.parent?.snapshot.paramMap.get('id');
    return memberId ? this.memberService.getMemberPhotos(memberId) : undefined;
  }

  get photoMocks() {
    return Array.from({ length: 20 }, (_, i) => ({
      url: '/imgs/user.png',
    }));
  }
}
