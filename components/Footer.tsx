import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer container">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span>{profile.location} · {profile.status}</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
