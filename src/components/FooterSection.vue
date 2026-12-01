<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { t, i18n } from '../i18n.js'
import logo from '../assets/logo.png'

const route = useRoute()
const router = useRouter()

// every office with its phones; `lat`/`lng` place its pin on the footer map and
// `link` opens its Google Maps listing
const offices = [
  { key: 'location2', phones: ['+389 78 213 085'], lat: 41.9045818, lng: 22.396629,  link: 'https://www.google.com/maps/place/Interwood+Design/@41.9045818,22.396629,17z/data=!4m6!3m5!1s0x135593003a82505b:0x9394083f4008d17d!8m2!3d41.9045818!4d22.396629!16s%2Fg%2F11ynb6xqbk' }, // Kočani
  { key: 'location',  phones: ['+389 78 424 682'], lat: 41.7507488, lng: 22.1810753, link: 'https://www.google.com/maps/place/Interwood+Design/@41.7507488,22.1810753,17z/data=!4m6!3m5!1s0x1355c300016dd933:0x555377286e7c56c6!8m2!3d41.7507488!4d22.1810753!16s%2Fg%2F11zgcmcz12' }, // Shtip
  { key: 'location4', phones: ['+389 70 755 982'], lat: 41.0391831, lng: 21.3491655, link: 'https://www.google.com/maps?q=28QX%2BMMF+Panevski+ltd,+Bitola&ftid=0x1357245b92e32d07:0x19bb2226615363b4' }, // Bitola
  { key: 'location3', phones: ['+389 78 424 463'], lat: 42.0175832, lng: 21.3672435, link: 'https://www.google.com/maps/place/Interwood+Design/@42.0175832,21.3672435,17z/data=!4m6!3m5!1s0x135413793cba0fbd:0x4c554566d1bde53f!8m2!3d42.0175832!4d21.3672435!16s%2Fg%2F11f5_kqrwc' }, // Skopje
]
const city = o => t(`footer.${o.key}`).split(',')[0]
const active = ref(offices[0].key)
const current = computed(() => offices.find(o => o.key === active.value))
const mapSrc = computed(() => `https://maps.google.com/maps?q=${current.value.lat},${current.value.lng}&z=16&hl=${i18n.lang}&output=embed`)
const pick = o => { if (o.lat) active.value = o.key }

function go(id) {
  if (route.name !== 'home') return router.push({ name: 'home', hash: `#${id}` })
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <footer class="footer">
    <div class="section-container">
      <!-- one row: brand | materials | services | contact | map -->
      <div class="footer-top">
        <div class="footer-brand">
          <img :src="logo" alt="Interwood Design" class="footer-logo" />
          <p class="brand-tagline">{{ t('footer.tagline') }}</p>
        </div>

        <div class="footer-col">
          <span class="col-title">{{ t('footer.materials') }}</span>
          <RouterLink :to="{ name: 'category', params: { category: 'mdf' } }">{{ t('categories.mdf') }}</RouterLink>
          <RouterLink :to="{ name: 'category', params: { category: 'chipboard' } }">{{ t('categories.chipboard') }}</RouterLink>
          <RouterLink :to="{ name: 'category', params: { category: 'countertop' } }">{{ t('categories.countertop') }}</RouterLink>
          <RouterLink :to="{ name: 'category', params: { category: 'laminate' } }">{{ t('categories.laminate') }}</RouterLink>
          <RouterLink :to="{ name: 'category', params: { category: 'panels' } }">{{ t('categories.panels') }}</RouterLink>
          <RouterLink :to="{ name: 'category', params: { category: 'glass' } }">{{ t('categories.glass') }}</RouterLink>
          <RouterLink :to="{ name: 'category', params: { category: 'sinks' } }">{{ t('categories.sinks') }}</RouterLink>
          <RouterLink :to="{ name: 'category', params: { category: 'faucets' } }">{{ t('categories.faucets') }}</RouterLink>
          <a href="/#catalog" @click.prevent="go('catalog')">{{ t('footer.allCollections') }}</a>
        </div>

        <div class="footer-col">
          <span class="col-title">{{ t('footer.services') }}</span>
          <RouterLink :to="{ name: 'design' }">{{ t('footer.designStudio') }}</RouterLink>
          <!-- <a href="#gallery" @click.prevent="go('gallery')">{{ t('footer.kitchenGallery') }}</a> -->
          <a href="#about" @click.prevent="go('about')">{{ t('footer.consultation') }}</a>
          <a href="#about" @click.prevent="go('about')">{{ t('footer.installation') }}</a>
        </div>

        <!-- contact: pick an office and the map next to it moves there -->
        <div class="footer-col contact-col">
          <span class="col-title">{{ t('footer.contact') }}</span>
          <a class="contact-mail" href="mailto:interwoodd@gmail.com">interwoodd@gmail.com</a>
          <span class="contact-item">{{ t('footer.hours') }}</span>
          <span class="contact-item">{{ t('footer.hoursSat') }}</span>

          <ul class="offices">
            <li
              v-for="o in offices"
              :key="o.key"
              :class="['office', { active: active === o.key, 'has-map': o.lat }]"
              @click="pick(o)"
            >
              <component
                :is="o.lat ? 'button' : 'span'"
                class="office-city"
                :aria-pressed="o.lat ? active === o.key : undefined"
                @click.stop="pick(o)"
              >
                <svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
                {{ city(o) }}
              </component>
              <a v-for="tel in o.phones" :key="tel" class="office-phone" :href="`tel:${tel.replace(/\s/g, '')}`">{{ tel }}</a>
              <a v-if="o.link" class="office-dir" :href="o.link" target="_blank" rel="noopener" :title="t('footer.directions')">↗</a>
            </li>
          </ul>
        </div>

        <div class="map-col">
          <div class="map-wrap">
            <iframe
              class="map-frame"
              :src="mapSrc"
              :title="t(`footer.${current.key}`)"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
            <span class="map-label">{{ city(current) }}</span>
          </div>
          <a class="map-open" :href="current.link" target="_blank" rel="noopener">{{ t('footer.directions') }} ↗</a>
        </div>
      </div>

      <div class="footer-bottom">
        <span>{{ t('footer.copyright').replace(/\d{4}/, new Date().getFullYear()) }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--bg-primary);
  padding: 0 0 28px;
}
/* the footer runs side to side, not inside the centred page width */
.footer .section-container { max-width: none; }

