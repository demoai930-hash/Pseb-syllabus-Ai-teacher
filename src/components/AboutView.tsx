import React from 'react';
import { BookOpen, ExternalLink, ShieldCheck, Smartphone } from 'lucide-react';
import { UiStrings } from '../data/translations';
import { FOUNDER_PHOTO_PATH } from './DashboardView';

interface AboutViewProps {
  t: UiStrings;
}

export const AboutView: React.FC<AboutViewProps> = ({ t }) => {
  return (
    <div className="space-y-6">
      {/* Developer & Founder Hero Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
          <img
            src={FOUNDER_PHOTO_PATH}
            alt="Somesh Agnihotri — Developer and Founder"
            referrerPolicy="no-referrer"
            className="h-36 w-36 shrink-0 rounded-3xl border border-slate-200 object-cover object-top shadow-sm sm:h-44 sm:w-44"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-blue-700">{t.developerSectionTitle}</p>
            <h1 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {t.founderExactCredit}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.developerBio}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{t.aboutMission}</p>
          </div>
        </div>
      </section>

      {/* Platform Pillars */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <BookOpen className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-bold text-slate-900">{t.boardComplianceTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.boardComplianceDesc}</p>
          <a
            href="https://www.pseb.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
          >
            <span>{t.visitOfficialSite}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-bold text-slate-900">{t.privacyArchitectureTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.privacyArchitectureDesc}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Smartphone className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-bold text-slate-900">{t.androidAppTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.androidAppDesc}</p>
        </div>
      </section>
    </div>
  );
};
