<template>
  <main class="home-page">
    <section class="home-hero" aria-labelledby="home-title">
      <div class="page-width home-hero-grid">
        <div class="hero-copy">
          <h1 id="home-title" tabindex="-1">
            <span>Big ideas.</span>
            <span>After school.</span>
          </h1>
          <p>Find after-school classes in art, science, music and more.</p>
        </div>
        <div class="hero-art">
          <div class="hero-photo">
            <img
              :src="heroPhoto"
              alt="Three students working together on a robotics project"
              width="1240"
              height="945"
              fetchpriority="high"
            >
          </div>
        </div>
      </div>
    </section>

    <section class="browse-band">
      <div class="page-width browse-band-inner">
        <div>
          <h2>Find your next class.</h2>
          <p>Compare subjects, prices, locations and available places.</p>
        </div>
        <a class="action-button browse-button" href="#/courses">
          Browse courses
          <AppIcon name="arrow-right" />
        </a>
      </div>
    </section>

    <section class="page-width home-gallery" aria-labelledby="gallery-title">
      <h2 id="gallery-title">Start with what you love.</h2>
      <div class="gallery-grid">
        <a
          v-for="course in featuredCourses"
          :key="course.id"
          ref="galleryLinks"
          class="gallery-link"
          :href="`#/courses/${course.id}`"
        >
          <div class="gallery-photo">
            <img :src="course.photo" alt="" width="760" height="440" loading="lazy">
          </div>
          <span>
            {{ course.title }}
            <AppIcon name="arrow-up-right" />
          </span>
        </a>
      </div>
    </section>

    <footer class="home-footer">
      <div class="page-width footer-inner">
        <div>
          <a class="footer-brand" href="#/">After School</a>
          <p>Example lessons for a CST3144 coursework demo.</p>
        </div>
        <details>
          <summary>Photo credits</summary>
          <ul>
            <li><a href="https://www.pexels.com/photo/young-students-doing-robotics-together-7869041/">Robotics workshop</a></li>
            <li><a href="https://www.pexels.com/photo/watercolor-palette-and-paintbrushes-6925027/">Art materials</a></li>
            <li><a href="https://www.pexels.com/photo/close-up-of-a-person-connecting-electronic-components-15470540/">Electronics</a></li>
            <li><a href="https://www.pexels.com/photo/close-up-shot-of-an-acoustic-guitar-6295107/">Guitar</a></li>
          </ul>
        </details>
      </div>
    </footer>
  </main>
</template>

<script>
import AppIcon from './AppIcon.vue'
import heroPhoto from '../assets/landing/robotics-workshop.webp'
import artPhoto from '../assets/landing/art-and-design.webp'
import roboticsPhoto from '../assets/landing/robotics.webp'
import musicPhoto from '../assets/landing/music.webp'

export default {
  components: { AppIcon },
  data() {
    return {
      heroPhoto,
      galleryObserver: null,
      featuredCourses: [
        { id: 'art-and-design', title: 'Art & Design', photo: artPhoto },
        { id: 'robotics', title: 'Robotics', photo: roboticsPhoto },
        { id: 'music', title: 'Music', photo: musicPhoto },
      ],
    }
  },
  mounted() {
    if (!('IntersectionObserver' in window)) return

    this.galleryObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('gallery-visible')
          this.galleryObserver.unobserve(entry.target)
        }
      }
    }, { threshold: 0.18 })

    for (const link of this.$refs.galleryLinks) {
      this.galleryObserver.observe(link)
    }
  },
  beforeUnmount() {
    this.galleryObserver?.disconnect()
  },
}
</script>

<style scoped>
.home-hero {
  overflow: hidden;
}

.home-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  align-items: center;
  min-height: 560px;
  gap: clamp(20px, 4vw, 64px);
}

.hero-copy {
  padding-block: 44px;
}

