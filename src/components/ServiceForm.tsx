"use client";

import { services } from "@/lib/services";
import { repairMessage, whatsappLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";

const field = "mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-base font-normal outline-none focus:border-ink";
const label = "block text-sm font-medium";

/** Writes the repair request as a WhatsApp message. Nothing is saved by the shop. */
export function ServiceForm() {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const url = whatsappLink(repairMessage({ model: get("model"), service: get("service"), note: get("note") }));
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url; // new tab blocked, common in in-app browsers
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className={label}>
        Phone brand and model
        <input name="model" required maxLength={80} pattern=".*\S.*" title="Enter your phone's brand and model" placeholder="e.g. Samsung Galaxy A54" autoComplete="off" className={field} />
      </label>
      <label className={label}>
        What needs fixing?
        <select name="service" required defaultValue="" className={field}>
          <option value="" disabled>Choose a repair</option>
          {services.map((s) => <option key={s.name}>{s.name}</option>)}
          <option>Not sure</option>
        </select>
      </label>
      <label className={label}>
        Anything else? <span className="font-normal text-muted">(optional)</span>
        <textarea name="note" rows={3} maxLength={500} placeholder="When it started, or what happened" className={field} />
      </label>
      <button type="submit" className="btn btn-dark w-full">
        <Icon name="chat" className="h-5 w-5" />
        Continue on WhatsApp
      </button>
      <p className="text-sm text-muted">Opens WhatsApp with your message written. You can edit it before you send.</p>
    </form>
  );
}
