"use client";

import Link from "next/link";
import { useActionState } from "react";
import { deleteCategory, saveCategory } from "@/app/admin/actions";
import { ConfirmButton } from "./ConfirmButton";
import { ImageUploader } from "./ImageUploader";
import { Card, FormStatus, hintCls, inputCls, labelCls } from "./ui";
import { keepFormSubmit } from "./useKeepForm";

export type CategoryFormValues = { id: string; slug: string; name: string; blurb: string; image?: string; active: boolean };

export function CategoryForm({ category }: { category?: CategoryFormValues }) {
  const [state, action, pending] = useActionState(saveCategory, undefined);
  const c = category;
  return (
    <form onSubmit={keepFormSubmit(action)} className="max-w-4xl space-y-5 sm:space-y-6">
      {c && <input type="hidden" name="id" value={c.id} />}
      <Card title="Details">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelCls}>Name<input name="name" required maxLength={40} defaultValue={c?.name} placeholder="Phone cases" className={inputCls} /></label>
          <label className={labelCls}>
            Web address
            <input name="slug" defaultValue={c?.slug} disabled={!!c} maxLength={40} placeholder="made from the name" className={inputCls} />
            <span className={hintCls}>{c ? "Stays the same, so links people have saved keep working." : "Shown as /collections/phone-cases. It can't be changed later."}</span>
          </label>
          <label className={`${labelCls} sm:col-span-2`}>
            Short description<input name="blurb" required maxLength={100} defaultValue={c?.blurb} placeholder="Slim, tough and clear cases" className={inputCls} />
            <span className={hintCls}>Shown on the home page and at the top of the category page. No full stop needed.</span>
          </label>
        </div>
        <label className="mt-4 flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={c?.active ?? true} className="h-4 w-4 accent-[var(--color-ink)]" /> Visible in store</label>
        <p className={hintCls}>Hiding a category removes it from menus and closes its page. Its products stay on sale under Shop all.</p>
      </Card>
      <Card title="Photo" description="Optional. Used on the home page tile. Without one, a product from the category is shown.">
        <div className="max-w-60"><ImageUploader name="image" max={1} aspect="aspect-square" initial={c?.image ? [c.image] : []} /></div>
      </Card>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className="btn btn-dark disabled:opacity-60">{pending ? "Saving…" : c ? "Save category" : "Add category"}</button>
        <Link href="/admin/categories" className="btn btn-outline">Cancel</Link>
        <FormStatus state={state} />
      </div>
    </form>
  );
}

export function DeleteCategoryForm({ id, name, count, others }: { id: string; name: string; count: number; others: { slug: string; name: string }[] }) {
  const [state, action, pending] = useActionState(deleteCategory, undefined);
  const items = `${count} ${count === 1 ? "product" : "products"}`;
  return (
    <form onSubmit={keepFormSubmit(action)} className="mt-12 max-w-4xl space-y-3 border-t border-line pt-6">
      <input type="hidden" name="id" value={id} />
      {count > 0 ? (
        <label className={`${labelCls} max-w-sm`}>
          Before deleting, move its {items} to
          <select name="moveTo" required defaultValue="" className={inputCls}>
            <option value="" disabled>Choose a category</option>
            {others.map((o) => <option key={o.slug} value={o.slug}>{o.name}</option>)}
          </select>
        </label>
      ) : (
        <p className="text-sm text-muted">This category has no products.</p>
      )}
      <fieldset disabled={pending}>
        <ConfirmButton message={`Delete the category “${name}”?${count ? ` Its ${items} will be moved first.` : ""} This can't be undone.`} className="text-sm text-red-700 underline underline-offset-4 disabled:opacity-60">
          Delete category
        </ConfirmButton>
      </fieldset>
      <FormStatus state={state} />
    </form>
  );
}
