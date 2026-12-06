"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ExternalLink,
  Loader2,
  Lock,
  LogOut,
  Save,
  ShieldCheck,
} from "lucide-react";
import type { SiteContent } from "@/lib/content-types";
import {
  Card,
  Field,
  IconField,
  ImageField,
  ItemsList,
  LinesField,
  NumberInput,
  TextArea,
  TextInput,
  VideoField,
  inputCls,
} from "@/components/admin/fields";

type TabId =
  | "hero"
  | "stats"
  | "marquee"
  | "projects"
  | "services"
  | "why"
  | "video"
  | "founder"
  | "academy"
  | "testimonials"
  | "faq"
  | "cta"
  | "footer"
  | "settings";

const TABS: { id: TabId; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "stats", label: "Achievements" },
  { id: "marquee", label: "Marquee" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "why", label: "Why Choose" },
  { id: "video", label: "Video" },
  { id: "founder", label: "Founder" },
  { id: "academy", label: "Academy" },
  { id: "testimonials", label: "Testimonials" },
  { id: "faq", label: "FAQ" },
  { id: "cta", label: "CTA" },
  { id: "footer", label: "Footer" },
  { id: "settings", label: "Settings" },
];

interface TabProps {
  c: SiteContent;
  patch: (fn: (draft: SiteContent) => void) => void;
}

/* ================================ TABS ================================ */

