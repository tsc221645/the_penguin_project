<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import SpeciesCard from '../components/SpeciesCard.vue'
import UiIcon from '../components/UiIcon.vue'
import { getImage, species } from '../lib/content'
import { homeBackgrounds } from '../lib/backgrounds'

const heroSpecies = computed(() => species.filter((item) => getImage(item.heroImageId)))
const currentHeroIndex = ref(0)
const currentBackgroundIndex = ref(0)
const isHeroPaused = ref(false)
let heroTimer: ReturnType<typeof setInterval> | undefined
let backgroundTimer: ReturnType<typeof setInterval> | undefined

const activeHero = computed(() => {
  const item = heroSpecies.value[currentHeroIndex.value]
  return item ? { item, image: getImage(item.heroImageId)! } : undefined
})

const activeBackground = computed(() => homeBackgrounds[currentBackgroundIndex.value])

function stopHeroAutoPlay() {
  if (heroTimer) { clearInterval(heroTimer); heroTimer = undefined }
}

function startHeroAutoPlay() {
  stopHeroAutoPlay()
  if (!isHeroPaused.value && heroSpecies.value.length > 1) heroTimer = setInterval(nextHero, 5000)
}

function nextHero() { currentHeroIndex.value = (currentHeroIndex.value + 1) % heroSpecies.value.length }
function previousHero() { currentHeroIndex.value = (currentHeroIndex.value - 1 + heroSpecies.value.length) % heroSpecies.value.length }
function pauseHero() { isHeroPaused.value = true; stopHeroAutoPlay() }
function resumeHero() { isHeroPaused.value = false; startHeroAutoPlay() }

function stopBackgroundAutoPlay() {
  if (backgroundTimer) { clearInterval(backgroundTimer); backgroundTimer = undefined }
}

function nextBackground() {
  currentBackgroundIndex.value = (currentBackgroundIndex.value + 1) % homeBackgrounds.length
}

function startBackgroundAutoPlay() {
  stopBackgroundAutoPlay()
  if (homeBackgrounds.length > 1) backgroundTimer = setInterval(nextBackground, 8000)
}

onMounted(() => {
  startHeroAutoPlay()
  startBackgroundAutoPlay()
})
onBeforeUnmount(() => {
  stopHeroAutoPlay()
  stopBackgroundAutoPlay()
})
</script>
<template>
  <section class="hero"><div :key="activeBackground.id" class="hero-background" :style="{ backgroundImage: `url('${activeBackground.src}')` }" aria-hidden="true"></div><div class="container hero-grid"><div class="hero-copy"><p class="eyebrow">A field guide to the curious</p><h1>Meet the<br><span>penguins.</span></h1><p class="hero-lede">A calm corner of the internet for discovering the remarkable birds of the southern seas.</p><RouterLink class="button" to="/species">Start exploring <span><UiIcon name="arrow-right" /></span></RouterLink></div><div class="hero-art" @mouseenter="pauseHero" @mouseleave="resumeHero" @focusin="pauseHero" @focusout="resumeHero"><div class="hero-species-frame"><img v-if="activeHero" :key="activeHero.item.id" class="hero-carousel-image" :src="activeHero.image.approvedImageUrl" :alt="activeHero.image.alt"><span class="hero-species-name">{{ activeHero?.item.commonName }}</span></div><div v-if="heroSpecies.length > 1" class="hero-carousel-controls"><button type="button" aria-label="Previous featured species" @click="previousHero"><UiIcon name="arrow-left" /></button><button type="button" aria-label="Next featured species" @click="nextHero"><UiIcon name="arrow-right" /></button></div></div></div></section>
  <section class="section container"><div class="section-heading"><div><p class="eyebrow">The collection</p><h2>18 species,<br><i>many ways</i> to thrive.</h2></div><RouterLink class="text-link" to="/species">View all species <span><UiIcon name="arrow-right" /></span></RouterLink></div><div class="species-grid"> <SpeciesCard v-for="item in species" :key="item.id" :item="item" /></div></section>
  <section class="callout"><div class="container callout-inner"><p class="eyebrow">Good to know</p><h2>Every fact has a trail.<br>Every image has a credit.</h2><p>We believe learning about wildlife should also teach us how to care for the sources behind it.</p><RouterLink class="text-link light" to="/about">Our approach <span><UiIcon name="arrow-right" /></span></RouterLink></div></section>
</template>

<style scoped>
.hero { position: relative; isolation: isolate; }
.hero::after { content: ''; position: absolute; inset: 0; z-index: 0; pointer-events: none; background: linear-gradient(90deg, #e6f6fced 0%, #e6f6fcbf 45%, #e6f6fc80 100%); }
.hero-background { position: absolute; inset: 0; z-index: -1; background-position: center; background-size: cover; filter: saturate(.72) contrast(.92); animation: hero-background-in 1.1s ease both; }
.hero-grid { position: relative; z-index: 1; }
.hero-art { --hero-image-width: min(74%, 400px); place-items: center; }
.hero-species-frame { position: relative; width: var(--hero-image-width); height: 500px; }
.hero-art .hero-carousel-image { width: 100%; height: 100%; object-fit: cover; object-position: center; border-radius: 2px; box-shadow: 0 22px 35px #294d581f; animation: hero-image-in .55s ease both; }
.hero-species-name { position: absolute; left: 0; bottom: 0; z-index: 2; width: 100%; padding: 28px 14px 12px; color: #fff; background: linear-gradient(transparent, #193044c9); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; }
.hero-carousel-controls { position: absolute; inset: 0; z-index: 3; pointer-events: none; }
.hero-carousel-controls button { position: absolute; top: 76%; pointer-events: auto; transform: translateY(-50%); }
.hero-carousel-controls button:first-child { left: calc(50% - var(--hero-image-width) / 2 - 44px); }
.hero-carousel-controls button:last-child { right: calc(50% - var(--hero-image-width) / 2 - 44px); }
.hero-carousel-controls button { width: 40px; height: 48px; padding: 0; border: 0; background: transparent; color: #193044; cursor: pointer; font-size: 0; transition: color .25s ease, transform .25s ease; }
.hero-carousel-controls .ui-icon { width: 22px; height: 22px; }
.hero-carousel-controls button:hover { color: var(--logo-blue); transform: translateY(calc(-50% - 2px)); }
@keyframes hero-image-in { from { opacity: 0; transform: translateY(8px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes hero-background-in { from { opacity: 0; transform: scale(1.025); } to { opacity: .9; transform: scale(1); } }
@media (max-width: 700px) { .hero-art { --hero-image-width: 72%; } .hero-species-frame { height: 330px; } .hero-species-name { padding-bottom: 10px; } .hero-carousel-controls button:first-child { left: 3%; } .hero-carousel-controls button:last-child { right: 3%; } }
@media (max-width: 700px) { .hero::after { background: linear-gradient(180deg, #e6f6fce8 0%, #e6f6fcc7 52%, #e6f6fca8 100%); } }
@media (prefers-reduced-motion: reduce) { .hero-carousel-image, .hero-background { animation: none; } }
</style>
