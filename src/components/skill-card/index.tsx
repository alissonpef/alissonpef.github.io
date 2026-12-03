import { SanitizedSkillGroup } from '../../interfaces/sanitized-config';
import { getSkillBrand } from '../../constants/skill-brands';
import { skeleton } from '../../utils';
import { t } from '../../utils/i18n';

const SkillBadge = ({ name }: { name: string }) => {
  const brand = getSkillBrand(name);

  if (!brand) {
    return (
      <span className="inline-flex items-center rounded-md bg-base-300 px-2.5 py-1 text-xs font-semibold text-base-content">
        {name}
      </span>
    );
  }

  const Icon = brand.icon;
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold shadow-sm"
      style={{
        backgroundColor: brand.color,
        color: brand.textColor ?? '#ffffff',
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12)',
      }}
    >
      {Icon && <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />}
      {name}
    </span>
  );
};

const SkillCard = ({
  loading,
  skills,
}: {
  loading: boolean;
  skills: SanitizedSkillGroup[];
}) => {
  const renderSkeleton = () => {
    const array = [];
    for (let index = 0; index < 12; index++) {
      array.push(
        <div key={index}>
          {skeleton({ widthCls: 'w-16', heightCls: 'h-4', className: 'm-1' })}
        </div>,
      );
    }
    return array;
  };

  return (
    <div className="card shadow-lg card-sm bg-base-100">
      <div className="card-body">
        <div className="mx-3">
          <h5 className="card-title">
            {loading ? (
              skeleton({ widthCls: 'w-32', heightCls: 'h-8' })
            ) : (
              <span className="text-base-content opacity-70">
                {t.techStack}
              </span>
            )}
          </h5>
        </div>
        <div className="px-3 pb-2">
          {loading ? (
            <div className="flex flex-wrap gap-2">{renderSkeleton()}</div>
          ) : (
            <div className="flex flex-col gap-4">
              {skills.map((group) => (
                <div key={group.category}>
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-base-content opacity-60">
                    {group.category}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <SkillBadge key={item} name={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillCard;
