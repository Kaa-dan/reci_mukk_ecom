import { promises } from "@/lib/site";
import { Icon } from "./Icon";

export function Promises() {
  return (
    <ul className="grid gap-x-8 gap-y-6 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-4">
      {promises.map((p) => (
        <li key={p.title} className="flex gap-4 lg:block">
          <Icon name={p.icon} className="h-6 w-6 shrink-0 text-signal-dark" />
          <div className="lg:mt-4">
            <h3 className="font-display text-lg">{p.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
