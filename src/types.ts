/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Scene {
  id: number;
  audioId?: number; // Optional custom audio file ID to play. If not present, defaults to id.
  audioStart?: number; // Optional start time in seconds
  audioEnd?: number; // Optional end time in seconds
  title: string;
  subTitle: string;
  duration?: number; // Estimated duration in seconds
  description: string;
  keyPoints: string[];
}

export interface TimelineMarker {
  sceneId: number;
  startTime: number; // in seconds
}

export interface AppConfig {
  markers: TimelineMarker[];
  loopAudio: boolean;
  autoplay: boolean;
  language: 'fa' | 'en';
}