function HeroTab({ c, patch }: TabProps) {
  return (
    <div className="space-y-5">
      <Card title="Hero Text">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Greeting">
            <TextInput
              value={c.hero.greeting}
              onChange={(v) => patch((d) => void (d.hero.greeting = v))}
            />
          </Field>
          <Field label="Brand Name" hint='The "Ecom" part is shown in blue'>
            <TextInput
              value={c.hero.brandName}
              onChange={(v) => patch((d) => void (d.hero.brandName = v))}
            />
          </Field>
        </div>
        <Field label="Big Title Lines" hint="Last line is shown in blue">
          <div className="space-y-2">
            {c.hero.titleLines.map((line, i) => (
              <div key={i} className="flex gap-2">
                <TextInput
                  value={line}
                  onChange={(v) =>
                    patch((d) => void (d.hero.titleLines[i] = v))
                  }
                />
                <button
                  type="button"
                  aria-label="Remove line"
                  onClick={() =>
                    patch(
                      (d) =>
                        void (d.hero.titleLines = d.hero.titleLines.filter(
                          (_, idx) => idx !== i,
                        )),
                    )
                  }
                  className="rounded-md border border-white/15 px-3 text-xs text-zinc-400 hover:border-red-500/60 hover:text-red-400"
                >
                  ✕
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => patch((d) => void d.hero.titleLines.push("New Line"))}
              className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent-hover"
            >
              + Add Line
            </button>
          </div>
        </Field>
        <Field label="Intro Paragraph">
          <TextArea
            value={c.hero.intro}
            rows={4}
            onChange={(v) => patch((d) => void (d.hero.intro = v))}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Primary Button Label">
            <TextInput
              value={c.hero.primaryCta.label}
              onChange={(v) => patch((d) => void (d.hero.primaryCta.label = v))}
            />
          </Field>
          <Field label="Primary Button Link">
            <TextInput
              value={c.hero.primaryCta.href}
              onChange={(v) => patch((d) => void (d.hero.primaryCta.href = v))}
            />
          </Field>
          <Field label="Secondary Button Label">
            <TextInput
              value={c.hero.secondaryCta.label}
              onChange={(v) =>
                patch((d) => void (d.hero.secondaryCta.label = v))
              }
            />
          </Field>
          <Field label="Secondary Button Link">
            <TextInput
              value={c.hero.secondaryCta.href}
              onChange={(v) => patch((d) => void (d.hero.secondaryCta.href = v))}
            />
          </Field>
        </div>
      </Card>

      <Card title="Hero Banner Image" desc="The wide banner under the title">
        <ImageField
          label="Banner Image"
          value={c.hero.image}
          onChange={(v) => patch((d) => void (d.hero.image = v))}
        />
        <Field label="Availability Badge Text">
          <TextInput
            value={c.hero.availabilityText}
            onChange={(v) => patch((d) => void (d.hero.availabilityText = v))}
          />
        </Field>
      </Card>

      <Card
        title="Banner Overlay"
        desc="The GROW tag, message and logo shown over the banner"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Tag Text (yellow badge)">
            <TextInput
              value={c.hero.overlay.tagText}
              onChange={(v) => patch((d) => void (d.hero.overlay.tagText = v))}
            />
          </Field>
          <Field label="Message (green text)">
            <TextInput
              value={c.hero.overlay.message}
              onChange={(v) => patch((d) => void (d.hero.overlay.message = v))}
            />
          </Field>
        </div>
        <ImageField
          label="Overlay Logo"
          value={c.hero.overlay.logoUrl}
          onChange={(v) => patch((d) => void (d.hero.overlay.logoUrl = v))}
        />
      </Card>
    </div>
  );
}

function StatsTab({ c, patch }: TabProps) {
  return (
    <Card
      title="Achievement Numbers"
      desc="Shown right after the platform marquee, before Featured Projects"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Overline (small text above title)">
          <TextInput
            value={c.stats.overline}
            onChange={(v) => patch((d) => void (d.stats.overline = v))}
          />
        </Field>
        <Field label="Section Title">
          <TextInput
            value={c.stats.title}
            onChange={(v) => patch((d) => void (d.stats.title = v))}
          />
        </Field>
      </div>
      <ItemsList
        label="Stat Cards"
        items={c.stats.items}
        onChange={(items) => patch((d) => void (d.stats.items = items))}
        createItem={() => ({
          value: 10,
          suffix: "+",
          decimals: 0,
          label: "New Stat",
        })}
        render={(item, update) => (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Number">
              <NumberInput
                value={item.value}
                onChange={(v) => update((it) => ({ ...it, value: v }))}
              />
            </Field>
            <Field label="Suffix" hint="e.g. + or %">
              <TextInput
                value={item.suffix}
                onChange={(v) => update((it) => ({ ...it, suffix: v }))}
              />
            </Field>
            <Field label="Decimals">
              <NumberInput
                value={item.decimals}
                min={0}
                max={2}
                onChange={(v) => update((it) => ({ ...it, decimals: v }))}
              />
            </Field>
            <Field label="Label">
              <TextInput
                value={item.label}
                onChange={(v) => update((it) => ({ ...it, label: v }))}
              />
            </Field>
          </div>
        )}
      />
    </Card>
  );
}

function MarqueeTab({ c, patch }: TabProps) {
  return (
    <Card
      title="Platform Marquee"
      desc="The scrolling platform names strip under the hero"
    >
      <ItemsList
        label="Platforms"
        items={c.marquee.platforms}
        onChange={(platforms) => patch((d) => void (d.marquee.platforms = platforms))}
        createItem={() => "New Platform"}
        render={(item, update) => (
          <TextInput value={item} onChange={(v) => update(() => v)} />
        )}
      />
    </Card>
  );
}

function ProjectsTab({ c, patch }: TabProps) {
  return (
    <div className="space-y-5">
      <Card title="Section Heading">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Overline">
            <TextInput
              value={c.projects.overline}
              onChange={(v) => patch((d) => void (d.projects.overline = v))}
            />
          </Field>
          <Field label="Title">
            <TextInput
              value={c.projects.title}
              onChange={(v) => patch((d) => void (d.projects.title = v))}
            />
          </Field>
        </div>
        <Field label="Subtitle">
          <TextArea
            value={c.projects.sub}
            onChange={(v) => patch((d) => void (d.projects.sub = v))}
          />
        </Field>
        <Field label="Footnote (small text under the grid)">
          <TextInput
            value={c.projects.footnote}
            onChange={(v) => patch((d) => void (d.projects.footnote = v))}
          />
        </Field>
      </Card>
      <Card title="Project Cards">
        <ItemsList
          label="Projects"
          items={c.projects.items}
          onChange={(items) => patch((d) => void (d.projects.items = items))}
          createItem={() => ({
            title: "New Project",
            slug: "",
            meta: "Category · Details",
            result: "Result badge",
            img: "/images/case-tiktok-uk.png",
            alt: "Project image",
            overview: "",
            description: "",
            purpose: "",
            problem: "",
            features: [],
            technologies: [],
            development: "",
            contribution: "",
            liveUrl: "",
            githubUrl: "",
          })}
          render={(item, update) => (
            <div className="space-y-3">
              <Field label="Title">
                <TextInput
                  value={item.title}
                  onChange={(v) => update((it) => ({ ...it, title: v }))}
                />
              </Field>
              <Field
                label="URL Slug"
                hint="Page URL: /projects/your-slug — leave empty to auto-generate from the title"
              >
                <TextInput
                  value={item.slug ?? ""}
                  onChange={(v) => update((it) => ({ ...it, slug: v }))}
                  placeholder="auto-generated from title"
                />
              </Field>
              <Field label="Meta Line">
                <TextInput
                  value={item.meta}
                  onChange={(v) => update((it) => ({ ...it, meta: v }))}
                />
              </Field>
              <Field label="Result Badge">
                <TextInput
                  value={item.result}
                  onChange={(v) => update((it) => ({ ...it, result: v }))}
                />
              </Field>
              <ImageField
                label="Card Image"
                value={item.img}
                onChange={(v) => update((it) => ({ ...it, img: v }))}
              />
              <Field label="Image Alt Text">
                <TextInput
                  value={item.alt}
                  onChange={(v) => update((it) => ({ ...it, alt: v }))}
                />
              </Field>

              <div className="rounded-lg border border-dashed border-white/15 p-4">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-accent">
                  Detail Page Content (shown at /projects/slug)
                </p>
                <div className="space-y-3">
                  <Field label="Overview (shown under the title)">
                    <TextArea
                      value={item.overview ?? ""}
                      onChange={(v) => update((it) => ({ ...it, overview: v }))}
                      rows={3}
                    />
                  </Field>
                  <Field label="Detailed Description">
                    <TextArea
                      value={item.description ?? ""}
                      onChange={(v) =>
                        update((it) => ({ ...it, description: v }))
                      }
                      rows={4}
                    />
                  </Field>
                  <Field label="Project Purpose">
                    <TextArea
                      value={item.purpose ?? ""}
                      onChange={(v) => update((it) => ({ ...it, purpose: v }))}
                      rows={3}
                    />
                  </Field>
                  <Field label="The Problem It Solves">
                    <TextArea
                      value={item.problem ?? ""}
                      onChange={(v) => update((it) => ({ ...it, problem: v }))}
                      rows={3}
                    />
                  </Field>
                  <LinesField
                    label="Key Features"
                    value={item.features ?? []}
                    onChange={(v) => update((it) => ({ ...it, features: v }))}
                    rows={5}
                  />
                  <LinesField
                    label="Technologies Used"
                    value={item.technologies ?? []}
                    onChange={(v) =>
                      update((it) => ({ ...it, technologies: v }))
                    }
                    rows={4}
                  />
                  <Field label="Development Details">
                    <TextArea
                      value={item.development ?? ""}
                      onChange={(v) =>
                        update((it) => ({ ...it, development: v }))
                      }
                      rows={4}
                    />
                  </Field>
                  <Field label="Our Contribution">
                    <TextArea
                      value={item.contribution ?? ""}
                      onChange={(v) =>
                        update((it) => ({ ...it, contribution: v }))
                      }
                      rows={3}
                    />
                  </Field>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field
                      label="Live Demo URL"
                      hint="Optional — leave empty to hide the button"
                    >
                      <TextInput
                        value={item.liveUrl ?? ""}
                        onChange={(v) => update((it) => ({ ...it, liveUrl: v }))}
                        placeholder="https://... (optional)"
                      />
                    </Field>
                    <Field
                      label="GitHub URL"
                      hint="Optional — leave empty to hide the button"
                    >
                      <TextInput
                        value={item.githubUrl ?? ""}
                        onChange={(v) =>
                          update((it) => ({ ...it, githubUrl: v }))
                        }
                        placeholder="https://github.com/... (optional)"
                      />
                    </Field>
                  </div>
                </div>
              </div>
            </div>
          )}
        />
      </Card>
    </div>
  );
}

function ServicesTab({ c, patch }: TabProps) {
  return (
    <div className="space-y-5">
      <Card title="Section Heading">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Overline">
            <TextInput
              value={c.services.overline}
              onChange={(v) => patch((d) => void (d.services.overline = v))}
            />
          </Field>
          <Field label="Title">
            <TextInput
              value={c.services.title}
              onChange={(v) => patch((d) => void (d.services.title = v))}
            />
          </Field>
        </div>
        <Field label="Subtitle">
          <TextArea
            value={c.services.sub}
            onChange={(v) => patch((d) => void (d.services.sub = v))}
          />
        </Field>
      </Card>
      <Card title="Service Cards">
        <ItemsList
          label="Services"
          items={c.services.items}
          onChange={(items) => patch((d) => void (d.services.items = items))}
          createItem={() => ({
            icon: "Star",
            title: "New Service",
            desc: "Describe the service...",
            includes: [],
          })}
          render={(item, update) => (
            <div className="space-y-3">
              <IconField
                label="Icon"
                value={item.icon}
                onChange={(v) => update((it) => ({ ...it, icon: v }))}
              />
              <Field label="Title">
                <TextInput
                  value={item.title}
                  onChange={(v) => update((it) => ({ ...it, title: v }))}
                />
              </Field>
              <Field label="Description">
                <TextArea
                  value={item.desc}
                  onChange={(v) => update((it) => ({ ...it, desc: v }))}
                />
              </Field>
              <LinesField
                label="What's Included"
                value={item.includes ?? []}
                onChange={(v) => update((it) => ({ ...it, includes: v }))}
                rows={3}
              />
            </div>
          )}
        />
      </Card>
    </div>
  );
}

function WhyTab({ c, patch }: TabProps) {
  return (
    <div className="space-y-5">
      <Card title="Section Heading">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Overline">
            <TextInput
              value={c.whyChoose.overline}
              onChange={(v) => patch((d) => void (d.whyChoose.overline = v))}
            />
          </Field>
          <Field label="Title">
            <TextInput
              value={c.whyChoose.title}
              onChange={(v) => patch((d) => void (d.whyChoose.title = v))}
            />
          </Field>
        </div>
      </Card>
      <Card title="Reasons">
        <ItemsList
          label="Reasons"
          items={c.whyChoose.items}
          onChange={(items) => patch((d) => void (d.whyChoose.items = items))}
          createItem={() => ({
            num: "05",
            title: "New Reason",
            desc: "Describe the reason...",
          })}
          render={(item, update) => (
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-[100px_1fr]">
                <Field label="Number">
                  <TextInput
                    value={item.num}
                    onChange={(v) => update((it) => ({ ...it, num: v }))}
                  />
                </Field>
                <Field label="Title">
                  <TextInput
                    value={item.title}
                    onChange={(v) => update((it) => ({ ...it, title: v }))}
                  />
                </Field>
              </div>
              <Field label="Description">
                <TextArea
                  value={item.desc}
                  onChange={(v) => update((it) => ({ ...it, desc: v }))}
                />
              </Field>
            </div>
          )}
        />
      </Card>
      <Card title="Image & Badge">
        <ImageField
          label="Section Image"
          value={c.whyChoose.image}
          onChange={(v) => patch((d) => void (d.whyChoose.image = v))}
        />
        <Field label="Image Alt Text">
          <TextInput
            value={c.whyChoose.imageAlt}
            onChange={(v) => patch((d) => void (d.whyChoose.imageAlt = v))}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Badge Title">
            <TextInput
              value={c.whyChoose.badgeTitle}
              onChange={(v) => patch((d) => void (d.whyChoose.badgeTitle = v))}
            />
          </Field>
          <Field label="Badge Accent Word" hint="Shown in blue">
            <TextInput
              value={c.whyChoose.badgeAccent}
              onChange={(v) => patch((d) => void (d.whyChoose.badgeAccent = v))}
            />
          </Field>
        </div>
        <Field label="Badge Sub-text">
          <TextInput
            value={c.whyChoose.badgeSub}
            onChange={(v) => patch((d) => void (d.whyChoose.badgeSub = v))}
          />
        </Field>
      </Card>
    </div>
  );
}

function VideoTab({ c, patch }: TabProps) {
  return (
    <div className="space-y-5">
      <Card title="Section Heading">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Overline">
            <TextInput
              value={c.video.overline}
              onChange={(v) => patch((d) => void (d.video.overline = v))}
            />
          </Field>
          <Field label="Title">
            <TextInput
              value={c.video.title}
              onChange={(v) => patch((d) => void (d.video.title = v))}
            />
          </Field>
        </div>
        <Field label="Sub-text">
          <TextArea
            value={c.video.sub}
            rows={2}
            onChange={(v) => patch((d) => void (d.video.sub = v))}
          />
        </Field>
      </Card>
      <Card
        title="Showreel Video"
        desc="Upload your own video or paste a URL. MP4/WebM up to 32 MB."
      >
        <VideoField
          label="Video File"
          value={c.video.videoUrl}
          onChange={(v) => patch((d) => void (d.video.videoUrl = v))}
        />
        <ImageField
          label="Poster Image (shown before the video loads)"
          value={c.video.posterUrl}
          onChange={(v) => patch((d) => void (d.video.posterUrl = v))}
        />
        <Field label="Corner Chip Label">
          <TextInput
            value={c.video.chipLabel}
            onChange={(v) => patch((d) => void (d.video.chipLabel = v))}
          />
        </Field>
      </Card>
      <Card title="Caption & Button">
        <Field label="Caption Under The Video">
          <TextArea
            value={c.video.caption}
            rows={3}
            onChange={(v) => patch((d) => void (d.video.caption = v))}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Button Label">
            <TextInput
              value={c.video.ctaLabel}
              onChange={(v) => patch((d) => void (d.video.ctaLabel = v))}
            />
          </Field>
          <Field label="Button Link" hint="e.g. #contact or https://...">
            <TextInput
              value={c.video.ctaHref}
              onChange={(v) => patch((d) => void (d.video.ctaHref = v))}
            />
          </Field>
        </div>
      </Card>
    </div>
  );
}

function FounderTab({ c, patch }: TabProps) {
  return (
    <div className="space-y-5">
      <Card title="Founder Profile">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Overline">
            <TextInput
              value={c.founder.overline}
              onChange={(v) => patch((d) => void (d.founder.overline = v))}
            />
          </Field>
          <Field label="Section Title">
            <TextInput
              value={c.founder.title}
              onChange={(v) => patch((d) => void (d.founder.title = v))}
            />
          </Field>
          <Field label="Name">
            <TextInput
              value={c.founder.name}
              onChange={(v) => patch((d) => void (d.founder.name = v))}
            />
          </Field>
          <Field label="Role">
            <TextInput
              value={c.founder.role}
              onChange={(v) => patch((d) => void (d.founder.role = v))}
            />
          </Field>
        </div>
        <Field label="Bio">
          <TextArea
            value={c.founder.bio}
            rows={5}
            onChange={(v) => patch((d) => void (d.founder.bio = v))}
          />
        </Field>
        <ImageField
          label="Founder Photo"
          value={c.founder.image}
          onChange={(v) => patch((d) => void (d.founder.image = v))}
        />
        <Field label="Photo Alt Text">
          <TextInput
            value={c.founder.imageAlt}
            onChange={(v) => patch((d) => void (d.founder.imageAlt = v))}
          />
        </Field>
      </Card>
      <Card title="Experience List">
        <ItemsList
          label="Experience Rows"
          items={c.founder.experience}
          onChange={(experience) =>
            patch((d) => void (d.founder.experience = experience))
          }
          createItem={() => ({ role: "New Role", detail: "Details" })}
          render={(item, update) => (
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Role">
                <TextInput
                  value={item.role}
                  onChange={(v) => update((it) => ({ ...it, role: v }))}
                />
              </Field>
              <Field label="Detail (right side)">
                <TextInput
                  value={item.detail}
                  onChange={(v) => update((it) => ({ ...it, detail: v }))}
                />
              </Field>
            </div>
          )}
        />
      </Card>
      <Card title="Mission & Vision">
        <Field label="Mission">
          <TextArea
            value={c.founder.mission}
            rows={4}
            onChange={(v) => patch((d) => void (d.founder.mission = v))}
          />
        </Field>
        <Field label="Vision">
          <TextArea
            value={c.founder.vision}
            rows={4}
            onChange={(v) => patch((d) => void (d.founder.vision = v))}
          />
        </Field>
      </Card>
    </div>
  );
}

function AcademyTab({ c, patch }: TabProps) {
  return (
    <div className="space-y-5">
      <Card title="Section Heading">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Overline">
            <TextInput
              value={c.academy.overline}
              onChange={(v) => patch((d) => void (d.academy.overline = v))}
            />
          </Field>
          <Field label="Title">
            <TextInput
              value={c.academy.title}
              onChange={(v) => patch((d) => void (d.academy.title = v))}
            />
          </Field>
        </div>
        <Field label="Subtitle">
          <TextArea
            value={c.academy.sub}
            onChange={(v) => patch((d) => void (d.academy.sub = v))}
          />
        </Field>
      </Card>
      <Card title="Courses">
        <ItemsList
          label="Courses"
          items={c.academy.items}
          onChange={(items) => patch((d) => void (d.academy.items = items))}
          createItem={() => ({
            icon: "GraduationCap",
            title: "New Course",
            topics: "Topic 1 · Topic 2",
          })}
          render={(item, update) => (
            <div className="space-y-3">
              <IconField
                label="Icon"
                value={item.icon}
                onChange={(v) => update((it) => ({ ...it, icon: v }))}
              />
              <Field label="Course Title">
                <TextInput
                  value={item.title}
                  onChange={(v) => update((it) => ({ ...it, title: v }))}
                />
              </Field>
              <Field label="Topics">
                <TextInput
                  value={item.topics}
                  onChange={(v) => update((it) => ({ ...it, topics: v }))}
                />
              </Field>
            </div>
          )}
        />
      </Card>
      <Card title="Fee Bar">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Fee Label">
            <TextInput
              value={c.academy.feeLabel}
              onChange={(v) => patch((d) => void (d.academy.feeLabel = v))}
            />
          </Field>
          <Field label="Fee Amount">
            <TextInput
              value={c.academy.fee}
              onChange={(v) => patch((d) => void (d.academy.fee = v))}
            />
          </Field>
          <Field label="Enroll Button Label">
            <TextInput
              value={c.academy.enrollLabel}
              onChange={(v) => patch((d) => void (d.academy.enrollLabel = v))}
            />
          </Field>
          <Field label="Enroll Button Link">
            <TextInput
              value={c.academy.enrollHref}
              onChange={(v) => patch((d) => void (d.academy.enrollHref = v))}
            />
          </Field>
        </div>
        <Field label="Fee Note">
          <TextInput
            value={c.academy.feeNote}
            onChange={(v) => patch((d) => void (d.academy.feeNote = v))}
          />
        </Field>
      </Card>
    </div>
  );
}

function TestimonialsTab({ c, patch }: TabProps) {
  return (
    <div className="space-y-5">
      <Card title="Section Heading">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Overline">
            <TextInput
              value={c.testimonials.overline}
              onChange={(v) => patch((d) => void (d.testimonials.overline = v))}
            />
          </Field>
          <Field label="Title">
            <TextInput
              value={c.testimonials.title}
              onChange={(v) => patch((d) => void (d.testimonials.title = v))}
            />
          </Field>
        </div>
      </Card>
      <Card
        title="Reviews"
        desc="3 reviews are shown per slide in the carousel"
      >
        <ItemsList
          label="Reviews"
          items={c.testimonials.items}
          onChange={(items) => patch((d) => void (d.testimonials.items = items))}
          createItem={() => ({
            icon: "Star",
            quote: "Write the review here...",
            name: "Client Name",
            origin: "Country",
          })}
          render={(item, update) => (
            <div className="space-y-3">
              <IconField
                label="Avatar Icon"
                value={item.icon}
                onChange={(v) => update((it) => ({ ...it, icon: v }))}
              />
              <Field label="Review">
                <TextArea
                  value={item.quote}
                  rows={3}
                  onChange={(v) => update((it) => ({ ...it, quote: v }))}
                />
              </Field>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Name">
                  <TextInput
                    value={item.name}
                    onChange={(v) => update((it) => ({ ...it, name: v }))}
                  />
                </Field>
                <Field label="Origin">
                  <TextInput
                    value={item.origin}
                    onChange={(v) => update((it) => ({ ...it, origin: v }))}
                  />
                </Field>
              </div>
            </div>
          )}
        />
      </Card>
    </div>
  );
}

function FaqTab({ c, patch }: TabProps) {
  return (
    <div className="space-y-5">
      <Card title="Section Heading">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Overline">
            <TextInput
              value={c.faq.overline}
              onChange={(v) => patch((d) => void (d.faq.overline = v))}
            />
          </Field>
          <Field label="Title">
            <TextInput
              value={c.faq.title}
              onChange={(v) => patch((d) => void (d.faq.title = v))}
            />
          </Field>
        </div>
      </Card>
      <Card title="Questions">
        <ItemsList
          label="FAQ Items"
          items={c.faq.items}
          onChange={(items) => patch((d) => void (d.faq.items = items))}
          createItem={() => ({ q: "New question?", a: "The answer..." })}
          render={(item, update) => (
            <div className="space-y-3">
              <Field label="Question">
                <TextInput
                  value={item.q}
                  onChange={(v) => update((it) => ({ ...it, q: v }))}
                />
              </Field>
              <Field label="Answer">
                <TextArea
                  value={item.a}
                  rows={4}
                  onChange={(v) => update((it) => ({ ...it, a: v }))}
                />
              </Field>
            </div>
          )}
        />
      </Card>
    </div>
  );
}

function CtaTab({ c, patch }: TabProps) {
  return (
    <Card title="Big CTA Section" desc="The large call-to-action before the footer">
      <Field label="Overline">
        <TextInput
          value={c.cta.overline}
          onChange={(v) => patch((d) => void (d.cta.overline = v))}
        />
      </Field>
      <Field label="Line 1">
        <TextInput
          value={c.cta.line1}
          onChange={(v) => patch((d) => void (d.cta.line1 = v))}
        />
      </Field>
      <Field label="Line 2">
        <TextInput
          value={c.cta.line2}
          onChange={(v) => patch((d) => void (d.cta.line2 = v))}
        />
      </Field>
      <Field label="Accent Word" hint="This word inside Line 2 is shown in blue">
        <TextInput
          value={c.cta.accentWord}
          onChange={(v) => patch((d) => void (d.cta.accentWord = v))}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Button Label">
          <TextInput
            value={c.cta.buttonLabel}
            onChange={(v) => patch((d) => void (d.cta.buttonLabel = v))}
          />
        </Field>
        <Field label="Button Link">
          <TextInput
            value={c.cta.buttonHref}
            onChange={(v) => patch((d) => void (d.cta.buttonHref = v))}
          />
        </Field>
      </div>
      <Field label="Contact Line (under button)">
        <TextInput
          value={c.cta.contactLine}
          onChange={(v) => patch((d) => void (d.cta.contactLine = v))}
        />
      </Field>
    </Card>
  );
}

function FooterTab({ c, patch }: TabProps) {
  return (
    <div className="space-y-5">
      <Card title="Footer Info">
        <Field label="Description">
          <TextArea
            value={c.footer.description}
            onChange={(v) => patch((d) => void (d.footer.description = v))}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email">
            <TextInput
              value={c.footer.email}
              onChange={(v) => patch((d) => void (d.footer.email = v))}
            />
          </Field>
          <Field label="Instagram Handle">
            <TextInput
              value={c.footer.instagram}
              onChange={(v) => patch((d) => void (d.footer.instagram = v))}
            />
          </Field>
          <Field label="Instagram URL">
            <TextInput
              value={c.footer.instagramUrl}
              onChange={(v) => patch((d) => void (d.footer.instagramUrl = v))}
            />
          </Field>
          <Field label="Website Label">
            <TextInput
              value={c.footer.website}
              onChange={(v) => patch((d) => void (d.footer.website = v))}
            />
          </Field>
          <Field label="Website URL">
            <TextInput
              value={c.footer.websiteUrl}
              onChange={(v) => patch((d) => void (d.footer.websiteUrl = v))}
            />
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Tagline Part 1">
            <TextInput
              value={c.footer.taglineA}
              onChange={(v) => patch((d) => void (d.footer.taglineA = v))}
            />
          </Field>
          <Field label="Tagline Part 2 (brighter)">
            <TextInput
              value={c.footer.taglineB}
              onChange={(v) => patch((d) => void (d.footer.taglineB = v))}
            />
          </Field>
        </div>
      </Card>
      <Card title="Link Columns">
        <ItemsList
          label="Columns"
          items={c.footer.columns}
          onChange={(columns) => patch((d) => void (d.footer.columns = columns))}
          createItem={() => ({ title: "New Column", links: [] })}
          render={(item, update) => (
            <div className="space-y-3">
              <Field label="Column Title">
                <TextInput
                  value={item.title}
                  onChange={(v) => update((it) => ({ ...it, title: v }))}
                />
              </Field>
              <ItemsList
                label="Links"
                items={item.links}
                onChange={(links) => update((it) => ({ ...it, links }))}
                createItem={() => ({ label: "New Link", href: "#" })}
                addLabel="Add Link"
                render={(link, updateLink) => (
                  <div className="grid gap-2 sm:grid-cols-[1fr_1fr]">
                    <TextInput
                      value={link.label}
                      placeholder="Label"
                      onChange={(v) => updateLink((l) => ({ ...l, label: v }))}
                    />
                    <TextInput
                      value={link.href}
                      placeholder="#anchor or https://"
                      onChange={(v) => updateLink((l) => ({ ...l, href: v }))}
                    />
                  </div>
                )}
              />
            </div>
          )}
        />
      </Card>
    </div>
  );
}

function SettingsTab({ c, patch }: TabProps) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function changePassword() {
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ current, next }),
      });
      const j = (await r.json()) as { error?: string };
      if (r.ok) {
        setMsg({ ok: true, text: "Password changed." });
        setCurrent("");
        setNext("");
      } else {
        setMsg({ ok: false, text: j.error || "Failed" });
      }
    } catch {
      setMsg({ ok: false, text: "Failed" });
    }
    setBusy(false);
  }

  return (
    <div className="space-y-5">
      <Card title="Site Settings">
        <Field label="Site Title" hint="Shown in the browser tab">
          <TextInput
            value={c.settings.siteTitle}
            onChange={(v) => patch((d) => void (d.settings.siteTitle = v))}
          />
        </Field>
        <Field label="Site Description" hint="Used for search engines (SEO)">
          <TextArea
            value={c.settings.siteDescription}
            rows={3}
            onChange={(v) => patch((d) => void (d.settings.siteDescription = v))}
          />
        </Field>
        <ImageField
          label="Logo (navbar + footer)"
          value={c.settings.logoUrl}
          onChange={(v) => patch((d) => void (d.settings.logoUrl = v))}
        />
      </Card>
      <Card title="Navigation Links">
        <ItemsList
          label="Navbar Links"
          items={c.settings.navLinks}
          onChange={(navLinks) =>
            patch((d) => void (d.settings.navLinks = navLinks))
          }
          createItem={() => ({ label: "New Link", href: "#" })}
          addLabel="Add Link"
          render={(item, update) => (
            <div className="grid gap-2 sm:grid-cols-2">
              <TextInput
                value={item.label}
                placeholder="Label"
                onChange={(v) => update((it) => ({ ...it, label: v }))}
              />
              <TextInput
                value={item.href}
                placeholder="#anchor"
                onChange={(v) => update((it) => ({ ...it, href: v }))}
              />
            </div>
          )}
        />
      </Card>
      <Card title="Admin Password">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Current Password">
            <TextInput
              type="password"
              value={current}
              onChange={setCurrent}
            />
          </Field>
          <Field label="New Password" hint="At least 16 characters. Changing it signs out all admin sessions.">
            <TextInput type="password" value={next} onChange={setNext} />
          </Field>
        </div>
        <button
          type="button"
          onClick={changePassword}
          disabled={busy || !current || next.length < 16}
          className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ShieldCheck className="size-4" />
          {busy ? "Changing..." : "Change Password"}
        </button>
        {msg ? (
          <p className={`text-xs ${msg.ok ? "text-green-400" : "text-red-400"}`}>
            {msg.text}
          </p>
        ) : null}
      </Card>
    </div>
  );
}

