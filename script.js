// Mobile Navigation Toggle
const navToggle = document.querySelector(".nav-toggle")
const navMenu = document.querySelector(".nav-menu")
const navLinks = document.querySelectorAll(".nav-link")

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active")
    navToggle.classList.toggle("active")
  })
}

// Close mobile menu when clicking on a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
    if (navToggle) {
      navToggle.classList.remove("active")
    }
  })
})

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerOffset = 80
      const elementPosition = target.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Animated Counter for Stats
const animateCounter = (element) => {
  const target = Number.parseInt(element.getAttribute("data-target"))
  const duration = 2000
  const increment = target / (duration / 16)
  let current = 0

  const updateCounter = () => {
    current += increment
    if (current < target) {
      element.textContent = Math.floor(current)
      requestAnimationFrame(updateCounter)
    } else {
      element.textContent = target + "+"
    }
  }

  updateCounter()
}

// Intersection Observer for Stats Animation
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat-number")
        statNumbers.forEach((stat) => {
          if (!stat.classList.contains("animated")) {
            stat.classList.add("animated")
            animateCounter(stat)
          }
        })
      }
    })
  },
  {
    threshold: 0.5,
    rootMargin: "0px",
  },
)

const sobreSection = document.querySelector(".sobre")
if (sobreSection) {
  statsObserver.observe(sobreSection)
}

// Portfolio Filter
const filterButtons = document.querySelectorAll(".filter-btn")
const portfolioItems = document.querySelectorAll(".portfolio-item")

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"))
    // Add active class to clicked button
    button.classList.add("active")

    const filterValue = button.getAttribute("data-filter")

    portfolioItems.forEach((item) => {
      const category = item.getAttribute("data-category")

      if (filterValue === "todos" || category === filterValue) {
        item.classList.remove("hidden")
        item.style.animation = "fadeInUp 0.5s ease-out"
      } else {
        item.classList.add("hidden")
      }
    })
  })
})

// Testimonials Carousel
let currentTestimonial = 0
const testimonialCards = document.querySelectorAll(".depoimento-card")
const prevBtn = document.querySelector(".carousel-btn.prev")
const nextBtn = document.querySelector(".carousel-btn.next")

function showTestimonial(index) {
  testimonialCards.forEach((card, i) => {
    card.classList.remove("active")
    if (i === index) {
      card.classList.add("active")
    }
  })
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonialCards.length
  showTestimonial(currentTestimonial)
}

function prevTestimonial() {
  currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length
  showTestimonial(currentTestimonial)
}

if (nextBtn && prevBtn) {
  nextBtn.addEventListener("click", nextTestimonial)
  prevBtn.addEventListener("click", prevTestimonial)
}

// Auto-advance testimonials every 5 seconds
if (testimonialCards.length > 0) {
  setInterval(nextTestimonial, 5000)
}

// Contact Form Handling
const contactForm = document.querySelector(".contato-form")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const formData = new FormData(contactForm)
    const data = {}
    formData.forEach((value, key) => {
      data[key] = value
    })

    // Here you would typically send the data to a server
    console.log("Form submitted:", data)

    // Show success message
    alert("Obrigada por entrar em contato! Responderei em breve.")

    // Reset form
    contactForm.reset()
  })
}

// Scroll Animations for Elements
const observeElements = document.querySelectorAll(".servico-card, .portfolio-item, .sobre-content, .depoimento-card")

const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in")
      }
    })
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  },
)

observeElements.forEach((element) => {
  scrollObserver.observe(element)
})

// Parallax Effect for Hero Section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroContent = document.querySelector(".hero-content")

  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`
    heroContent.style.opacity = 1 - scrolled / 600
  }
})

// Header Background on Scroll
const header = document.querySelector(".header")
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.background = "rgba(255, 255, 255, 0.98)"
    header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15)"
  } else {
    header.style.background = "rgba(255, 255, 255, 0.95)"
    header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)"
  }
})
