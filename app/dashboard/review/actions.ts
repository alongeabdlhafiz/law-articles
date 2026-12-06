"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function reviewSubmission(formData: FormData) {
  const id = String(formData.get("id") || "");
  const decision = formData.get("decision");
  const note = String(formData.get("note") || "").trim();

  if (!id || (decision !== "approved" && decision !== "rejected")) return;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  const { data: me } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (me?.role !== "admin") return;

  await supabase
    .from("submissions")
    .update({
      status: decision,
      admin_note: note || null,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", id);

  revalidatePath("/dashboard/review");
  revalidatePath("/dashboard");
  revalidatePath("/community");
  revalidatePath("/");
}

export async function deleteSubmission(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (!id) return;

  // Only a logged-in admin may delete
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  const { data: me } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (me?.role !== "admin") return;

  const admin = createAdminClient();

  const { data: row } = await admin
    .from("submissions")
    .select("file_path")
    .eq("id", id)
    .maybeSingle();
  if (!row) return;

  // Delete the file first; if that fails, keep the row so nothing is orphaned
  const { error: fileError } = await admin.storage
    .from("submissions")
    .remove([row.file_path]);
  if (fileError) return;

  await admin.from("submissions").delete().eq("id", id);

  revalidatePath("/dashboard/review");
  revalidatePath("/dashboard");
  revalidatePath("/community");
  revalidatePath("/");
}