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

<style scoped src="./HomePage.css"></style>