.footer-top {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr) minmax(0, 0.8fr) minmax(250px, 1.2fr) minmax(280px, 1.5fr);
  margin-bottom: 28px;
  border-bottom: 1px solid var(--border);
}

.footer-logo {
  width: 150px;
  height: auto;
  margin-bottom: 20px;
}

.footer-brand { padding: 56px 32px 48px 0; }
.brand-tagline {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.7;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 56px 28px 48px;
  border-left: 1px solid var(--border);
}

.col-title {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.footer-col a {
  font-size: 14px;
  color: var(--text-secondary);
  transition: color var(--transition);
  text-decoration: none;
}
.footer-col a:hover { color: var(--accent); }

.contact-item {
  font-size: 14px;
  color: var(--text-secondary);
}
.footer-col .contact-mail { color: var(--text-primary); font-weight: 600; }

/* ---- offices: city | phone | directions, one compact row each ---- */
.offices {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.office {
  display: grid;
  grid-template-columns: 1fr auto 20px;
  align-items: center;
  gap: 10px;
  padding: 7px 10px;
  margin: 0 -10px;
  border-radius: 8px;
  border: 1px solid transparent;
  transition: background var(--transition), border-color var(--transition);
}
.office.has-map { cursor: pointer; }
.office.has-map:hover { background: var(--bg-secondary); }
.office.active { background: var(--bg-secondary); border-color: var(--border); }

.office-city {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  cursor: inherit;
  text-align: left;
}
.pin { width: 13px; height: 13px; fill: var(--text-muted); flex: none; transition: fill var(--transition); }
.office.active .pin { fill: var(--accent); }

.footer-col .office-phone { white-space: nowrap; }
.footer-col .office-dir { color: var(--accent); text-align: center; }

/* ---- map ---- */
.map-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 56px 0 48px 28px;
  border-left: 1px solid var(--border);
}
.map-wrap {
  position: relative;
  flex: 1;
  min-height: 260px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border);
  background: var(--bg-secondary);
}
.map-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
.map-label {
  position: absolute;
  left: 10px;
  top: 10px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
  pointer-events: none;
}
.map-open {
  align-self: flex-end;
  font-size: 13px;
  color: var(--accent);
  text-decoration: none;
}
.map-open:hover { text-decoration: underline; }

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text-muted);
}

/* too narrow for one row: brand on top, the three columns, then the map */
@media (max-width: 1280px) {
  .footer-top { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .footer-brand { grid-column: 1 / -1; padding: 48px 0 32px; border-bottom: 1px solid var(--border); }
  .footer-col:nth-child(2) { border-left: none; padding-left: 0; }
  .map-col { grid-column: 1 / -1; padding: 0 0 40px; border-left: none; }
  .map-wrap { min-height: 300px; }
}

@media (max-width: 760px) {
  .footer-top { grid-template-columns: 1fr; }
  .footer-col, .footer-col:nth-child(2) { padding: 28px 0; border-left: none; }
  .footer-col + .footer-col { border-top: 1px solid var(--border); }
  .map-wrap { min-height: 260px; }
  .footer-bottom { flex-direction: column; gap: 12px; text-align: center; }
}
</style>
