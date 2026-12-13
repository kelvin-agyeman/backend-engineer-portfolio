import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Experience } from "./components/sections/Experience";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Services } from "./components/sections/Services";
import { Skills } from "./components/sections/Skills";
import { portfolioData } from "./data/portfolio";

export function App() {
  const {
    profile,
    navItems,
    about,
    servicesHeading,
    servicesIntro,
    services,
    projectsHeading,
    projectsSubtitle,
    projectFilters,
    projects,
    skillsHeading,
    skills,
    experienceHeading,
    experience,
    contact,
  } = portfolioData;

  return (
    <div className="min-h-screen bg-black text-text-primary flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-md focus:bg-text-primaryfocus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to main content
      </a>

      <Navbar
        brandMark={profile.brandMark}
        fullName={profile.fullName}
        navItems={navItems}
      />

      <main id="main-content" className="flex-1">
        <Hero profile={profile} />
        <About about={about} />
        <Services
          heading={servicesHeading}
          intro={servicesIntro}
          services={services}
        />
        <Projects
          heading={projectsHeading}
          subtitle={projectsSubtitle}
          filters={projectFilters}
          projects={projects}
        />
        <Skills heading={skillsHeading} skillGroups={skills} />
        <Experience heading={experienceHeading} items={experience} />
        <Contact contact={contact} profile={profile} />
      </main>

      <Footer profile={profile} navItems={navItems} />
    </div>
  );
}

export default App;
