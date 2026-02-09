<script setup lang="ts">
import FeatureCard from './FeatureCard.vue'

const features = [
  {
    iconType: 'lightning' as const,
    title: 'Rychlé',
    description: 'Optimalizované pro výkon a rychlé načítání stránek'
  },
  {
    iconType: 'mobile' as const,
    title: 'Responsivní',
    description: 'Perfektně vypadá na všech zařízeních - mobil, tablet i desktop'
  },
  {
    iconType: 'shield' as const,
    title: 'Bezpečné',
    description: 'Moderní bezpečnostní standardy a ochrana dat'
  }
]
</script>

<template>
  <div>
    <!-- Header -->
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex justify-between items-center">
          <div class="text-2xl font-bold text-indigo-600">Logo</div>
          <nav class="hidden md:flex gap-8">
            <a href="#features" class="text-gray-700 hover:text-indigo-600">Features</a>
            <a href="#about" class="text-gray-700 hover:text-indigo-600">About</a>
            <a href="#contact" class="text-gray-700 hover:text-indigo-600">Contact</a>
          </nav>
        </div>
      </div>
    </header>
    <div class="mx-auto max-w-7xl block xs:hidden text-center">BASE (<32rem)</div>
    <div class="mx-auto max-w-7xl hidden xs:block sm:hidden text-center">XS (32rem)</div>
    <div class="mx-auto max-w-7xl hidden sm:block md:hidden text-center">SM (40rem)</div>
    <div class="mx-auto max-w-7xl hidden md:block lg:hidden text-center">MD (48rem)</div>
    <div class="mx-auto max-w-7xl hidden lg:block xl:hidden text-center">LG (64rem)</div>
    <div class="mx-auto max-w-7xl hidden xl:block 2xl:hidden text-center">XL (80rem)</div>
    <div class="mx-auto max-w-7xl hidden 2xl:block desktop:hidden text-center">2XL (96rem)</div>
    <div class="mx-auto max-w-7xl hidden desktop:block text-center">3XL (112rem)</div>
    <!-- Hero -->
    <section class="bg-linear-to-br from-blue-50 to-indigo-100">
      <div class="max-w-7xl mx-auto px-4 py-20">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-5xl font-bold text-gray-900 mb-6">
            Vytvořte něco úžasného
          </h1>
          <p class="text-xl text-gray-600 mb-8">
            Moderní řešení pro vaše projekty s Vue.js a Tailwind CSS
          </p>
          <div class="flex gap-4 justify-center">
            <button class="px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700">
              Začít zdarma
            </button>
            <button class="px-8 py-3 bg-white text-indigo-600 rounded-lg font-semibold border-2 border-indigo-600 hover:bg-gray-50">
              Zjistit více
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="bg-white">
      <div class="max-w-7xl mx-auto px-4 py-20">
        <h2 class="text-4xl font-bold text-center text-gray-900 mb-12">
          Proč si vybrat nás?
        </h2>
        <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <FeatureCard
            v-for="feature in features"
            :key="feature.title"
            :icon-type="feature.iconType"
            :title="feature.title"
            :description="feature.description"
          />
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-indigo-600">
      <div class="max-w-7xl mx-auto px-4 py-20">
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="text-4xl font-bold text-white mb-4">
            Připraveni začít?
          </h2>
          <p class="text-xl text-indigo-100 mb-8">
            Připojte se k tisícům spokojených uživatelů již dnes
          </p>
          <button class="px-8 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100">
            Začít nyní
          </button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-300">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <div class="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 class="text-white font-semibold mb-4">O společnosti</h3>
            <ul class="space-y-2">
              <li><a href="#" class="hover:text-white">O nás</a></li>
              <li><a href="#" class="hover:text-white">Kariéra</a></li>
              <li><a href="#" class="hover:text-white">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-white font-semibold mb-4">Produkty</h3>
            <ul class="space-y-2">
              <li><a href="#" class="hover:text-white">Funkce</a></li>
              <li><a href="#" class="hover:text-white">Ceník</a></li>
              <li><a href="#" class="hover:text-white">API</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-white font-semibold mb-4">Podpora</h3>
            <ul class="space-y-2">
              <li><a href="#" class="hover:text-white">Dokumentace</a></li>
              <li><a href="#" class="hover:text-white">Kontakt</a></li>
              <li><a href="#" class="hover:text-white">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-white font-semibold mb-4">Sledujte nás</h3>
            <ul class="space-y-2">
              <li><a href="#" class="hover:text-white">Twitter</a></li>
              <li><a href="#" class="hover:text-white">GitHub</a></li>
              <li><a href="#" class="hover:text-white">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div class="pt-8 border-t border-gray-800 text-center text-sm">
          <p>&copy; 2026 Všechna práva vyhrazena</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Všechny styly jsou přes Tailwind CSS */
</style>
