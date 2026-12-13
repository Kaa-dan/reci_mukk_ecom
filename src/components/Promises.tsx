import { promises } from "@/lib/site";
import { Icon } from "./Icon";

export function Promises() {
  return (
    <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {promises.map((p) => (
        <li key={p.title} className="bg-ivory p-6 text-center sm:p-8">
          <Icon name={p.icon} className="mx-auto h-8 w-8 text-gold-dark" />
          <h3 className="mt-4 font-serif text-2xl">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
        </li>
      ))}
    </ul>
  );
}
