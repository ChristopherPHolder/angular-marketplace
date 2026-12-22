import { Component, input } from '@angular/core';
import {
  HeroesAction,
  HeroesHeading,
  HeroesTurns,
} from '@marketplace/blocks/heroes/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { Icon } from '@marketplace/design-system/icon';
import { Video } from '@marketplace/design-system/video';
import { VideoHeroOptions } from '../video-hero-options';

/** Large words take turns beside a round window with the video in it. */
@Component({
  selector: 'blocks-video-hero-loop-with-text',
  imports: [HeroesAction, HeroesHeading, HeroesTurns, Icon, TextPipe, Video],
  templateUrl: './video-hero-loop-with-text.html',
  styleUrl: './video-hero-loop-with-text.scss',
})
export class VideoHeroLoopWithText {
  readonly options = input.required<VideoHeroOptions>();
  readonly pictures = input.required<readonly Picture[]>();
}
