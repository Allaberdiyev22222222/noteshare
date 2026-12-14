import { Award, ShieldCheck, Sparkles, Trophy, UserCheck } from 'lucide-react';
import type { BadgeInfo, StudentContributor } from '../types/noteshare';
import {
  POINTS_FOR_ANSWER,
  POINTS_FOR_NOTE_UPLOAD,
  POINTS_FOR_QUESTION,
  POINTS_FOR_UPVOTE,
  computeLeaderboard,
} from '../utils/noteshareLogic';

interface LeaderboardViewProps {
  contributors: StudentContributor[];
  currentUserName: string;
}

function renderBadgeIcon(tier: BadgeInfo['tier']) {
  switch (tier) {
    case 'gold':
      return <Trophy className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />;
    case 'blue':
      return <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />;
    case 'amber':
      return <Award className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />;
    case 'slate':
    default:
      return <UserCheck className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />;
  }
}

function getBadgeTextColor(tier: BadgeInfo['tier']): string {
  switch (tier) {
    case 'gold':
      return 'text-amber-700 font-semibold';
    case 'blue':
      return 'text-blue-700 font-semibold';
    case 'amber':
      return 'text-amber-800 font-medium';
    case 'slate':
    default:
      return 'text-slate-600 font-medium';
  }
}

export function LeaderboardView({
  contributors,
  currentUserName,
}: LeaderboardViewProps) {
  const ranked = computeLeaderboard(contributors);
  const currentUser = ranked.find(
    (item) => item.name.toLowerCase() === currentUserName.toLowerCase()
  );

  const progressPercent = currentUser?.badge.nextThreshold
    ? Math.min(
        100,
        Math.round(
          ((currentUser.points - currentUser.badge.minPoints) /
            (currentUser.badge.nextThreshold - currentUser.badge.minPoints)) *
            100
        )
      )
    : 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          O‘quvchilar reytingi va nishonlar
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Eng faol bilim ulashuvchilar, foydali javob mualliflari va to‘plangan
          reyting ballari.
        </p>
      </div>

      {currentUser && (
        <section
          aria-label="Sizning natijangiz"
          className="bg-white border border-blue-200 rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
        >
          <div className="md:col-span-7 space-y-1.5">
            <p className="text-xs font-semibold text-blue-700">
              Sizning joriy ko‘rsatkichingiz
            </p>
            <h2 className="text-xl font-bold text-slate-900">
              {currentUser.name} — #{currentUser.rank}-o‘rin
            </h2>
            <p className="text-sm text-slate-600 tabular-nums">
              {currentUser.sharedNotes} ta konspekt ·{' '}
              {currentUser.helpfulAnswers} ta javob ·{' '}
              <span className="font-semibold text-slate-900">
                {currentUser.points} ball
              </span>
            </p>
          </div>

          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 text-slate-800">
                {renderBadgeIcon(currentUser.badge.tier)}
                <span>{currentUser.badge.label}</span>
              </span>
              <span className="text-slate-500 tabular-nums">
                {currentUser.badge.nextThreshold
                  ? `Keyingi daraja: ${currentUser.badge.nextThreshold} ball`
                  : 'Eng yuqori maqom'}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </section>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th scope="col" className="py-3.5 px-4 sm:px-6 w-20">
                  O‘rin
                </th>
                <th scope="col" className="py-3.5 px-4">
                  O‘quvchi
                </th>
                <th scope="col" className="py-3.5 px-4 text-right">
                  Konspektlar
                </th>
                <th scope="col" className="py-3.5 px-4 text-right">
                  Javoblar
                </th>
                <th scope="col" className="py-3.5 px-4 text-right">
                  Ball
                </th>
                <th scope="col" className="py-3.5 px-4 sm:px-6">
                  Maqom
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {ranked.map((student) => {
                const isCurrent =
                  student.name.toLowerCase() === currentUserName.toLowerCase();
                const isTopThree = student.rank <= 3;

                return (
                  <tr
                    key={student.id}
                    className={
                      isCurrent
                        ? 'bg-blue-50/50'
                        : isTopThree
                          ? 'bg-amber-50/30'
                          : 'hover:bg-slate-50/70'
                    }
                  >
                    <td className="py-3.5 px-4 sm:px-6 font-bold tabular-nums">
                      <span
                        className={
                          isTopThree ? 'text-amber-700' : 'text-slate-500'
                        }
                      >
                        #{student.rank}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900">
                        {student.name}
                        {isCurrent && (
                          <span className="ml-2 text-xs font-medium text-blue-700">
                            (Siz)
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500">
                        {student.grade}-sinf o‘quvchisi
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-700 tabular-nums font-medium">
                      {student.sharedNotes}
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-700 tabular-nums font-medium">
                      {student.helpfulAnswers}
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-slate-900 tabular-nums">
                      {student.points}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs ${getBadgeTextColor(
                          student.badge.tier
                        )}`}
                      >
                        {renderBadgeIcon(student.badge.tier)}
                        <span>{student.badge.label}</span>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <section aria-label="Ballar va nishonlar qoidalari" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            Reyting ballari qanday beriladi?
          </h3>
          <ul className="space-y-2 text-sm text-slate-700 tabular-nums">
            <li className="flex items-center justify-between py-1 border-b border-slate-100">
              <span>Yangi konspekt yoki test yuklash</span>
              <span className="font-semibold text-blue-700">
                +{POINTS_FOR_NOTE_UPLOAD} ball
              </span>
            </li>
            <li className="flex items-center justify-between py-1 border-b border-slate-100">
              <span>Savol-javob bo‘limida javob yozish</span>
              <span className="font-semibold text-blue-700">
                +{POINTS_FOR_ANSWER} ball
              </span>
            </li>
            <li className="flex items-center justify-between py-1 border-b border-slate-100">
              <span>Yangi o‘quv savoli berish</span>
              <span className="font-semibold text-blue-700">
                +{POINTS_FOR_QUESTION} ball
              </span>
            </li>
            <li className="flex items-center justify-between py-1">
              <span>Material yoki javobingizga foydali ovoz</span>
              <span className="font-semibold text-amber-700">
                +{POINTS_FOR_UPVOTE} ball
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" aria-hidden="true" />
            <span>Maqom nishonlari darajalari</span>
          </h3>
          <ul className="space-y-2 text-sm text-slate-700 tabular-nums">
            <li className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700">
                <Trophy className="w-4 h-4" aria-hidden="true" />
                Ustoz yordamchi
              </span>
              <span className="text-slate-600">250+ ball</span>
            </li>
            <li className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Faol bilimdon
              </span>
              <span className="text-slate-600">150–249 ball</span>
            </li>
            <li className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="inline-flex items-center gap-1.5 font-medium text-amber-800">
                <Award className="w-4 h-4" aria-hidden="true" />
                Ilm izlovchi
              </span>
              <span className="text-slate-600">75–149 ball</span>
            </li>
            <li className="flex items-center justify-between py-1">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                Yangi ishtirokchi
              </span>
              <span className="text-slate-600">0–74 ball</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