/* ================================ PAGE ================================ */

export default function AdminPage() {
  const [phase, setPhase] = useState<"loading" | "login" | "ready">("loading");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [tab, setTab] = useState<TabId>("hero");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ ok: boolean; text: string } | null>(null);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/content", { cache: "no-store" });
      if (r.status === 401) {
        setPhase("login");
        return;
      }
      if (r.ok) {
        setContent((await r.json()) as SiteContent);
        setPhase("ready");
      }
    } catch {
      setPhase("login");
    }
  }, []);

  useEffect(() => {
    async function initialize() {
      await load();
    }
    void initialize();
  }, [load]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const patch = useCallback((fn: (draft: SiteContent) => void) => {
    setContent((prev) => {
      if (!prev) return prev;
      const next = structuredClone(prev);
      fn(next);
      return next;
    });
    setDirty(true);
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const r = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (r.ok) {
      setPassword("");
      await load();
    } else {
      setLoginError("Incorrect password. Please try again.");
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setContent(null);
    setDirty(false);
    setPhase("login");
  }

  async function save() {
    if (!content || saving) return;
    setSaving(true);
    try {
      const r = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (r.ok) {
        setDirty(false);
        setToast({ ok: true, text: "Saved! The site is updated." });
      } else {
        setToast({ ok: false, text: "Save failed — please try again." });
      }
    } catch {
      setToast({ ok: false, text: "Save failed — please try again." });
    }
    setSaving(false);
  }

  const tabProps: TabProps | null = content ? { c: content, patch } : null;

  return (
    <div className="min-h-screen bg-ink text-white">
      {/* ---------------- Login ---------------- */}
      {phase === "loading" ? (
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="size-8 animate-spin text-accent" />
        </div>
      ) : null}

      {phase === "login" ? (
        <div className="flex min-h-screen items-center justify-center px-5">
          <form
            onSubmit={login}
            className="w-full max-w-sm rounded-xl border border-white/10 bg-coal p-8"
          >
            <div className="mb-6 flex flex-col items-center gap-3 text-center">
              {content || true ? null : null}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo.png" alt="EverestEcom" className="h-16 w-auto" />
              <h1 className="font-display text-2xl uppercase tracking-wide">
                Admin Panel
              </h1>
              <p className="text-xs text-zinc-500">
                Enter your password to manage the site
              </p>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              autoFocus
              className={inputCls}
            />
            {loginError ? (
              <p className="mt-2 text-xs text-red-400">{loginError}</p>
            ) : null}
            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <Lock className="size-4" /> Sign In
            </button>
          </form>
        </div>
      ) : null}

      {/* ---------------- Panel ---------------- */}
      {phase === "ready" && content && tabProps ? (
        <div>
          {/* Top bar */}
          <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={content.settings.logoUrl}
                  alt=""
                  className="h-8 w-auto"
                />
                <span className="font-display text-lg uppercase tracking-wide">
                  Admin
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-md border border-white/15 px-3 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:border-accent hover:text-accent sm:inline-flex"
                >
                  <ExternalLink className="size-3.5" /> View Site
                </a>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:border-red-500/60 hover:text-red-400"
                >
                  <LogOut className="size-3.5" /> Log Out
                </button>
                <button
                  type="button"
                  onClick={save}
                  disabled={!dirty || saving}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-none"
                >
                  {saving ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Save className="size-4" />
                  )}
                  {saving ? "Saving..." : "Save Changes"}
                  {dirty && !saving ? (
                    <span className="size-2 rounded-full bg-yellow-400" />
                  ) : null}
                </button>
              </div>
            </div>
          </header>

          {/* Tabs */}
          <nav className="border-b border-white/10 bg-coal/40">
            <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 md:px-6">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    tab === t.id
                      ? "bg-accent text-white"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </nav>

          {/* Tab content */}
          <main className="mx-auto max-w-4xl px-4 py-6 md:px-6 md:py-8">
            {tab === "hero" ? <HeroTab {...tabProps} /> : null}
            {tab === "stats" ? <StatsTab {...tabProps} /> : null}
            {tab === "marquee" ? <MarqueeTab {...tabProps} /> : null}
            {tab === "projects" ? <ProjectsTab {...tabProps} /> : null}
            {tab === "services" ? <ServicesTab {...tabProps} /> : null}
            {tab === "why" ? <WhyTab {...tabProps} /> : null}
            {tab === "video" ? <VideoTab {...tabProps} /> : null}
            {tab === "founder" ? <FounderTab {...tabProps} /> : null}
            {tab === "academy" ? <AcademyTab {...tabProps} /> : null}
            {tab === "testimonials" ? <TestimonialsTab {...tabProps} /> : null}
            {tab === "faq" ? <FaqTab {...tabProps} /> : null}
            {tab === "cta" ? <CtaTab {...tabProps} /> : null}
            {tab === "footer" ? <FooterTab {...tabProps} /> : null}
            {tab === "settings" ? <SettingsTab {...tabProps} /> : null}
          </main>
        </div>
      ) : null}

      {/* Toast */}
      {toast ? (
        <div
          className={`fixed bottom-5 right-5 z-50 rounded-md border px-5 py-3 text-sm font-medium shadow-xl ${
            toast.ok
              ? "border-green-500/40 bg-green-950/90 text-green-300"
              : "border-red-500/40 bg-red-950/90 text-red-300"
          }`}
        >
          {toast.text}
        </div>
      ) : null}
    </div>
  );
}
