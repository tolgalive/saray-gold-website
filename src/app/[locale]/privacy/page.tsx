import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = getDictionary(locale);
  return pageMetadata({ locale, path: "/privacy", title: meta.privacy.title, description: meta.privacy.description });
}

export default async function PrivacyPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { privacyPage, nav, categoryPage } = getDictionary(locale);

  return (
    <>
      <PageHeader
        title={privacyPage.title}
        lead={privacyPage.updated}
        breadcrumbs={{
          label: categoryPage.breadcrumb,
          items: [{ label: nav.home, href: routes.home(locale) }, { label: privacyPage.title }],
        }}
      />
      <section className="surface-light bg-ivory py-20 text-night lg:py-28">
        <div className="mx-auto max-w-3xl space-y-12 px-5 sm:px-10">
          {privacyPage.sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-title text-night">{section.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-umber">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
