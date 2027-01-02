/*
 * The sea in one photo moves: no video, and nothing to download but this. All
 * places are shares of the photo, from its top left corner.
 */

export const CORNERS = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0., 1.); }`;

export const WATER = `
precision highp float;
uniform sampler2D photo;
uniform vec2 canvasSize, photoSize, focus;
uniform float time, horizon, calm;
uniform vec3 boat;     // from the left, its waterline, half its width
uniform vec3 rings[5]; // where somebody touched the water, and how long ago

float random(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(
    mix(random(i), random(i + vec2(1, 0)), f.x),
    mix(random(i + vec2(0, 1)), random(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec2 at = gl_FragCoord.xy / canvasSize;
  at.y = 1. - at.y;

  // The part of the photo that fits, as "object-fit: cover" would choose it.
  float canvasRatio = canvasSize.x / canvasSize.y, ratio = photoSize.x / photoSize.y;
  vec2 part = canvasRatio > ratio ? vec2(1., ratio / canvasRatio) : vec2(canvasRatio / ratio, 1.);
  vec2 uv = at * part + (1. - part) * focus;

  // A boat rocks around its hull. The sky around it gives way, which nobody sees.
  float hull = 0.;
  if (boat.z > 0.) {
    vec2 away = uv - boat.xy;
    float near = exp(-pow(abs(away.x) / (boat.z * 1.25), 4.)) * (1. - smoothstep(0., .09, away.y));
    float tilt = (.016 * sin(time * .62) + .007 * sin(time * 1.13 + 1.)) * calm;
    uv += near * vec2(-away.y * tilt / ratio, away.x * tilt * ratio + .0035 * sin(time * .8) * calm);
    hull = (1. - smoothstep(boat.z * .95, boat.z * 1.12, abs(uv.x - boat.x)))
      * (1. - smoothstep(boat.y + .006, boat.y + .03, uv.y));
  }

  // The sea, laid flat into the distance: 0 at the horizon, 1 at the lower edge.
  float closeness = clamp((uv.y - horizon) / (1. - horizon), 0., 1.);
  float wet = smoothstep(0., .10, closeness) * (1. - hull) * calm;
  float scale = 1. / (closeness + .09);
  vec2 sea = vec2((uv.x - .5) * scale * ratio * 1.6, scale * 2.2);
  float swell = sin(sea.y * 3.1 + time * 1.25 + 1.3 * sin(sea.x * 1.1 + time * .35));
  float chop = sin(sea.y * 6.3 - sea.x * 2.2 + time * 1.9);
  float cross_ = sin(sea.x * 2.6 + sea.y * 1.7 - time * .8);
  vec2 shift = vec2(.0045 * cross_ + .002 * chop, .0075 * swell + .0035 * chop) * (.25 + closeness) * wet;

  float ripple = 0.;
  for (int i = 0; i < 5; i++) {
    float age = rings[i].z;
    if (age < 2.4) {
      float front = length((uv - rings[i].xy) * vec2(ratio, 2.4)) - age * .16;
      ripple += sin(front * 95.) * exp(-front * front * 900.) * (1. - age / 2.4);
    }
  }
  shift.y += ripple * .006 * wet;

  // The water flows towards whoever looks: two copies take turns, so it never ends.
  vec2 flow = vec2(-.020, .010) * closeness * wet;
  float one = fract(time / 6.), other = fract(one + .5);
  vec3 color = mix(
    texture2D(photo, uv + shift - flow * (other - .5)).rgb,
    texture2D(photo, uv + shift - flow * (one - .5)).rgb, 1. - abs(2. * one - 1.));
  color *= 1. + (.10 * swell + .06 * chop + ripple * .35) * wet * (.35 + closeness);
  float glitter = noise(sea * vec2(7., 9.) + vec2(time * .5, time * 1.1))
    * noise(sea * vec2(11., 13.) - vec2(time * .7, -time * .6));
  color += vec3(1., .86, .74) * smoothstep(.52, .8, glitter) * .55 * wet * (1. - closeness * .55);
  gl_FragColor = vec4(color, 1.);
}`;
