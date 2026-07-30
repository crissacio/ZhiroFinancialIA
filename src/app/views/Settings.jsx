import ProfileCard from "@/components/ui/ProfileCard/ProfileCard";
import PreferenceCard from "@/components/ui/PreferenceCard/PreferenceCard";
import AISettingsCard from "@/components/ui/AISettingsCard/AISettingsCard";
import ThemeToggle from "@/components/ui/ThemeToggle/ThemeToggle";
import Card from "@/components/ui/Card/Card";

function Settings() {
  return (
    <div>
      <h1>Configuración</h1>

      <p>Personaliza tu experiencia financiera.</p>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(300px, 1fr))",
          gap: "1.5rem",
          marginTop: "2rem",
        }}
      >
        <ProfileCard />

        <PreferenceCard />

        <AISettingsCard />

        <Card>
          <h2>Apariencia</h2>

          <p>Elegí el tema de la aplicación.</p>

          <ThemeToggle />
        </Card>
      </section>
    </div>
  );
}

export default Settings;