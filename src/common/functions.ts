import { MEDIUM_SCREEN_VARIABLE_NAME, SMALL_SCREEN_VARIABLE_NAME } from "./constants";

export function soundTrigger(audioFile: string): Promise<void> {
  const audioObject = new Audio();
  const sourceObject = document.createElement("source");
  sourceObject.type = "audio/mpeg";
  sourceObject.src = audioFile;
  audioObject.appendChild(sourceObject);
  audioObject.volume = 0.5;
  return audioObject.play();
}

export function randNumber(max: number): number {
  const min = 1;
  return Math.floor(Math.random() * (max - min + 1) + min);
}

export function getIsSmallScreen(): boolean {
  return window.matchMedia(
    `(max-width: ${getComputedStyle(document.documentElement).getPropertyValue(SMALL_SCREEN_VARIABLE_NAME)})`)
    .matches;
}

export function getIsMediumScreen(): boolean {
  return window.matchMedia(
    `(max-width: ${getComputedStyle(document.documentElement).getPropertyValue(MEDIUM_SCREEN_VARIABLE_NAME)})`)
    .matches;
}

export function iOS() {
  return [
    'iPad Simulator',
    'iPhone Simulator',
    'iPod Simulator',
    'iPad',
    'iPhone',
    'iPod'
  ].includes(navigator.platform)
  // iPad on iOS 13 detection
  || (navigator.userAgent.includes("Mac") && "ontouchend" in document)
}