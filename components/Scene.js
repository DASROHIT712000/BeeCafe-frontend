'use client';
import { useLayoutEffect } from 'react';
import { initScene } from '../lib/scene';

export default function Scene() {
  useLayoutEffect(() => initScene(), []);
  return null;
}
