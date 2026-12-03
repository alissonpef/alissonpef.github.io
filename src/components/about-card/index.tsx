import { AiOutlineUser } from 'react-icons/ai';
import {
  SanitizedAbout,
  SanitizedSkillGroup,
} from '../../interfaces/sanitized-config';
import { skeleton } from '../../utils';
import { t } from '../../utils/i18n';
import SkillGroups from '../skill-groups';

const AboutCard = ({
  about,
  skills,
  loading,
}: {
  about: SanitizedAbout;
  skills: SanitizedSkillGroup[];
  loading: boolean;
}) => {
  return (
    <div className="col-span-1 lg:col-span-2">
      <div className="card bg-base-200 shadow-xl border border-base-300">
        <div className="card-body p-8">
          <div className="flex items-center space-x-3 mb-6">
            {loading ? (
              skeleton({
                widthCls: 'w-12',
                heightCls: 'h-12',
                className: 'rounded-xl',
              })
            ) : (
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl">
                <AiOutlineUser className="text-2xl" />
              </div>
            )}
            <h3 className="text-base sm:text-lg font-bold text-base-content">
              {loading
                ? skeleton({ widthCls: 'w-40', heightCls: 'h-8' })
                : about.title}
            </h3>
          </div>

          {loading ? (
            <div className="space-y-2">
              {skeleton({ widthCls: 'w-full', heightCls: 'h-4' })}
              {skeleton({ widthCls: 'w-full', heightCls: 'h-4' })}
              {skeleton({ widthCls: 'w-2/3', heightCls: 'h-4' })}
            </div>
          ) : (
            about.summary && (
              <p className="text-base-content/80 leading-relaxed max-w-3xl">
                {about.summary}
              </p>
            )
          )}

          {!loading && skills.length > 0 && (
            <div className="mt-8 border-t border-base-content/10 pt-6">
              <h4 className="mb-4 text-sm font-semibold text-base-content/70">
                {t.techStack}
              </h4>
              <SkillGroups skills={skills} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AboutCard;
