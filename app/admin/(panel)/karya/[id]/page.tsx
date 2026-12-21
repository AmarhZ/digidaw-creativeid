import { notFound } from "next/navigation";
import { WorkForm } from "@/components/admin/WorkForm";
import type { Work } from "@/lib/content";
import { createClient, hasSupabase } from "@/lib/supabase/server";

export default async function EditWork({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!hasSupabase) notFound();
  const supabase = await createClient();
  const { data } = await supabase.from("works").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <h1 className="h h1">Ubah Karya</h1>
      <WorkForm work={data as Work} />
    </>
  );
}
