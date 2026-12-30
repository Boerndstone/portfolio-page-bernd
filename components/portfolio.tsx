"use client";
import { Navbar } from "@/components/navbar";
import Image from "next/image";
import bernd from '@/assets/images/bernd.jpg';
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpRight, Code, Github, Linkedin, Mail } from "lucide-react";
import skills from "../store/skills";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";
import CookieDisclaimer from "./CookieDisclaimer";

const projects = [
  {
    title: "Munichclimbs",
    description: "Munichclimbs ist eine Full-Stack-Kletterplattform auf Basis von Symfony und PHP. Sie verbindet ein responsives, Twig-basiertes Frontend mit einem Symfony-Backoffice und einer API. Als Datenbank kommt MySQL zum Einsatz.",
    link: "https://www.munichclimbs.de",
    images: [
      "/images/munichclimbs01.jpg",
      "/images/munichclimbs02.jpg",
      "/images/munichclimbs03.jpg",
    ],
    technologies: [
      {
        category: "Backend",
        items: ["PHP 8.2+", "Symfony 7.4", "Doctrine ORM 3", "API Platform 4"],
      },
      {
        category: "Frontend",
        items: ["Twig 3", "Symfony UX", "Twig Components", "Stimulus", "Turbo"],
      },
      {
        category: "UI and assets",
        items: [
          "Tailwind CSS 4",
          "Custom shadcn-style Twig components",
          "Lucide icons",
          "Webpack Encore",
        ],
      },
      {
        category: "Interactive features",
        items: ["Leaflet", "Marker clustering", "Chart.js", "LightGallery"],
      },
      {
        category: "Backoffice",
        items: ["Symfony EasyAdmin"],
      },
      {
        category: "Data and local environment",
        items: ["MySQL 8", "Docker", "Apache"],
      },
    ],
  },
  {
    title: "Wingtzun München",
    description:
      "Responsive Website für die Wingtzun-Kampfkunstschule in München. Wiederverwendbare HTML-Partials, individuell angepasstes Bootstrap-Design und eine Gulp-Pipeline bilden die Grundlage. Die Website bietet Informationen zu Training und Kursen, ein Kontaktformular und eingebettete Standortkarten.",
    link: "https://wingtzun-muenchen.de/",
    images: ["/images/wingtzun01.jpg", "/images/wingtzun02.jpg", "/images/wingtzun03.jpg"],
    technologies: [
      {
        category: "Frontend",
        items: ["HTML5", "JavaScript", "HTML-Partials mit gulp-file-include"],
      },
      {
        category: "UI and assets",
        items: ["Bootstrap 5", "Sass / SCSS", "Lokale Webfonts"],
      },
      {
        category: "Interactive features",
        items: ["Bootstrap Offcanvas", "Google Maps", "CookieConsent"],
      },
      {
        category: "Backend",
        items: ["PHP", "Kontaktformular mit E-Mail-Versand"],
      },
      {
        category: "Build and local environment",
        items: ["Node.js", "npm", "Gulp 4", "PostCSS", "Autoprefixer", "BrowserSync"],
      },
    ],
  },
  {
    title: "Susanne Herrmann",
    description:
      "Responsive Website für die Yogalehrerin und Heilpraktikerin Susanne Herrmann. Die mit Next.js und React entwickelte Seite stellt Yoga, Pilates, Naturheilkunde und Retreats vor. Ein individuelles Design, eine mobile Navigation und Dialoge für rechtliche Informationen ergänzen die Kursübersicht und direkten Kontaktmöglichkeiten.",
    link: "https://susanneherrmann.de/",
    images: [
      "/images/susanneherrmann.jpg",
      "/images/susanneherrmann-yoga.jpg",
      "/images/susanneherrmann-retreat.jpg",
    ],
    technologies: [
      {
        category: "Frontend",
        items: ["Next.js 16 (App Router)", "React 19", "TypeScript"],
      },
      {
        category: "UI and assets",
        items: ["Tailwind CSS 4", "shadcn/ui", "Base UI", "Lucide icons", "CSS-Animationen", "next/font"],
      },
      {
        category: "Interactive features",
        items: ["Mobile Navigation", "Rechtliche Dialoge", "E-Mail-, Telefon- und WhatsApp-Links"],
      },
      {
        category: "Analytics",
        items: ["Vercel Analytics"],
      },
      {
        category: "Build and local environment",
        items: ["Node.js", "pnpm", "PostCSS", "Statischer Next.js-Export"],
      },
    ],
  },
];

