import {expect, test} from '@playwright/test';
import path from 'node:path';

const photo = path.resolve('public/assets/home-collection-20261207/en-learn.webp');
const other = path.resolve('public/assets/home-collection-20261207/en-care.webp');

test('Ola can compare a local reference photo with either supplied character', async ({page}) => {
  await page.goto('/en/products/ola');
  const panel = page.locator('#ola-character-preview');
  await panel.locator('summary').click();
  await panel.locator('input[type=file]').first().setInputFiles(photo);
  await expect(panel.getByRole('img', {name: 'My reference photo'})).toHaveAttribute('src', /^blob:/);
  await panel.getByRole('button', {name:'Blue-haired character'}).click();
  await expect(panel.getByRole('img', {name:'Blue-haired character'})).toHaveAttribute('src', /character-blue/);
  await panel.getByRole('button', {name:'Remove photo'}).click();
  await expect(panel.getByRole('img', {name:'My reference photo'})).toHaveCount(0);
  await expect(panel.locator('input[capture=user]')).toHaveCount(1);
});

test('OlaGo keeps recorded audio and written notes in the page and returns the character home', async ({page}) => {
  // Exercise the real MediaRecorder with generated audio, without using a physical microphone.
  await page.addInitScript(() => {
    Object.defineProperty(navigator.mediaDevices, 'getUserMedia', {value: async () => {
      const context = new AudioContext();
      const oscillator = context.createOscillator();
      const target = context.createMediaStreamDestination();
      await context.resume();
      oscillator.connect(target);
      oscillator.onended = () => document.documentElement.setAttribute('data-sample-ended', 'true');
      oscillator.start();
      oscillator.stop(context.currentTime + .7);
      return target.stream;
    }});
  });
  await page.goto('/en/products/ola-go');
  const note = page.locator('#olago-voice-note');
  await note.locator('summary').click();
  await note.getByRole('button', {name:'Start recording'}).click();
  await expect(note.getByRole('status')).toHaveText('Recording');
  await note.getByLabel('My written note').fill('A note for this afternoon.');
  await expect(page.locator('html')).toHaveAttribute('data-sample-ended', 'true');
  await note.getByRole('button', {name:'Stop recording'}).click();
  await expect(note.locator('audio')).toHaveAttribute('src', /^blob:/);
  await note.locator('audio').evaluate(async (element: HTMLAudioElement) => {element.muted = true; await element.play();});
  await note.getByRole('button', {name:'Clear this note'}).click();
  await expect(note.locator('audio')).toHaveCount(0);
  await expect(note.getByLabel('My written note')).toHaveValue('');
  const carry = page.locator('#olago-carry');
  await carry.locator('summary').click();
  await carry.getByRole('button', {name:'Take the character on OlaGo'}).click();
  await expect(carry.getByRole('img', {name:/OlaGo/i})).toBeVisible();
  await carry.getByRole('button', {name:'Give the pet a snack'}).click();
  await expect(carry.getByText(/jumps for joy/)).toBeVisible();
  await carry.getByRole('button', {name:'Bring the character back to Ola'}).click();
  await expect(carry.getByText('Your character is on Ola.')).toBeVisible();
});

test('a visitor can type a note when recording permission is denied', async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.mediaDevices, 'getUserMedia', {value: async () => {throw new DOMException('Denied', 'NotAllowedError');}});
  });
  await page.goto('/en/products/ola-go');
  const panel = page.locator('#olago-voice-note');
  await panel.locator('summary').click();
  await panel.getByRole('button', {name: 'Start recording'}).click();
  await expect(panel.getByRole('alert')).toBeVisible();
  await panel.getByRole('textbox').fill('Write instead');
  await expect(panel.getByRole('textbox')).toHaveValue('Write instead');
});

test('Orb flips through local pictures, counts completed tasks and uses the kitchen recipe screen', async ({page}) => {
  await page.goto('/en/products/nest');
  const frame = page.locator('#orb-photo-frame');
  await frame.locator('summary').click();
  await frame.locator('input[type=file]').setInputFiles([photo, other]);
  await expect(frame.getByRole('img', {name:'en-learn.webp'})).toBeVisible();
  await frame.getByRole('button', {name:'Next photo'}).click();
  await expect(frame.getByRole('img', {name:'en-care.webp'})).toBeVisible();
  await frame.getByRole('button', {name:'Clear added photos'}).click();
  await expect(frame.getByRole('img', {name:'Sample family photo'})).toBeVisible();
  const board = page.locator('#orb-check-in');
  await board.locator('summary').click();
  await board.getByRole('textbox').fill('Read a story');
  await board.getByRole('button', {name:'Add to board'}).click();
  await board.getByRole('checkbox', {name:'Read a story'}).check();
  await expect(board.getByText('Completed 1 of 1')).toBeVisible();
  await board.getByRole('checkbox').uncheck();
  await expect(board.getByText('Completed 0 of 1')).toBeVisible();
  await expect(page.locator('#orb-gallery [data-carousel-card=recipes] .orb-scene-overlay image').first()).toHaveAttribute('href', /orb-ui-20261102\/cook.webp$/);
});
