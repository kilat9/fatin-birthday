import EnvelopeCard from "./components/EnvelopeCard.jsx";
import { BIRTHDAY_CONFIG } from "./data/birthdayConfig.js";

export default function App() {
  return (
    <main>
      <EnvelopeCard config={BIRTHDAY_CONFIG} />
    </main>
  );
}