export function PortfolioComponent() {
  console.log(bernd);
  return (
    <main className="portfolio-page min-h-screen">
      <Navbar />
      <div className="portfolio-shell">
        <section id="about" className="portfolio-hero">
          <div className="hero-copy">
            <h1>Bernd<br /><span>Ullmann.</span></h1>
            <p className="hero-role">Full Stack Webentwickler</p>
            <p className="hero-description">Ich entwickle Websites und Webanwendungen – vom ersten Interface bis zum Backend.</p>
            <div className="hero-actions">
              <Button asChild size="lg"><a href="#projects">Projekte entdecken <ArrowUpRight aria-hidden="true" /></a></Button>
              <Button asChild variant="outline" size="lg"><a href="#contact">Kontakt aufnehmen</a></Button>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/Boerndstone" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github aria-hidden="true" /></a>
              <a href="https://www.linkedin.com/in/bernd-ullmann-458aab1aa/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin aria-hidden="true" /></a>
              <a href="#contact" aria-label="Zum Kontaktformular"><Mail aria-hidden="true" /></a>
            </div>
          </div>
          <div className="hero-portrait">
            <div className="portrait-frame">
              <Image 
                src={bernd} 
                fill
                sizes="(min-width: 1024px) 460px, (min-width: 768px) 540px, 100vw"
                className="portrait-image"
                alt="Bernd Ullmann" 
                priority 
              />
            </div>
            <div className="portrait-note"><Code aria-hidden="true" /><span>Frontend mit Gefühl.<br /><strong>Backend mit Struktur.</strong></span></div>
          </div>
        </section>

        <section id="skills" className="portfolio-section">
          <div className="section-heading">
            <div><p className="section-eyebrow">01 / Tech-Stack</p><h2>Mein Werkzeugkasten</h2></div>
          </div>
          <div className="skills-grid">
            {skills.map(({ category, items }) => (
              <Card key={category} className="skill-card">
                <CardHeader><CardTitle className="skill-title"><span className="skill-icon"><Code aria-hidden="true" /></span>{category}</CardTitle></CardHeader>
                <CardContent><ul className="skill-tags">{items.map((skill) => <li key={skill}>{skill}</li>)}</ul></CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="projects" className="portfolio-section projects-section">
          <div className="section-heading">
            <div><p className="section-eyebrow">02 / Projekte</p><h2>Ausgewählte Projekte</h2></div>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <Card key={project.title} className="project-card min-w-0">
                <CardHeader className="project-heading">
                  <span className="project-index">{String(index + 1).padStart(2, "0")} / WEBENTWICKLUNG</span>
                  <CardTitle>{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="project-body">
                  {project.images.length > 0 && (
                    <Carousel className="project-carousel w-full min-w-0" aria-label={`Bilder von ${project.title}`} tabIndex={0}>
                      <CarouselContent>
                        {project.images.map((image, imageIndex) => (
                          <CarouselItem key={image} aria-label={`${imageIndex + 1} von ${project.images.length}`}>
                            <div className="project-image relative aspect-[2/1]">
                              <Image src={image} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" alt={`${project.title} – Bild ${imageIndex + 1}`} className="object-contain" />
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      {project.images.length > 1 && <div className="carousel-controls"><div><CarouselPrevious className="static translate-y-0" aria-label="Vorheriges Bild" /><CarouselNext className="static translate-y-0" aria-label="Nächstes Bild" /></div></div>}
                    </Carousel>
                  )}
                  {/* <CardDescription className="project-description">{project.description}</CardDescription> */}
                  <ul className="project-technologies">
                    {project.technologies?.map(({ category, items }) => <li key={category}><strong>{category}</strong><span>{items.join(", ")}</span></li>)}
                  </ul>
                  <Button variant="outline" asChild className="project-link"><a href={project.link} target="_blank" rel="noopener noreferrer">Webseite ansehen <ArrowUpRight aria-hidden="true" /></a></Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-copy"><p className="section-eyebrow">03 / Kontakt</p><h2>Eine Idee?<br /><span>Los geht’s.</span></h2><p>Du hast ein Projekt im Kopf oder möchtest dich austauschen? Ich freue mich auf deine Nachricht.</p><span className="contact-decoration" aria-hidden="true">↗</span></div>
          <ContactForm />
        </section>
      </div>
      <Footer />
      <CookieDisclaimer />
    </main>
  );
}