.hero-copy h1 {
  margin: 0;
  font-size: clamp(3.5rem, 6.25vw, 5.8rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.04em;
}

.hero-copy h1 span {
  display: block;
  animation: home-rise 560ms var(--ease-out) both;
}

.hero-copy h1 span + span {
  color: var(--register);
  animation-delay: 75ms;
}

.hero-copy p {
  max-width: 32ch;
  margin: 25px 0 0;
  font-size: 1.1875rem;
  animation: home-rise 560ms 150ms var(--ease-out) both;
}

.hero-art {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  padding-block: 45px;
}

.hero-art::before {
  position: absolute;
  z-index: -1;
  top: 50%;
  left: 23%;
  width: 91%;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 46px solid var(--register);
  transform: translateY(-50%);
  content: '';
}

.hero-photo {
  width: 94%;
  overflow: hidden;
  border-radius: 26px;
  animation: photo-shutter 850ms var(--ease-out) both;
}

.hero-photo img {
  display: block;
  width: 100%;
  height: auto;
  animation: photo-settle 1000ms var(--ease-out) both;
}

.browse-band {
  color: var(--register-ink);
  background: var(--register);
}

.browse-band-inner {
  display: flex;
  min-height: 150px;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-block: 26px;
}

.browse-band h2,
.home-gallery h2 {
  margin: 0;
  font-size: clamp(1.875rem, 3.15vw, 2.75rem);
  line-height: 1.08;
  letter-spacing: -0.035em;
}

.browse-band p {
  margin: 7px 0 0;
  color: var(--register-muted);
}

.browse-button {
  flex-shrink: 0;
  min-height: 52px;
  padding-inline: 22px;
  color: var(--register);
  background: var(--paper);
  white-space: nowrap;
}

.browse-button:not(:disabled):hover {
  color: var(--register);
  background: var(--accent-soft);
}

.browse-button:focus-visible {
  outline-color: var(--paper);
}

.browse-band h2,
.browse-band p,
.browse-button {
  animation: home-rise 520ms 140ms var(--ease-out) both;
}

.browse-band p {
  animation-delay: 210ms;
}

.browse-button {
  animation-delay: 280ms;
}

.home-gallery {
  padding-block: 72px 80px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  margin-top: 25px;
}

.gallery-link {
  color: var(--ink);
  text-decoration: none;
}

.gallery-photo {
  overflow: hidden;
  border-radius: 16px;
}

.gallery-photo img {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 230ms var(--ease-out);
}

.gallery-link span {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
  font-size: 1.24rem;
  font-weight: 750;
}

.gallery-link span svg {
  width: 18px;
  height: 18px;
  color: var(--register);
}

.gallery-visible {
  animation: home-rise 500ms var(--ease-out) both;
}

.gallery-visible:nth-child(2) {
  animation-delay: 65ms;
}

.gallery-visible:nth-child(3) {
  animation-delay: 130ms;
}

.home-footer {
  background: var(--accent-soft);
}

.footer-inner {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 24px;
  padding-block: 33px;
}

.footer-brand {
  color: var(--register);
  font-size: 1.45rem;
  font-weight: 800;
  text-decoration: none;
}

.home-footer p {
  margin: 4px 0 0;
}

.home-footer summary {
  cursor: pointer;
}

.home-footer ul {
  padding-left: 18px;
}

.home-footer li a {
  color: var(--ink);
  text-underline-offset: 3px;
}

@media (hover: hover) and (pointer: fine) {
  .gallery-link:hover img {
    transform: scale(1.045);
  }
}

@media (max-width: 62rem) {
  .home-hero-grid {
    min-height: 460px;
  }

  .hero-copy h1 {
    font-size: clamp(2.8rem, 6.6vw, 4.5rem);
  }
}

@media (max-width: 42rem) {
  .home-hero-grid {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
    gap: 0;
  }

  .hero-copy {
    padding-block: 34px 22px;
  }

  .hero-copy h1 {
    font-size: clamp(3.125rem, 12vw, 4.5rem);
  }

  .hero-copy p {
    margin-top: 17px;
    font-size: 1rem;
  }

  .hero-art {
    padding-block: 20px 25px;
  }

  .hero-art::before {
    top: 48%;
    left: 28%;
    width: 76%;
    border-width: 26px;
  }

  .hero-photo {
    width: 92%;
    justify-self: start;
    border-radius: 16px;
  }

  .browse-band-inner {
    align-items: flex-start;
    flex-direction: column;
    gap: 17px;
    min-height: 0;
    padding-block: 26px 28px;
  }

  .home-gallery {
    padding-block: 40px 47px;
  }

  .gallery-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 23px;
    margin-top: 17px;
  }

  .footer-inner {
    flex-direction: column;
    gap: 12px;
  }
}

@keyframes home-rise {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes photo-shutter {
  from { clip-path: inset(0 0 0 13% round 26px); opacity: 0.45; }
  to { clip-path: inset(0 round 26px); opacity: 1; }
}

@keyframes photo-settle {
  from { transform: scale(1.075); }
  to { transform: scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .hero-copy h1 span,
  .hero-copy p,
  .hero-photo,
  .hero-photo img,
  .browse-band h2,
  .browse-band p,
  .browse-button,
  .gallery-visible {
    animation: none;
  }

  .gallery-photo img {
    transition: none;
  }

  .gallery-link:hover img {
    transform: none;
  }
}
</style>
