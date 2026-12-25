import { Pipe, PipeTransform } from '@angular/core';

/** "3:05" for 185 seconds, as players show it. */
@Pipe({ name: 'length' })
export class LengthPipe implements PipeTransform {
  transform(value: number | undefined): string {
    return value === undefined ? '' : writeLength(value);
  }
}

function writeLength(seconds: number): string {
  const all = Math.round(seconds);
  const [hours, minutes, rest] = [
    Math.floor(all / 3600),
    Math.floor(all / 60) % 60,
    all % 60,
  ];
  const digits = (part: number) => String(part).padStart(2, '0');
  return hours
    ? `${hours}:${digits(minutes)}:${digits(rest)}`
    : `${minutes}:${digits(rest)}`;
}
