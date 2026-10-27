/** Keep the track within one duplicated cycle, without changing its visual position. */
export function wrapTrack(position: number, cycle: number) {
  return cycle > 0 ? ((position % cycle) + cycle) % cycle : 0;
}

export function blendVelocity(current: number, target: number, seconds: number) {
  return target + (current - target) * Math.exp(-6 * seconds);
}
