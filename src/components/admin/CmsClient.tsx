"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { INDIAN_STATES_AND_UTS } from "@/lib/constants";
import { slugify } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import type { BlogPost, Course, CourseCategory, FaqItem, Institution } from "@/types/database";

interface CmsClientProps {
  categories: CourseCategory[];
  courses: Course[];
  institutions: Institution[];
  posts: BlogPost[];
  faqs: FaqItem[];
  refundPolicyEnabled: boolean;
  aboutStoryText: string;
  aboutStoryPublished: boolean;
  teamSectionEnabled: boolean;
  officeHours: string;
  adminId: string;
}

type Tab = "courses" | "institutions" | "posts" | "faqs" | "settings";

export function CmsClient(props: CmsClientProps) {
  const router = useRouter();
  const [tab, setTab] = React.useState<Tab>("courses");
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  // Add institution form
  const [instName, setInstName] = React.useState("");
  const [instState, setInstState] = React.useState("Uttar Pradesh");
  const [instCity, setInstCity] = React.useState("");
  const [instWebsite, setInstWebsite] = React.useState("");
  const [instContact, setInstContact] = React.useState("");

  // Add FAQ form
  const [faqQ, setFaqQ] = React.useState("");
  const [faqA, setFaqA] = React.useState("");

  // Settings form
  const [refundEnabled, setRefundEnabled] = React.useState(props.refundPolicyEnabled);
  const [storyText, setStoryText] = React.useState(props.aboutStoryText);
  const [storyPub, setStoryPub] = React.useState(props.aboutStoryPublished);
  const [teamEnabled, setTeamEnabled] = React.useState(props.teamSectionEnabled);
  const [hours, setHours] = React.useState(props.officeHours);

  const act = async (fn: () => Promise<string>) => {
    setBusy(true);
    setStatusMsg(null);
    try {
      const msg = await fn();
      setStatusMsg(msg);
      router.refresh();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Operation failed.");
    } finally {
      setBusy(false);
    }
  };

  const toggleCourseFlag = (id: string, field: "is_verified" | "is_published", next: boolean) =>
    act(async () => {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const payload: Record<string, unknown> = { [field]: next };
      if (field === "is_verified") {
        payload.verified_by = next ? props.adminId : null;
        payload.verified_at = next ? new Date().toISOString() : null;
      }
      const { error } = await supabase.from("courses").update(payload).eq("id", id);
      if (error) throw new Error(error.message);
      return `Course updated (${field} = ${next}).`;
    });

  const addInstitution = () =>
    act(async () => {
      if (!instName.trim() || !instCity.trim()) {
        throw new Error("Institution name and city are required.");
      }
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const { error } = await supabase.from("institutions").insert({
        slug: slugify(`${instName}-${instCity}`),
        name: instName.trim(),
        state: instState,
        city: instCity.trim(),
        official_website: instWebsite.trim() || null,
        admission_contact: instContact.trim() || null,
        study_modes: ["Regular"],
        is_verified: false,
        is_published: false,
        created_by: props.adminId,
      });
      if (error) throw new Error(error.message);
      setInstName("");
      setInstCity("");
      setInstWebsite("");
      setInstContact("");
      return "Institution added as unpublished draft. Verify details before publishing.";
    });

  const toggleInstitutionFlag = (id: string, field: "is_verified" | "is_published", next: boolean) =>
    act(async () => {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const payload: Record<string, unknown> = { [field]: next };
      if (field === "is_verified" && next) {
        payload.verified_by = props.adminId;
        payload.last_verified_at = new Date().toISOString().slice(0, 10);
      }
      const { error } = await supabase.from("institutions").update(payload).eq("id", id);
      if (error) throw new Error(error.message);
      return "Institution updated.";
    });

  const togglePostPublish = (id: string, next: boolean) =>
    act(async () => {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const { error } = await supabase
        .from("blog_posts")
        .update({
          is_published: next,
          published_at: next ? new Date().toISOString() : null,
        })
        .eq("id", id);
      if (error) throw new Error(error.message);
      return next ? "Post published." : "Post unpublished.";
    });

  const addFaq = () =>
    act(async () => {
      if (!faqQ.trim() || !faqA.trim()) throw new Error("Question and answer are required.");
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const { error } = await supabase.from("faqs").insert({
        question: faqQ.trim(),
        answer: faqA.trim(),
        is_published: false,
      });
      if (error) throw new Error(error.message);
      setFaqQ("");
      setFaqA("");
      return "FAQ added as unpublished draft.";
    });

  const toggleFaqPublish = (id: string, next: boolean) =>
    act(async () => {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const { error } = await supabase.from("faqs").update({ is_published: next }).eq("id", id);
      if (error) throw new Error(error.message);
      return "FAQ updated.";
    });

  const saveSettings = () =>
    act(async () => {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const rows = [
        { key: "refund_policy_enabled", value: { enabled: refundEnabled }, is_public: true },
        {
          key: "about_story",
          value: { text: storyText.trim(), is_published: storyPub },
          is_public: true,
        },
        { key: "team_section_enabled", value: { enabled: teamEnabled }, is_public: true },
        { key: "office_hours", value: { text: hours.trim() }, is_public: true },
      ];
      for (const row of rows) {
        const { error } = await supabase.from("site_settings").upsert({
          ...row,
          updated_by: props.adminId,
        });
        if (error) throw new Error(error.message);
      }
      return "Site settings saved.";
    });

  const tabs: Array<{ key: Tab; label: string }> = [
    { key: "courses", label: `Courses (${props.courses.length})` },
    { key: "institutions", label: `Institutions (${props.institutions.length})` },
    { key: "posts", label: `Posts (${props.posts.length})` },
    { key: "faqs", label: `FAQs (${props.faqs.length})` },
    { key: "settings", label: "Site Settings" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              tab === t.key
                ? "bg-forest text-white"
                : "border border-line bg-white text-navy hover:bg-cream"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {statusMsg ? (
        <div role="status" className="rounded-xl border border-forest/30 bg-forest-soft px-4 py-2.5 text-sm font-medium text-forest">
          {statusMsg}
        </div>
      ) : null}

      {tab === "courses" ? (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-xs uppercase text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Course</th>
                  <th className="px-4 py-3 font-semibold">Verified</th>
                  <th className="px-4 py-3 font-semibold">Published</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {props.courses.map((c) => (
                  <tr key={c.id}>
                    <td className="px-5 py-3">
                      <strong className="text-navy">{c.name}</strong>
                      <span className="block text-xs text-muted">
                        Fees verified: {c.fees_verified ? "Yes" : "No"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone={c.is_verified ? "forest" : "warning"}>
                        {c.is_verified ? "Verified" : "Unverified"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone={c.is_published ? "forest" : "neutral"}>
                        {c.is_published ? "Published" : "Hidden"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={busy}
                        onClick={() => toggleCourseFlag(c.id, "is_verified", !c.is_verified)}
                      >
                        {c.is_verified ? "Unverify" : "Verify"}
                      </Button>
                      <Button
                        size="sm"
                        variant="primary"
                        disabled={busy}
                        onClick={() => toggleCourseFlag(c.id, "is_published", !c.is_published)}
                      >
                        {c.is_published ? "Unpublish" : "Publish"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : null}

      {tab === "institutions" ? (
        <div className="space-y-5">
          <Card className="p-6 space-y-4">
            <h2 className="font-heading text-lg font-semibold text-navy">
              Add Institution Draft
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <input
                type="text"
                placeholder="Official institution name"
                value={instName}
                onChange={(e) => setInstName(e.target.value)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              />
              <select
                value={instState}
                onChange={(e) => setInstState(e.target.value)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              >
                {INDIAN_STATES_AND_UTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="City"
                value={instCity}
                onChange={(e) => setInstCity(e.target.value)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              />
              <input
                type="url"
                placeholder="Official website URL"
                value={instWebsite}
                onChange={(e) => setInstWebsite(e.target.value)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              />
              <input
                type="text"
                placeholder="Official admission contact"
                value={instContact}
                onChange={(e) => setInstContact(e.target.value)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              />
              <Button size="sm" variant="gold" disabled={busy} onClick={addInstitution}>
                Add Draft
              </Button>
            </div>
          </Card>

          <Card className="p-0 overflow-hidden">
            {props.institutions.length === 0 ? (
              <p className="p-8 text-center text-sm text-muted">
                No institutions added yet. Public directory remains empty until verified and published.
              </p>
            ) : (
              <div className="divide-y divide-line">
                {props.institutions.map((inst) => (
                  <div key={inst.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <strong className="text-navy">{inst.name}</strong>
                      <p className="text-xs text-muted">
                        {inst.city}, {inst.state}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={inst.is_verified ? "forest" : "warning"}>
                        {inst.is_verified ? "Verified" : "Draft"}
                      </Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={busy}
                        onClick={() => toggleInstitutionFlag(inst.id, "is_verified", !inst.is_verified)}
                      >
                        {inst.is_verified ? "Unverify" : "Verify"}
                      </Button>
                      <Button
                        size="sm"
                        variant="primary"
                        disabled={busy}
                        onClick={() => toggleInstitutionFlag(inst.id, "is_published", !inst.is_published)}
                      >
                        {inst.is_published ? "Unpublish" : "Publish"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      ) : null}

      {tab === "posts" ? (
        <Card className="divide-y divide-line p-0 overflow-hidden">
          {props.posts.length === 0 ? (
            <p className="p-8 text-center text-sm text-muted">
              No blog posts or outlines found. Run <code>supabase/seed.sql</code> to load the 6 unpublished draft outlines.
            </p>
          ) : (
            props.posts.map((post) => (
              <div key={post.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <strong className="text-navy">{post.title}</strong>
                    <Badge tone="navy">{post.content_type}</Badge>
                    <Badge tone={post.is_published ? "forest" : "warning"}>
                      {post.is_published ? "Published" : "Unpublished Draft"}
                    </Badge>
                  </div>
                  {post.outline_notes ? (
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-xs text-muted">
                      {post.outline_notes}
                    </pre>
                  ) : null}
                </div>
                <Button
                  size="sm"
                  variant={post.is_published ? "outline" : "primary"}
                  disabled={busy}
                  onClick={() => togglePostPublish(post.id, !post.is_published)}
                >
                  {post.is_published ? "Unpublish" : "Publish"}
                </Button>
              </div>
            ))
          )}
        </Card>
      ) : null}

      {tab === "faqs" ? (
        <div className="space-y-5">
          <Card className="p-6 space-y-3">
            <h2 className="font-heading text-lg font-semibold text-navy">Add FAQ</h2>
            <input
              type="text"
              placeholder="Question"
              value={faqQ}
              onChange={(e) => setFaqQ(e.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
            />
            <textarea
              rows={3}
              placeholder="Verified answer"
              value={faqA}
              onChange={(e) => setFaqA(e.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
            />
            <Button size="sm" variant="gold" disabled={busy} onClick={addFaq}>
              Add FAQ Draft
            </Button>
          </Card>

          <Card className="divide-y divide-line p-0 overflow-hidden">
            {props.faqs.length === 0 ? (
              <p className="p-8 text-center text-sm text-muted">No FAQs added yet.</p>
            ) : (
              props.faqs.map((f) => (
                <div key={f.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <strong className="text-navy">{f.question}</strong>
                    <p className="mt-1 text-xs text-muted">{f.answer}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busy}
                    onClick={() => toggleFaqPublish(f.id, !f.is_published)}
                  >
                    {f.is_published ? "Unpublish" : "Publish"}
                  </Button>
                </div>
              ))
            )}
          </Card>
        </div>
      ) : null}

      {tab === "settings" ? (
        <Card className="p-6 space-y-5 max-w-2xl">
          <label className="flex items-start gap-2.5 text-sm text-navy">
            <input
              type="checkbox"
              checked={refundEnabled}
              onChange={(e) => setRefundEnabled(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-forest"
            />
            <span>
              <strong>Enable Refund / Cancellation Policy</strong> — shows footer link and activates <code>/refund-policy</code>.
            </span>
          </label>

          <label className="flex items-start gap-2.5 text-sm text-navy">
            <input
              type="checkbox"
              checked={teamEnabled}
              onChange={(e) => setTeamEnabled(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-forest"
            />
            <span>
              <strong>Show Team Section on About Page</strong> (only appears when published team members exist).
            </span>
          </label>

          <div>
            <label htmlFor="story-text" className="block text-sm font-semibold text-navy">
              About Us — Our Story
            </label>
            <textarea
              id="story-text"
              rows={5}
              value={storyText}
              onChange={(e) => setStoryText(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              placeholder="Write your real organisation story..."
            />
            <label className="mt-2 inline-flex items-center gap-2 text-xs text-navy">
              <input
                type="checkbox"
                checked={storyPub}
                onChange={(e) => setStoryPub(e.target.checked)}
                className="h-4 w-4 accent-forest"
              />
              Publish Story on /about
            </label>
          </div>

          <div>
            <label htmlFor="office-hours" className="block text-sm font-semibold text-navy">
              Confirmed Counselling Hours (optional)
            </label>
            <input
              id="office-hours"
              type="text"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              placeholder="e.g. Monday – Saturday, 10:00 AM – 6:00 PM"
              className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
            />
          </div>

          <Button variant="primary" size="md" disabled={busy} onClick={saveSettings}>
            Save Settings
          </Button>
        </Card>
      ) : null}
    </div>
  );
}
